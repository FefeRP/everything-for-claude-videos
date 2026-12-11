---
name: revisar-video-audio
description: "Mirar y escuchar con Gemini: manda un video, audio o imagen y obtiene una revision detallada (que se ve y se oye, marcas mm:ss, fallos, sugerencias, veredicto). Usala para revisar un render o una promo (sincronia de efectos, volumenes, saturacion, texto, cortes), un audio o una captura de una interfaz, o cuando digan 'mira este video', 'escucha este audio', 'revisa la promo' o 'que tal se ve esta captura'. Sin cuota de Gemini, ensena a revisar con fotogramas y medidas de ffmpeg. No es para analizar virales ni para decidir que cambiar en un video: eso es de los oficios de Redes y Video, que la usan."
---

# revisar-video-audio

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `ojos` (ver «Herramientas» en la skill `ecv`; `ojos --help`). Usa TU clave de Gemini (`GEMINI_API_KEY`).

## B. Hacer la revisión
0. Necesitas TU clave de Gemini (gratis en https://aistudio.google.com/apikey): variable `GEMINI_API_KEY`, o una
   línea `GEMINI_API_KEY=…` en `~/.config/ecv/gemini.env` (o el fichero que diga `GEMINI_ENV`). Nunca la muestres.
1. Orden (timeout del Bash 600000 ms; tarda de 30 s a 2 min):
   ```
   ojos "<ruta del fichero>" "<instrucciones>" [--fps 4] [--resolucion alta] --salida "<carpeta>\revision-gemini-<nombre>.md"
   ```
   La salida va a la carpeta del vídeo o del proyecto. Nunca suelta.
2. Comprueba que el .md existe y empieza por "# Revision de". Si falló, mira el punto F y repite una vez si tiene arreglo.
3. Informe: veredicto (listo / retocar / rehacer), los 3-5 problemas más graves con su mm:ss y el coste de la cabecera.

## D. Opciones y consumo (gemini-3.8-flash; medido el 2026-10-03)
- Formatos: mp4/mov/webm, mp3/wav/ogg/flac/m4a, png/jpg/webp. Máximo 2 GB (lo rechaza sin subir nada).
- Modelo: el de por defecto. Solo si piden máxima finura: `--modelo gemini-3.1-pro-preview` (unas 3 veces más caro).
- `--fps`: 1 por defecto. Clips de menos de 2 min donde importa la sincronía de efectos: `--fps 4`. Vídeos largos: 1.
- `--resolucion alta`: solo si hay texto pequeño que leer (gasta 4 veces más en vídeo).
- Coste típico: clip de 43 s a `--fps 4` = 0,03 $; audio corto o captura = 0,01 $ (hasta el 31-12-2026; luego el doble).
  La cabecera de cada revisión dice tokens y coste. En plan gratuito hay límite diario.

## E. Plantillas de instrucciones para Gemini (copia y ajusta)

### Vídeo con música y efectos, sin voz
```
Es un video <promocional / reel / demo> sin voz: solo musica y efectos de sonido (whoosh, clics, impactos, risers). Revisa:
1) Sincronia: para cada efecto, el evento visual al que corresponde (corte, entrada de texto, zoom, transicion) y si llega antes, a la vez o despues, con el desfase aproximado.
2) Volumenes: equilibrio musica/efectos, efectos que tapan o no se oyen, saltos bruscos, saturacion o distorsion, clics o cortes, final de la musica (corte seco o fundido).
3) Texto en pantalla: legible a tiempo, tamano, contraste, erratas, textos cortados o fuera de margen.
4) Movimiento: zooms y transiciones (suaves o bruscos), cortes en mal momento, ritmo, escenas que sobran.
5) Inicio y final: gancho en los 3 primeros segundos, llamada a la accion y cierre claros.
Contexto: <de que es, publico, duracion objetivo>.
```
Opciones típicas: `--fps 4`.

### Audio solo
```
Es un audio (<musica / mezcla de efectos / locucion / sintonia>). Revisa con marcas mm:ss: volumen general y picos, saturacion o clipping, distorsion, ruido de fondo o zumbidos, silencios raros, clics o cortes, equilibrio entre elementos, inicio y final (fundido o corte seco). Si hay voz, transcribela. Di si esta listo para publicar y que retocarias.
```

### Captura de una interfaz
```
Es una captura de una interfaz (<web / panel / app>, <que pantalla es>). Revisa: legibilidad y contraste del texto, jerarquia visual, alineacion y espaciado, botones y estados, textos cortados, erratas o mezcla de idiomas, elementos rotos o desbordados, coherencia de colores y tipografias. Ubica cada problema (arriba a la izquierda, en la tarjeta X...).
```

## F. Cómo leer el resultado y qué hacer si falla
- Secciones fijas: Resumen, Qué se ve / se oye, Línea de tiempo (vídeo), Problemas (alta/media/baja), Sugerencias,
  Veredicto (listo / retocar / rehacer), y al final las líneas «VEREDICTO: …» y «NOTA: N/10» (la herramienta las pide
  y le da la fecha de hoy). Si faltan, la revisión no vale: repítela.
- Lo que dice Gemini se comprueba antes de creerlo: las marcas son aproximadas (±1 s a 1 fps, ±0,25 s a 4 fps) y da falsos
  positivos. Antes de cambiar algo por un problema de gravedad alta, míralo en el vídeo o en su código (frame = segundos ×
  fps del proyecto: 00:07 a 30 fps = frame 210).
- "Aviso: la respuesta termino por MAX_TOKENS": está cortada; repite con instrucciones más concretas.
- Errores (todos con mensaje claro; el fichero subido se borra solo):
  - "No hay clave de Gemini" o "no es valida": revisa `GEMINI_API_KEY` (variable o `~/.config/ecv/gemini.env`). Nunca la muestres.
  - "cuota DIARIA": se renueva cada día (medianoche, hora del Pacífico). Mientras, `--modelo gemini-3.5-flash-lite` o el punto G.
  - "demasiadas peticiones seguidas": espera un minuto y repite. "Gemini responde 503": reintenta solo.
  - 404 del modelo: prueba `--modelo gemini-3.5-flash`. "tarda demasiado en procesar": recorta el vídeo y repite.

## G. Sin Gemini (sin cuota, sin red o para comprobar lo que dijo)
- `ojos hoja <video> [--cada 0.25] [--desde s] [--hasta s] --salida hoja.png`: hoja de fotogramas numerados con su
  tiempo. Léela con Read (es una imagen) y revisa cada corte de cerca.
- `ojos medir <audio o video>`: volumen integrado (LUFS), pico real, rango y silencios. Para redes, un solo objetivo: −14 LUFS
  integrados y pico real de −1,5 dBTP.
- Escribe tú la revisión con las mismas secciones del punto F y di en ella que va sin Gemini.
