# Aprendido: montaje

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-video-0001] 2026-10-20: Una salida en falso es un trozo que se repite tras una pausa de 0,3 s o más: se queda la última toma, no la primera.
- [L-video-0002] 2026-10-20: El transcriptor a veces estira una palabra hasta la siguiente: corta cada palabra donde empieza la siguiente y encaja los cortes en la rejilla de fotogramas.
- [L-video-0003] 2026-11-14: Unir con `concat -c copy` trozos recodificados por separado (otro SPS/PPS o time_base) dejó 29 s de imagen congelada: une con el filtro concat recomprimiendo (`video unir`) y comprueba con freezedetect.
- [L-video-0004] 2026-11-14: Para sacar fotogramas sueltos usa `select=not(mod(n,k))`, nunca `fps=N` (duplica o se salta fotogramas).
- [L-video-0005] 2026-11-26: El usuario quiere el montaje planeado antes de editar, micro natural, sin zooms sobre la cámara a pantalla completa, fondos lisos gris o negro y sin contornos.
- [L-video-0006] 2026-11-22: Si una pieza aburre, no se retoca: se estudian las mejores de su tipo y se rehace desde cero.
- [L-video-0007] 2026-11-23: Cada versión nueva lleva todos los cambios pedidos desde el principio, no solo los últimos: lleva la lista y confírmala antes de entregar.
- [L-20261205-34fd] 2026-12-05: En piezas animadas sin cortes duros (iris, zambullidas) el ritmo se mide por cambios graduales y por el tramo más largo sin cambio (`video cortes`): más de 5 s con la misma escena en divulgación es un tramo muerto.
- [L-20261205-5c15] 2026-12-05: En divulgación retiene una cámara virtual que no para: un mundo continuo con zooms y viajes entre escenas (de lo grande a lo concreto y vuelta) y un cambio de encuadre cada 1-2 s ligado a la voz. Los planos fijos donde solo aparecen elementos no enganchan aunque el dibujo sea bueno.
- [L-20261205-8a1b] 2026-12-05: Receta medida de un explicador ilustrado viral: 0 cortes duros (fundidos de 0,4-0,6 s o zoom a través de un objeto), un mundo nuevo cada 5-7 s (nunca más de 8), dentro del plano un evento cada 1-2 s, la acción entra con su palabra (0 a −0,25 s), 3-4 escenarios que vuelven con otra luz, un solo acento que brilla, subtítulo karaoke abajo y rótulo mono arriba. Cámara: empuje ×1,2-3 en 2-3 s al presentar algo, quieta cuando se mueve el objeto.
- [L-20261205-e710] 2026-12-05: Para acortar un vídeo hecho con voz nueva sin re-renderizar: remapéalo por palabras ancla (trim + setpts lineal por trozo), un fichero por trozo y concat al final. Un solo filtro con muchos trims de las mismas entradas no sirve: cada entrada se consume una vez.
- [L-20261205-7500] 2026-12-05: `video cortes` no ve barridos ni cambios sobre fondos claros casi iguales, ni punch-ins sobre fondos oscuros, ni zooms a través graduales: antes de creerte un hueco «sin cambio» largo, contrástalo con el plan y con una hoja de fotogramas cada 0,25 s.
- [L-20261204-6065] 2026-12-04: Con acrossfade de X ms sin mover la sincronía, cada tramo lleva X de más con sonido real; si es relleno de apad, el fundido cruza contra silencio y deja un bache de ~80 ms que suena a corte seco. Para un rebobinado, fps antes de reverse, que así guarda pocos fotogramas en memoria. (provisional)
