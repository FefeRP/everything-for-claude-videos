# Aprendido: render-y-entrega

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-video-0401] 2026-10-26: En Remotion, más de 3 de concurrencia falla en una máquina de 3 núcleos. Un render pone la máquina al 100 % y PowerShell se queda sin tiempo: no lances nada pesado al lado.
- [L-video-0402] 2026-10-21: Tiempos de referencia: 63 s a 1080x1920 y 60 fps con WebGL, 45-50 min; 60 s de HyperFrames con three.js a 30 fps, escala 0,75 y 3 trabajadores, ~10 min. El % del log avanza a saltos: no está colgado.
- [L-video-0403] 2026-11-26: Un render lanzado en segundo plano dentro de la sesión muere cuando la sesión se corta: desacoplado con `video fondo`. HyperFrames hace un render a la vez por cuenta («Waiting for another render»).
- [L-video-0404] 2026-10-26: Con el TEMP del sistema el paquete de Remotion desapareció a mitad del render (404 al leer el audio) y los bundles llenaron el disco: TEMP propio y borrarlo al acabar.
- [L-video-0405] 2026-11-12: Los vídeos largos con WebGL perdían el contexto: por tramos de 7-8 s con un navegador nuevo cada uno, unidos con el filtro concat.
- [L-video-0406] 2026-10-10: Con crf 18 y grano salían 9,6-18 Mbps, por encima del nivel H.264, y el vídeo se atascaba en el móvil. Funcionó: crf 20, maxrate 4500k, bufsize 9000k, profile high, level 4.0, g 48, cfr y 48 kHz (~4 Mbps).
- [L-video-0407] 2026-10-25: crf 16 dio 118 MB para 45 s sin ganancia visible: la entrega va a crf 18-20. El grano infla el fichero; para un tope de tamaño, x264 en dos pasadas a bitrate fijo.
- [L-video-0408] 2026-10-25: JPG en 4:4:4 rompen el render de Remotion («source image cannot be decoded»): pásalos antes a yuv420p.
- [L-video-0409] 2026-10-24: Vídeo en una web: faststart, Range/206 (Safari no lo reproduce sin 206) y preload="metadata". Para probarlo con Playwright hace falta channel chrome (su Chromium no trae H.264).
- [L-video-0410] 2026-11-27: Un fotograma suelto negro (una imagen que no llegó a pintarse) se arregla en el máster con freezeframes del anterior; receta en `../ecv/biblioteca/recetas-ffmpeg.md`.
- [L-video-0412] 2026-10-10: Para mezclar planos de distintos generadores: todo a 24 fps CFR, el mismo grano para todos y un eq suave.
- [L-20261202-02d4] 2026-12-02: Antes de un render de HyperFrames mira el disco libre: no arranca con menos de 1 GB y con 3 workers guarda los fotogramas en disco (~1,1 GB para 42 s). Con poco disco, -w 1 (van directos al codificador) y borra las cachés viejas de %TEMP%\hyperframes-extract-cache-* (~340 MB por render).
- [L-20261202-2f2a] 2026-12-02: Si el render pide más disco del que hay, sácalo en tramos mudos (~16 s, frontera en múltiplos de 1/fps), únelos con concat -c copy (mismo codificador y ajustes) y pon el sonido después: los fotogramas cuadran exactos. Comprueba las uniones con `video revisar`.
- [L-20261203-ffaa] 2026-12-03: Al grabar una web fotograma a fotograma, manda las capturas por tubería a ffmpeg (image2pipe) directo a mp4; nunca PNG sueltos en disco (1.500 capturas llenaron 1,1 GB y tumbaron otros servicios) ni grabes con menos de 500 MB libres.
