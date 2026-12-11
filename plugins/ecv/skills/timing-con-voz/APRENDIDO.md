# Aprendido: timing-con-voz

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-20261205-738d] 2026-12-05: Lo nuevo que acompaña a una palabra clave LLEGA 3 fotogramas antes (tolerancia −6 a +1 f), con el movimiento arrancando 0,1-0,3 s antes; el «+3 f después» es solo el pico de un pulso sobre algo que ya está, y el texto que se escribe empieza en la palabra o hasta +0,5 s. Medido con `video timing --zona` en la cadena real.
- [L-20261205-a59a] 2026-12-05: Las marcas por palabra de ElevenLabs y de los alineadores adelantan el arranque a la pausa anterior (0,11-0,20 s, más tras una coma): corrígelas con `video tiempos` antes de colgar de ellas imagen o efectos.
- [L-20261205-e0bd] 2026-12-05: Un contador que llega con una curva se trunca, no se redondea (redondeado, la cifra final sale al 95 % de la curva, ~0,6 s antes). `video timing --tiempos` quiere los tiempos en tiempo de vídeo: si la voz entra con retraso, súmaselo.
- [L-20261207-35b0] 2026-12-07: Al cambiar la locución de una pieza hecha, efectos y escenas van colgados de las palabras del JSON de tiempos y la música se alarga empalmando compases enteros: así sobrevive a cualquier toma nueva. El color del subtítulo, por lo que tiene justo debajo (subtitulos).
