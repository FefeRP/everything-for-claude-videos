# Recetas de ffmpeg

Órdenes que se repiten pero no merecen subcomando de `video`. ffmpeg: el del PATH (o la variable `FFMPEG`) (no está
en el PATH). Lo de siempre (formato, mezcla, volumen, subtítulos, unir, revisar, entregar) va con `video`.

## Acabado del máster (barato aquí, caro en el motor)
- Grano y viñeta:
  `-vf "noise=c0s=5:c0f=t+u,vignette=PI/7" -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p`
- Bloom suave (sobre gbrp):
  `-vf "format=gbrp,split[a][b];[b]scale=iw/2:-2,lutrgb=r='max(val-165,0)*2.6':g='max(val-165,0)*2.6':b='max(val-165,0)*2.6',gblur=sigma=16,scale=iw*2:-2[g];[a][g]blend=all_mode=screen:all_opacity=0.5,format=yuv420p"`
- Unir imagen nueva muda con la mezcla del máster anterior sin remezclar:
  `ffmpeg -i mudo.mp4 -i master-anterior.mp4 -map 0:v -map 1:a -c copy -shortest salida.mp4`
  (o `video cambiar-audio mudo.mp4 master-anterior.mp4 --salida salida.mp4`).

## Arreglos
- Fotograma suelto negro o en blanco en el fotograma N (lo encuentra `video revisar`):
  `-vf "split[x][y];[x][y]freezeframes=first=N:last=N:replace=N-1"`
- Tope de bitrate para que no se atasque en el móvil (~4 Mbps):
  `-c:v libx264 -crf 20 -maxrate 4500k -bufsize 9000k -profile:v high -level:v 4.0 -g 48 -fps_mode cfr -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart`
- Tamaño máximo (p. ej. < 50 MB): x264 en dos pasadas a bitrate fijo = tamaño*8 / duración, menos el audio.
- JPG en 4:4:4 que rompen el motor: `ffmpeg -i in.jpg -pix_fmt yuvj420p out.jpg`. Fotos de más de 2160 px: redúcelas.
- Recortar el silencio final de una voz: `-af "areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"`

## Comprobar
- Lado a lado de dos versiones (para comparar o para Gemini):
  `ffmpeg -i v1.mp4 -i v2.mp4 -filter_complex "[0:v]scale=540:960,fps=30[a];[1:v]scale=540:960,fps=30[b];[a][b]hstack" -an lado.mp4`
- Portada como sale en el perfil (3:4 a 240 px):
  `ffmpeg -ss <s> -i video.mp4 -frames:v 1 -vf "crop=ih*3/4:ih,scale=240:-2" portada-perfil.png`
- Caja del alfa de una capa con transparencia (que nada toque el borde):
  `ffmpeg -c:v libvpx-vp9 -i capa.webm -vf "alphaextract,bbox" -f null - 2>&1 | findstr bbox`
- Capa transparente provisional mientras se renderiza la buena:
  `ffmpeg -f lavfi -i color=black@0:size=1080x1920:rate=30,format=yuva420p -t <s> -c:v libvpx-vp9 vacia.webm`
- Calidad de un empalme (objetivo PSNR ≥ 45 dB en los bordes):
  `ffmpeg -i nuevo.mp4 -i viejo.mp4 -lavfi psnr -f null -`
- Huecos en la música (Gemini no los oye):
  `-af "highpass=200,lowpass=4000,silencedetect=n=-45dB:d=0.3" -f null -`
