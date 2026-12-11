---
name: ecv
description: "Maestra de ECV (Everything for Claude Videos): dirige un VÍDEO ENTERO de principio a fin (pedido, plan, técnicas, construcción, verificación, entrega) y reparte el trabajo entre las demás skills del plugin: montaje, motion graphics por código, voz y audio, subtítulos, timing con la voz, clips con IA, clonar el estilo de una referencia, render y entrega, y revisión con Gemini. Úsala con «ECV» o /ecv, «hazme un vídeo…», «monta este vídeo», «una promo de…», «un reel de…», «ponle voz y subtítulos», «make a video», «edit this video». NO para una sola técnica suelta (solo subtítulos, solo la mezcla, solo un plano de motion): carga directamente la skill de esa técnica."
license: MIT
version: 1.1.0
---

# ECV (Everything for Claude Videos): de un pedido a un vídeo terminado

> Antes, la parte de motion graphics se llamaba **MOTION GRAPHICS** (marketplace `motion-graphics-skills`). Si un
> pedido empieza por «MOTION GRAPHICS:», es una pieza de motion: ve directo a la skill `motion-graphics`.

Esta skill **dirige**: entiende el pedido, elige las técnicas y el orden, y carga con la herramienta Skill solo las que
hagan falta. El *cómo* está en cada skill de técnica (y su `APRENDIDO.md`, que manda sobre su SKILL.md).

## Mapa del marketplace (quién hace qué)
| Capa | Skill | Se encarga de | No es para |
|---|---|---|---|
| Dirección | **`ecv`** (esta) | entender el pedido, elegir técnicas, orden, presupuesto, verificación final | hacer el trabajo de una técnica |
| Montaje | `montaje` | ordenar y cortar una grabación o unos planos: transcribir, quitar salidas en falso, cortar en la rejilla de fotogramas, ritmo, unir, parchear | gráficos por código |
| Motion graphics | `motion-graphics` (maestra de motion) | una pieza de motion entera (promo, lanzamiento, gancho, demo de app, logo): idea, hilo conductor, técnicas `motion-*`, kit HyperFrames | montar una grabación |
| Motion graphics | `motion` | motion dentro de un vídeo con voz, plano a plano colgado de los tiempos de la voz; render largo sin GPU | elegir la idea de una promo (eso es `motion-graphics`) |
| Técnicas de motion | `motion-interfaz`, `motion-movimiento`, `motion-transiciones`, `motion-tipografia`, `motion-luz-fondo`, `motion-3d`, `motion-mapas`, `motion-ritmo-sonido` | cada técnica a fondo (interfaz fiel, curvas y cámara, transiciones, texto cinético, luz y shaders, 3D y partículas, mapas 3D, ritmo y efectos) | dirigir la pieza |
| Sonido | `voz-y-audio` | locución (ElevenLabs con TU clave, o voces gratis), música y efectos, mezcla con ducking, −14 LUFS, cambiar el audio sin re-render | subtítulos |
| Sonido | `timing-con-voz` | que cada elemento entre en su palabra: claves en el guion, tiempos por palabra, hoja de golpes, medir el render | la mezcla |
| Texto | `subtitulos` | subtítulos palabra a palabra o por grupos, sin caja, en zona segura; quemados con ffmpeg o en el motor | el texto cinético de motion (`motion-tipografia`) |
| IA | `clips-ia` | planos generados con IA de vídeo: si hacen falta, qué modelo, coste con tope y sí previo, continuidad, aviso de IA | lo que se puede hacer por código |
| Referencia | `clonar-estilo` | medir un vídeo de referencia (cortes, cámara, cadencia, sonido) y hacer el nuestro con el mismo estilo, sin copiar su contenido | analizar por qué un vídeo se hizo viral |
| Salida | `render-y-entrega` | formatos (9:16, 16:9, 1:1, 4:5), zonas seguras, renders largos sin GPU, codificar para subir, comprobación técnica | mirar si se entiende |
| Revisión | `revisar-video-audio` | mirar y escuchar con Gemini (TU clave) un vídeo, audio o captura; sin clave, hoja de fotogramas y medidas | decidir qué cambiar (eso lo decide la técnica) |

Si el pedido es **una sola pieza** de esa tabla, ve directo a su skill. Si es un vídeo entero, sigue los pasos.

## Herramientas (vienen en esta skill, sin dependencias: Node 20+ y ffmpeg)
- `video` = `node <carpeta de esta skill>/herramientas/video/video.mjs` — ficha, formato, zonas seguras, mezcla con
  ducking, volumen, SRT, subtítulos quemados, cambiar audio, voz y efectos de ElevenLabs, unir, revisar, render en
  segundo plano, entregar, tiempos y timing, efectos, cortes. `video --help`.
- `ojos` = `node <carpeta de esta skill>/herramientas/ojos/ojos.mjs` — revisión con Gemini, `ojos hoja` (fotogramas
  numerados) y `ojos medir` (LUFS, pico, silencios). `ojos --help`.
- Para tenerlos como comandos: `npm install -g <carpeta de esta skill>/herramientas` (crea `video` y `ojos`). En las
  demás skills, `video …` y `ojos …` significan estos programas.
- ffmpeg y ffprobe del PATH (o las variables `FFMPEG` / `FFPROBE`). Fuente de los subtítulos: `VIDEO_FUENTE` (por
  defecto, la del sistema).
- **Claves (opcionales, siempre las del propio usuario, nunca en ficheros del vídeo ni en el chat):**
  `GEMINI_API_KEY` (revisión; gratis en aistudio.google.com/apikey) y `ELEVENLABS_API_KEY` (voz y efectos). También
  en `~/.config/ecv/gemini.env` y `~/.config/ecv/elevenlabs.env` (una línea `NOMBRE=clave`). Sin claves todo lo demás
  funciona: voz gratis (Edge-TTS en el kit), revisión con `ojos hoja` y `ojos medir`.
- **Biblioteca** (`biblioteca/` junto a este fichero): recetas de ffmpeg, transiciones con motivo, fichas de planos de
  explicador, sonido en los cortes, efectos por código, fuentes con licencia libre, 17 plantillas de motion y 28
  sonidos CC0 con el segundo de su golpe (`sonidos/catalogo.json`).
- **Kit de motion** (HyperFrames, 60 fps, sin GPU): `../motion-graphics/kit` (y `../motion-graphics/kit-remotion`,
  congelado).

## Reglas de la casa (siempre; el usuario puede cambiarlas)
- Sobrio y profesional, pero con movimiento: algo nuevo cada 2–3 s (cada 0,2–0,5 s en motion). Nada quieto.
- Sin emojis ni pegatinas; subtítulos y rótulos sin caja (blanco, contorno y sombra suave).
- Promos: gancho en el primer segundo, historia antes que anuncio, la marca poco y al final; nunca prometer lo que el
  producto no hace hoy.
- **Por código antes que pagar IA. Nada de pago sin presupuesto y sin el sí del usuario** (ElevenLabs, vídeo con IA,
  Gemini de pago): primero la cifra, luego el gasto.
- Redes: −14 LUFS integrados y pico ≤ −1,5 dBTP; 9:16 con zonas seguras.
- Lo que diga una IA revisora se comprueba en el fotograma real antes de corregir.
- Cada versión lleva todos los cambios pedidos; se entrega solo la última buena.

## Paso 1 · Entender el pedido
Saca del pedido (y pregunta **solo** lo que falte y cambie la decisión, en una tanda):
1. **Qué y para qué**: tipo (promo, reel, tutorial, episodio, explicador, demo de producto, anuncio) y la acción que
   debe hacer quien lo ve.
2. **Formato**: duración, 16:9 / 9:16 / 1:1 / 4:5, con o sin voz, con o sin subtítulos, idioma.
3. **Material**: grabación, guion, producto (código, web, capturas, logo), música, referencia de estilo.
4. **Gasto permitido**: ¿hay claves (Gemini, ElevenLabs, vídeo IA)? ¿Tope en dinero?
Escríbelo en `BRIEF.md` en la carpeta del vídeo (8–12 líneas).
Si la pieza es para redes (reel, TikTok, Short, anuncio vertical) y está instalado el plugin de vídeo para redes
(`ecv-redes`, skill `video-redes`), cárgalo primero: decide el gancho y la estructura, y ECV sigue desde ahí.

## Paso 2 · Elegir técnicas y orden
| Si el pedido es… | Orden típico |
|---|---|
| Grabación a cámara → episodio o tutorial | `montaje` → (`motion` para gráficos) → `subtitulos` → `voz-y-audio` (limpieza y mezcla) → `render-y-entrega` → `revisar-video-audio` |
| Promo, lanzamiento o gancho por código | `motion-graphics` (idea, hilo, técnicas `motion-*`) → `voz-y-audio` si hay locución → `timing-con-voz` → `render-y-entrega` → `revisar-video-audio` |
| Explicador o reel con voz | guion con claves → `voz-y-audio` (voz y tiempos) → `timing-con-voz` → `motion` (plano a plano) → `subtitulos` → mezcla → `render-y-entrega` → `revisar-video-audio` |
| «Como este vídeo» (referencia) | `clonar-estilo` (medir y ficha) → la cadena que toque → comparar con `--contra` |
| Planos que no se pueden hacer por código | `clips-ia` (presupuesto y sí) dentro de la cadena |
| Cambiar la voz o la música de un vídeo hecho | `voz-y-audio` (`video cambiar-audio`, sin re-render) |
| Pasar a vertical, exportar, «se atasca en el móvil» | `render-y-entrega` |
Carga cada skill con la herramienta Skill **cuando le toque**, no todas al principio. Apunta el plan en `BRIEF.md`.

## Paso 3 · Plan de la pieza
Lista de planos en `plan.md`: por plano, tiempo, duración, qué se ve, texto en pantalla, voz, **la palabra en la que
cae** y **cómo pasa al siguiente**. Si hay algo de pago, el presupuesto va aquí, con la cifra, antes de gastar.

## Paso 4 · Construir
Cada técnica con su skill. Renders largos siempre desacoplados (`video fondo`), mudos, y el audio después
(`video cambiar-audio`). Fotogramas sueltos antes del render largo.

## Paso 5 · Verificar (antes de enseñar nada)
1. Técnica: `video revisar` (destellos, negros, congelados), `video cortes` (ritmo), `video timing` si hay claves.
2. Sonido: `ojos medir` (−14 LUFS, pico), escucha los empalmes.
3. Imagen: `ojos hoja` del gancho, los cortes y el final; zonas seguras en 9:16 (`video zonas`).
4. Con clave de Gemini: `revisar-video-audio` con el guion y preguntas cerradas; contrasta cada fallo con el
   fotograma antes de corregir.

## Paso 6 · Entregar
Resumen corto: qué se hizo y con qué técnicas, qué se comprobó (cifras), cuánto se gastó (si algo era de pago) y qué
queda pendiente. La versión anterior se guarda; se entrega solo la última buena.
