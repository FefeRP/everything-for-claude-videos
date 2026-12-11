# ECV - Everything for Claude Videos · marketplace de Claude Code

**v1.0.0** · [In English (short)](#in-english)

Skills de Claude Code para hacer **vídeos enteros**: montar una grabación, motion graphics por código, voz y música,
subtítulos, que cada elemento entre en su palabra, planos con IA (con presupuesto antes), copiar el estilo de un vídeo
de referencia, sacar el vídeo para cada red y revisarlo con IA. Organizadas por **técnicas que se combinan**, no por
estilos.

Una skill maestra, **`ecv`**, entiende el pedido, elige las técnicas y el orden, y va cargando solo las que hacen
falta. Trae un **kit de motion graphics** listo para renderizar (HyperFrames: HTML + CSS + GSAP a vídeo, 60 fps, sin
GPU) y dos herramientas sin dependencias: **`video`** (ffmpeg) y **`ojos`** (revisión con Gemini, con tu clave).

<p align="center"><img src="docs/demos/oscuro.gif" alt="Demo de motion graphics del kit (dirección oscura)" width="720"></p>

> Las skills están escritas en **castellano**. Funcionan igual si le pides el vídeo en otro idioma.

## Instalación
**Necesitas:**
- [Claude Code](https://code.claude.com) reciente (con `/plugin`).
- **Node.js 20 o superior** (22 recomendado) y **ffmpeg** con ffprobe en el PATH (o en las variables `FFMPEG` y
  `FFPROBE`).
- Para el motion graphics: Chrome, o el navegador sin interfaz que descarga HyperFrames la primera vez.
- **Claves opcionales, siempre las tuyas:**
  - `GEMINI_API_KEY`: revisión del vídeo con IA. Es gratis en [Google AI Studio](https://aistudio.google.com/apikey), con límite diario.
  - `ELEVENLABS_API_KEY`: voz y efectos de ElevenLabs. Es de pago; sin ella hay voz gratis con Edge-TTS en el kit.
  - Planos con IA: el proveedor que tú conectes (Higgsfield, Seedance, Kling…). Nunca se gasta sin decirte antes la cifra.

  Ponlas en variables de entorno o en `~/.config/ecv/gemini.env` y `~/.config/ecv/elevenlabs.env`, con una línea
  `NOMBRE=clave`. Nunca en los ficheros del vídeo ni en el chat.

**Instalar:**
```
/plugin marketplace add FefeRP/everything-for-claude-videos
/plugin install ecv@ecv
```
Desde la terminal es lo mismo con `claude plugin marketplace add …` y `claude plugin install …`. Luego reinicia
Claude Code o escribe `/reload-plugins`.

- Actualizar: `/plugin marketplace update ecv`.
- Probar sin instalar: `git clone https://github.com/FefeRP/everything-for-claude-videos` y
  `claude --plugin-dir everything-for-claude-videos/plugins/ecv`.
- Herramientas como comandos (opcional): `npm install -g <carpeta del plugin>/skills/ecv/herramientas` y tendrás
  `video --help` y `ojos --help`. Sin instalarlas, las skills las llaman con `node …/video.mjs`.

## Uso
Empieza el pedido con la palabra clave **`ECV:`** (o escribe `/ecv …`):
- *«ECV: monta este vídeo a cámara (grabacion.mp4): quita los fallos y los silencios, pon subtítulos y sácalo en 16:9
  y en un clip de 9:16 de 40 s.»*
- *«ECV: una promo de 25 s de mi app. El código está en ../app, aquí tienes el logo. Con voz en off y música.»*
- *«ECV: hazme un reel como este (referencia.mp4), pero sobre mi producto.»*
- *«ECV: cámbiale la voz a este vídeo por una más enérgica, sin rehacer la imagen.»*

La maestra:
1. Escribe un `BRIEF.md` con qué es, para qué, el formato y el material.
2. Elige las técnicas y su orden.
3. Hace el plan plano a plano. Si algo es de pago, primero te da el presupuesto.
4. Construye cada parte con su skill.
5. Lo comprueba: fotogramas, ritmo, −14 LUFS, zonas seguras y, si hay clave, revisión con Gemini contrastada con el fotograma real.
6. Te lo entrega con lo comprobado y lo que queda pendiente.

Para **una sola técnica**, pídela directamente: *«ponle subtítulos palabra a palabra»*, *«pásalo a vertical»*,
*«revisa este vídeo»*, *«MOTION GRAPHICS: un logo animado de 6 s»*.

## Skills
| Capa | Skill | Qué hace |
|---|---|---|
| Dirección | **`ecv`** (maestra) | entiende el pedido, elige técnicas y orden, presupuesto, verificación final; trae las herramientas `video` y `ojos` y la biblioteca |
| Montaje | `montaje` | transcribir, quitar salidas en falso, cortar en la rejilla de fotogramas, ritmo, unir, parchear unos segundos |
| Motion graphics | `motion-graphics` | maestra de motion: idea, hilo conductor, momento estrella, técnicas, kit HyperFrames, elementos con IA con presupuesto |
| Motion graphics | `motion` | motion plano a plano colgado de la voz, interfaces recreadas fieles, render largo sin GPU |
| Técnicas de motion | `motion-interfaz` · `motion-movimiento` · `motion-transiciones` · `motion-tipografia` · `motion-luz-fondo` · `motion-3d` · `motion-mapas` · `motion-ritmo-sonido` | interfaz idéntica a la real, curvas y cámara, transiciones sin cortes, texto cinético, luz y shaders, 3D y partículas, mapas 3D, ritmo y efectos |
| Sonido | `voz-y-audio` | locución, música y efectos, mezcla con ducking, −14 LUFS, cambiar el audio sin volver a renderizar |
| Sonido | `timing-con-voz` | claves en el guion, tiempos por palabra, hoja de golpes, medir que cada cosa entre en su palabra |
| Texto | `subtitulos` | palabra a palabra o por grupos, sin caja, en zona segura, quemados con ffmpeg o en el motor |
| IA | `clips-ia` | cuándo hace falta vídeo con IA, qué modelo, coste con tope, continuidad, aviso de contenido generado |
| Referencia | `clonar-estilo` | medir cortes, cámara, cadencia y sonido de una referencia y hacer el nuestro con su estilo (no su contenido) |
| Salida | `render-y-entrega` | 9:16, 16:9, 1:1, 4:5, zonas seguras, renders largos sin GPU, codificar para subir |
| Revisión | `revisar-video-audio` | mirar y escuchar con Gemini (tu clave); sin clave, hoja de fotogramas y medidas de volumen |

Cada skill lleva un `APRENDIDO.md` con lecciones de vídeos reales que manda sobre su `SKILL.md`. Añade las tuyas.

## Con otras skills
ECV hace vídeo. Si tienes skills de diseño, de guiones para redes o de dirección de arte, las técnicas las nombran
como opcionales («si tienes una…»). Para documentación de librerías (Remotion, GSAP), usa la que tengas a mano.

## Demos
Todo lo de esta sección está hecho con el kit incluido, con marcas ficticias:

| | |
|---|---|
| ![claro](docs/demos/claro.gif) | ![agencia](docs/demos/agencia.gif) |
| ![mezcla claro-lima](docs/demos/mezcla-claro-lima.gif) | ![elementos generados integrados](docs/demos/elementos.gif) |
| ![seguimiento de un pedido](docs/demos/rec-seguimiento.gif) | ![cristal oscuro](docs/demos/rec-oscuro-cristal.gif) |

- Catálogo de efectos: ![efectos](docs/demos/efectos.gif)
- **Fidelidad de interfaz.** Una interfaz recreada se compara con la captura real, con cifras, antes de darla por
  buena. A la izquierda, antes; a la derecha, después:
  <img src="docs/fidelidad/antes.jpg" width="49%"> <img src="docs/fidelidad/despues.jpg" width="49%">

## Qué hay en el repo
```
.claude-plugin/marketplace.json            # el marketplace
plugins/ecv/
  .claude-plugin/plugin.json               # el plugin
  commands/ecv.md                          # /ecv
  skills/
    ecv/                                   # maestra + herramientas/ (video, ojos) + biblioteca/ (recetas, plantillas, sonidos CC0)
    montaje/ motion/ voz-y-audio/ subtitulos/ timing-con-voz/ clips-ia/ clonar-estilo/ render-y-entrega/ revisar-video-audio/
    motion-graphics/                       # maestra de motion + references/ + kit/ (HyperFrames) + kit-remotion/ (congelado)
    motion-interfaz/ motion-movimiento/ motion-transiciones/ motion-tipografia/
    motion-luz-fondo/ motion-3d/ motion-mapas/ motion-ritmo-sonido/
docs/                                      # GIFs de las demos y hojas de fidelidad
CHANGELOG.md · CREDITOS.md · LICENSE
```

## Estado
- **Probado en uso real:**
  - el kit HyperFrames: render de las demos, ritmo medido y −14 LUFS;
  - las herramientas `video` y `ojos`: mezcla, subtítulos, formatos y revisión con Gemini;
  - el montaje de grabaciones, el timing con la voz y la entrega en 9:16 y 16:9.
- **Probado en Windows sin GPU.** En macOS y Linux las herramientas usan el ffmpeg del PATH y una fuente del
  sistema (o la que digas en `VIDEO_FUENTE`/`OJOS_FUENTE`).
- **Viene ahora:** más oficios de vídeo a medida que se aprueban, y más piezas del kit pasadas de Remotion a HyperFrames.

## Si venías de `motion-graphics-skills`
ECV contiene todo lo que tenía el marketplace `motion-graphics-skills` (v3.3.0): la maestra `motion-graphics`, las
ocho técnicas `motion-*`, el kit y el kit de Remotion. Además trae las demás técnicas de vídeo. La palabra clave
**«MOTION GRAPHICS»** sigue funcionando para una pieza de motion.
```
/plugin uninstall motion-graphics@motion-graphics-skills
/plugin marketplace add FefeRP/everything-for-claude-videos
/plugin install ecv@ecv
```

## Licencia y créditos
El código y los textos van con licencia **MIT** ([LICENSE](LICENSE)). Lo que viene de terceros conserva su licencia;
la lista completa está en [CREDITOS.md](CREDITOS.md):
- fuentes OFL;
- GSAP, con su licencia estándar gratuita;
- HyperFrames, con licencia Apache-2.0, como dependencia npm;
- los sonidos CC0;
- un shader MIT;
- métodos e ideas MIT o CC BY, citados.

Las marcas de las demos («foco», «ruta», «norte», «pulso», «Nubo») son ficticias. Las músicas y los efectos del kit están
sintetizados por sus propios scripts.

---

## In English
**ECV - Everything for Claude Videos** is a Claude Code marketplace for making whole videos. It covers editing,
motion graphics by code (it includes a HyperFrames kit: 60 fps, no GPU needed), voice and audio, subtitles, timing to
the voice, AI clips (always with a budget first), cloning a reference style, rendering and delivery, and AI review
with **your own** Gemini key.

Start a request with **`ECV:`** (or `/ecv`). The master skill picks and combines the technique skills. The skills
are written in Spanish.

Install with:
`/plugin marketplace add FefeRP/everything-for-claude-videos`
`/plugin install ecv@ecv`

Requirements: Node 20+ and ffmpeg. API keys are optional and always yours (`GEMINI_API_KEY`, `ELEVENLABS_API_KEY`).
License: MIT. Third-party credits are in `CREDITOS.md`.
