#!/usr/bin/env node
// video: herramienta de ECV (Everything for Claude Videos). Lo que en los proyectos de video se repetia a mano con ffmpeg y ElevenLabs:
// ficha de un fichero, sacar otro formato, guias de zonas seguras, mezcla con ducking, volumen de redes, subtitulos
// (de palabras a SRT y quemados sin caja), cambiar el audio sin volver a renderizar, voz de ElevenLabs y la entrega final.
// Sin dependencias: Node >= 20. ffmpeg y ffprobe del PATH (FFMPEG / FFPROBE los cambian).

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const FFPROBE = process.env.FFPROBE || path.join(path.dirname(FFMPEG), path.basename(FFMPEG).replace(/ffmpeg/i, 'ffprobe'));
const FUENTE = process.env.VIDEO_FUENTE || (process.env.WINDIR ? path.join(process.env.WINDIR, 'Fonts', 'arialbd.ttf') : ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/TTF/DejaVuSans-Bold.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/Library/Fonts/Arial Bold.ttf'].find((f) => fs.existsSync(f)) || 'DejaVuSans-Bold.ttf');
const CONFIG = process.env.VIDEO_CONFIG || path.join(os.homedir(), '.config', 'ecv');

export class ErrorUso extends Error {}

const AYUDA = `video: hacer videos (ECV). Todo con ffmpeg salvo "voz" (ElevenLabs).

  video info <fichero> [--para 9:16|16:9|1:1|4:5]
      Duracion, tamano, fps, codecs, volumen (LUFS) y pico. Con --para, que le falta para entregarlo en ese formato.
  video formato <entrada> --aspecto 9:16|16:9|1:1|4:5 [--modo recortar|fondo|barras] [--ancho PX] [--x 0..1] --salida <f.mp4>
      Otro formato: recortar (centrado, --x mueve el corte), fondo (el mismo video desenfocado detras) o barras negras.
  video zonas <video|imagen> [--red general|reels|tiktok|shorts] [--en S] --salida <f.png>
      Un fotograma con las zonas que tapa la interfaz de cada red (9:16). Para revisar textos y subtitulos.
  video mezclar --voz <f> [--voz-en S] [--musica <f>] [--efecto <f>@<s>|<f>@^<s> ...] [--musica-db -20] [--ducking 0..1] [--ataque 20] [--suelta 400] [--lufs -14]
                [--video <f>] --salida <f.wav|.m4a|.mp4>
      Voz + musica que baja sola cuando hay voz (ducking) + efectos en su segundo, al volumen de redes. Con @^ cae
      en ese segundo el golpe del efecto (su pico), no su inicio. --voz-en: la voz empieza en ese segundo del video.
  video volumen <entrada> [--lufs -14] [--pico -1.5] --salida <f>
      Deja el audio al volumen pedido en dos pasadas (loudnorm). En un video copia la imagen tal cual.
  video srt <palabras.json> [--palabras 4] [--max-car 32] --salida <f.srt>
      Subtitulos por grupos de palabras desde marcas de tiempo (las de "video voz --marcas", ElevenLabs o
      [{"texto","inicio","fin"}]).
  video subtitulos <video> <f.srt|f.ass> [--tamano 0.045] [--alto 0.76] [--color FFFFFF] --salida <f.mp4>
      Quema los subtitulos sin caja: blanco, contorno negro y sombra suave, a la altura pedida (fraccion del alto).
  video cambiar-audio <video> <audio> [--desde S] --salida <f.mp4>
      Pone otro audio sin tocar la imagen (no recodifica el video). Para cambiar la voz sin volver a renderizar.
  video voz "<texto>"|@<fichero.txt> --voz <id> [--modelo id] [--estabilidad 0..1] [--parecido 0..1] [--estilo 0..1]
            [--velocidad 0.7..1.2] [--marcas <palabras.json>] [--clave <fichero.env>] --salida <f.mp3>
      Locucion con ElevenLabs. Con --marcas guarda el tiempo de cada palabra (para "video srt").
  video efecto "<descripcion en ingles>" [--segundos 2] --salida <f.mp3>
      Efecto de sonido con ElevenLabs (sound-generation). Gasta saldo.
  video saldo [--texto "<guion>"|@<f.txt>]
      Saldo de ElevenLabs y, con --texto, si llega para esa locucion. Miralo ANTES de escribir el guion final.
  video unir <tramo1> <tramo2> [...] --salida <f.mp4>
      Une tramos recomprimiendo (nunca concat -c copy) y avisa si queda imagen congelada.
  video revisar <video> [--congelado 3] [--destello 25]
      Lo tecnico sin IA: destellos de un fotograma, negros, imagen congelada y volumen.
  video fondo --nombre <n> [--carpeta <dir>] -- <programa> [args...]   |   video fondo --ver <n>
      Lanza un render largo desacoplado (sobrevive a la sesion), con TEMP propio, log y estado.
  video entregar <entrada> [--para 9:16|16:9|1:1|4:5] [--max-s N] [--lufs -14] --salida <f.mp4>
      Version final para subir: H.264 + AAC, yuv420p, faststart, volumen de redes. Avisa de lo que no cumpla.
  video tiempos <palabras.json> <voz.wav|mp3> [--claves "Luna,Tierra,dia#2" | --guion <f.txt con *claves*>] --salida <tiempos.json>
      Corrige los arranques de palabra contra el audio real (el alineador los adelanta a la pausa) y saca el tiempo de
      cada palabra clave. De ahi cuelga la imagen: la llegada de cada elemento, 3 fotogramas antes de su clave.
  video timing <video> --tiempos <tiempos.json> [--zona Palabra=x,y,ancho,alto ...] [--voz-en S] [--tramo S]
               [--pronto 0.1] [--tarde 1f] [--json <f>]
      Mide en el render si cada clave tiene su golpe: en la pantalla entera (frente al azar) y, con --zona, cuando
      llega el elemento a su sitio (bien de 0,1 s antes a 1 fotograma despues de la palabra). Sale con 1 si falla.
  video sfx <whoosh|swish|succion|riser|bajada|pop|tick|golpe|dron> [--dur S] [--pico 0..1] [--db -1] --salida <f.wav>
      Efecto sintetizado con ffmpeg: gratis, sin licencia y siempre igual. Dice en que segundo cae su golpe.
  video cortes <video> [--fps 24] [--palabras <palabras.json>] [--contra <ref.json>] [--json <f>]
      Tempo de montaje: cortes, duracion de plano, cambios dentro del plano, tiempo quieto; con --palabras, si los
      cortes caen en el arranque de una palabra; con --contra (el --json de una referencia), si vamos mas lentos.`;

// ---------- utilidades ----------

export function opciones(argv, conValor, repetibles = []) {
  const op = {};
  const sueltos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--') && a.length > 2) {
      const nombre = a.slice(2);
      if (!conValor.includes(nombre) && !repetibles.includes(nombre)) throw new ErrorUso(`Opcion desconocida: ${a}`);
      const v = argv[++i];
      if (v === undefined) throw new ErrorUso(`Falta el valor de ${a}`);
      if (repetibles.includes(nombre)) (op[nombre] ??= []).push(v);
      else op[nombre] = v;
    } else sueltos.push(a);
  }
  return { op, sueltos };
}

export function numero(v, nombre, porDefecto, { min = -Infinity, max = Infinity } = {}) {
  if (v === undefined) return porDefecto;
  const n = Number(String(v).replace(',', '.'));
  if (!Number.isFinite(n) || n < min || n > max) throw new ErrorUso(`${nombre} tiene que ser un numero entre ${min} y ${max}`);
  return n;
}

function existe(f, que = 'el fichero') {
  if (!f) throw new ErrorUso(`Falta ${que}`);
  if (!fs.existsSync(f)) throw new ErrorUso(`No existe: ${f}`);
  return f;
}

function salidaDe(op, uso) {
  if (!op.salida) throw new ErrorUso(`Falta --salida. Uso: ${uso}`);
  fs.mkdirSync(path.dirname(path.resolve(op.salida)), { recursive: true });
  return op.salida;
}

// Lanza ffmpeg/ffprobe; si no arranca (no esta, ruta mala) o falla, lanza: nunca un "todo bien" sin haber mirado.
function correr(bin, args, que, { cwd, buffer = 64 } = {}) {
  const r = spawnSync(bin, args, { encoding: 'utf8', maxBuffer: buffer * 1048576, cwd });
  if (r.error) throw new Error(`No se pudo ejecutar ${bin} (${que}): ${r.error.message}`);
  if (r.status !== 0) throw new Error(`${path.basename(bin)} fallo (${que}): ${(r.stderr || '').trim().slice(-900)}`);
  return r;
}

function ffmpeg(args, que, opciones) {
  return correr(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...args], que, opciones);
}

export const ASPECTOS = { '9:16': [9, 16], '16:9': [16, 9], '1:1': [1, 1], '4:5': [4, 5] };
// Tamano de entrega de cada formato (el estandar de las redes).
export const TAMANOS = { '9:16': [1080, 1920], '16:9': [1920, 1080], '1:1': [1080, 1080], '4:5': [1080, 1350] };

function aspecto(v) {
  if (!ASPECTOS[v]) throw new ErrorUso(`Formato no valido: ${v}. Usa 9:16, 16:9, 1:1 o 4:5`);
  return v;
}

// ---------- info ----------

export function sondear(fichero) {
  const r = correr(FFPROBE, ['-v', 'error', '-show_entries',
    'format=duration,size,bit_rate:stream=index,codec_type,codec_name,width,height,r_frame_rate,duration,pix_fmt,sample_rate,channels,profile:stream_tags=rotate:stream_side_data=rotation',
    '-of', 'json', fichero], `leer ${fichero}`, { buffer: 16 });
  const j = JSON.parse(r.stdout);
  const v = (j.streams || []).find((s) => s.codec_type === 'video');
  const a = (j.streams || []).find((s) => s.codec_type === 'audio');
  const [n, d] = String(v?.r_frame_rate ?? '0/1').split('/').map(Number);
  const giro = Math.abs(Number(v?.tags?.rotate ?? v?.side_data_list?.[0]?.rotation ?? 0)) % 180 === 90;
  return {
    duracion: Number(j.format?.duration) || 0,
    bytes: Number(j.format?.size) || 0,
    video: v ? {
      codec: v.codec_name, perfil: v.profile, ancho: giro ? v.height : v.width, alto: giro ? v.width : v.height,
      fps: d ? +(n / d).toFixed(3) : 0, pixeles: v.pix_fmt, duracion: Number(v.duration) || Number(j.format?.duration) || 0,
    } : null,
    audio: a ? { codec: a.codec_name, hz: Number(a.sample_rate) || 0, canales: a.channels } : null,
  };
}

export function medirVolumen(fichero) {
  const r = correr(FFMPEG, ['-hide_banner', '-nostats', '-i', fichero, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], 'medir volumen');
  const resumen = (r.stderr || '').slice((r.stderr || '').lastIndexOf('Summary:'));
  const valor = (re) => { const m = resumen.match(re); return m ? Number(m[1]) : null; };
  const medida = { lufs: valor(/I:\s+(-?[\d.]+) LUFS/), pico: valor(/Peak:\s+(-?[\d.]+) dBFS/) };
  if (medida.lufs === null) throw new Error(`No se pudo medir el volumen de ${fichero} (ebur128 no dio resumen)`);
  return medida;
}

/** Lo que le falta a un fichero para entregarlo en un formato (lista de avisos; vacia = listo). */
export function revisarEntrega(ficha, { para, maxS, lufs, volumen } = {}) {
  const avisos = [];
  const v = ficha.video;
  if (!v) avisos.push('No tiene imagen.');
  else {
    if (v.codec !== 'h264') avisos.push(`Codec de video ${v.codec}: las redes quieren H.264 ("video entregar").`);
    if (v.pixeles && v.pixeles !== 'yuv420p') avisos.push(`Pixeles ${v.pixeles}: usa yuv420p o algunos moviles lo ven negro.`);
    if (v.fps > 60.5) avisos.push(`${v.fps} fps: las redes lo bajan a 30 o 60.`);
    if (para) {
      const [w, h] = TAMANOS[para];
      if (v.ancho * h !== v.alto * w) avisos.push(`Es ${v.ancho}x${v.alto}, no ${para}: "video formato --aspecto ${para}".`);
      else if (v.ancho < w) avisos.push(`Es ${v.ancho}x${v.alto}: para ${para} entrega ${w}x${h}.`);
    }
  }
  if (!ficha.audio) avisos.push('No tiene audio (si es a proposito, ignoralo).');
  else if (ficha.audio.codec !== 'aac') avisos.push(`Audio ${ficha.audio.codec}: las redes quieren AAC.`);
  if (maxS && ficha.duracion > maxS + 0.05) avisos.push(`Dura ${ficha.duracion.toFixed(1)} s: el tope es ${maxS} s.`);
  if (volumen?.lufs != null) {
    const objetivo = lufs ?? -14;
    if (Math.abs(volumen.lufs - objetivo) > 1.5) avisos.push(`Volumen ${volumen.lufs} LUFS (objetivo ${objetivo}): "video volumen".`);
    if (volumen.pico != null && volumen.pico > -1) avisos.push(`Pico real ${volumen.pico} dBTP: por encima de -1 satura al recomprimir.`);
  }
  return avisos;
}

function info(argv) {
  const { op, sueltos } = opciones(argv, ['para']);
  const f = existe(sueltos[0], 'el fichero (video info <fichero>)');
  const para = op.para ? aspecto(op.para) : undefined;
  const ficha = sondear(f);
  const vol = ficha.audio ? medirVolumen(f) : null;
  const v = ficha.video;
  console.log(`Ficha de ${path.basename(f)}`);
  console.log(`- Duracion: ${ficha.duracion.toFixed(2)} s | ${(ficha.bytes / 1048576).toFixed(1)} MB`);
  if (v) console.log(`- Imagen: ${v.ancho}x${v.alto} (${formatoDe(v.ancho, v.alto)}), ${v.fps} fps, ${v.codec}${v.perfil ? ` ${v.perfil}` : ''}, ${v.pixeles}`);
  if (ficha.audio) console.log(`- Audio: ${ficha.audio.codec}, ${ficha.audio.hz} Hz, ${ficha.audio.canales} canal(es); ${vol?.lufs ?? 'sin dato'} LUFS, pico ${vol?.pico ?? 'sin dato'} dBTP`);
  const avisos = revisarEntrega(ficha, { para, volumen: vol });
  for (const a of avisos) console.log(`! ${a}`);
  if (para && !avisos.length) console.log(`Listo para ${para}.`);
}

export function formatoDe(w, h) {
  for (const [k, [a, b]] of Object.entries(ASPECTOS)) if (Math.abs(w / h - a / b) < 0.01) return k;
  return `${(w / h).toFixed(3)}:1`;
}

// ---------- formato ----------

/** Filtro de video para pasar a otro formato. */
export function filtroFormato({ aspecto: asp, modo = 'recortar', ancho, x = 0.5 }) {
  const [a, b] = ASPECTOS[asp];
  const W = ancho ?? TAMANOS[asp][0];
  const H = Math.round((W * b) / a / 2) * 2;
  if (modo === 'recortar') {
    // Corta al aspecto (centrado; x mueve el corte en horizontal) y escala.
    return `crop='min(iw,ih*${a}/${b})':'min(ih,iw*${b}/${a})':'(iw-min(iw,ih*${a}/${b}))*${x}':'(ih-min(ih,iw*${b}/${a}))/2',scale=${W}:${H},setsar=1`;
  }
  if (modo === 'barras') return `scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W}:${H}:(ow-iw)/2:(oh-ih)/2:black,setsar=1`;
  if (modo === 'fondo') {
    return `split[a][b];[a]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},gblur=sigma=40,eq=brightness=-0.08[fondo];` +
      `[b]scale=${W}:${H}:force_original_aspect_ratio=decrease[frente];[fondo][frente]overlay=(W-w)/2:(H-h)/2,setsar=1`;
  }
  throw new ErrorUso(`Modo no valido: ${modo} (recortar, fondo o barras)`);
}

function formato(argv) {
  const uso = 'video formato <entrada> --aspecto 9:16 [--modo recortar|fondo|barras] --salida <f.mp4>';
  const { op, sueltos } = opciones(argv, ['aspecto', 'modo', 'ancho', 'x', 'salida']);
  const f = existe(sueltos[0], `la entrada. Uso: ${uso}`);
  if (!op.aspecto) throw new ErrorUso(`Falta --aspecto. Uso: ${uso}`);
  const filtro = filtroFormato({
    aspecto: aspecto(op.aspecto), modo: op.modo ?? 'recortar',
    ancho: op.ancho === undefined ? undefined : numero(op.ancho, '--ancho', undefined, { min: 64, max: 4320 }),
    x: numero(op.x, '--x', 0.5, { min: 0, max: 1 }),
  });
  const s = salidaDe(op, uso);
  ffmpeg(['-i', f, '-filter_complex', `[0:v]${filtro}[v]`, '-map', '[v]', '-map', '0:a?', ...CODIFICAR_VIDEO, '-c:a', 'copy', s], 'formato');
  console.log(`Hecho: ${s} (${op.aspecto}, ${op.modo ?? 'recortar'}).`);
}

const CODIFICAR_VIDEO = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];

// ---------- zonas seguras ----------

// Lo que tapa la interfaz de cada red en 9:16, en fraccion del alto (arriba, abajo) y del ancho (izquierda, derecha).
// Redondeado hacia lo seguro. "general" es la que usamos (2026-11): franja de arriba hasta y~269 de 1920 y el 23 % de
// abajo libre (desde y~1470), que tapan la descripcion y los botones; subtitulos justo encima (1330-1470).
export const ZONAS = {
  general: { arriba: 0.14, abajo: 0.23, izquierda: 0.04, derecha: 0.14 },
  reels: { arriba: 0.11, abajo: 0.2, izquierda: 0.04, derecha: 0.14 },
  tiktok: { arriba: 0.08, abajo: 0.2, izquierda: 0.04, derecha: 0.14 },
  shorts: { arriba: 0.08, abajo: 0.2, izquierda: 0.04, derecha: 0.13 },
};

export function filtroZonas(z) {
  const caja = (x, y, w, h) => `drawbox=x=${x}:y=${y}:w=${w}:h=${h}:color=red@0.35:t=fill`;
  return [
    caja(0, 0, 'iw', `ih*${z.arriba}`),
    caja(0, `ih*${1 - z.abajo}`, 'iw', `ih*${z.abajo}`),
    caja(0, 0, `iw*${z.izquierda}`, 'ih'),
    caja(`iw*${1 - z.derecha}`, 0, `iw*${z.derecha}`, 'ih'),
    `drawbox=x=iw*${z.izquierda}:y=ih*${z.arriba}:w=iw*${(1 - z.izquierda - z.derecha).toFixed(3)}:h=ih*${(1 - z.arriba - z.abajo).toFixed(3)}:color=lime@0.9:t=4`,
  ].join(',');
}

function zonas(argv) {
  const uso = 'video zonas <video|imagen> [--red general|reels|tiktok|shorts] [--en S] --salida <f.png>';
  const { op, sueltos } = opciones(argv, ['red', 'en', 'salida']);
  const f = existe(sueltos[0], `el video o la imagen. Uso: ${uso}`);
  const red = op.red ?? 'general';
  if (!ZONAS[red]) throw new ErrorUso(`Red no valida: ${red} (general, reels, tiktok o shorts)`);
  const s = salidaDe(op, uso);
  const en = numero(op.en, '--en', 0, { min: 0 });
  ffmpeg([...(en ? ['-ss', String(en)] : []), '-i', f, '-vf', filtroZonas(ZONAS[red]), '-frames:v', '1', s], 'zonas');
  console.log(`Guias: ${s} (${red}). Lo importante (texto, subtitulos, caras) dentro del recuadro verde; lo rojo lo tapa la interfaz. Miralo con Read.`);
}

// ---------- mezcla y volumen ----------

/**
 * El grafo de la mezcla: voz al frente, musica con ducking, efectos en su segundo, todo junto.
 * Con duracion (la del video), la voz se rellena de silencio hasta ahi: si no, la mezcla acaba con la voz.
 * Sin anullsink para ramas que sobran (con amix y apad se colgaba): la llave solo se separa si hay ducking.
 */
export function grafoMezcla({ musica = false, efectos = [], musicaDb = -20, ducking = 0.6, ataque = 20, suelta = 400, duracion, vozEn = 0 }) {
  const partes = [];
  const relleno = duracion ? `,apad=whole_dur=${duracion.toFixed(3)}` : '';
  const conLlave = musica && ducking > 0;
  // Entrada 0: voz. 1: musica (si hay, en bucle). Luego los efectos.
  const retraso = vozEn > 0 ? `,adelay=${Math.round(vozEn * 1000)}|${Math.round(vozEn * 1000)}` : '';
  partes.push(`[0:a]aformat=sample_rates=48000:channel_layouts=stereo${retraso}${relleno}${conLlave ? ',asplit=2[voz][llave]' : '[voz]'}`);
  const fuentes = ['[voz]'];
  let i = 1;
  if (musica) {
    partes.push(`[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${musicaDb}dB[mus]`);
    if (conLlave) {
      // Con ducking 0,6 la musica baja ~10 dB bajo la voz (ratio 8). Si bombea, ataque ~160 y suelta ~900.
      const ratio = (2 + ducking * 10).toFixed(1);
      partes.push(`[mus][llave]sidechaincompress=threshold=0.015:ratio=${ratio}:attack=${ataque}:release=${suelta}:makeup=1[musd]`);
      fuentes.push('[musd]');
    } else fuentes.push('[mus]');
    i = 2;
  }
  efectos.forEach((e, k) => {
    const ms = Math.round(e.en * 1000);
    partes.push(`[${i + k}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${e.db ?? 0}dB,afade=t=in:d=0.005,adelay=${ms}|${ms}[ef${k}]`);
    fuentes.push(`[ef${k}]`);
  });
  partes.push(fuentes.length === 1 ? '[voz]anull[mezcla]' : `${fuentes.join('')}amix=inputs=${fuentes.length}:duration=first:dropout_transition=0:normalize=0[mezcla]`);
  return partes.join(';');
}

export function leerEfecto(txt) {
  const m = /^(.+?)@(\^?)(-?[\d.,]+)(?:@(-?[\d.,]+)dB)?$/i.exec(txt);
  if (!m) throw new ErrorUso(`Efecto mal escrito: ${txt} (fichero@segundo, fichero@^segundo para que caiga su golpe, o ...@-6dB)`);
  const fichero = existe(m[1], `el efecto ${m[1]}`);
  const en = numero(m[3], 'el segundo del efecto', 0, { min: 0 });
  const db = m[4] === undefined ? 0 : numero(m[4], 'los dB del efecto', 0);
  if (!m[2]) return { fichero, en, db };
  // ^: el golpe del efecto (su muestra mas fuerte) cae en ese segundo, no el inicio del fichero
  const pico = picoDe(fichero);
  return { fichero, en: Math.max(0, +(en - pico).toFixed(3)), db, pico };
}

/** Segundo del golpe de un efecto: la muestra de mayor valor absoluto. */
export function picoDe(f) {
  const m = leerPcm(f, 48000);
  let k = 0; let max = -1;
  for (let i = 0; i < m.length; i++) { const v = Math.abs(m[i]); if (v > max) { max = v; k = i; } }
  return k / 48000;
}

/** Normaliza en dos pasadas: mide con loudnorm y aplica con los valores medidos (lineal, sin bombeo). */
export function filtroLoudnorm(medida, lufs = -14, pico = -1.5) {
  const base = `loudnorm=I=${lufs}:TP=${pico}:LRA=11`;
  if (!medida) return base;
  return `${base}:measured_I=${medida.input_i}:measured_TP=${medida.input_tp}:measured_LRA=${medida.input_lra}:measured_thresh=${medida.input_thresh}:offset=${medida.target_offset}:linear=true`;
}

export function leerLoudnorm(stderr) {
  const m = stderr.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch { return null; }
}

function medirLoudnorm(entradas, grafo, lufs, pico) {
  const r = correr(FFMPEG, ['-hide_banner', '-nostats', ...entradas, '-filter_complex', `${grafo};[mezcla]${filtroLoudnorm(null, lufs, pico)}:print_format=json[m]`, '-map', '[m]', '-f', 'null', '-'], 'medir volumen');
  const m = leerLoudnorm(r.stderr);
  if (!m) throw new Error('No se pudo medir el volumen (loudnorm no devolvio la medida)');
  return m;
}

function audioSalida(s) {
  const ext = path.extname(s).toLowerCase();
  if (ext === '.wav') return ['-c:a', 'pcm_s16le', '-ar', '48000'];
  if (ext === '.mp3') return ['-c:a', 'libmp3lame', '-b:a', '256k', '-ar', '48000'];
  return ['-c:a', 'aac', '-b:a', '192k', '-ar', '48000'];
}

function mezclar(argv) {
  const uso = 'video mezclar --voz <f> [--musica <f>] [--efecto <f>@<s>] [--video <f>] --salida <f>';
  const { op } = opciones(argv, ['voz', 'voz-en', 'musica', 'musica-db', 'ducking', 'ataque', 'suelta', 'lufs', 'pico', 'video', 'salida'], ['efecto']);
  const voz = existe(op.voz, `--voz. Uso: ${uso}`);
  const musica = op.musica ? existe(op.musica, '--musica') : null;
  const efectos = (op.efecto ?? []).map(leerEfecto);
  const lufs = numero(op.lufs, '--lufs', -14, { min: -30, max: -6 });
  const pico = numero(op.pico, '--pico', -1.5, { min: -6, max: 0 });
  const v = op.video ? existe(op.video, '--video') : null;
  const duracion = v ? sondear(v).duracion : undefined;
  const grafo = grafoMezcla({ musica: !!musica, efectos, duracion, vozEn: numero(op['voz-en'], '--voz-en', 0, { min: 0, max: 36000 }), musicaDb: numero(op['musica-db'], '--musica-db', -20, { min: -60, max: 6 }), ducking: numero(op.ducking, '--ducking', 0.6, { min: 0, max: 1 }),
    ataque: numero(op.ataque, '--ataque', 20, { min: 1, max: 2000 }), suelta: numero(op.suelta, '--suelta', 400, { min: 10, max: 9000 }) });
  const entradas = ['-i', voz, ...(musica ? ['-stream_loop', '-1', '-i', musica] : []), ...efectos.flatMap((e) => ['-i', e.fichero])];
  const medida = medirLoudnorm(entradas, grafo, lufs, pico);
  // loudnorm se come el final: se rellena y se corta a lo que dura el video.
  const cola = duracion ? `,apad,atrim=0:${duracion.toFixed(3)}` : '';
  const final = `${grafo};[mezcla]${filtroLoudnorm(medida, lufs, pico)},aresample=48000${cola}[a]`;
  const s = salidaDe(op, uso);
  if (v) {
    ffmpeg([...entradas, '-i', v, '-filter_complex', final, '-map', `${entradas.filter((x) => x === '-i').length}:v`, '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', s], 'mezclar');
  } else ffmpeg([...entradas, '-filter_complex', final, '-map', '[a]', ...audioSalida(s), s], 'mezclar');
  const vol = medirVolumen(s);
  console.log(`Mezcla: ${s} (${vol.lufs} LUFS, pico ${vol.pico} dBTP${musica ? ', musica con ducking' : ''}${efectos.length ? `, ${efectos.length} efecto(s)` : ''}).`);
}

function volumen(argv) {
  const uso = 'video volumen <entrada> [--lufs -14] [--pico -1.5] --salida <f>';
  const { op, sueltos } = opciones(argv, ['lufs', 'pico', 'salida']);
  const f = existe(sueltos[0], `la entrada. Uso: ${uso}`);
  const lufs = numero(op.lufs, '--lufs', -14, { min: -30, max: -6 });
  const pico = numero(op.pico, '--pico', -1.5, { min: -6, max: 0 });
  const s = salidaDe(op, uso);
  const grafo = '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[mezcla]';
  const medida = medirLoudnorm(['-i', f], grafo, lufs, pico);
  const final = `${grafo};[mezcla]${filtroLoudnorm(medida, lufs, pico)},aresample=48000[a]`;
  const tieneVideo = !!sondear(f).video && /\.(mp4|mov|mkv|webm)$/i.test(s);
  if (tieneVideo) ffmpeg(['-i', f, '-filter_complex', final, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', s], 'volumen');
  else ffmpeg(['-i', f, '-filter_complex', final, '-map', '[a]', ...audioSalida(s), s], 'volumen');
  const vol = medirVolumen(s);
  console.log(`Volumen: ${s} (${vol.lufs} LUFS, pico ${vol.pico} dBTP; antes ${medida.input_i} LUFS).`);
}

// ---------- subtitulos ----------

/** Palabras con tiempo desde cualquiera de los formatos que conocemos. */
export function leerPalabras(json) {
  if (Array.isArray(json)) {
    return json.map((p) => ({ texto: String(p.texto ?? p.text ?? p.word ?? '').trim(), inicio: Number(p.inicio ?? p.start), fin: Number(p.fin ?? p.end) }))
      .filter((p) => p.texto && Number.isFinite(p.inicio) && Number.isFinite(p.fin));
  }
  // ElevenLabs with-timestamps: alignment por caracteres.
  const al = json?.alignment ?? json?.normalized_alignment ?? json;
  const car = al?.characters;
  if (Array.isArray(car)) {
    const ini = al.character_start_times_seconds;
    const fin = al.character_end_times_seconds;
    const palabras = [];
    let actual = null;
    car.forEach((c, i) => {
      if (/\s/.test(c)) { if (actual) palabras.push(actual); actual = null; return; }
      if (!actual) actual = { texto: '', inicio: ini[i], fin: fin[i] };
      actual.texto += c;
      actual.fin = fin[i];
    });
    if (actual) palabras.push(actual);
    return palabras;
  }
  if (Array.isArray(json?.words)) return leerPalabras(json.words.filter((w) => w.type === undefined || w.type === 'word'));
  throw new ErrorUso('No reconozco el formato de las marcas: [{texto,inicio,fin}], alignment de ElevenLabs o {words:[...]}');
}

const PUNTO = /[.!?…:;]$/;
/** Agrupa palabras en bloques cortos: corta al llegar al tope, en un punto o en una pausa larga. */
export function agrupar(palabras, { porBloque = 4, maxCar = 32, pausa = 0.6 } = {}) {
  const bloques = [];
  let b = null;
  palabras.forEach((p, i) => {
    if (!b) b = { texto: p.texto, inicio: p.inicio, fin: p.fin, n: 1 };
    else { b.texto += ` ${p.texto}`; b.fin = p.fin; b.n++; }
    const sig = palabras[i + 1];
    const corta = !sig || b.n >= porBloque || PUNTO.test(p.texto) || (sig && sig.inicio - p.fin > pausa) ||
      (sig && (b.texto.length + 1 + sig.texto.length) > maxCar);
    if (corta) { bloques.push({ texto: b.texto, inicio: b.inicio, fin: b.fin }); b = null; }
  });
  // Sin huecos de un parpadeo entre bloques seguidos (< 0,25 s): el anterior aguanta hasta el siguiente.
  for (let i = 0; i < bloques.length - 1; i++) if (bloques[i + 1].inicio - bloques[i].fin < 0.25) bloques[i].fin = bloques[i + 1].inicio;
  return bloques;
}

const t2 = (n) => String(n).padStart(2, '0');
export function tiempoSrt(s) {
  const ms = Math.max(0, Math.round(s * 1000));
  return `${t2(Math.floor(ms / 3600000))}:${t2(Math.floor(ms / 60000) % 60)}:${t2(Math.floor(ms / 1000) % 60)},${String(ms % 1000).padStart(3, '0')}`;
}
export const aSrt = (bloques) => bloques.map((b, i) => `${i + 1}\n${tiempoSrt(b.inicio)} --> ${tiempoSrt(b.fin)}\n${b.texto}\n`).join('\n');

function srt(argv) {
  const uso = 'video srt <palabras.json> [--palabras 4] [--max-car 32] --salida <f.srt>';
  const { op, sueltos } = opciones(argv, ['palabras', 'max-car', 'pausa', 'salida']);
  const f = existe(sueltos[0], `las marcas. Uso: ${uso}`);
  const palabras = leerPalabras(JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '')));
  if (!palabras.length) throw new ErrorUso('No hay palabras con tiempo en ese fichero');
  const bloques = agrupar(palabras, {
    porBloque: numero(op.palabras, '--palabras', 4, { min: 1, max: 12 }),
    maxCar: numero(op['max-car'], '--max-car', 32, { min: 8, max: 80 }),
    pausa: numero(op.pausa, '--pausa', 0.6, { min: 0.1, max: 5 }),
  });
  const s = salidaDe(op, uso);
  fs.writeFileSync(s, aSrt(bloques), 'utf8');
  console.log(`Subtitulos: ${s} (${bloques.length} bloques de ${palabras.length} palabras).`);
}

/** Lee un .srt a bloques {texto, inicio, fin}. */
export function leerSrt(txt) {
  const seg = (h, m, s, ms) => Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000;
  return txt.replace(/^﻿/, '').replace(/\r/g, '').split(/\n\s*\n/).map((b) => {
    const m = /(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)[^\n]*\n([\s\S]*)/.exec(b);
    return m && { inicio: seg(m[1], m[2], m[3], m[4]), fin: seg(m[5], m[6], m[7], m[8]), texto: m[9].trim() };
  }).filter((b) => b && b.texto);
}

const tAss = (s) => { const cs = Math.max(0, Math.round(s * 100)); return `${Math.floor(cs / 360000)}:${t2(Math.floor(cs / 6000) % 60)}:${t2(Math.floor(cs / 100) % 60)}.${t2(cs % 100)}`; };

/**
 * Guion ASS a la resolucion del video (PlayRes = ancho x alto: asi los px son px del video; con un .srt, libass mide
 * en 384x288 y el tamano y el margen salen fuera). Sin caja: texto, contorno fino y sombra suave.
 * altura = donde queda el borde de abajo del texto, en fraccion del alto.
 */
export function aAss(bloques, { ancho, alto, tamano = 0.045, altura = 0.76, color = 'FFFFFF', fuente = 'Arial' }) {
  const px = Math.round(alto * tamano);
  const margenV = Math.max(0, Math.round(alto * (1 - altura)));
  const bgr = color.replace(/^#/, '').match(/../g).reverse().join('').toUpperCase();
  const lado = Math.round(ancho * 0.14); // dentro de la zona segura (a la derecha van los botones)
  const limpio = (t) => t.replace(/[{}]/g, '').replace(/\n/g, '\\N');
  return [
    '[Script Info]', 'ScriptType: v4.00+', `PlayResX: ${ancho}`, `PlayResY: ${alto}`, 'WrapStyle: 0', 'ScaledBorderAndShadow: yes', '',
    '[V4+ Styles]',
    'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    `Style: Base,${fuente},${px},&H00${bgr},&H00${bgr},&H00000000,&H96000000,-1,0,0,0,100,100,0,0,1,${Math.max(2, Math.round(px / 16))},${Math.max(1, Math.round(px / 24))},2,${lado},${lado},${margenV},1`,
    '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
    ...bloques.map((b) => `Dialogue: 0,${tAss(b.inicio)},${tAss(b.fin)},Base,,0,0,0,,${limpio(b.texto)}`), '',
  ].join('\n');
}

function subtitulos(argv) {
  const uso = 'video subtitulos <video> <f.srt|f.ass> [--tamano 0.045] [--alto 0.76] [--color FFFFFF] --salida <f.mp4>';
  const { op, sueltos } = opciones(argv, ['tamano', 'alto', 'color', 'fuente', 'salida']);
  const v = existe(sueltos[0], `el video. Uso: ${uso}`);
  const sub = existe(sueltos[1], `los subtitulos (.srt o .ass). Uso: ${uso}`);
  const color = op.color ?? 'FFFFFF';
  if (!/^#?[0-9a-f]{6}$/i.test(color)) throw new ErrorUso('--color en hexadecimal: FFFFFF');
  const ficha = sondear(v);
  if (!ficha.video) throw new ErrorUso(`${v} no tiene imagen`);
  const s = salidaDe(op, uso);
  // libass con rutas de Windows: a temporal con un nombre sin espacios ni caracteres raros.
  const tmp = path.join(os.tmpdir(), `video-subs-${process.pid}.ass`);
  if (/\.ass$/i.test(sub)) fs.copyFileSync(sub, tmp);
  else {
    const bloques = leerSrt(fs.readFileSync(sub, 'utf8'));
    if (!bloques.length) throw new ErrorUso(`${sub} no tiene subtitulos validos`);
    fs.writeFileSync(tmp, aAss(bloques, {
      ancho: ficha.video.ancho, alto: ficha.video.alto,
      tamano: numero(op.tamano, '--tamano', 0.045, { min: 0.01, max: 0.2 }),
      altura: numero(op.alto, '--alto', 0.76, { min: 0.1, max: 0.98 }), color, fuente: op.fuente ?? 'Arial',
    }), 'utf8');
  }
  try {
    // Desde la carpeta del .ass y por su nombre a secas: ni dos puntos ni comillas que escapar dentro del filtro.
    ffmpeg(['-i', path.resolve(v), '-vf', `ass=${path.basename(tmp)}`, '-map', '0:v', '-map', '0:a?', ...CODIFICAR_VIDEO, '-c:a', 'copy', path.resolve(s)],
      'subtitulos', { cwd: path.dirname(tmp) });
  } finally { fs.rmSync(tmp, { force: true }); }
  console.log(`Subtitulos quemados: ${s}. Revisa un fotograma con "video zonas" o "ojos hoja".`);
}

// ---------- cambiar audio ----------

function cambiarAudio(argv) {
  const uso = 'video cambiar-audio <video> <audio> [--desde S] --salida <f.mp4>';
  const { op, sueltos } = opciones(argv, ['desde', 'salida']);
  const v = existe(sueltos[0], `el video. Uso: ${uso}`);
  const a = existe(sueltos[1], `el audio. Uso: ${uso}`);
  const desde = numero(op.desde, '--desde', 0, { min: 0 });
  const s = salidaDe(op, uso);
  const dur = sondear(v).duracion;
  // La imagen se copia; el audio se recoloca (desde), se rellena con silencio y se corta a lo que dura el video.
  const ms = Math.round(desde * 1000);
  ffmpeg(['-i', v, '-i', a, '-filter_complex', `[1:a]adelay=${ms}|${ms},apad,atrim=0:${dur.toFixed(3)},aresample=48000[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', s], 'cambiar-audio');
  console.log(`Audio cambiado: ${s} (imagen sin recodificar, ${dur.toFixed(2)} s).`);
}

// ---------- voz (ElevenLabs) ----------

/** Lee una clave de un .env sin sacarla nunca por pantalla. */
export function leerClave(ficheroEnv, nombres = ['ELEVENLABS_API_KEY', 'ELEVEN_API_KEY', 'XI_API_KEY'], { primeroFichero = false } = {}) {
  const delEntorno = () => { for (const n of nombres) if (process.env[n]) return process.env[n]; return null; };
  const delFichero = () => {
    if (!fs.existsSync(ficheroEnv)) return null;
    for (const linea of fs.readFileSync(ficheroEnv, 'utf8').split(/\r?\n/)) {
      const m = /^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*["']?([^"'\r\n]*)["']?\s*$/.exec(linea);
      if (m && nombres.includes(m[1]) && m[2].trim()) return m[2].trim();
    }
    return null;
  };
  // Con --clave manda el fichero pedido; si no, la variable de entorno y luego el .env de siempre.
  return primeroFichero ? (delFichero() ?? delEntorno()) : (delEntorno() ?? delFichero());
}

// Lo que se imprime nunca lleva la clave (ni trozos: se tapa antes de recortar).
let claveCargada = null;
const tapar = (texto) => (claveCargada ? String(texto).split(claveCargada).join('***') : String(texto));

export function cuerpoVoz({ texto, modelo = 'eleven_multilingual_v2', estabilidad = 0.45, parecido = 0.8, estilo = 0.2, velocidad = 1 }) {
  return {
    text: texto, model_id: modelo,
    voice_settings: { stability: estabilidad, similarity_boost: parecido, style: estilo, use_speaker_boost: true, speed: velocidad },
  };
}

async function voz(argv) {
  const uso = 'video voz "<texto>"|@<fichero.txt> --voz <id> --salida <f.mp3> [--marcas <palabras.json>]';
  const { op, sueltos } = opciones(argv, ['voz', 'modelo', 'estabilidad', 'parecido', 'estilo', 'velocidad', 'marcas', 'clave', 'salida']);
  let texto = sueltos.join(' ').trim();
  // "@fichero.txt" solo si existe: un texto que empieza por @ se lee tal cual.
  if (texto.startsWith('@') && fs.existsSync(texto.slice(1))) texto = fs.readFileSync(texto.slice(1), 'utf8').trim();
  if (!texto) throw new ErrorUso(`Falta el texto. Uso: ${uso}`);
  if (texto.length > 5000) throw new ErrorUso(`Texto de ${texto.length} caracteres: maximo 5000 por llamada (partelo).`);
  if (!op.voz || !/^[A-Za-z0-9]{10,40}$/.test(op.voz)) throw new ErrorUso(`Falta --voz con el id de la voz de ElevenLabs. Uso: ${uso}`);
  const s = salidaDe(op, uso);
  const clave = claveEleven(op);
  const cuerpo = cuerpoVoz({
    texto, modelo: op.modelo,
    estabilidad: numero(op.estabilidad, '--estabilidad', 0.45, { min: 0, max: 1 }),
    parecido: numero(op.parecido, '--parecido', 0.8, { min: 0, max: 1 }),
    estilo: numero(op.estilo, '--estilo', 0.2, { min: 0, max: 1 }),
    velocidad: numero(op.velocidad, '--velocidad', 1, { min: 0.7, max: 1.2 }),
  });
  const base = process.env.ELEVENLABS_BASE || 'https://api.elevenlabs.io';
  const url = `${base}/v1/text-to-speech/${op.voz}/with-timestamps?output_format=mp3_44100_192`;
  const r = await fetch(url, { method: 'POST', headers: { 'xi-api-key': clave, 'content-type': 'application/json' }, body: JSON.stringify(cuerpo), signal: AbortSignal.timeout(120000) });
  if (!r.ok) {
    const det = tapar(await r.text()).slice(0, 400);
    const pista = r.status === 401 ? ' (clave no valida)' : r.status === 402 ? ' (plan sin saldo o la voz no se puede usar por API con este plan)' : r.status === 429 ? ' (demasiadas peticiones: espera y repite)' : '';
    throw new Error(`ElevenLabs respondio ${r.status}${pista}: ${det}`);
  }
  const j = await r.json();
  fs.writeFileSync(s, Buffer.from(j.audio_base64, 'base64'));
  if (op.marcas) {
    fs.mkdirSync(path.dirname(path.resolve(op.marcas)), { recursive: true });
    fs.writeFileSync(op.marcas, JSON.stringify(leerPalabras(j), null, 1), 'utf8');
  }
  console.log(`Voz: ${s} (${texto.length} caracteres, ${cuerpo.model_id})${op.marcas ? `; marcas por palabra en ${op.marcas}` : ''}.`);
}

// ---------- entregar ----------

function entregar(argv) {
  const uso = 'video entregar <entrada> [--para 9:16] [--max-s N] [--lufs -14] --salida <f.mp4>';
  const { op, sueltos } = opciones(argv, ['para', 'max-s', 'lufs', 'pico', 'fps', 'salida']);
  const f = existe(sueltos[0], `la entrada. Uso: ${uso}`);
  const para = op.para ? aspecto(op.para) : undefined;
  const lufs = numero(op.lufs, '--lufs', -14, { min: -30, max: -6 });
  const pico = numero(op.pico, '--pico', -1.5, { min: -6, max: 0 });
  const s = salidaDe(op, uso);
  if (path.resolve(s) === path.resolve(f)) throw new ErrorUso('La salida no puede ser la misma que la entrada');
  const ficha = sondear(f);
  if (!ficha.video) throw new ErrorUso(`${f} no tiene imagen`);
  const vf = [];
  if (para) {
    const [w, h] = TAMANOS[para];
    if (ficha.video.ancho * h !== ficha.video.alto * w) throw new ErrorUso(`Es ${ficha.video.ancho}x${ficha.video.alto}, no ${para}: primero "video formato --aspecto ${para}" (decide tu si recortar o fondo).`);
    if (ficha.video.ancho !== w) vf.push(`scale=${w}:${h}:flags=lanczos`);
  }
  const fps = op.fps ? numero(op.fps, '--fps', 30, { min: 12, max: 60 }) : (ficha.video.fps > 60.5 ? 60 : null);
  if (fps) vf.push(`fps=${fps}`);
  const args = ['-i', f];
  let mapaAudio = [];
  if (ficha.audio) {
    const grafo = '[0:a]aformat=sample_rates=48000:channel_layouts=stereo[mezcla]';
    const medida = medirLoudnorm(['-i', f], grafo, lufs, pico);
    // El audio se ajusta a lo que dura la imagen (loudnorm se come el final y el AAC alarga unos ms).
    args.push('-filter_complex', `${grafo};[mezcla]${filtroLoudnorm(medida, lufs, pico)},aresample=48000,apad,atrim=0:${ficha.video.duracion.toFixed(3)}[a]`);
    mapaAudio = ['-map', '[a]', '-c:a', 'aac', '-b:a', '192k'];
  }
  ffmpeg([...args, '-map', '0:v', ...(vf.length ? ['-vf', vf.join(',')] : []), ...mapaAudio, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18',
    '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', s], 'entregar');
  const final = sondear(s);
  const vol = final.audio ? medirVolumen(s) : null;
  const avisos = revisarEntrega(final, { para, maxS: op['max-s'] ? numero(op['max-s'], '--max-s', 0, { min: 1 }) : undefined, lufs, volumen: vol });
  console.log(`Entrega: ${s} (${final.video.ancho}x${final.video.alto}, ${final.duracion.toFixed(2)} s, ${(final.bytes / 1048576).toFixed(1)} MB${vol ? `, ${vol.lufs} LUFS, pico ${vol.pico} dBTP` : ''}).`);
  for (const a of avisos) console.log(`! ${a}`);
  if (!avisos.length) console.log('Cumple. Antes de darlo por bueno, miralo (ojos hoja / ojos:revisar-video-audio).');
}

// ---------- unir ----------

/**
 * Une tramos con el filtro concat recomprimiendo (con "-c copy" de trozos con distinto SPS/PPS o time_base el
 * reproductor se quedo congelado 29 s). Todos al tamano y fps del primero.
 */
export function grafoUnir(n, { ancho, alto, fps, conAudio }) {
  const partes = [];
  let entradas = '';
  for (let i = 0; i < n; i++) {
    partes.push(`[${i}:v]scale=${ancho}:${alto}:force_original_aspect_ratio=decrease,pad=${ancho}:${alto}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=${fps},format=yuv420p[v${i}]`);
    if (conAudio) partes.push(`[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo[a${i}]`);
    entradas += `[v${i}]${conAudio ? `[a${i}]` : ''}`;
  }
  partes.push(`${entradas}concat=n=${n}:v=1:a=${conAudio ? 1 : 0}${conAudio ? '[v][a]' : '[v]'}`);
  return partes.join(';');
}

function unir(argv) {
  const uso = 'video unir <tramo1> <tramo2> [...] --salida <f.mp4>';
  const { op, sueltos } = opciones(argv, ['salida']);
  if (sueltos.length < 2) throw new ErrorUso(`Hacen falta al menos dos tramos. Uso: ${uso}`);
  sueltos.forEach((f) => existe(f, 'el tramo'));
  const fichas = sueltos.map(sondear);
  if (fichas.some((f) => !f.video)) throw new ErrorUso('Todos los tramos tienen que tener imagen');
  const conAudio = fichas.every((f) => f.audio);
  const { ancho, alto, fps } = fichas[0].video;
  const s = salidaDe(op, uso);
  ffmpeg([...sueltos.flatMap((f) => ['-i', f]), '-filter_complex', grafoUnir(sueltos.length, { ancho, alto, fps: fps || 30, conAudio }),
    '-map', '[v]', ...(conAudio ? ['-map', '[a]', '-c:a', 'aac', '-b:a', '192k'] : []), ...CODIFICAR_VIDEO, s], 'unir');
  const congelados = buscarCongelados(s);
  console.log(`Unido: ${s} (${sueltos.length} tramos${conAudio ? '' : ', sin audio: alguno no tenia'}).`);
  for (const c of congelados) console.log(`! Imagen congelada de ${c.inicio.toFixed(2)} a ${Number.isFinite(c.fin) ? c.fin.toFixed(2) : 'el final'} s`);
}

// ---------- revisar (comprobaciones tecnicas sin IA) ----------

/** Rangos de freezedetect / blackdetect ("freeze_start: 1.2", "black_start:0.5"). */
export function leerRangos(stderr, etiqueta) {
  const ini = [...stderr.matchAll(new RegExp(`${etiqueta}_start[:=]\\s*([\\d.]+)`, 'g'))].map((m) => Number(m[1]));
  const fin = [...stderr.matchAll(new RegExp(`${etiqueta}_end[:=]\\s*([\\d.]+)`, 'g'))].map((m) => Number(m[1]));
  return ini.map((inicio, i) => ({ inicio, fin: fin[i] ?? Infinity }));
}

function buscarCongelados(f, segundos = 3) {
  const r = correr(FFMPEG, ['-hide_banner', '-nostats', '-i', f, '-an', '-vf', `freezedetect=n=0.001:d=${segundos}`, '-f', 'null', '-'], 'buscar congelados');
  return leerRangos(r.stderr || '', 'freeze');
}

/** Destellos: el brillo medio salta y vuelve en un solo fotograma (blanco o negro suelto, imagen que no llego a pintarse). */
export function buscarDestellos(yavg, { umbral = 25, fps = 30 } = {}) {
  const out = [];
  for (let i = 1; i < yavg.length - 1; i++) {
    const a = yavg[i] - yavg[i - 1];
    const b = yavg[i + 1] - yavg[i];
    if (Math.abs(a) > umbral && Math.abs(b) > umbral && Math.sign(a) !== Math.sign(b)) out.push({ fotograma: i, segundo: +(i / fps).toFixed(3), salto: +a.toFixed(1) });
  }
  return out;
}

function revisar(argv) {
  const uso = 'video revisar <video> [--congelado 3] [--destello 25]';
  const { op, sueltos } = opciones(argv, ['congelado', 'destello']);
  const f = existe(sueltos[0], `el video. Uso: ${uso}`);
  const ficha = sondear(f);
  if (!ficha.video) throw new ErrorUso(`${f} no tiene imagen`);
  const fps = ficha.video.fps || 30;
  const r = correr(FFMPEG, ['-hide_banner', '-nostats', '-i', f, '-an', '-vf',
    'scale=270:-2,format=gray,signalstats,metadata=print:key=lavfi.signalstats.YAVG,blackdetect=d=0.1:pix_th=0.06',
    '-f', 'null', '-'], 'revisar', { buffer: 256 });
  const yavg = [...(r.stderr || '').matchAll(/lavfi\.signalstats\.YAVG=([\d.]+)/g)].map((m) => Number(m[1]));
  const destellos = buscarDestellos(yavg, { umbral: numero(op.destello, '--destello', 25, { min: 2, max: 200 }), fps });
  const negros = leerRangos(r.stderr || '', 'black');
  const congelados = buscarCongelados(f, numero(op.congelado, '--congelado', 3, { min: 0.2, max: 60 }));
  const vol = ficha.audio ? medirVolumen(f) : null;
  const rango = (n) => `${n.inicio.toFixed(2)}-${Number.isFinite(n.fin) ? n.fin.toFixed(2) : 'final'} s`;
  console.log(`Revision de ${path.basename(f)} (${ficha.duracion.toFixed(2)} s, ${yavg.length} fotogramas)`);
  console.log(`- Destellos de un fotograma: ${destellos.length ? destellos.slice(0, 20).map((d) => `${d.segundo} s`).join(', ') : 'ninguno'}`);
  console.log(`- Negros: ${negros.length ? negros.map(rango).join(', ') : 'ninguno'}`);
  console.log(`- Imagen congelada: ${congelados.length ? congelados.map(rango).join(', ') : 'nada'}`);
  if (vol) console.log(`- Audio: ${vol.lufs} LUFS, pico ${vol.pico} dBTP`);
  console.log('Esto es lo tecnico. Para ver y oir si se entiende y engancha: ojos hoja y ojos:revisar-video-audio.');
}

// ---------- efectos y saldo (ElevenLabs) ----------

async function pedirEleven(ruta, { metodo = 'GET', cuerpo, clave }) {
  const base = process.env.ELEVENLABS_BASE || 'https://api.elevenlabs.io';
  const r = await fetch(base + ruta, {
    method: metodo, headers: { 'xi-api-key': clave, ...(cuerpo ? { 'content-type': 'application/json' } : {}) },
    body: cuerpo ? JSON.stringify(cuerpo) : undefined, signal: AbortSignal.timeout(120000),
  });
  if (!r.ok) {
    const det = tapar(await r.text()).slice(0, 400);
    const pista = r.status === 401 ? ' (clave no valida)' : r.status === 402 ? ' (el plan no lo permite o no queda saldo)' : r.status === 429 ? ' (demasiadas peticiones: espera y repite)' : '';
    throw new Error(`ElevenLabs respondio ${r.status}${pista}: ${det}`);
  }
  return r;
}

function claveEleven(op) {
  const clave = leerClave(op.clave ?? path.join(CONFIG, 'elevenlabs.env'), undefined, { primeroFichero: op.clave !== undefined });
  if (!clave) throw new ErrorUso('No hay clave de ElevenLabs (elevenlabs.env en la carpeta de config, o ELEVENLABS_API_KEY). Nunca la escribas en el chat.');
  claveCargada = clave;
  return clave;
}

async function efecto(argv) {
  const uso = 'video efecto "<descripcion en ingles>" [--segundos 2] [--influencia 0.4] --salida <f.mp3>';
  const { op, sueltos } = opciones(argv, ['segundos', 'influencia', 'clave', 'salida']);
  const texto = sueltos.join(' ').trim();
  if (!texto) throw new ErrorUso(`Falta la descripcion del efecto. Uso: ${uso}`);
  const s = salidaDe(op, uso);
  const cuerpo = { text: texto, prompt_influence: numero(op.influencia, '--influencia', 0.4, { min: 0, max: 1 }) };
  if (op.segundos !== undefined) cuerpo.duration_seconds = numero(op.segundos, '--segundos', 2, { min: 0.5, max: 30 });
  const r = await pedirEleven('/v1/sound-generation', { metodo: 'POST', cuerpo, clave: claveEleven(op) });
  fs.writeFileSync(s, Buffer.from(await r.arrayBuffer()));
  console.log(`Efecto: ${s}. Suelen acabar con ~0,7 s de silencio y los golpes no decaen: recorta y pon fundido.`);
}

async function saldo(argv) {
  const { op } = opciones(argv, ['clave', 'texto']);
  const r = await pedirEleven('/v1/user/subscription', { clave: claveEleven(op) });
  const j = await r.json();
  const usados = Number(j.character_count) || 0;
  const tope = Number(j.character_limit) || 0;
  console.log(`ElevenLabs: plan ${j.tier ?? '?'}, ${usados} de ${tope} creditos usados; quedan ${tope - usados}.`);
  if (op.texto) {
    const n = (op.texto.startsWith('@') ? fs.readFileSync(existe(op.texto.slice(1)), 'utf8') : op.texto).length;
    console.log(`Ese texto son ~${n} creditos (1 por caracter en voz). ${n > tope - usados ? 'NO llega el saldo.' : 'Llega.'}`);
  }
  console.log('El contador va con retraso: si acabas de gastar, cuenta lo gastado.');
}

// ---------- fondo (renders largos que sobreviven a la sesion) ----------

export function rutasFondo(carpeta, nombre) {
  if (!/^[\w.-]{1,60}$/.test(nombre)) throw new ErrorUso('El nombre solo con letras, numeros, punto, guion o guion bajo');
  const base = path.resolve(carpeta, nombre);
  return { log: `${base}.log`, estado: `${base}.estado.json`, temporal: `${base}.tmp` };
}

// El estado se escribe entero o nada: un "--ver" a la vez nunca lee medio fichero.
function escribirEstado(ruta, datos) {
  fs.writeFileSync(`${ruta}.nuevo`, JSON.stringify(datos, null, 1));
  fs.renameSync(`${ruta}.nuevo`, ruta);
}

const vive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };

/** Sigue en marcha de verdad: con pid vivo, o sin pid si hace menos de 30 s que se lanzo (aun arrancando). */
export function sigueEnMarcha(e, ahora = Date.now(), pidVivo = vive) {
  if (e?.estado !== 'en-marcha') return false;
  if (e.pid) return pidVivo(e.pid);
  return ahora - Date.parse(e.inicio) < 30000;
}

/** Programa y argumentos para lanzar en Windows: npx/npm a su .cmd y, con shell, los argumentos entrecomillados. */
export function ordenWindows(orden, plataforma = process.platform) {
  let [prog, ...args] = orden;
  if (plataforma === 'win32' && /^(npx|npm|pnpm|pnpx|yarn)$/i.test(prog)) prog += '.cmd';
  const shell = plataforma === 'win32' && /\.(cmd|bat)$/i.test(prog);
  if (shell) {
    const comillas = (a) => (/[\s&|<>^"()%!]/.test(a) ? `"${a.replace(/"/g, '""')}"` : a);
    return { prog: comillas(prog), args: args.map(comillas), shell };
  }
  return { prog, args, shell };
}

function fondo(argv) {
  const corte = argv.indexOf('--');
  const uso = 'video fondo --nombre <n> [--carpeta <dir>] -- <programa> [args...]   |   video fondo --ver <n> [--carpeta <dir>]';
  const { op } = opciones(corte === -1 ? argv : argv.slice(0, corte), ['nombre', 'carpeta', 'ver']);
  const carpeta = op.carpeta ?? '.';
  if (op.ver) {
    const r = rutasFondo(carpeta, op.ver);
    if (!fs.existsSync(r.estado)) throw new ErrorUso(`No hay ningun trabajo "${op.ver}" en ${path.resolve(carpeta)}`);
    const e = JSON.parse(fs.readFileSync(r.estado, 'utf8'));
    const estado = e.estado === 'en-marcha' && !sigueEnMarcha(e) ? 'muerto (el proceso ya no existe y no llego a acabar)' : e.estado;
    console.log(`${op.ver}: ${estado}${e.codigo !== undefined ? ` (codigo ${e.codigo})` : ''}, desde ${e.inicio}${e.fin ? ` hasta ${e.fin}` : ''}`);
    if (fs.existsSync(r.log)) console.log(fs.readFileSync(r.log, 'utf8').split(/\r?\n/).filter(Boolean).slice(-8).join('\n'));
    return;
  }
  if (corte === -1 || corte === argv.length - 1) throw new ErrorUso(`Falta el programa tras "--". Uso: ${uso}`);
  if (!op.nombre) throw new ErrorUso(`Falta --nombre. Uso: ${uso}`);
  const r = rutasFondo(carpeta, op.nombre);
  if (fs.existsSync(r.estado)) {
    let previo = null;
    try { previo = JSON.parse(fs.readFileSync(r.estado, 'utf8')); } catch { /* estado roto: se rehace */ }
    if (sigueEnMarcha(previo)) throw new ErrorUso(`"${op.nombre}" ya esta en marcha: esperalo (video fondo --ver ${op.nombre}) o usa otro --nombre.`);
  }
  fs.rmSync(r.temporal, { recursive: true, force: true });
  fs.mkdirSync(r.temporal, { recursive: true });
  const orden = argv.slice(corte + 1);
  escribirEstado(r.estado, { estado: 'en-marcha', orden, inicio: new Date().toISOString() });
  // Un vigilante desacoplado lanza el programa y apunta el final: este proceso sale ya y la sesion puede cortarse.
  const vig = spawn(process.execPath, [fileURLToPath(import.meta.url), '_vigilar', JSON.stringify({ ...r, orden, cwd: process.cwd() })],
    { detached: true, stdio: 'ignore', windowsHide: true });
  vig.on('error', (e) => escribirEstado(r.estado, { estado: 'fallado', orden, codigo: 127, error: e.message, inicio: new Date().toISOString() }));
  vig.unref(); // el vigilante apunta su pid y el final en el estado (aqui no: pisaria un final rapido)
  console.log(`En marcha en segundo plano: ${op.nombre} (log ${r.log}). Miralo con "video fondo --ver ${op.nombre}${op.carpeta ? ` --carpeta ${op.carpeta}` : ''}" y esperalo con un bucle until, no con sleep.`);
}

async function vigilar([json]) {
  const t = JSON.parse(json);
  const log = fs.openSync(t.log, 'a');
  const env = { ...process.env, TEMP: t.temporal, TMP: t.temporal };
  const previo = JSON.parse(fs.readFileSync(t.estado, 'utf8'));
  const { prog, args, shell } = ordenWindows(t.orden);
  let hijo = null;
  const codigo = await new Promise((res) => {
    try {
      hijo = spawn(prog, args, { cwd: t.cwd, env, stdio: ['ignore', log, log], windowsHide: true, shell });
    } catch (e) { fs.writeSync(log, `No se pudo lanzar: ${e.message}\n`); res(127); return; }
    escribirEstado(t.estado, { ...previo, pid: process.pid, hijo: hijo.pid });
    hijo.on('exit', (c) => res(c ?? 1));
    hijo.on('error', (e) => { fs.writeSync(log, `No se pudo lanzar: ${e.message}\n`); res(127); });
  });
  escribirEstado(t.estado, { ...previo, pid: process.pid, hijo: hijo?.pid, estado: codigo === 0 ? 'acabado' : 'fallado', codigo, fin: new Date().toISOString() });
  // Los temporales del render (bundles de cientos de MB) no se quedan.
  fs.rmSync(t.temporal, { recursive: true, force: true });
}

// ---------- tiempos y timing: que la imagen caiga en la palabra ----------
// Metodo reescrito por nosotros a partir de la idea de kazi (syydaniel/kazi, MIT/CC BY 4.0): corregir los arranques de
// palabra contra el audio real y medir despues del render, fotograma a fotograma, que cada clave tiene su golpe.

const PASO_ENV = 0.01; // envolvente de 10 ms
const sinTildes = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
export const normalizar = (s) => sinTildes(s).toLowerCase().replace(/[^a-z0-9ñ]+/g, '');

/** Envolvente en dB (RMS cada `paso` s) de muestras PCM de 16 bits. */
export function envolventeDb(muestras, hz, paso = PASO_ENV) {
  const n = Math.max(1, Math.round(hz * paso));
  const out = [];
  for (let i = 0; i + n <= muestras.length; i += n) {
    let s = 0;
    for (let k = i; k < i + n; k++) { const x = muestras[k] / 32768; s += x * x; }
    out.push(10 * Math.log10(s / n + 1e-12));
  }
  return out;
}

/**
 * El alineador (ElevenLabs incluido) a veces pone el inicio de una palabra dentro de la pausa de antes. Si en los 40 ms
 * desde el inicio empieza un tramo de 50 ms todo en silencio, el inicio pasa al primer punto con 30 ms seguidos de sonido.
 * Solo hacia delante, como mucho +0,35 s y nunca pasado fin - 30 ms. Umbral = max - 34,5 dB, entre -52 y -44.
 */
export function corregirArranques(palabras, env, { paso = PASO_ENV } = {}) {
  const max = Math.max(...env);
  const umbral = Math.min(-44, Math.max(-52, max - 34.5));
  const bajo = (i) => i >= env.length || env[i] < umbral;
  const alto = (i) => i < env.length && env[i] >= umbral;
  return palabras.map((p) => {
    const i0 = Math.round(p.inicio / paso);
    let inicio = p.inicio;
    for (let a = i0; a <= i0 + 4; a++) {
      if ([0, 1, 2, 3, 4].every((k) => bajo(a + k))) {
        let b = a;
        while (b < env.length && !(alto(b) && alto(b + 1) && alto(b + 2))) b++;
        const nuevo = b * paso;
        if (b < env.length && nuevo - p.inicio <= 0.35 && nuevo <= p.fin - 0.03) inicio = +nuevo.toFixed(3);
        break;
      }
    }
    return { ...p, inicio, movida: +(inicio - p.inicio).toFixed(3) };
  });
}

/** Claves "Luna,Tierra,dia#2" -> [{palabra, indice, t, fin}] (la n-esima aparicion con #n). Nunca inventa un tiempo. */
export function buscarClaves(palabras, lista) {
  const norm = palabras.map((p) => normalizar(p.texto));
  return lista.map((c) => {
    const [txt, n] = String(c).split('#');
    const objetivo = normalizar(txt);
    let visto = 0;
    const i = norm.findIndex((w) => w === objetivo && ++visto === (Number(n) || 1));
    if (i < 0) throw new ErrorUso(`La clave "${c}" no esta en las palabras: no se inventa un tiempo.`);
    return { palabra: txt.trim(), indice: i, t: palabras[i].inicio, fin: palabras[i].fin };
  });
}

const listaClaves = (v) => {
  if (!v) return [];
  const txt = v.startsWith('@') ? fs.readFileSync(existe(v.slice(1), 'el fichero de claves'), 'utf8') : v;
  return txt.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
};
// *clave* marcadas en un guion: el golpe visual de cada frase.
export const clavesDeGuion = (texto) => [...String(texto).matchAll(/\*([^*]+)\*/g)].map((m) => m[1].trim().split(/\s+/)[0]);

function leerPcm(f, hz = 16000) {
  const r = spawnSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-i', f, '-vn', '-ac', '1', '-ar', String(hz), '-f', 's16le', '-'], { maxBuffer: 1024 * 1048576 });
  if (r.error) throw new Error(`No se pudo ejecutar ${FFMPEG} (leer audio): ${r.error.message}`);
  if (r.status !== 0) throw new Error(`ffmpeg fallo (leer audio): ${String(r.stderr).trim().slice(-600)}`);
  const b = r.stdout;
  return new Int16Array(b.buffer, b.byteOffset, Math.floor(b.length / 2));
}

function tiempos(argv) {
  const uso = 'video tiempos <palabras.json> <voz.wav|mp3> [--claves "Luna,Tierra,dia" | --guion <f.txt con *claves*>] --salida <tiempos.json>';
  const { op, sueltos } = opciones(argv, ['claves', 'guion', 'salida']);
  const palabras = leerPalabras(JSON.parse(fs.readFileSync(existe(sueltos[0], `las marcas. Uso: ${uso}`), 'utf8')));
  if (!palabras.length) throw new ErrorUso('Las marcas no traen ninguna palabra');
  const audio = existe(sueltos[1], `el audio de la voz. Uso: ${uso}`);
  const s = salidaDe(op, uso);
  const hz = 16000;
  const env = envolventeDb(leerPcm(audio, hz), hz);
  const corregidas = corregirArranques(palabras, env);
  const lista = op.guion ? clavesDeGuion(fs.readFileSync(existe(op.guion, 'el guion'), 'utf8')) : listaClaves(op.claves);
  const claves = buscarClaves(corregidas, lista);
  fs.writeFileSync(s, JSON.stringify({ palabras: corregidas.map(({ movida, ...p }) => p), claves }, null, 1));
  const movidas = corregidas.filter((p) => p.movida > 0);
  console.log(`Tiempos: ${s} (${corregidas.length} palabras, ${claves.length} claves).`);
  console.log(`- Arranques corregidos contra el audio: ${movidas.length ? movidas.map((p) => `${p.texto} +${Math.round(p.movida * 1000)} ms`).join(', ') : 'ninguno'}`);
  for (const c of claves) console.log(`- Clave "${c.palabra}": ${c.t.toFixed(3)} s`);
}

/** Lee el video en gris (o rgb24) a resolucion pequena, fotograma a fotograma, sin cargarlo entero. */
function fotogramasGris(f, ancho, alto, alFotograma, { formato = 'gray', fps } = {}) {
  return new Promise((res, rej) => {
    const vf = `${fps ? `fps=${fps},` : ''}scale=${ancho}:${alto}:flags=area,format=${formato}`;
    const p = spawn(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-i', f, '-an', '-vf', vf, '-f', 'rawvideo', '-pix_fmt', formato, '-']);
    const N = ancho * alto * (formato === 'rgb24' ? 3 : 1);
    let resto = Buffer.alloc(0); let err = ''; let n = 0;
    p.on('error', (e) => rej(new Error(`No se pudo ejecutar ${FFMPEG} (leer fotogramas): ${e.message}`)));
    p.stderr.on('data', (d) => { err += d; });
    p.stdout.on('data', (d) => {
      resto = resto.length ? Buffer.concat([resto, d]) : d;
      while (resto.length >= N) { alFotograma(Uint8Array.from(resto.subarray(0, N)), n++); resto = resto.subarray(N); }
    });
    p.on('close', (st) => (st === 0 ? res(n) : rej(new Error(`ffmpeg fallo (leer fotogramas): ${err.trim().slice(-600)}`))));
  });
}

/** Diferencia media de dos fotogramas dentro de un rectangulo [x, y, w, h] (en pixeles de la imagen pequena). */
export function difRegion(a, b, ancho, r) {
  let s = 0;
  for (let y = r[1]; y < r[1] + r[3]; y++) for (let x = r[0]; x < r[0] + r[2]; x++) s += Math.abs(a[y * ancho + x] - b[y * ancho + x]);
  return s / (r[2] * r[3]);
}

/**
 * Acierto global de una clave (pantalla entera): el cambio cerca de la palabra (de t-0,35 a t+0,15) es al menos 1,5
 * veces el del segundo anterior (t-1,35 a t-0,45) mas un 0,1 % de la imagen. La misma prueba en todos los instantes
 * da el azar: si el video se mueve todo el rato, acertar no significa nada.
 */
export function aciertoGlobal(sm, fps, t, { antes = 0.35, despues = 0.15 } = {}) {
  const media = (a, b) => {
    const i = Math.max(0, Math.round(a * fps)); const j = Math.min(sm.length - 1, Math.round(b * fps));
    if (j < i) return 0;
    let s = 0; for (let k = i; k <= j; k++) s += sm[k];
    return s / (j - i + 1);
  };
  const cerca = media(t - antes, t + despues);
  const previo = media(t - antes - 1, t - antes - 0.1);
  return { ok: cerca >= 1.5 * previo + 0.001, cerca, previo };
}

/**
 * Llegada de un elemento a su sitio dentro de su zona: estado inicial (t-1 s) y final (t+0,7 s, o --asentado); la
 * llegada es el primer fotograma en que la zona esta a <=10 % de su estado final, y la aparicion el primero en que ya
 * se ha ido un 10 % del inicial. Devuelve segundos del video o null si la zona no cambia.
 */
export function llegadaEnZona(frames, ancho, r, fps, t, { antes = 1, asentado = 0.7 } = {}) {
  const iA = Math.max(0, Math.round((t - antes) * fps));
  const iB = Math.min(frames.length - 1, Math.round((t + asentado) * fps));
  if (iB <= iA) return null;
  const B = frames[iB];
  const d0 = difRegion(frames[iA], B, ancho, r);
  if (d0 < 3) return { cambia: false, d0 };
  let aparicion = null; let llegada = null;
  for (let i = iA; i <= iB; i++) {
    const d = difRegion(frames[i], B, ancho, r);
    if (aparicion === null && d < 0.9 * d0) aparicion = i;
    if (d <= 0.1 * d0) { llegada = i; break; }
  }
  return { cambia: true, d0, aparicion: aparicion === null ? null : aparicion / fps, llegada: llegada === null ? null : llegada / fps };
}

async function timing(argv) {
  const uso = 'video timing <video> --tiempos <tiempos.json> [--claves "Luna,Tierra"] [--zona Luna=x,y,w,h ...] [--voz-en S] [--tramo S] [--pronto 0.1] [--tarde 1f] [--json <f>]';
  const { op, sueltos } = opciones(argv, ['tiempos', 'claves', 'voz-en', 'tramo', 'pronto', 'tarde', 'json', 'asentado'], ['zona']);
  const f = existe(sueltos[0], `el video. Uso: ${uso}`);
  const datos = JSON.parse(fs.readFileSync(existe(op.tiempos, `--tiempos. Uso: ${uso}`), 'utf8'));
  const palabras = leerPalabras(datos.palabras ?? datos);
  let claves = op.claves ? buscarClaves(palabras, listaClaves(op.claves)) : (datos.claves ?? []);
  if (!claves.length) throw new ErrorUso('No hay claves: pasalas con --claves o usa el json de "video tiempos".');
  const ficha = sondear(f);
  if (!ficha.video) throw new ErrorUso(`${f} no tiene imagen`);
  const { ancho: W, alto: H } = ficha.video;
  const fps = ficha.video.fps || 30;
  const desplaza = numero(op['voz-en'], '--voz-en', 0, { min: 0, max: 36000 }) - numero(op.tramo, '--tramo', 0, { min: 0, max: 36000 });
  claves = claves.map((c) => ({ ...c, tv: +(c.t + desplaza).toFixed(3) }));
  const pronto = numero(op.pronto, '--pronto', 0.1, { min: 0, max: 2 });
  const tarde = op.tarde === undefined || /f$/.test(op.tarde) ? numero(op.tarde ? op.tarde.slice(0, -1) : 1, '--tarde', 1, { min: 0, max: 30 }) / fps : numero(op.tarde, '--tarde', 0, { min: 0, max: 2 });
  // Zonas en pixeles del video original
  const zonas = {};
  for (const z of op.zona ?? []) {
    const m = String(z).match(/^(.+?)=(\d+),(\d+),(\d+),(\d+)$/);
    if (!m) throw new ErrorUso(`Zona mal escrita: ${z} (Palabra=x,y,ancho,alto en pixeles del video)`);
    zonas[normalizar(m[1])] = m.slice(2).map(Number);
  }
  // Imagen de trabajo: lado largo de 384 px (en 9:16, 216x384)
  const k = 384 / Math.max(W, H);
  const w = Math.max(2, Math.round(W * k / 2) * 2); const h = Math.max(2, Math.round(H * k / 2) * 2);
  const conZonas = Object.keys(zonas).length > 0;
  const frames = []; const act = []; const mad = []; const lum = []; let prev = null;
  await fotogramasGris(f, w, h, (fr) => {
    let suma = 0; for (let i = 0; i < fr.length; i++) suma += fr[i];
    lum.push(suma / fr.length);
    if (!prev) { act.push(0); mad.push(0); } else {
      let c = 0; let s = 0;
      for (let i = 0; i < fr.length; i++) { const d = Math.abs(fr[i] - prev[i]); s += d; if (d > 6) c++; }
      act.push(c / fr.length); mad.push(s / fr.length);
    }
    if (conZonas) frames.push(fr);
    prev = fr;
  });
  const sm = act.map((_, i) => (act[Math.max(0, i - 1)] + act[i] + act[Math.min(act.length - 1, i + 1)]) / 3);
  const dur = act.length / fps;
  const filas = claves.map((c) => {
    const g = aciertoGlobal(sm, fps, c.tv);
    // pico de cambio global cerca de la palabra (desfase: negativo = la imagen se adelanta)
    let pico = Math.max(0, Math.round((c.tv - 0.5) * fps));
    for (let i = pico; i <= Math.min(mad.length - 1, Math.round((c.tv + 0.5) * fps)); i++) if (mad[i] > mad[pico]) pico = i;
    const fila = { palabra: c.palabra, t: c.tv, global: g.ok, cerca: +(g.cerca * 100).toFixed(2), previo: +(g.previo * 100).toFixed(2), picoGlobal: +(pico / fps - c.tv).toFixed(3) };
    const r = zonas[normalizar(c.palabra)];
    if (r) {
      const rz = [Math.floor(r[0] * k), Math.floor(r[1] * k), Math.max(1, Math.round(r[2] * k)), Math.max(1, Math.round(r[3] * k))];
      rz[2] = Math.min(rz[2], w - rz[0]); rz[3] = Math.min(rz[3], h - rz[1]);
      const z = llegadaEnZona(frames, w, rz, fps, c.tv, { asentado: numero(op.asentado, '--asentado', 0.7, { min: 0.1, max: 5 }) });
      if (!z || !z.cambia) Object.assign(fila, { zona: 'no cambia', ok: false });
      else {
        const err = z.llegada === null ? null : +(z.llegada - c.tv).toFixed(3);
        Object.assign(fila, { aparicion: z.aparicion === null ? null : +(z.aparicion - c.tv).toFixed(3), llegada: err, ok: err !== null && err >= -pronto - 1e-6 && err <= tarde + 1e-6 });
      }
    } else fila.ok = g.ok;
    return fila;
  });
  // azar: la prueba global en cada fotograma entre la primera clave - 1 s y la ultima + 1 s
  const tMin = Math.max(Math.min(...claves.map((c) => c.tv)) - 1, 1.35); const tMax = Math.min(Math.max(...claves.map((c) => c.tv)) + 1, dur - 0.15);
  let pruebas = 0; let aciertos = 0;
  for (let t = tMin; t <= tMax; t += 1 / fps) { pruebas++; if (aciertoGlobal(sm, fps, t).ok) aciertos++; }
  const azar = pruebas ? aciertos / pruebas : 0;
  const tasaGlobal = filas.filter((x) => x.global).length / filas.length;
  const negros = lum.map((l, i) => (l < 8 && i / fps > 0.5 && i / fps < dur - 0.5 ? i : -1)).filter((i) => i >= 0);
  const ms = (v) => (v === null || v === undefined ? '-' : `${v >= 0 ? '+' : ''}${Math.round(v * 1000)} ms (${v >= 0 ? '+' : ''}${(v * fps).toFixed(1)} f)`);
  console.log(`Timing de ${path.basename(f)} (${fps} fps, ${act.length} fotogramas, ${claves.length} claves; tolerancia de la llegada ${ms(-pronto)} a ${ms(tarde)})`);
  for (const x of filas) {
    const zona = x.llegada !== undefined || x.zona ? (x.zona ? ` | zona: ${x.zona}` : ` | zona: aparece ${ms(x.aparicion)}, llega ${ms(x.llegada)}`) : '';
    console.log(`${x.ok ? 'BIEN' : 'MAL '} "${x.palabra}" en ${x.t.toFixed(3)} s | global: ${x.global ? 'golpe' : 'sin golpe'} (cerca ${x.cerca} % / antes ${x.previo} %, pico ${ms(x.picoGlobal)})${zona}`);
  }
  console.log(`- Tasa global ${Math.round(tasaGlobal * 100)} % frente a un azar del ${Math.round(azar * 100)} % (sobre el azar: ${Math.round((tasaGlobal - azar) * 100)} puntos; bien si >= 40).`);
  if (negros.length) console.log(`! Fotogramas negros: ${negros.length} (el primero en ${(negros[0] / fps).toFixed(2)} s)`);
  const bien = filas.every((x) => x.ok) && (conZonas || tasaGlobal - azar >= 0.4);
  console.log(bien ? 'Veredicto: BIEN, cada clave tiene su golpe.' : 'Veredicto: MAL, revisa las claves marcadas (pronto = negativo, tarde = positivo).');
  if (op.json) fs.writeFileSync(op.json, JSON.stringify({ fps, claves: filas, tasaGlobal, azar, negros: negros.length, bien }, null, 1));
  if (!bien) process.exitCode = 1;
}

// ---------- sfx: efectos sintetizados con ffmpeg (gratis, sin licencias, golpe conocido) ----------
// Recetas nuestras (ruido filtrado por bandas, envolventes y barridos de seno), a partir de las ideas medidas en
// reels reales: el pop, el whoosh y el riser son lo que mas se usa; el riser acaba en seco en su golpe.

const envPico = (pk, d, curva = 2.5) => `if(lt(t,${pk}),pow(t/${pk},${curva}),exp(-5*(t-${pk})/(${d}-${pk})))`;
const ruido = (color, semilla, d) => `anoisesrc=color=${color}:seed=${semilla}:sample_rate=48000:duration=${d}:amplitude=0.25`;
const eval1 = (expr, d) => `aevalsrc=exprs='${expr}':s=48000:d=${d}`;

export const SFX = {
  whoosh: { dur: 0.5, que: 'paso de camara o grafico que barre (sube a un pico y cae)', grafo: (d, p) => {
    const pk = +(d * p).toFixed(4);
    return `${ruido('pink', 7, d)},highpass=f=250,lowpass=f=1500[lo];${ruido('pink', 11, d)},highpass=f=1500,lowpass=f=6000[hi];`
      + `${eval1(envPico(pk, d), d)}[el];${eval1(`${envPico(pk, d)}*min(1,t/${pk})`, d)}[eh];[lo][el]amultiply[x];[hi][eh]amultiply[y];[x][y]amix=inputs=2:normalize=0[out]`;
  } },
  swish: { dur: 0.28, que: 'cambio de pagina o tarjeta, agudo y corto', grafo: (d) => `${ruido('white', 5, d)},highpass=f=2500[n];${eval1(`pow(sin(PI*t/${d}),3)`, d)}[e];[n][e]amultiply[out]` },
  succion: { dur: 1.0, que: 'whoosh al reves: su final cae en el corte', grafo: (d) => `${SFX.whoosh.grafo(d, 0.2).replace('[out]', '[w]')};[w]areverse[out]` },
  riser: { dur: 1.2, que: 'subida antes de una revelacion; acaba en seco en el golpe', grafo: (d) => `${ruido('white', 3, d)},highpass=f=300,lowpass=f=6000[n];${eval1(`pow(t/${d},2.2)`, d)}[e];[n][e]amultiply[r];`
      + `${eval1(`0.45*sin(2*PI*180*${d}/log(6)*(pow(6,t/${d})-1))*pow(t/${d},2.5)`, d)}[c];[r][c]amix=inputs=2:normalize=0,afade=t=out:st=${(d - 0.012).toFixed(3)}:d=0.012[out]` },
  bajada: { dur: 1.5, que: 'riser al reves: salir de una seccion, alejarse', grafo: (d) => `${SFX.riser.grafo(d).replace('[out]', '[r2]')};[r2]areverse[out]` },
  pop: { dur: 0.09, que: 'un elemento aparece cuando la voz lo nombra', grafo: (d) => `${eval1('0.8*sin(2*PI*(20*(1-exp(-40*t))+260*t))*exp(-45*t)*min(1,t/0.002)', d)}[out]` },
  tick: { dur: 0.025, que: 'contador que sube, clic suave', grafo: (d) => `${ruido('white', 9, d)},highpass=f=2500,lowpass=f=8000[n];${eval1('exp(-220*t)*min(1,t/0.001)', d)}[e];[n][e]amultiply[out]` },
  golpe: { dur: 0.35, que: 'golpe grave: cifra que aterriza, sello, impacto', grafo: (d) => `${eval1('0.9*sin(2*PI*(4.8*(1-exp(-25*t))+45*t))*exp(-10*t)*min(1,t/0.003)', d)}[out]` },
  dron: { dur: 8, que: 'cama grave de fondo (La), para documental sin musica', grafo: (d) => {
    const s = (f, m, a = 1) => `${a}*sin(2*PI*${f}*t)*(0.7+0.3*sin(2*PI*${m}*t))`;
    return `${eval1(`0.18*(${s(55, 0.05)}+${s(82.4, 0.07)}+${s(110, 0.09)}+${s(164.8, 0.11, 0.6)})`, d)},lowpass=f=900,afade=t=in:d=${Math.min(2, d / 3).toFixed(2)},afade=t=out:st=${Math.max(0, d - Math.min(2.5, d / 3)).toFixed(2)}:d=${Math.min(2.5, d / 3).toFixed(2)}[out]`;
  } },
};

function sfx(argv) {
  const uso = `video sfx <${Object.keys(SFX).join('|')}> [--dur S] [--pico 0..1 (whoosh)] [--db -1] --salida <f.wav>`;
  const { op, sueltos } = opciones(argv, ['dur', 'pico', 'db', 'salida']);
  const tipo = sueltos[0];
  if (!SFX[tipo]) throw new ErrorUso(`Tipo de efecto desconocido: ${tipo ?? '(ninguno)'}. Uso: ${uso}`);
  const s = salidaDe(op, uso);
  const d = numero(op.dur, '--dur', SFX[tipo].dur, { min: 0.02, max: 60 });
  const p = numero(op.pico, '--pico', 0.55, { min: 0.05, max: 0.95 });
  const db = numero(op.db, '--db', -1, { min: -40, max: 0 });
  const crudo = `${s}.crudo.wav`;
  try {
    ffmpeg(['-filter_complex', SFX[tipo].grafo(+d.toFixed(4), p), '-map', '[out]', '-ac', '1', '-ar', '48000', '-c:a', 'pcm_s16le', crudo], `sintetizar ${tipo}`);
    const m = leerPcm(crudo, 48000);
    let max = 0; for (let i = 0; i < m.length; i++) max = Math.max(max, Math.abs(m[i]));
    if (!max) throw new Error(`el efecto ${tipo} salio mudo`);
    const ganancia = db - 20 * Math.log10(max / 32767);
    ffmpeg(['-i', crudo, '-af', `volume=${ganancia.toFixed(2)}dB`, '-c:a', 'pcm_s16le', s], 'nivel del efecto');
  } finally { fs.rmSync(crudo, { force: true }); }
  const golpe = picoDe(s);
  console.log(`Efecto: ${s} (${tipo}, ${d} s, pico ${db} dBFS). Golpe en ${golpe.toFixed(3)} s: colocalo con --efecto ${path.basename(s)}@^<segundo>@-15dB`);
}

// ---------- cortes: tempo de montaje de un video (referencia o nuestro) ----------
// Idea de los analizadores de estilo de referencia (reelmimic MIT, openmotion Apache-2.0), reescrita: un corte cambia
// los colores y la imagen a la vez; una panoramica rapida cambia pixeles pero no colores.

/** Histograma RGB 4x4x4 normalizado de un fotograma rgb24. */
export function histRgb(fr) {
  const h = new Float64Array(64);
  for (let i = 0; i < fr.length; i += 3) h[((fr[i] >> 6) << 4) | ((fr[i + 1] >> 6) << 2) | (fr[i + 2] >> 6)]++;
  const n = fr.length / 3; for (let k = 0; k < 64; k++) h[k] /= n;
  return h;
}

export function correlacion(a, b) {
  const n = a.length; let ma = 0; let mb = 0;
  for (let i = 0; i < n; i++) { ma += a[i]; mb += b[i]; }
  ma /= n; mb /= n;
  let s = 0; let sa = 0; let sb = 0;
  for (let i = 0; i < n; i++) { const x = a[i] - ma; const y = b[i] - mb; s += x * y; sa += x * x; sb += y * y; }
  return sa && sb ? s / Math.sqrt(sa * sb) : (sa === sb ? 1 : 0);
}

/**
 * De las series por fotograma (dif = media |dgris|/255, corr = correlacion del histograma con el anterior, act =
 * fraccion de pixeles que cambian) saca cortes, cambios dentro del plano (iris, barridos) y el tiempo quieto.
 */
export function analizarCortes({ dif, corr, act, lejos = [] }, fps, { difCorte = 0.12, corrCorte = 0.6, difFuerte = 0.3, difCambio = 0.06, quietoAct = 0.002, difLejos = 0.03 } = {}) {
  const n = dif.length;
  const cortes = [];
  for (let i = 1; i < n; i++) {
    if ((corr[i] < corrCorte && dif[i] > difCorte) || dif[i] > difFuerte) {
      if (cortes.length && i - cortes[cortes.length - 1] < 3) continue;
      cortes.push(i);
    }
  }
  const esCorte = new Set(cortes.flatMap((c) => [c - 2, c - 1, c, c + 1, c + 2]));
  const cambios = [];
  for (let i = 1; i < n; i++) {
    if (esCorte.has(i) || dif[i] <= difCambio) continue;
    const ventana = dif.slice(Math.max(1, i - 6), Math.min(n, i + 7)).sort((a, b) => a - b);
    const mediana = ventana[Math.floor(ventana.length / 2)];
    const esMax = dif[i] >= dif[i - 1] && dif[i] >= (dif[i + 1] ?? 0);
    if (esMax && dif[i] > 2.5 * mediana && (!cambios.length || i - cambios[cambios.length - 1] >= 3)) cambios.push(i);
  }
  // Cambios graduales (iris, fundidos, barridos lentos): la imagen de ahora (en gris y muy pequena, para que la camara
  // y lo que se mueve no cuenten) se aleja de la de hace 0,5 s sin ningun salto entre dos fotogramas seguidos. Medido en
  // reels propios: fondo 0,005-0,01 y cada cambio de escena con iris entre 0,03 y 0,13. Maximo local en +-1 s, por
  // encima de 0,03 y de 4 veces la mediana de +-1,5 s.
  const lejosDe = (i) => lejos[i] ?? 0;
  const cerca = (lista, i, m) => lista.some((c) => Math.abs(c - i) < m);
  const graduales = [];
  const medio = Math.round(fps * 0.5);
  for (let i = 1; i < n; i++) {
    const v = lejosDe(i);
    if (v < difLejos) continue;
    let maxLocal = true;
    for (let k = Math.max(1, i - fps); k <= Math.min(n - 1, i + fps); k++) if (lejosDe(k) > v) { maxLocal = false; break; }
    if (!maxLocal) continue;
    const ventana = lejos.slice(Math.max(0, i - Math.round(1.5 * fps)), Math.min(n, i + Math.round(1.5 * fps))).sort((a, b) => a - b);
    if (v < 4 * ventana[Math.floor(ventana.length / 2)]) continue;
    if (cerca(cortes, i, fps) || cerca(cambios, i, medio) || cerca(graduales, i, fps)) continue;
    graduales.push(i);
  }
  cambios.push(...graduales.map((g) => g - Math.round(medio / 2)));
  cambios.sort((a, b) => a - b);
  const dur = n / fps;
  const bordes = [0, ...cortes, n];
  const planos = bordes.slice(1).map((b, k) => (b - bordes[k]) / fps).sort((a, b) => a - b);
  let quietos = 0; let racha = 0; let rachaMax = 0;
  for (let i = 1; i < n; i++) {
    if (act[i] < quietoAct) { quietos++; racha++; rachaMax = Math.max(rachaMax, racha); } else racha = 0;
  }
  const r3 = (x) => +x.toFixed(3);
  const todos = [0, ...[...cortes, ...cambios].sort((a, b) => a - b), n];
  let hueco = { desde: 0, hasta: 0 };
  for (let k = 1; k < todos.length; k++) if (todos[k] - todos[k - 1] > hueco.hasta - hueco.desde) hueco = { desde: todos[k - 1], hasta: todos[k] };
  // Escenas = tramos entre cualquier cambio (corte, cambio o gradual). Variedad: contraste max/min y que parte dura
  // lo mismo que la mediana (+-0,25 s): por encima del 60 % el montaje suena a metronomo.
  const esc = todos.slice(1).map((b, k) => (b - todos[k]) / fps).filter((d) => d > 0).sort((a, b) => a - b);
  const escMed = esc[Math.floor(esc.length / 2)] || 0;
  const escenas = { n: esc.length, mediana: r3(escMed), contraste: r3(esc.length ? esc[esc.length - 1] / Math.max(esc[0], 1 / fps) : 0),
    iguales: r3(esc.length ? esc.filter((d) => Math.abs(d - escMed) <= 0.25).length / esc.length : 0) };
  return {
    escenas,
    huecoMax: { desde: r3(hueco.desde / fps), hasta: r3(hueco.hasta / fps), s: r3((hueco.hasta - hueco.desde) / fps) },
    fps, duracion: r3(dur), cortes: cortes.map((i) => r3(i / fps)), cambios: cambios.map((i) => r3(i / fps)),
    planos: { n: planos.length, media: r3(dur / planos.length), mediana: r3(planos[Math.floor(planos.length / 2)]), min: r3(planos[0]), max: r3(planos[planos.length - 1]),
      hist: [[0, 1], [1, 2], [2, 3], [3, 4], [4, Infinity]].map(([a, b]) => planos.filter((p) => p >= a && p < b).length) },
    cortes10: r3(cortes.length / dur * 10), cambios10: r3((cortes.length + cambios.length) / dur * 10),
    graduales: graduales.length, quieto: r3(n > 1 ? quietos / (n - 1) : 0), rachaQuieta: r3(rachaMax / fps),
  };
}

/** Cuantos cortes caen en el arranque de una palabra (+-2 fotogramas) y cuantos en una pausa (hueco >= 0,15 s). */
export function cortesContraVoz(cortes, palabras, fps) {
  const margen = 2 / fps + 1e-6;
  let enPalabra = 0; let enPausa = 0; const fuera = [];
  for (const c of cortes) {
    if (palabras.some((p) => Math.abs(p.inicio - c) <= margen)) enPalabra++;
    else if (palabras.some((p, i) => i + 1 < palabras.length && palabras[i + 1].inicio - p.fin >= 0.15 && c >= p.fin && c <= palabras[i + 1].inicio)) enPausa++;
    else fuera.push(c);
  }
  return { enPalabra, enPausa, aMitadDePalabra: fuera };
}

async function cortes(argv) {
  const uso = 'video cortes <video> [--fps 24] [--palabras <palabras.json|tiempos.json>] [--contra <ref.json>] [--json <f>]';
  const { op, sueltos } = opciones(argv, ['fps', 'palabras', 'contra', 'json']);
  const f = existe(sueltos[0], `el video. Uso: ${uso}`);
  const ficha = sondear(f);
  if (!ficha.video) throw new ErrorUso(`${f} no tiene imagen`);
  const fps = numero(op.fps, '--fps', 24, { min: 4, max: 60 });
  const k = 96 / ficha.video.ancho;
  const w = 96; const h = Math.max(2, Math.round(ficha.video.alto * k / 2) * 2);
  const dif = []; const corr = []; const act = []; const lejos = []; const hists = []; let prev = null; let hPrev = null;
  const kLejos = Math.max(2, Math.round(fps * 0.5));
  await fotogramasGris(f, w, h, (fr) => {
    const g = new Uint8Array(w * h);
    for (let i = 0, j = 0; j < g.length; i += 3, j++) g[j] = (fr[i] * 77 + fr[i + 1] * 150 + fr[i + 2] * 29) >> 8;
    const hi = histRgb(fr);
    if (!prev) { dif.push(0); corr.push(1); act.push(1); } else {
      let s = 0; let c = 0;
      for (let i = 0; i < g.length; i++) { const d = Math.abs(g[i] - prev[i]); s += d; if (d > 6) c++; }
      dif.push(s / g.length / 255); corr.push(correlacion(hPrev, hi)); act.push(c / g.length);
    }
    // miniatura de 24 px de ancho (media de bloques de 4x4) para la diferencia con hace 0,5 s
    const mw = w >> 2; const mh = h >> 2; const mini = new Float32Array(mw * mh);
    for (let y = 0; y < mh * 4; y++) for (let x = 0; x < mw * 4; x++) mini[(y >> 2) * mw + (x >> 2)] += g[y * w + x] / 16;
    hists.push(mini);
    if (hists.length > kLejos) {
      const viejo = hists[hists.length - 1 - kLejos]; let s = 0;
      for (let i = 0; i < mini.length; i++) s += Math.abs(mini[i] - viejo[i]);
      lejos.push(s / mini.length / 255);
    } else lejos.push(0);
    if (hists.length > kLejos + 1) hists.shift();
    prev = g; hPrev = hi;
  }, { formato: 'rgb24', fps });
  const r = analizarCortes({ dif, corr, act, lejos }, fps);
  const s1 = (x) => x.toFixed(2).replace('.', ',');
  console.log(`Cortes de ${path.basename(f)} (${s1(r.duracion)} s a ${fps} fps)`);
  console.log(`- ${r.cortes.length} cortes: ${s1(r.cortes10)} por 10 s; planos ${r.planos.n}, media ${s1(r.planos.media)} s, mediana ${s1(r.planos.mediana)}, de ${s1(r.planos.min)} a ${s1(r.planos.max)} s`);
  console.log(`- Duraciones: <1 s ${r.planos.hist[0]}, 1-2 s ${r.planos.hist[1]}, 2-3 s ${r.planos.hist[2]}, 3-4 s ${r.planos.hist[3]}, >=4 s ${r.planos.hist[4]}`);
  console.log(`- Cambios dentro del plano (iris, barridos, golpes): ${r.cambios.length} (${r.graduales} graduales); cambios totales ${s1(r.cambios10)} por 10 s`);
  console.log(`- Lo mas largo sin ningun cambio: ${s1(r.huecoMax.s)} s (de ${s1(r.huecoMax.desde)} a ${s1(r.huecoMax.hasta)} s)${r.huecoMax.s > 5 ? ' ! mas de 5 s con la misma escena' : ''}`);
  console.log(`- Escenas (entre cualquier cambio): ${r.escenas.n}, mediana ${s1(r.escenas.mediana)} s, la mas larga ${s1(r.escenas.contraste)} veces la mas corta; ${Math.round(r.escenas.iguales * 100)} % duran lo mismo (+-0,25 s)${r.escenas.n >= 5 && r.escenas.iguales > 0.6 ? ' ! ritmo de metronomo: varia las duraciones' : ''}`);
  console.log(`- Imagen quieta: ${Math.round(r.quieto * 100)} % del tiempo; la racha mas larga ${s1(r.rachaQuieta)} s`);
  if (r.cortes.length) console.log(`- Cortes en: ${r.cortes.map((c) => c.toFixed(2)).join(', ')}`);
  if (r.cambios.length) console.log(`- Cambios en: ${r.cambios.map((c) => c.toFixed(2)).join(', ')}`);
  if (op.palabras) {
    const d = JSON.parse(fs.readFileSync(existe(op.palabras, '--palabras'), 'utf8'));
    const v = cortesContraVoz(r.cortes, leerPalabras(d.palabras ?? d), fps);
    r.voz = v;
    console.log(`- Contra la voz: ${v.enPalabra} en el arranque de una palabra, ${v.enPausa} en una pausa, ${v.aMitadDePalabra.length} a mitad de palabra${v.aMitadDePalabra.length ? ` (${v.aMitadDePalabra.map((c) => c.toFixed(2)).join(', ')})` : ''}`);
  }
  if (op.contra) {
    const ref = JSON.parse(fs.readFileSync(existe(op.contra, '--contra'), 'utf8'));
    const ratio = ref.cambios10 ? r.cambios10 / ref.cambios10 : 1;
    r.contra = { ref: op.contra, ratioCambios: +ratio.toFixed(2), quietoRef: ref.quieto };
    console.log(`- Contra la referencia: cambios ${s1(r.cambios10)} vs ${s1(ref.cambios10)} por 10 s (${Math.round(ratio * 100)} %); plano medio ${s1(r.planos.media)} vs ${s1(ref.planos.media)} s; quieto ${Math.round(r.quieto * 100)} vs ${Math.round(ref.quieto * 100)} %`);
    if (ratio < 1 / 1.3) console.log('! Mas lento que la referencia: faltan cortes o cambios dentro del plano.');
    if (r.quieto > ref.quieto + 0.1) console.log('! Mas tiempo quieto que la referencia: la camara o los elementos se paran.');
  }
  if (op.json) fs.writeFileSync(op.json, JSON.stringify(r, null, 1));
}

// ---------- principal ----------

const ORDENES = { info, formato, zonas, mezclar, volumen, srt, subtitulos, 'cambiar-audio': cambiarAudio, voz, efecto, saldo, unir, revisar, entregar, fondo, tiempos, timing, sfx, cortes, _vigilar: vigilar };

export async function main(argv) {
  const [orden, ...resto] = argv;
  try {
    if (!orden || ['--help', '-h', 'ayuda'].includes(orden)) { console.log(AYUDA); return; }
    const fn = ORDENES[orden];
    if (!fn) throw new ErrorUso(`Orden desconocida: ${orden}. Mira "video --help".`);
    await fn(resto);
  } catch (e) {
    console.error(tapar(e instanceof ErrorUso ? e.message : `Error: ${e.message}`));
    process.exitCode = e instanceof ErrorUso ? 2 : 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  await main(process.argv.slice(2));
}
