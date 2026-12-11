# Aprendido: clips-ia

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-video-0501] 2026-10-09: Tirar demasiado del modelo barato (Wan, ~0,085 $/s) en una misma escena provoca fallos visuales y rompe la continuidad: limítalo a planos concretos y reserva el caro (Seedance 2.5, ~0,46 $/s) para los planos narrativos clave.
- [L-video-0502] 2026-10-30: Si el usuario dice que un modelo es muy caro, busca el mejor calidad-precio entre alternativas (Seedance 2.0, Kling…) en vez del más potente, salvo que haga falta lipsync.
- [L-video-0503] 2026-10-30: Un logo en un vídeo generado se incrusta en la imagen de partida antes de generar, no encima después: así recibe la luz y la perspectiva del escenario.
- [L-video-0504] 2026-10-10: El lipsync de IA mueve la boca con su propio audio: hay que recolocar la voz real palabra a palabra (±0,2 s). Nunca «without moving» en el prompt.
- [L-video-0505] 2026-11-11: El usuario descartó los generadores de vídeo «todo en uno» para las promos («bastante malo»): las promos van por código; IA solo para planos que no se pueden hacer así.
- [L-video-0506] 2026-10-10: Corregir un vídeo caro: dos opciones con su precio exacto y ningún gasto sin su sí.
- [L-video-0507] 2026-11-12: Los cortes de un vídeo generado se detectan con scdet de ffmpeg; los planos realistas se etiquetan como IA (art. 50 de la ley europea de IA).
- [L-20261204-f97b] 2026-12-04: Para cambiar fondo, luz, ropa u objeto de una toma ya grabada no se genera de cero: se edita el tramo (Kling Omni video-edit ~0,095 $/s a 720p, 3-10 s; Seedance 2.5 video-edit ~0,33 $/s a 720p, 4-30 s; precios del 04-12-2026), recortando antes solo el tramo porque se cobra por segundo de fuente. El /estimate da la tarifa como frase, no como número.
