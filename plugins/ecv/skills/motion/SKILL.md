---
name: motion
description: "Motion graphics por codigo para videos: promos, reels, explicativos y demos de producto con Remotion o HyperFrames (HTML + GSAP/three.js renderizado a video). Plano a plano colgado de los tiempos de la voz, curvas y muelles con caracter, camara que nunca se para, interfaces de apps recreadas identicas desde su DOM/CSS real (nunca inventadas), stills y hoja antes del render, y render largo en una máquina sin GPU. Usala cuando pidan 'haz el motion', 'anima esta promo', 'video por codigo', 'recrea la app en el video' o retoques de imagen de un video hecho por codigo. Para la voz y la mezcla, voz-y-audio; para formatos y entrega, render-y-entrega; para mirarlo, revisar-video-audio."
---

# motion

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (ver «Herramientas» en la skill `ecv`); para mirar, `ojos`. Criterio de movimiento detallado: las skills
`motion-graphics` (y sus `motion-*`); API de Remotion: la documentación de Remotion; cualquier otra
librería, `find-docs` en la versión del `package.json`.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## 0. Qué motor
- **HyperFrames** (HTML + GSAP/three.js, un fichero por pieza): lo que más se ha usado en 2026-11 para reels y promos.
  El kit (`mg.mjs render|stills|lint|preview`, `audio.mjs`, `voz.mjs`) viene en este plugin:
  `../motion-graphics/kit` (cópialo a la carpeta de tu vídeo y `npm install --ignore-scripts`).
- **Remotion** (React): si el proyecto ya lo usa o necesita su ecosistema.
- Referentes: keynotes de producto, explicadores de divulgación y webs de software cuidadas. Fondos llenos y hechos por código
  (capas, paralaje, luz, partículas), nunca un degradado plano ni stock.

## 1. Plano a plano
1. Primero la voz (`voz-y-audio`) con tiempos por palabra: todo se cuelga de ellos (ventanas `t0/t1` por frase).
   **Cada elemento llega en su palabra con `timing-con-voz`:**
   - `video tiempos` y la hoja de golpes;
   - llegada a clave − 3 fotogramas, apariciones ≥12 f antes;
   - la cámara viaja en la pausa y acentúa en la palabra;
   - se mide con `video timing --zona`.
2. Cada frase, un solo foco (la cifra, el objeto, la pantalla que explica) y el puente al siguiente: el objeto se
   convierte en el plano siguiente. Transiciones con motivo; sin cortes a negro.
   - Las costuras y su catálogo, en `../ecv/biblioteca/transiciones-con-motivo.md`. Ley del vector: mismo eje y sentido a los
     dos lados; algo sobrevive al corte.
   - Los recursos (cámara, ritmo, fichas de explicador, tipografía, curvas), en `../ecv/biblioteca/planos-explicador.md`.
   - Con una referencia de estilo, `clonar-estilo`.
3. El gancho escrito y visible desde el fotograma 0. Un fondo propio por frase, que entra con ella. Sin jerga.
4. **La pieza se escribe como un prompt por bloques** (para ti o para un subagente):
   - Bloques: `<entradas>` (con valores por defecto), `<direccion>` (paleta en hex, cifras en vez de adjetivos y una
     lista «Prohibido:» concreta), `<estructura>` (tiempos colgados de `T.clave`), `<construccion>` (todo en `seek(t)`),
     `<trampas>` y `<arranque>`.
   - El `<arranque>` es una puerta: la hoja de golpes y 4-6 stills con nombre **antes** de escribir código.
   - Una idea en una línea y un objeto que no sale nunca de pantalla.
   - Tres momentos fuertes mejor que diez flojos.
   - Las frases en pantalla, cerradas: sin eslóganes añadidos.
   - Empieza por la plantilla que encaje de `../ecv/biblioteca/plantillas-motion/` (índice en su `LEEME.md`).
   - Los recursos (una forma que cambia de estado, muelles sumados, potencias de diez, física precalculada…), en
     `../ecv/biblioteca/efectos-por-codigo.md`.

## 2. Movimiento
- Entradas expo/quint-out; viajes in-out; salidas ease-in y ~60 % de lo que dura la entrada; nunca linear.
- Muelles con amortiguación (fracción de la crítica) 0,6-0,7 en lo grande y 0,4-0,5 en lo pequeño.
  - 0,4-0,5 es rebote de dibujo animado: va con el estilo 2D, pero es una decisión, no un descuido.
  - Muelles solo en transformaciones, nunca en la opacidad.
  - Nunca desde `scale(0)`: desde 0,82-0,9.
- Duración según la distancia: un recorrido largo dura más que uno corto (`planos-explicador.md` §6).
- Escalonado de 0,05-0,08 s, irregular mejor que uniforme, total ≤0,8 s. Una micro-acción cada 0,2-0,5 s.
- Paralaje con un solo valor de cámara `c`: cada capa en `x = base − factor·c`.
  - Detrás: 1 : 0,6 : 0,3.
  - **Capa de primer plano por delante a 1,4-2,2**, desenfocada y en las esquinas.
- La cámara nunca se para: empuje 1,03-1,07 y deriva lenta por plano.
  - Zoom que se note (un +4 % no se ve), animado en logaritmo de la escala.
  - Cámara con `sine.inOut`; objetos con expo/quint.
  - **Sin efecto PowerPoint:**
    - el mismo movimiento en todos los planos es el fallo;
    - nunca 3 planos seguidos empujando hacia dentro;
    - acentos (empuje rápido, golpe, barrido) en ≤1/3 de los planos y ≤8 empujes por minuto;
    - tabla de movimientos en `planos-explicador.md` §3.
- Objetivo medible:
  - como mucho un 10-15 % del tiempo quieto, rachas quietas ≤0,5 s, ningún corte duro;
  - **ningún tramo de más de 5 s sin un cambio de escena** (`video cortes`: «lo más largo sin ningún cambio»).
  - Excepción: un único aguante largo (≥1 s) en la frase clave, vivo con deriva.
- Nada de los tics por defecto: fade de 24 px con `power3.out` en todo, blur-in en todo, escalonado uniforme de 0,08 s.

## 3. Interfaces de producto (fidelidad)
1. Saca el DOM+CSS real de la app (instantánea o captura del navegador) y sus tokens (colores, tipografías,
   espaciados) a un `tokens.css`. Nada a ojo.
2. Construye cada pantalla con esos tokens y las capturas reales al lado. Solo lo que la app hace hoy.
3. Antes del render final compara stills contra capturas reales y ajusta; los destacados enmarcan el elemento entero
   con margen (14 px a 1080p), ajustados a sus píxeles reales.
4. Los cambios de estado van con **una sola forma que no se corta**:
   - un contenedor que pasa de botón a cargando, a ✓, a aviso;
   - sus medidas, con muelles sumados como función pura de `t`;
   - los estados, en una tabla de tiempos;
   - un cursor que hace la acción.
   - Receta: `efectos-por-codigo.md` §1.

## 4. Comprobar antes del render completo
1. Tipos/lint del motor (`npx tsc --noEmit` o `mg.mjs lint`).
2. Stills de 20-30 instantes, incluidos los cruces entre planos; mira cada uno a tamaño real (texto que se pisa,
   máscaras que cortan cursivas, etiquetas que tapan, nada fuera de la zona segura: `video zonas <still>`).
   - Cada costura a −0,2 / 0 / +0,2 s: un solo movimiento y ningún fotograma vacío.
   - Solapes cada 0,5 s.
3. Determinismo:
   - nada de `Date`, `requestAnimationFrame`, `Math.random` sin semilla ni transiciones CSS;
   - más de ~40 elementos con blur, `radial-gradient` o `clip-path` a la vez dan fotogramas negros: hornéalos a PNG.
4. Render corto de prueba (unos segundos) antes del largo.

## 5. Render sin GPU (medido en 3 núcleos)
- Siempre desacoplado: `video fondo --nombre <pieza> --carpeta <render> -- <orden de render>` y espera con un bucle
  `until` sobre `video fondo --ver`. En segundo plano dentro de la sesión muere al cortarse.
- Render mudo; el audio se pone después con `video cambiar-audio` (cambiar la mezcla no obliga a re-renderizar).
- Uno a la vez por cuenta; nada pesado al lado. Vídeos largos por tramos de 7-8 s unidos con `video unir`.
- Coste: 1080p ~7-11 s por segundo de vídeo; shaders a pantalla completa mucho más (escala 0,3-0,75, 30 fps).
- Grano, viñeta y bloom en el máster con ffmpeg (`../ecv/biblioteca/recetas-ffmpeg.md`), no en el motor.
- Desenfoque de movimiento por subfotogramas (4-8 instantes por fotograma mezclados con `tmix`):
  - solo en los tramos rápidos, renderizados aparte;
  - los contadores leen el tiempo del fotograma.

## 6. Revisar
`video revisar` (destellos, negros, congelados), `video timing` (cada clave en su palabra), `video cortes` (tramos
sin cambio, ritmo de metrónomo) y `revisar-video-audio` con el guion en el prompt y preguntas
cerradas (¿se entiende a la primera?, ¿engancha en 2 s?). Comprueba lo que diga Gemini en el fotograma real antes de
corregir.
