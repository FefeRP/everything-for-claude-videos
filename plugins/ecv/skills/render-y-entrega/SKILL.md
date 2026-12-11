---
name: render-y-entrega
description: "Sacar un video terminado: formatos (9:16 reels, 16:9 horizontal, 1:1, 4:5) recortando o con fondo, zonas seguras de cada red, renders largos en una máquina sin GPU (desacoplados, por tramos, con TEMP propio), codificar para subir (H.264 yuv420p, faststart, AAC, -14 LUFS, tope de bitrate para el movil), comprobar lo tecnico y entregarlo sustituyendo la version anterior. Usala cuando pidan 'pasalo a vertical', 'version para reels', 'exportalo', 'el video se atasca en el movil', 'el render no acaba' o 'entregalo'. Para mirar si se entiende, revisar-video-audio."
---

# render-y-entrega

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (`info`, `formato`, `zonas`, `fondo`, `revisar`, `entregar`). Para mirar: `ojos`.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## 1. Formato
- Horizontal 1920x1080 por defecto; reels 1080x1920; 1:1 y 4:5 solo si los piden.
- Pasar de uno a otro: `video formato in.mp4 --aspecto 9:16 --modo recortar|fondo|barras [--x 0.3] --salida out.mp4`.
  Recortar si lo importante cabe (mueve el corte con `--x`); `fondo` (el mismo vídeo desenfocado detrás) si no; barras
  solo en último caso. Si es por código, mejor renderizar el formato nativo que recortar.
- Zonas seguras en 9:16: `video zonas out.mp4 --en <s> --salida z.png` y míralo. Texto, subtítulos y caras dentro del
  recuadro verde (arriba hasta y≈269; abajo libre el 23 %; derecha libre el 14 %).
- Portada: compruébala recortada a 3:4 y vista a 240 px, que es como sale en el perfil.

## 2. Render sin GPU (medido en 3 núcleos)
- Desacoplado siempre: `video fondo --nombre <pieza> --carpeta <dir> -- <orden>` (TEMP propio que se borra al acabar,
  log y estado). Espera con un bucle `until` sobre `video fondo --ver <pieza>`, no con sleep ni dentro de la sesión.
- Antes de relanzar: mira el log y los ficheros de salida, y cierra el render viejo de esa pieza (no los de otros
  proyectos). Uno a la vez; nada pesado al lado (una medida en paralelo lo bajó de 1,8 a 0,3 %/min).
- El código compila y unos segundos de prueba salen bien antes del render largo.
- Tope de 1 h por tanda de trabajo: lo largo, por tramos de 7-8 s y `video unir`.
- Deja 20-25 GB libres en el disco: los bundles de los motores llenaron el disco una vez.

## 3. Entregar
```
video entregar final.mp4 --para 9:16 --max-s 45 --salida entrega.mp4
```
H.264 high, yuv420p, faststart, AAC 192k, −14 LUFS / −1,5 dBTP, audio cortado a lo que dura la imagen; avisa de lo que
no cumpla (formato, duración, volumen, pico). Si pesa demasiado o se atasca en el móvil, la receta de tope de bitrate
está en `../ecv/biblioteca/recetas-ffmpeg.md`.

## 4. Comprobar y avisar
1. `video revisar entrega.mp4` (destellos, negros, congelados, volumen) y `ojos hoja` para el ojo.
   - `video cortes entrega.mp4`: ningún tramo de más de 5 s sin cambio de escena en un reel; ritmo sin metrónomo.
   - Si hay voz con claves: `video timing` (cada golpe en su palabra).
   - En promos y anuncios, la tarjeta final (marca o llamada) se queda entera y legible ≥1,5 s, con deriva y sin
     cortarse (mírala con `ffmpeg -sseof -1.5`).
   - Pesa menos de 100 MB.
   - Fotosensibilidad: nunca 3 o más destellos (cambio de luz ≥10 %) en un mismo segundo.
   - La duración se mide en el flujo de vídeo, no en el contenedor (±1 fotograma).
   - En un retoque solo de imagen, el audio sale idéntico al anterior: compara su sha256.
   - Hoja de revisión: 1 fps en 6x3 más los fotogramas exactos del gancho (0 s) y del final.
2. `revisar-video-audio` con preguntas cerradas y la lista de todos los cambios pedidos.
3. Guarda la versión anterior en la carpeta del proyecto, entrega la nueva por tu canal (mismo sitio y nombre
   que la anterior, título claro) y avisa una sola vez. Solo la última versión buena.
