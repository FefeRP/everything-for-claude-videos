---
name: voz-y-audio
description: "La voz y el sonido de un video: locucion con ElevenLabs (elegir o disenar una voz, ajustes, toma continua, pronunciacion, tiempos por palabra, saldo antes de gastar), musica y efectos generados, mezcla con ducking (la musica baja sola bajo la voz), volumen de redes (-14 LUFS, pico -1,5) y cambiar la voz o la musica de un video ya hecho sin volver a renderizar la imagen. Usala cuando pidan 'ponle voz', 'cambia la voz', 'otra energia', 'disena una voz para el personaje', 'ponle musica', 'efectos', 'la musica tapa la voz' o 'sube el volumen'. Para escuchar el resultado, revisar-video-audio y ojos medir."
---

# voz-y-audio

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (`video voz`, `video efecto`, `video saldo`, `video mezclar`, `video volumen`,
`video cambiar-audio`). Clave de ElevenLabs (la tuya) en `ELEVENLABS_API_KEY` o en `~/.config/ecv/elevenlabs.env`: la lee `video` solo; nunca
la escribas, la imprimas ni la pases a un script tuyo.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## 1. Antes de gastar
1. `video saldo --texto @guion.txt`: cuánto queda y si llega (voz ≈ 1 crédito por carácter; un minuto ≈ 850). El
   contador va con retraso. Di la cifra antes de generar algo largo; si no llega, dilo y no generes a medias.
2. La voz de cada marca o personaje está fijada en su proyecto (su ficha o `marca.md`): úsala tal cual, con su modelo y
   ajustes. Si no hay, ver el punto 5.

## 2. Guion para la voz
- Escribe como suena: siglas, dominios, cifras y palabras extranjeras en letra («áp», «punto ó erre ge»). En los
  subtítulos van en cifra (los subtítulos salen de los tiempos, no del texto de la voz: corrígelos en el .srt).
- Entona con puntuación (¡!, ¿?, comas, puntos suspensivos); nada de apóstrofos. Sin muletillas ni «y» repetidas.
- Onomatopeyas: escríbelas con puntos suspensivos y que el golpe lo haga un efecto.
- Si una frase no cabe en su plano, se acorta el texto; no se acelera la voz.

## 3. Generar la locución
```
video voz @guion.txt --voz <id> [--modelo eleven_multilingual_v2] [--estabilidad 0.45] [--estilo 0.2] [--velocidad 1]
          --marcas palabras.json --salida voz.mp3
```
- **Entera, de una vez** (la entonación queda igual de principio a fin). Por trozos cada uno arranca más agudo.
- Más energía sin sonar a anuncio: saca 2-3 variantes cortas (el arranque) y que el usuario elija antes de la larga.
- `--marcas` guarda el tiempo de cada palabra: de ahí cuelgan imagen (motion), subtítulos (subtitulos) y
  efectos.
  - Las marcas adelantan el arranque a la pausa de antes: pásalas por `video tiempos` (corrige contra el audio y saca
    las *claves* del guion).
  - Pausas con sentido (0,43 s la normal, 0,95 s el gran giro), en `timing-con-voz`.
- Pausas: inserta silencio en el audio (no regeneres). Recorta el silencio final.

## 4. Música, efectos y mezcla
- Efectos, por este orden:
  1. `../ecv/biblioteca/sonidos/` (28 CC0, con el segundo de su golpe en `catalogo.json`);
  2. `video sfx <whoosh|swish|succion|riser|bajada|pop|tick|golpe|dron>` (sintetizado, gratis, sin licencia);
  3. `video efecto "<descripción en inglés>" --segundos 2 --salida golpe.mp3` (gasta saldo; ~10 créditos/s).
- **Colócalos por su golpe:** `--efecto f.wav@^S` pone el pico del fichero en el segundo S. 0,2 s de desfase ya se
  nota.
- No en cada corte:
  - sonido en el movimiento de cámara grande, la aparición importante y el cambio de escena;
  - 20-30 golpes por minuto;
  - el mismo fichero, como mucho 3 veces seguidas.
  - Qué sonido en cada momento, niveles (efectos ~15 dB bajo la voz) y cómo aclarar golpes:
    `../ecv/biblioteca/sonido-en-cortes.md`.
  - Dónde cae cada golpe respecto a la palabra: `timing-con-voz`.
- Música: generada (pídela 5 s más larga) o de biblioteca libre; con groove, sin voces cantadas, nada de plantilla.
- Mezcla:
  ```
  video mezclar --voz voz.mp3 --musica musica.mp3 --musica-db -20 --ducking 0.6 \
    --efecto golpe.mp3@3.2 --efecto barrido.mp3@7.5@-6dB [--video mudo.mp4] --salida final.mp4
  ```
  Deja voz al frente, música que baja sola bajo la voz, efectos en su segundo y todo a −14 LUFS / −1,5 dBTP (dos
  pasadas). Con `--video` pone la mezcla en el vídeo sin recodificar la imagen y dura lo que dura el vídeo.
- Objetivo: la voz 8-10 dB por encima de la música (mínimo 5 en el gancho y el clímax). El usuario quiere la música
  audible: si la tapa el ducking, sube `--musica-db` 1,5-2 dB antes que quitar ducking.
- Antes del gran momento, la música se vacía (8-15 dB durante 0,2-0,5 s). 2-4 silencios de música por pieza, en las
  frases más importantes.
- Voz con paso alto a 70-80 Hz. Si la voz sintética suena apagada:
  - −2 dB a 350 Hz;
  - +2,5 dB a 3 kHz;
  - −3 dB a 6,8 kHz;
  - compresión 3:1.
- La cola final no se corta en seco: acaba con 2-3 s de música y fundido.
- Mide con `ojos medir` y escucha con `revisar-video-audio`. El pico sube al codificar en AAC: mide el mp4 final.

## 5. Diseñar o cambiar una voz
1. Voice Design: prompt con idioma y acento (España, constante), edad, calidad, personaje, emoción, timbre y ritmo.
2. Cada candidata, con el MISMO texto de prueba largo, para comparar en igualdad.
3. «Más grave» manteniendo el personaje: no rehagas el diseño; baja el tono del mismo audio y saca 1-2 variantes.
4. La elegida se fija en el proyecto (ficha o `marca.md`) con su id, modelo y ajustes; nunca en la skill.

## 6. Cambiar la voz o la música de un vídeo ya hecho (sin re-render)
1. Saldo y cifra (punto 1). Guarda la versión anterior en la carpeta del proyecto.
2. Nueva locución entera (punto 3). Encájala en los tiempos del vídeo (atempo ±4 % como mucho; si no cabe, texto).
3. `video mezclar --voz nueva.mp3 --musica musica.mp3 --video anterior.mp4 --salida nuevo.mp4` (la imagen se copia).
4. Mide el desfase voz-imagen en los puntos clave y sustituye la versión entregada (mismo sitio y nombre).
