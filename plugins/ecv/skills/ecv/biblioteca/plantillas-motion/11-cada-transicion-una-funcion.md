# 11 · Cada transición, una función
**Para:** el lanzamiento de una herramienta técnica (librería, API, plataforma) con varias funciones, cuando cada cambio de plano tiene que demostrar una: el flujo se corta, se congela, reconecta y sigue. **Dura:** 20-25 s. **Coste en una máquina sin GPU:** bajo-medio: SVG y texto en 2D, código de verdad legible (~3-4 min); nada de shaders.
**Fuente:** `howdevelop-733090` (https://x.com/HowDevelop/status/2103840883812733090), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- 15 s a 30 fps → 20-25 s colgados de las claves de la voz o de los golpes de la música.
- Fuera los degradados luminosos y los destellos controlados (piden glow y flash): luz plana de los tokens.
- Fuera el crédito del estudio que presenta: la marca, una vez y al final.
- Se mantiene lo importante en el centro seguro para 9:16; el código, a tamaño legible.
- Los límites de veracidad pasan a ser una entrada obligatoria, no una nota al final.

## Prompt
<entradas>
- {{PRODUCTO}}, {{LOGO}}, {{LINEA_FINAL}}. {{PREGUNTA_GANCHO}}: una pregunta de ≤7 palabras.
- {{FUNCIONES}}: 4 funciones que existen hoy, cada una con su prueba (documentación, cambios publicados, demo propia) y su verbo visual.
- {{ESTADO_PRODUCTO}}: fase real (beta, candidata, estable). {{NO_DECIR}}: lo planeado o lo que no hace todavía.
- {{NUCLEO}}: la llamada, orden o concepto central real (con su sintaxis exacta). {{INTEGRACIONES}}: las reales, con su número verificado.
- {{RUTA_TOKENS}}, {{CAPTURAS}} si sale interfaz, {{CIFRAS_VERIFICADAS}}. {{VOZ}} con claves o {{MUSICA}}.
</entradas>
<direccion>
Lanzamiento de herramienta para desarrolladores: rápido, preciso y sorprendente, sin pasar diapositivas. Fondo grafito {{COLOR_FONDO}}, trazos y texto en {{COLOR_TEXTO}}, un {{COLOR_ACENTO}} para el flujo vivo y {{COLOR_POSITIVO}} solo para la confirmación. Tipografía de los tokens; código en su monoespaciada a ≥28 px en 1080p. Gráficos vectoriales y texto editable: código que se mueve, fragmentos de interfaz en capas, datos que corren, caminos que se ramifican. Rótulos breves.
Prohibido: títulos que sustituyen a títulos, metraje de stock, logos girando, paneles de mando falsos, glitch, código diminuto, glow, flashes, partículas, presentar {{NO_DECIR}} como hecho, llamar estable a algo que está en {{ESTADO_PRODUCTO}}.
</direccion>
<estructura>
Un solo trazo (el flujo) atraviesa la pieza; cada costura es una función haciendo su trabajo.
| Tramo | Cuelga de | Qué pasa | Función que demuestra la costura |
|---|---|---|---|
| 0-2 | f0 | un cursor parpadea con {{PREGUNTA_GANCHO}}; sale una señal que se abre en abanico | — |
| 2-5 | T.nucleo | la señal se resuelve en {{NUCLEO}}; nodos de {{INTEGRACIONES}} se enganchan y se cambian sin que el flujo central se corte | cambiar de pieza sin romper el flujo |
| 5-9 | T.f2 | el mismo flujo se convierte en sus salidas reales (por defecto: texto, onda, imagen) | un patrón, varias salidas |
| 9-13 | T.f3 | el flujo se ramifica en ejecuciones en paralelo, cada una con su progreso | paralelo y aislado |
| 13-17 | T.f4 | el flujo se corta: la línea se congela y se apaga, el contador se para; reconecta y sigue desde el mismo valor; la confirmación encaja | reanudar sin perder nada |
| 17-22 | T.final | todos los caminos convergen: {{PRODUCTO}}, {{LINEA_FINAL}} y {{ESTADO_PRODUCTO}} si hace falta decirlo; aguante ≥1,2 s con deriva | — |
Cada fila con una sola etiqueta corta en pantalla (la clave, no la frase). Si una función de {{FUNCIONES}} no tiene verbo visual claro, se cambia por otra, no se rellena.
</estructura>
<construccion>
1. HyperFrames a 1920x1080, contenido importante dentro del centro seguro 9:16 (608 px de ancho).
2. El flujo es un único trazado SVG cuyo `strokeDashoffset` y forma salen de seek(t); las ramas son copias del mismo trazado con desfase.
3. Los nodos que se cambian (tramo 2-5) entran y salen con muelle (0,6-0,7) mientras el flujo central sigue avanzando a velocidad constante: es la prueba visual.
4. El congelado del tramo 13-17: velocidad del flujo a 0 con ease-in en 0,2 s, desaturado a gris, 0,6 s quieto con deriva de cámara, y vuelta desde el mismo punto del trazado (sin saltar al inicio).
5. El código se escribe derivado del tiempo (letras = floor(progreso × largo)); solo fragmentos reales de {{NUCLEO}}.
6. Cámara con un valor por tramo: alterna empuje, deriva lateral y alejamiento; ningún tramo con el mismo movimiento que el anterior.
</construccion>
<trampas>
- El congelado se lee como un fallo del vídeo si la cámara también se para: la deriva sigue.
- Reanudar desde cero en vez de desde el mismo punto destruye la demostración.
- Números de integraciones o modos que eran ciertos en otra versión: confírmalos el día del render.
- La confirmación (el sello) antes del razonamiento: va después de que el flujo haya reanudado.
- Más de 4 bloques nuevos a la vez en el tramo de ramas.
</trampas>
<arranque>
Antes de código: la tabla de {{FUNCIONES}} con su prueba y su verbo visual, la hoja de golpes y 6 stills con nombre (`00-cursor`, `01-nucleo`, `02-salidas`, `03-ramas`, `04-congelado`, `05-final`). Después, render corto del tramo 13-17, `video timing --zona` en la reconexión y en la confirmación, y `video cortes`.
</arranque>
