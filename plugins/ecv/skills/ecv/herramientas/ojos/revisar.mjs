#!/usr/bin/env node
// ojos (ECV): manda un video, audio o imagen a Gemini y devuelve una revision detallada.
// Uso: node revisar.mjs <fichero> "<instrucciones>" [--fps N] [--salida f.md] [--modelo id] [--resolucion baja|media|alta] [--dry-run]
// Sin dependencias: Node >= 20 (fetch y fs.openAsBlob nativos).

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MODELO_POR_DEFECTO = 'gemini-3.8-flash';
const RUTA_ENV = process.env.GEMINI_ENV || path.join(os.homedir(), '.config', 'ecv', 'gemini.env');
const BASE = (process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/$/, '');
const ESPERA_ACTIVE_MS = Number(process.env.GEMINI_ESPERA_MS || 10 * 60 * 1000);
const INTERVALO_SONDEO_MS = Number(process.env.GEMINI_SONDEO_MS || 3000);
// Limite de la Files API en el plan gratuito (el de pago admite 20 GB). Cambiable con GEMINI_MAX_MB.
const MAX_BYTES = Number(process.env.GEMINI_MAX_MB || 2048) * 1048576;
// Ninguna llamada puede colgarse: tiempo maximo por peticion (la subida suma 1 s por MB).
const TIEMPO_LLAMADA_MS = Number(process.env.GEMINI_TIMEOUT_MS || 60 * 1000);
const TIEMPO_ANALISIS_MS = Number(process.env.GEMINI_TIMEOUT_ANALISIS_MS || 10 * 60 * 1000);
// Los ficheros que sube esta herramienta llevan este prefijo; los que sigan en Google pasado este tiempo
// son restos de una revision cortada a la fuerza y se borran en la siguiente.
const PREFIJO_REMOTO = 'ojos-oidos__';
const HUERFANO_MS = Number(process.env.GEMINI_HUERFANO_MS ?? 60 * 60 * 1000);
// Precio estandar en USD por millon de tokens (doc oficial, 2026-10). Salida incluye el pensamiento.
const PRECIOS = {
  'gemini-3.8-flash': { entrada: 0.75, salida: 3.75 }, // hasta 2026-12-31; despues 1.50 / 7.50
  'gemini-3.5-flash-lite': { entrada: 0.30, salida: 2.50 },
  'gemini-3.1-pro-preview': { entrada: 2.00, salida: 12.00 },
};

const MIME = {
  '.mp4': 'video/mp4', '.mov': 'video/mov', '.webm': 'video/webm', '.mpeg': 'video/mpeg', '.mpg': 'video/mpg',
  '.avi': 'video/avi',
  '.mp3': 'audio/mp3', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.flac': 'audio/flac', '.aac': 'audio/aac',
  '.m4a': 'audio/aac',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
};
const RESOLUCION = { baja: 'MEDIA_RESOLUTION_LOW', media: 'MEDIA_RESOLUTION_MEDIUM', alta: 'MEDIA_RESOLUTION_HIGH' };

const AYUDA = `Uso: node revisar.mjs <fichero> "<instrucciones de revision>" [opciones]

Ficheros: mp4/mov/webm (video), mp3/wav/ogg/flac/m4a (audio), png/jpg/webp (imagen). Hasta 2 GB.
Opciones:
  --fps N              fotogramas por segundo que analiza Gemini en video (por defecto 1; sube a 3-5 para sincronia fina)
  --salida f.md        guarda la revision en un fichero Markdown (ademas de mostrarla)
  --modelo id          modelo de Gemini (por defecto ${MODELO_POR_DEFECTO}, o GEMINI_MODELO en gemini.env)
  --resolucion r       baja | media | alta (detalle por fotograma; alta para leer texto pequeno)
  --dry-run            no llama a la API: muestra la peticion que se mandaria (sin clave)
Clave: GEMINI_API_KEY en el entorno o en ${RUTA_ENV}`;

class ErrorUso extends Error {}

export function parsearArgs(argv) {
  const op = { fps: null, salida: null, modelo: variable('GEMINI_MODELO') || MODELO_POR_DEFECTO, resolucion: null, dryRun: false };
  const sueltos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const valor = () => {
      const v = argv[++i];
      if (v === undefined) throw new ErrorUso(`Falta el valor de ${a}`);
      return v;
    };
    if (a === '--fps') {
      op.fps = Number(valor());
      if (!(op.fps > 0 && op.fps <= 24)) throw new ErrorUso('--fps debe ser un numero entre 0 y 24');
    } else if (a === '--salida') {
      op.salida = valor();
      // `--salida md` (como si fuera un formato) dejaba un fichero suelto llamado «md» en la carpeta actual
      if (/^(md|markdown|txt|texto|json)$/i.test(op.salida)) throw new ErrorUso('--salida es la ruta del fichero (p. ej. revision.md), no un formato');
    }
    else if (a === '--modelo') op.modelo = valor();
    else if (a === '--resolucion') {
      op.resolucion = valor();
      if (!RESOLUCION[op.resolucion]) throw new ErrorUso('--resolucion debe ser baja, media o alta');
    } else if (a === '--dry-run') op.dryRun = true;
    else if (a === '-h' || a === '--help') op.ayuda = true;
    else if (a.startsWith('--')) throw new ErrorUso(`Opcion desconocida: ${a}`);
    else sueltos.push(a);
  }
  [op.fichero, op.instrucciones] = sueltos;
  if (sueltos.length > 2) throw new ErrorUso('Sobran argumentos: pon las instrucciones entre comillas');
  return op;
}

export function tipoDe(fichero) {
  const mime = MIME[path.extname(fichero).toLowerCase()];
  if (!mime) throw new ErrorUso(`Formato no soportado: ${path.extname(fichero) || '(sin extension)'}. Usa mp4, mp3/wav o png/jpg.`);
  return { mime, clase: mime.split('/')[0] }; // video | audio | image
}

// Lee la clave del entorno o del fichero gemini.env (formato NOMBRE=valor, # comentarios). Nunca la imprime.
function leerFicheroEnv() {
  const vars = {};
  if (!fs.existsSync(RUTA_ENV)) return vars;
  for (const linea of fs.readFileSync(RUTA_ENV, 'utf8').replace(/^﻿/, '').split(/\r?\n/)) {
    const m = linea.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m) vars[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return vars;
}

function variable(nombre) {
  return process.env[nombre]?.trim() || leerFicheroEnv()[nombre] || null;
}

export function leerClave() {
  return variable('GEMINI_API_KEY');
}

const SIN_CLAVE = `No hay clave de Gemini.
Consiguela en https://aistudio.google.com/apikey y dejala en:
  ${RUTA_ENV}
con una linea asi (sin comillas ni espacios):
  GEMINI_API_KEY=tu_clave
(o pon la variable de entorno GEMINI_API_KEY).`;

export function instruccionSistema(clase) {
  const comun = [
    'Eres un revisor tecnico experto en video, sonido y diseno de interfaces. Responde siempre en espanol.',
    'Se concreto y honesto: senala fallos reales aunque sean pequenos, no rellenes con elogios.',
    'Si algo no se puede determinar con seguridad, dilo en lugar de inventarlo.',
    'Formato Markdown con estas secciones: ## Resumen, ## Que se ve / se oye, ## Problemas (de mas a menos grave, con gravedad alta/media/baja), ## Sugerencias, ## Veredicto (listo / retocar / rehacer).',
    `Hoy es ${new Date().toISOString().slice(0, 10)}: las fechas de hoy o recientes que salgan en el fichero son correctas, no las marques como error.`,
    'Termina SIEMPRE con estas dos lineas, obligatorias: "VEREDICTO: listo|retocar|rehacer" y "NOTA: N/10".',
  ];
  if (clase === 'video') comun.push(
    'Es un VIDEO: cita SIEMPRE las marcas de tiempo en formato mm:ss (por ejemplo 00:07 o 00:07-00:09) en cada observacion.',
    'Incluye una seccion ## Linea de tiempo con cada corte, transicion, zoom, texto en pantalla y efecto de sonido, con su mm:ss.',
    'Para sincronia, indica si cada sonido llega antes, a la vez o despues de su evento visual y el desfase aproximado.');
  if (clase === 'audio') comun.push(
    'Es un AUDIO: cita las marcas de tiempo en formato mm:ss. Valora volumenes relativos, picos, saturacion o distorsion, silencios, ruido de fondo y mezcla.');
  if (clase === 'image') comun.push(
    'Es una IMAGEN: ubica cada observacion (arriba a la izquierda, boton X, etc.). Valora legibilidad, contraste, alineacion, espaciado, jerarquia y textos cortados o con erratas.');
  return comun.join('\n');
}

export function construirPeticion({ fileUri, mime, clase, instrucciones, fps, resolucion }) {
  const parteFichero = { fileData: { fileUri, mimeType: mime } };
  if (clase === 'video' && fps) parteFichero.videoMetadata = { fps };
  const generationConfig = { temperature: 0.4 };
  if (resolucion) generationConfig.mediaResolution = RESOLUCION[resolucion];
  return {
    systemInstruction: { parts: [{ text: instruccionSistema(clase) }] },
    contents: [{ role: 'user', parts: [parteFichero, { text: instrucciones }] }],
    generationConfig,
  };
}

function ocultar(texto, clave) {
  return clave ? String(texto).split(clave).join('***') : String(texto);
}

// Traduce un error HTTP de Gemini a un mensaje claro. diario = cuota del dia agotada (no vale reintentar);
// esperaMs = lo que Gemini pide esperar antes de reintentar (RetryInfo).
export function explicarError(status, cuerpo) {
  let error = {};
  try { error = JSON.parse(cuerpo).error || {}; } catch {}
  const detalle = String(error.message || cuerpo || '').replace(/\s+/g, ' ').slice(0, 300);
  const detalles = Array.isArray(error.details) ? error.details : [];
  const razon = detalles.find((d) => d.reason)?.reason || '';
  const cuotas = detalles.flatMap((d) => d.violations || []).map((v) => `${v.quotaId || ''} ${v.quotaMetric || ''}`).join(' ');
  const retraso = detalles.find((d) => d.retryDelay)?.retryDelay;
  const esperaMs = retraso ? Math.ceil(parseFloat(retraso) * 1000) : null;
  const diario = status === 429 && /PerDay|per_day|daily/i.test(cuotas + ' ' + detalle);
  let mensaje;
  if (razon === 'API_KEY_INVALID' || /API key (not valid|expired|invalid)/i.test(detalle)) {
    mensaje = `La clave de Gemini no es valida o ha caducado. Revisa GEMINI_API_KEY en ${RUTA_ENV} (creala en https://aistudio.google.com/apikey).`;
  } else if (status === 401 || status === 403) {
    mensaje = `La clave de Gemini no tiene permiso para esto (${status}): ${detalle}. Revisa la clave y el proyecto en AI Studio.`;
  } else if (status === 404) {
    mensaje = `Gemini no encuentra el modelo o el fichero (404): ${detalle}. Si es el modelo, prueba otro con --modelo (p. ej. gemini-3.5-flash).`;
  } else if (status === 413) {
    mensaje = 'El fichero es demasiado grande para Gemini (413). Recortalo o bajale la calidad.';
  } else if (diario) {
    mensaje = 'Se ha agotado la cuota DIARIA de Gemini para este modelo. Se renueva a medianoche de California (las 9:00 en Espana). ' +
      'Mientras tanto: prueba otro modelo con --modelo gemini-3.5-flash-lite, o activa la facturacion en AI Studio.';
  } else if (status === 429) {
    mensaje = 'Gemini dice que hay demasiadas peticiones seguidas (limite por minuto). Espera un minuto y vuelve a lanzarla.';
  } else if (status >= 500) {
    mensaje = `Gemini tiene un fallo temporal (${status}): ${detalle}. Vuelve a intentarlo en unos minutos.`;
  } else {
    mensaje = `Gemini respondio ${status}: ${detalle}`;
  }
  return { mensaje, diario, esperaMs };
}

async function llamar(url, opciones, clave, { reintentos = 3, tiempoMs = TIEMPO_LLAMADA_MS } = {}) {
  for (let intento = 0; ; intento++) {
    let res;
    try {
      res = await fetch(url, { ...opciones, signal: AbortSignal.timeout(tiempoMs), headers: { 'x-goog-api-key': clave, ...opciones.headers } });
    } catch (e) {
      if (e.name === 'TimeoutError') throw new Error(`Gemini no respondio en ${Math.round(tiempoMs / 1000)} s; se ha cancelado. Vuelve a intentarlo.`);
      if (intento < reintentos) { await dormir(2000 * 2 ** intento); continue; }
      throw new Error(ocultar(`Sin conexion con Gemini: ${e.cause?.message || e.message}`, clave));
    }
    if (res.ok) return res;
    const cuerpo = await res.text();
    const { mensaje, diario, esperaMs } = explicarError(res.status, cuerpo);
    if ((res.status === 429 && !diario) || res.status >= 500) {
      const espera = Math.min(esperaMs ?? 2000 * 2 ** intento, 60000);
      if (intento < reintentos) {
        console.error(`Gemini responde ${res.status}; reintento en ${Math.round(espera / 1000)} s...`);
        await dormir(espera);
        continue;
      }
    }
    const err = new Error(ocultar(mensaje, clave));
    err.status = res.status;
    throw err;
  }
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// Subida reanudable de la Files API: start -> upload, finalize.
async function subir(fichero, mime, clave) {
  const bytes = fs.statSync(fichero).size;
  const inicio = await llamar(`${BASE}/upload/v1beta/files`, {
    method: 'POST',
    headers: {
      'X-Goog-Upload-Protocol': 'resumable',
      'X-Goog-Upload-Command': 'start',
      'X-Goog-Upload-Header-Content-Length': String(bytes),
      'X-Goog-Upload-Header-Content-Type': mime,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ file: { display_name: PREFIJO_REMOTO + path.basename(fichero) } }),
  }, clave);
  const urlSubida = inicio.headers.get('x-goog-upload-url');
  if (!urlSubida) throw new Error('Gemini no devolvio la URL de subida');
  const blob = await fs.openAsBlob(fichero);
  const res = await llamar(urlSubida, {
    method: 'POST',
    headers: { 'Content-Length': String(bytes), 'X-Goog-Upload-Offset': '0', 'X-Goog-Upload-Command': 'upload, finalize' },
    body: blob,
  }, clave, { reintentos: 1, tiempoMs: TIEMPO_LLAMADA_MS + Math.ceil(bytes / 1048576) * 1000 });
  const { file } = await res.json();
  if (!file?.name) throw new Error('La subida no devolvio el fichero remoto');
  return file;
}

async function esperarActivo(file, clave) {
  const limite = Date.now() + ESPERA_ACTIVE_MS;
  while (file.state === 'PROCESSING' || file.state === 'STATE_UNSPECIFIED' || !file.state) {
    if (Date.now() > limite) throw new Error('Gemini tarda demasiado en procesar el fichero');
    await dormir(INTERVALO_SONDEO_MS);
    file = await (await llamar(`${BASE}/v1beta/${file.name}`, { method: 'GET' }, clave)).json();
  }
  if (file.state !== 'ACTIVE') throw new Error(`Gemini no pudo procesar el fichero (estado ${file.state}${file.error?.message ? ': ' + file.error.message : ''})`);
  return file;
}

async function borrarRemoto(nombre, clave) {
  try {
    await llamar(`${BASE}/v1beta/${nombre}`, { method: 'DELETE' }, clave, { reintentos: 1 });
    return true;
  } catch (e) {
    console.error(`Aviso: no se pudo borrar ${nombre} en Gemini (caduca solo en 48 h): ${e.message}`);
    return false;
  }
}

// Borra lo que dejo en Google una revision anterior cortada a la fuerza (proceso matado: no pudo limpiar).
// Solo toca ficheros de esta herramienta (prefijo) con mas de una hora, para no pisar revisiones en curso.
async function limpiarHuerfanos(clave) {
  try {
    const { files = [] } = await (await llamar(`${BASE}/v1beta/files?pageSize=100`, { method: 'GET' }, clave, { reintentos: 0 })).json();
    const viejos = files.filter((f) => f.displayName?.startsWith(PREFIJO_REMOTO) && Date.now() - Date.parse(f.createTime) > HUERFANO_MS);
    for (const f of viejos) if (await borrarRemoto(f.name, clave)) console.error(`Borrado un resto de una revision anterior: ${f.displayName}`);
  } catch { /* no es imprescindible: Google los borra solo a las 48 h */ }
}

export function extraerTexto(respuesta) {
  const cand = respuesta.candidates?.[0];
  const texto = (cand?.content?.parts || []).filter((p) => p.text && !p.thought).map((p) => p.text).join('').trim();
  if (texto) return { texto, fin: cand.finishReason };
  const motivo = respuesta.promptFeedback?.blockReason || cand?.finishReason || 'respuesta vacia';
  throw new Error(`Gemini no devolvio revision (${motivo})`);
}

// Coste aproximado en USD con el precio estandar (en el plan gratuito no se cobra, pero gasta cuota).
export function costeUSD(modelo, uso) {
  const p = PRECIOS[modelo];
  if (!p || !uso) return null;
  const salida = (uso.candidatesTokenCount || 0) + (uso.thoughtsTokenCount || 0);
  return ((uso.promptTokenCount || 0) * p.entrada + salida * p.salida) / 1e6;
}

function cabecera(op, mime, uso, fin) {
  const fecha = new Date().toISOString().slice(0, 16).replace('T', ' ');
  const coste = costeUSD(op.modelo, uso);
  const tokens = uso ? ` | tokens: ${uso.promptTokenCount ?? '?'} entrada, ${uso.candidatesTokenCount ?? '?'} salida` +
    `${uso.thoughtsTokenCount ? `, ${uso.thoughtsTokenCount} pensamiento` : ''}` +
    `${coste != null ? ` | coste aprox. ${coste.toFixed(4)} USD` : ''}` : '';
  const aviso = fin && fin !== 'STOP' ? `\n> Aviso: la respuesta termino por ${fin} (puede estar cortada).\n` : '';
  return `# Revision de ${path.basename(op.fichero)}\n\n` +
    `> ${fecha} | ${op.modelo} | ${mime}${op.fps ? ` | ${op.fps} fps` : ''}${tokens}\n` +
    `> Instrucciones: ${op.instrucciones.replace(/\s+/g, ' ')}\n${aviso}\n`;
}

export async function revisar(op) {
  if (!op.fichero || !op.instrucciones) throw new ErrorUso(AYUDA);
  const fichero = path.resolve(op.fichero);
  if (!fs.existsSync(fichero) || !fs.statSync(fichero).isFile()) throw new ErrorUso(`No existe el fichero: ${fichero}`);
  const { mime, clase } = tipoDe(fichero);
  const tam = fs.statSync(fichero).size;
  if (tam === 0) throw new ErrorUso(`El fichero esta vacio (0 bytes): ${fichero}`);
  if (tam > MAX_BYTES) {
    throw new ErrorUso(`El fichero pesa ${(tam / 1073741824).toFixed(2)} GB y Gemini admite como mucho ${(MAX_BYTES / 1073741824).toFixed(2)} GB. ` +
      'Recortalo o bajale la resolucion o la calidad antes de revisarlo (no se ha subido nada).');
  }
  if (op.fps && clase !== 'video') console.error('Aviso: --fps solo aplica a video; se ignora.');
  op.fichero = fichero;

  if (op.dryRun) {
    const peticion = construirPeticion({ fileUri: `${BASE}/v1beta/files/<id-tras-subir>`, mime, clase, instrucciones: op.instrucciones, fps: op.fps, resolucion: op.resolucion });
    return {
      texto: [
        '# DRY RUN (no se llama a Gemini)',
        `Clave: ${leerClave() ? 'encontrada' : 'NO encontrada'} (${process.env.GEMINI_API_KEY ? 'variable de entorno' : RUTA_ENV})`,
        `Fichero: ${fichero} (${(tam / 1048576).toFixed(2)} MB, ${mime}, ${clase})`,
        `1) POST ${BASE}/upload/v1beta/files  (resumable start, ${tam} bytes) -> upload, finalize`,
        `2) GET  ${BASE}/v1beta/files/<id> hasta state=ACTIVE`,
        `3) POST ${BASE}/v1beta/models/${op.modelo}:generateContent con:`,
        JSON.stringify(peticion, null, 2),
        `4) DELETE ${BASE}/v1beta/files/<id>`,
      ].join('\n'),
    };
  }

  const clave = leerClave();
  if (!clave) throw new ErrorUso(SIN_CLAVE);

  let remoto = null;
  // Ctrl+C o cierre ordenado: borra el remoto antes de salir. (Si se mata el proceso a la fuerza no da
  // tiempo; ese resto lo borra limpiarHuerfanos en la siguiente revision.)
  const SENALES = ['SIGINT', 'SIGTERM', 'SIGBREAK', 'SIGHUP'];
  const alInterrumpir = async () => {
    console.error('Revision cancelada.');
    if (remoto) await borrarRemoto(remoto.name, clave);
    process.exit(130);
  };
  for (const s of SENALES) process.once(s, alInterrumpir);
  try {
    await limpiarHuerfanos(clave);
    const peso = tam < 1048576 ? `${Math.ceil(tam / 1024)} KB` : `${(tam / 1048576).toFixed(1)} MB`;
    console.error(`Subiendo ${path.basename(fichero)} (${peso}) a Gemini...`);
    remoto = await subir(fichero, mime, clave);
    console.error(`Procesando en Gemini (${remoto.name})...`);
    remoto = await esperarActivo(remoto, clave);
    console.error(`Analizando con ${op.modelo}...`);
    const peticion = construirPeticion({ fileUri: remoto.uri, mime, clase, instrucciones: op.instrucciones, fps: op.fps, resolucion: op.resolucion });
    const res = await llamar(`${BASE}/v1beta/models/${encodeURIComponent(op.modelo)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(peticion),
    }, clave, { tiempoMs: TIEMPO_ANALISIS_MS });
    const json = await res.json();
    const { texto, fin } = extraerTexto(json);
    return { texto: cabecera(op, mime, json.usageMetadata, fin) + texto + '\n' };
  } finally {
    if (remoto) {
      const borrado = await borrarRemoto(remoto.name, clave);
      if (borrado) console.error('Fichero remoto borrado de Gemini.');
    }
    for (const s of SENALES) process.removeListener(s, alInterrumpir);
  }
}

async function main() {
  let op;
  try {
    op = parsearArgs(process.argv.slice(2));
    if (op.ayuda) { console.log(AYUDA); return; }
    const { texto } = await revisar(op);
    if (op.salida) {
      const destino = path.resolve(op.salida);
      fs.mkdirSync(path.dirname(destino), { recursive: true });
      fs.writeFileSync(destino, texto, 'utf8');
      console.error(`Revision guardada en ${destino}`);
    }
    console.log(texto);
  } catch (e) {
    console.error(e instanceof ErrorUso ? e.message : `Error: ${e.message}`);
    process.exitCode = e instanceof ErrorUso ? 2 : 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  main();
}
