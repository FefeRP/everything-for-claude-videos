# Aprendido: subtitulos

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-video-0301] 2026-10-04: El estilo de la casa: solo texto blanco con sombra suave, sin caja ni pegatinas.
- [L-video-0302] 2026-11-26: En 9:16 los subtítulos van entre y 1330 y 1470 (de 1920), con 60-70 px de aire respecto a lo que tienen encima; el 23 % de abajo queda libre para la interfaz de la red.
- [L-video-0303] 2026-10-20: Palabra a palabra: hasta 5 por página en 16:9 y 3-4 en 9:16; mínimo 26 px en 16:9 y 32 px en 9:16. Una cifra de dos palabras empieza página nueva.
- [L-video-0304] 2026-10-20: La palabra activa se asigna por su punto medio, no por su inicio.
- [L-video-0305] 2026-11-24: Dominios y cifras se dicen en letra en la voz pero en los subtítulos van en cifra: corrige el .srt, no la voz.
- [L-video-0306] 2026-11-22: Velos claros detrás del texto crean franjas visibles: sobre fondo claro, mejor un velo radial suave o una píldora de cristal muy sutil, nunca una caja.
- [L-video-0307] 2026-11-30: Con un .srt directo, libass mide en 384x288 y el tamaño y el margen salen fuera de la imagen: `video subtitulos` lo pasa a .ass con la resolución del vídeo. drawtext se cuelga en una máquina sin GPU (sin fontconfig).
- [L-20261204-bf9a] 2026-12-04: Al paginar, si la palabra siguiente cierra frase (punto, coma, interrogación), la página actual admite una más: si no, queda una palabra huérfana un instante en pantalla.
- [L-20261206-ac7b] 2026-12-06: Si el color del subtítulo cambia con el fondo, elígelo una vez por frase, con la escena en que empieza (primera palabra + 0,1 s) y por lo que queda justo debajo del texto (L-20261207-35b0), no fotograma a fotograma ni por el fondo general: así no sale blanco sobre claro u oscuro sobre oscuro en los barridos.
