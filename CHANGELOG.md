# Changelog

Formato [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), versiones [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

## [1.1.0] - 2026-12-11
### Cambiado
- `ecv` (paso 1) y `motion-graphics` (gancho): si la pieza es para redes y está instalado el plugin de vídeo para
  redes (`ecv-redes`, skill `video-redes`), se carga primero para decidir el gancho y la estructura; ECV sigue desde
  ahí con el motion, el montaje y el render. Para todo lo demás (tutoriales, cursos, promos, explicativos) ECV
  funciona igual que en la 1.0.0.

## [1.0.0] - 2026-12-11
Primera versión de **ECV - Everything for Claude Videos**. Sustituye al marketplace `motion-graphics-skills` (3.3.0),
que solo cubría el motion graphics.

### Añadido
- Skill maestra **`ecv`** (palabra clave «ECV», comando `/ecv`). Entiende el pedido, elige las técnicas y su orden, se
  encarga del presupuesto antes de cualquier gasto y hace la verificación final.
- Skills de vídeo:
  - `montaje`
  - `motion` (plano a plano colgado de la voz)
  - `voz-y-audio`
  - `subtitulos`
  - `timing-con-voz`
  - `clips-ia`
  - `clonar-estilo`
  - `render-y-entrega`
- `revisar-video-audio`: revisión con Gemini usando la clave de cada usuario (`GEMINI_API_KEY`). Sin clave, revisa
  con la hoja de fotogramas y las medidas de volumen.
- Herramientas sin dependencias en `skills/ecv/herramientas`:
  - `video` (ffmpeg y ElevenLabs opcional);
  - `ojos` (Gemini, hoja de fotogramas y medidas).

  Usan el ffmpeg del PATH, una fuente del sistema y las claves de `~/.config/ecv`. Con
  `npm install -g` quedan instaladas como comandos.
- Biblioteca en `skills/ecv/biblioteca`:
  - recetas de ffmpeg;
  - transiciones con motivo;
  - fichas de planos de explicador;
  - sonido en los cortes;
  - efectos por código;
  - fuentes con su licencia;
  - 17 plantillas de motion;
  - 28 sonidos CC0, con el segundo del golpe de cada uno.

### Sin cambios desde motion-graphics-skills 3.3.0
- `motion-graphics` y las ocho técnicas `motion-*`, el kit HyperFrames (13 direcciones, piezas, scripts y conexión
  opcional a una librería de componentes) y el kit de Remotion congelado.
