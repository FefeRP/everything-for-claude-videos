# Sonidos CC0: licencias

Los 28 ficheros de esta carpeta son **CC0 1.0** (dominio público): se pueden usar en vídeos comerciales y
monetizados, cambiar y redistribuir, **sin atribución**. Texto legal: https://creativecommons.org/publicdomain/zero/1.0/
Copiados el 05-12-2026 de la biblioteca de `kmilo93sd/agent-video-editor` (repo MIT; su `library/LICENSES.md`
declara CC0 todo el audio y cita la página y el `License.txt` de cada pack). WAV mono, 48 kHz, 16 bits, a unos
−22 LUFS, con el silencio del principio ya recortado. `catalogo.json` lleva, por fichero, el tipo, la duración, el
**golpe** (segundo de su muestra más fuerte, medido con `picoDe` de la herramienta `video`), el origen y la página.

## Procedencia y comprobación
| Grupo | Ficheros | Prueba |
|---|---|---|
| Kenney (kenney.nl) | 12: `sweep-long`, `page-turn`, `slide-1`, `impact-soft-1..3`, `dry-thud`, `pop-1`, `pop-2`, `appear`, `disappear`, `tick-soft` | Comprobado el 05-12-2026 en la web de cada pack (interface-sounds, impact-sounds, casino-audio, rpg-audio): «CC0 License». El `License.txt` de los zips dice «Creative Commons Zero, CC0 … free to use in personal, educational and commercial projects», con el crédito opcional. |
| Sintetizados por el autor del repo de origen | 16: whoosh (short, soft, medium-1s, long-2s, reverse-1s), `send-whoosh-up`, risers (short-2s, medium-4s), `swell-soft-3s`, `reverse-cymbal-2s`, `downlifter-2s`, `check-mark`, `success-chime`, `glitch-soft-1`, `stinger-serious-low`, `ambience-room-tone-30s` | Hechos por síntesis (numpy o ffmpeg) y dedicados a CC0 por su autor en `library/LICENSES.md` («Generated here»). Aunque la dedicación no valiera, el repo es MIT. |

**Fuera a propósito:**
- Lo de OpenGameArt: su web devuelve 403 desde nuestro servidor y no se pudo volver a comprobar.
- Los compuestos que mezclan material de varias fuentes.
- La música (CC0 no quiere decir libre de Content ID).
- Los sonidos de otros repos leídos:
  - soundkit: CC0 declarado, pero sin poder probar el autor de cada sonido;
  - Pixabay y ElevenLabs: se pueden usar, no redistribuir.

Para meter un sonido nuevo aquí: abrir su página, apuntar la URL, la licencia y la fecha en esta tabla, medir su golpe
(`video sfx`/`picoDe`) y añadirlo a `catalogo.json`. Nada con licencia dudosa. Lo que haga falta y no esté: `video sfx`
(sintetizado, sin licencia) o `video efecto` (ElevenLabs, gasta saldo).
