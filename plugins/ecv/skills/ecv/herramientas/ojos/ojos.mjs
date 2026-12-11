#!/usr/bin/env node
// ojos: herramienta de ECV (Everything for Claude Videos). Sin subcomando hace lo de siempre (revisar.mjs con Gemini); `hoja` y `medir`
// son para cuando no hay cuota o hay que comprobar lo que dijo Gemini, solo con ffmpeg.
// Sin dependencias: Node >= 20.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const FFPROBE = process.env.FFPROBE || path.join(path.dirname(FFMPEG), path.basename(FFMPEG).replace(/ffmpeg/i, 'ffprobe'));
const FUENTE = process.env.OJOS_FUENTE || (process.env.WINDIR ? path.join(process.env.WINDIR, 'Fonts', 'arial.ttf') : ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/TTF/DejaVuSans.ttf', '/System/Library/Fonts/Supplemental/Arial.ttf', '/Library/Fonts/Arial.ttf'].find((f) => fs.existsSync(f)) || 'DejaVuSans.ttf');
export const MAX_FOTOGRAMAS = 48;

const AYUDA = `ojos: mirar y escuchar (ECV)

  ojos <fichero> "<instrucciones>" [--fps N] [--resolucion baja|media|alta] [--modelo id] --salida <revision.md>
      Revision con Gemini (video, audio o imagen). Opciones de siempre: ojos --ayuda-gemini

  ojos hoja <video> [--cada S] [--desde S] [--hasta S] [--ancho PX] --salida <hoja.png>
      Hoja de fotogramas con su tiempo (maximo ${MAX_FOTOGRAMAS}; si no caben, se espacian solos). Sin Gemini.

  ojos medir <audio o video>
      Volumen integrado (LUFS), rango (LU), pico real (dBTP) y silencios de mas de 0,5 s. Sin Gemini.`;

class ErrorUso extends Error {}

export function opciones(argv, conValor) {
  const op = {};
  const sueltos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const nombre = a.slice(2);
      if (!conValor.includes(nombre)) throw new ErrorUso(`Opcion desconocida: ${a}`);
      const v = argv[++i];
      if (v === undefined) throw new ErrorUso(`Falta el valor de ${a}`);
      op[nombre] = v;
    } else sueltos.push(a);
  }
  return { op, sueltos };
}

function numero(v, nombre, porDefecto) {
  if (v === undefined) return porDefecto;
  const n = Number(String(v).replace(',', '.'));
  if (!Number.isFinite(n) || n < 0) throw new ErrorUso(`${nombre} tiene que ser un numero de segundos`);
  return n;
}

// Cuantos fotogramas, cada cuanto y en que rejilla. Si con `cada` salen mas de MAX_FOTOGRAMAS, se espacian.
export function planHoja({ duracion, cada, desde = 0, hasta }) {
  const fin = Math.min(hasta ?? duracion, duracion);
  const tramo = fin - desde;
  if (!(tramo > 0)) throw new ErrorUso(`El tramo esta vacio (desde ${desde} s hasta ${fin} s; el video dura ${duracion} s)`);
  let paso = cada ?? Math.max(tramo / 24, 0.04);
  let aviso = null;
  if (Math.ceil(tramo / paso) > MAX_FOTOGRAMAS) {
    const pedido = paso;
    paso = tramo / MAX_FOTOGRAMAS;
    aviso = `Con --cada ${pedido} salian mas de ${MAX_FOTOGRAMAS} fotogramas: uno cada ${paso.toFixed(2)} s. Para mas detalle, acota con --desde/--hasta.`;
  }
  const n = Math.max(1, Math.ceil(tramo / paso - 1e-9));
  const columnas = Math.min(6, n);
  return { desde, fin, paso, n, columnas, filas: Math.ceil(n / columnas), aviso };
}

// El filtro de ffmpeg: un fotograma cada `paso`, reducido, con su tiempo encima y en rejilla.
export function filtroHoja(plan, ancho = 320, fuente = FUENTE) {
  const f = fuente.replace(/\\/g, '/').replace(/:/g, '\\:');
  const texto = `drawtext=fontfile='${f}':text='%{pts\\:hms\\:${plan.desde}}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=4`;
  return `fps=1/${plan.paso},scale=${ancho}:-2,${texto},tile=${plan.columnas}x${plan.filas}:padding=4:margin=4`;
}

function duracionDe(fichero) {
  const r = spawnSync(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fichero], { encoding: 'utf8' });
  const d = Number(String(r.stdout).trim());
  if (r.status !== 0 || !(d > 0)) throw new Error(`No se pudo leer la duracion de ${fichero}${r.stderr ? `: ${r.stderr.trim()}` : ''}`);
  return d;
}

function hoja(argv) {
  const { op, sueltos } = opciones(argv, ['cada', 'desde', 'hasta', 'ancho', 'salida']);
  const [video] = sueltos;
  if (!video || !op.salida) throw new ErrorUso('Uso: ojos hoja <video> [--cada S] [--desde S] [--hasta S] --salida <hoja.png>');
  if (!fs.existsSync(video)) throw new ErrorUso(`No existe: ${video}`);
  const plan = planHoja({
    duracion: duracionDe(video),
    cada: op.cada === undefined ? undefined : numero(op.cada, '--cada'),
    desde: numero(op.desde, '--desde', 0),
    hasta: op.hasta === undefined ? undefined : numero(op.hasta, '--hasta'),
  });
  if (plan.aviso) console.error(plan.aviso);
  fs.mkdirSync(path.dirname(path.resolve(op.salida)), { recursive: true });
  const args = ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(plan.desde), '-to', String(plan.fin), '-i', video,
    '-vf', filtroHoja(plan, Number(op.ancho) || 320), '-frames:v', '1', op.salida];
  const r = spawnSync(FFMPEG, args, { encoding: 'utf8' });
  if (r.status !== 0 || !fs.existsSync(op.salida)) throw new Error(`ffmpeg fallo: ${(r.stderr || '').trim().slice(-800)}`);
  console.log(`Hoja: ${op.salida} (${plan.n} fotogramas, uno cada ${plan.paso.toFixed(2)} s, de ${plan.desde} a ${plan.fin.toFixed(2)} s). Leela con Read.`);
}

// Lee el resumen de ebur128 y los silencios del stderr de ffmpeg.
export function leerMedida(stderr) {
  const resumen = stderr.slice(stderr.lastIndexOf('Summary:'));
  const valor = (re) => { const m = resumen.match(re); return m ? Number(m[1]) : null; };
  const silencios = [];
  const re = /silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g;
  for (let m; (m = re.exec(stderr));) {
    const fin = Number(m[1]); const dur = Number(m[2]);
    silencios.push({ desde: +(fin - dur).toFixed(2), hasta: fin, segundos: dur });
  }
  return {
    lufs: valor(/I:\s+(-?[\d.]+|-inf) LUFS/),
    rangoLU: valor(/LRA:\s+(-?[\d.]+) LU/),
    picoRealDbtp: valor(/True peak:\s+Peak:\s+(-?[\d.]+|-inf) dBFS/),
    silencios,
  };
}

export function veredictoMedida(m) {
  const avisos = [];
  if (m.lufs === null || Number.isNaN(m.lufs)) avisos.push('Sin audio que medir (o todo silencio).');
  else if (m.lufs > -13) avisos.push(`Muy alto: ${m.lufs} LUFS (para redes, -14 a -16).`);
  else if (m.lufs < -18) avisos.push(`Bajo: ${m.lufs} LUFS (para redes, -14 a -16).`);
  if (m.picoRealDbtp !== null && m.picoRealDbtp > -1) avisos.push(`Pico real ${m.picoRealDbtp} dBTP: puede saturar al convertirlo (deja por debajo de -1).`);
  return avisos;
}

function medir(argv) {
  const { sueltos } = opciones(argv, []);
  const [fichero] = sueltos;
  if (!fichero) throw new ErrorUso('Uso: ojos medir <audio o video>');
  if (!fs.existsSync(fichero)) throw new ErrorUso(`No existe: ${fichero}`);
  const r = spawnSync(FFMPEG, ['-hide_banner', '-nostats', '-i', fichero, '-vn', '-af',
    'ebur128=peak=true,silencedetect=n=-50dB:d=0.5', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 64 * 1048576 });
  if (r.status !== 0) throw new Error(`ffmpeg fallo: ${(r.stderr || '').trim().slice(-800)}`);
  const m = leerMedida(r.stderr);
  const fmt = (v, u) => (v === null || Number.isNaN(v) ? 'sin dato' : `${v} ${u}`);
  console.log(`Medida de ${path.basename(fichero)}`);
  console.log(`- Volumen integrado: ${fmt(m.lufs, 'LUFS')}`);
  console.log(`- Rango: ${fmt(m.rangoLU, 'LU')}`);
  console.log(`- Pico real: ${fmt(m.picoRealDbtp, 'dBTP')}`);
  console.log(`- Silencios (> 0,5 s a -50 dB): ${m.silencios.length ? m.silencios.map((s) => `${s.desde}-${s.hasta} s`).join(', ') : 'ninguno'}`);
  for (const a of veredictoMedida(m)) console.log(`! ${a}`);
}

function gemini(argv) {
  const args = argv[0] === '--ayuda-gemini' ? ['--help'] : argv;
  const r = spawnSync(process.execPath, [path.join(AQUI, 'revisar.mjs'), ...args], { stdio: 'inherit' });
  process.exitCode = r.status ?? 1;
}

function main(argv) {
  const [primero, ...resto] = argv;
  try {
    if (!primero || primero === '--help' || primero === '-h' || primero === 'ayuda') console.log(AYUDA);
    else if (primero === 'hoja') hoja(resto);
    else if (primero === 'medir') medir(resto);
    else gemini(argv);
  } catch (e) {
    console.error(e instanceof ErrorUso ? e.message : `Error: ${e.message}`);
    process.exitCode = e instanceof ErrorUso ? 2 : 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase()) {
  main(process.argv.slice(2));
}
