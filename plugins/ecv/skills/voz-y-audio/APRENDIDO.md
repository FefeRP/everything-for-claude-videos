# Aprendido: voz-y-audio

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-video-0201] 2026-11-14: Por capítulos, ElevenLabs arranca cada trozo ~2 semitonos más agudo y atropellado durante 1,5-2 s. Genera la locución seguida; si hay que partir, encadena con previous_request_ids de los 3 anteriores y previous_text/next_text, y mide el arranque (≤ 0,5 st sobre el resto).
- [L-video-0202] 2026-11-14: Ajustes que funcionaron para narración: eleven_multilingual_v2, estabilidad ~0,5, velocidad 1,1. Más energía sin sonar a anuncio: 0,4 / estilo 0,5 / 1,12; con 0,35 / 0,5 / 1,15 ya suena a anuncio de tele.
- [L-video-0203] 2026-10-19: eleven_flash_v2_5 con texto plano sonaba plano (3/10); multilingual_v2 con el texto entonado con puntuación subió a 9/10. Voz con personalidad: estabilidad 0,26-0,40, parecido 0,8, estilo 0,35-0,6, 3 tomas y elegir por trozos.
- [L-video-0204] 2026-10-14: Para frases sueltas, eleven_v3 con estabilidad 0 suena natural; con 0,5 suena recitada. Su alineación adelanta hasta 0,9 s la primera letra tras una pausa: corta en el centro de una pausa real (< −45 dB), nunca por la alineación.
- [L-video-0205] 2026-11-28: La cuenta gratis no puede usar voces de biblioteca por API (402) ni Eleven Music; sound-generation sí (efectos y bases de hasta 30 s). Mira el saldo antes de escribir el guion y encadena los pasos con && (con ; se gastó una toma con el guion viejo).
- [L-video-0206] 2026-11-28: Desde Node con fetch la clave dio 401 y con curl funcionó: si `video voz` da 401 con una clave buena, prueba antes de dudar de la clave.
- [L-video-0207] 2026-10-28: Cambiar la voz de un vídeo hecho es barato: la imagen y la música se quedan y solo se regenera la narración. Para otra energía, 2-3 variantes cortas (el arranque) para que el usuario elija antes de la larga.
- [L-video-0208] 2026-11-24: Para la música vale igual: la imagen se copia y se remezcla el audio, validando contra la versión anterior. Dominios y cifras de marca se escriben como suenan en el texto de la voz.
- [L-video-0209] 2026-11-14: Ducking que no bombea: ataque ~160 ms, liberación ~900 ms y la llave adelantada 0,3 s (con 40 ms bombeaba), o la música fija a −9 dB bajo la voz. El ducking aplana una subida de la música: refuérzala con un riser.
- [L-video-0210] 2026-11-26: sidechaincompress dura lo que la entrada más corta y amix + apad se colgaba si las pistas acababan justo antes del total: deja que pasen del total y corta al final. Si el WAV deja de crecer, es un cuelgue, no lentitud.
- [L-video-0211] 2026-10-21: El pico sube al codificar en AAC (un WAV a −2 dBFS dio +0,8 en el mp4): arréglalo en la mezcla y mide el pico del mp4 final.
- [L-video-0212] 2026-11-14: atempo + adelay + amix dejó toda la pista 0,87 s adelantada: suma los trozos a mano y comprueba con la envolvente.
- [L-video-0213] 2026-10-10: Los bucles y efectos generados acaban con ~0,7 s de silencio: recorta los bordes y encadena con acrossfade de 0,6 s. Los huecos de música se cazan con highpass=200,lowpass=4000,silencedetect=n=-45dB:d=0.3 (Gemini no los oye).
- [L-video-0214] 2026-10-23: Impactos y braams generados no decaen en 3-4 s: córtalos a 1,6-2,6 s con fundido y adelanta el braam ~0,3 s. Paso alto a 30-48 Hz en los golpes. Con «air» en el texto sale una respiración: pide «synthetic, no breath, no voice».
- [L-video-0215] 2026-11-23: Música generada: pídela 5 s más larga y que no baje antes del final; no respeta la duración de las secciones (mínimo 3000 ms), monta por compases; nombrar marcas en el estilo da error.
- [L-video-0216] 2026-10-22: El usuario quiere la música audible (+1,5 a +2 dB sobre la primera mezcla) pero la voz siempre encima: voz sobre música con mediana ≥ 8 dB y p10 ≥ 3 dB, medido solo donde hay voz.
- [L-video-0217] 2026-10-21: La voz de Gemini TTS solo de emergencia (el usuario no la quiere): el estilo va en AUDIO PROFILE / DIRECTOR'S NOTES / TRANSCRIPT o lee la instrucción en voz alta.
- [L-video-0218] 2026-11-15: Diseñar una voz: cada candidata con el mismo texto largo; «más grave» se consigue bajando el tono del mismo audio, no rehaciendo el diseño. La elegida se fija en el proyecto.
- [L-20261201-0eca] 2026-12-01: Con edge-tts y muchas frases, una llamada por escena o bloque con --write-subtitles y corta por silencios cerca de la posición estimada: frase a frase choca con el límite de conexiones y va ~10 veces más lento.
- [L-20261204-6500] 2026-12-04: Para medir voz sobre música, haz la mezcla con sidechaincompress sacando a la vez voz y música ya con ducking, y mide en ventanas de 0,1 s solo donde la voz pasa de −24 dBFS (con 0,4 s las colas dan falsos de −13 dB). `video mezclar` no deja las pistas aparte: mezcla propia y luego `video volumen` + `video cambiar-audio`.
- [L-20261205-92ed] 2026-12-05: Si loudnorm de dos pasadas cae en modo dinámico (bombea o deja mal el pico tras AAC), deja la mezcla con ganancia fija calculada más alimiter (level=false) y mide el mp4 final.
- [L-20261206-0358] 2026-12-06: Cuando la voz nombra un instrumento o un sonido, que suene en ese momento y la música se aparte ~10 dB (rampa de 0,25 s al entrar y 0,35 s al salir). Los efectos generados se recortan y se funden antes de colocarlos por su pico.
- [L-20261202-5f27] 2026-12-02: Antes de generar, mira el saldo de la clave (`video saldo`) y confirma de qué cuenta es. Sin créditos, entrega el vídeo sin voz y déjalo listo para ponerla en un solo paso. (provisional)
