---
name: subtitulos
description: "Subtitulos de un video: palabra a palabra o por grupos cortos sacados de los tiempos de la voz (ElevenLabs con marcas, alineado forzado o transcripcion), en el estilo de la casa (blanco, sin caja, contorno y sombra suave), dentro de la zona segura de 9:16 o abajo en horizontal, quemados en el video con ffmpeg o pintados en el motor de motion. Usala cuando pidan 'ponle subtitulos', 'los subtitulos van desfasados', 'se tapan con los botones' o 'subtitulos palabra a palabra'. La voz y sus tiempos salen de voz-y-audio."
---

# subtitulos

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (`video srt`, `video subtitulos`, `video zonas`).

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## 1. Tiempos
- Lo mejor: las marcas por palabra de la propia locución (`video voz … --marcas palabras.json`).
- Si la voz ya existe: alineado forzado (ElevenLabs, ~1 crédito por segundo) o transcripción con tiempos por palabra.
- Formatos que entiende `video srt`: `[{"texto","inicio","fin"}]`, el `alignment` de ElevenLabs o `{words:[…]}`.

## 2. Bloques
```
video srt palabras.json --palabras 3 --max-car 24 --salida subs.srt     # 9:16
video srt palabras.json --palabras 5 --max-car 36 --salida subs.srt     # 16:9
```
- Corta en cada punto, en pausas de más de 0,6 s y al llegar al tope; un bloque aguanta hasta el siguiente si el hueco
  es de menos de 0,25 s (sin parpadeos).
- Revisa el .srt a mano: cifras en número aunque la voz las diga en letra, nombres propios bien escritos, nada de
  bloques de una palabra suelta que dure 0,1 s (júntala con la siguiente).
- Ninguna palabra sola en una línea. En pantalla, como mucho 6 palabras.
- Lectura:
  - ≤21 caracteres por segundo;
  - una pausa de ≥0,62 s siempre cierra el bloque;
  - ningún bloque dura menos de 0,95 s salvo que se encadene.
- Son los gráficos con texto los que se apartan de la franja de subtítulos, no al revés.
- Cada bloque empieza en su primera palabra (±0,08 s tras una pausa) y nunca desaparece antes de que acabe la voz.
- Los rótulos que no son subtítulo aguantan ≥0,5 s + 0,3 s por palabra.

## 3. Quemar (ffmpeg)
```
video subtitulos video.mp4 subs.srt [--tamano 0.045] [--alto 0.76] [--color FFFFFF] --salida con-subs.mp4
```
- `--tamano`: alto de letra en fracción del alto del vídeo (0,045 ≈ 86 px en 1920; mínimo 32 px en 9:16 y 26 px en 16:9).
- `--alto`: dónde queda el borde de abajo del texto (0,76 en 9:16 = y≈1460, justo encima de lo que tapa la interfaz;
  en 16:9 usa ~0,92).
- Márgenes laterales del 14 %: el texto parte línea antes de entrar en la columna de botones.
- Para un estilo propio (palabra activa resaltada, otra fuente) haz un `.ass` y pásalo: se quema tal cual.
- Comprueba un fotograma por bloque con `video zonas con-subs.mp4 --en <s> --salida z.png` y míralo.

## 4. En el motor (Remotion/HyperFrames)
Si el vídeo es por código, pinta los subtítulos en el motor con los mismos tiempos (página por bloque, palabra activa
por su punto medio) y el mismo estilo: texto claro, contorno o sombra suave, nunca caja. Sobre fondos claros, un velo
radial suave detrás en vez de caja.
- Estilo karaoke (opcional): la palabra activa se rellena de izquierda a derecha durante su ventana; el resto, a
  opacidad ~0,45.
- La palabra clave del plano (la de `timing-con-voz`) puede ir en el color de acento.
