# Aprendido: revisar-video-audio

Lecciones aprendidas en vídeos reales (mandan sobre el SKILL.md). Añade las tuyas al final, con fecha: una línea,
concreta y comprobada.

- [L-ojos-0001] 2026-10-06: También sirve para analizar vídeos de referencia de estilo (motion graphics) y sacar sus parámetros (tiempos, curvas, tipografías, colores) cuando se construye algo que imite ese estilo.
- [L-ojos-0002] 2026-10-09: Para diagnosticar un vídeo generado que no convence sin gastar más regenerando, pide a Gemini que lo valore como espectador sin contexto, con una nota de comprensión de la historia y otra de calidad visual; decide con eso qué rehacer.
- [L-ojos-0003] 2026-10-10: Capturas largas de una web: divide la revisión en tramos y comprueba a mano cada fallo que marque Gemini, porque da falsos positivos.
- [L-ojos-0004] 2026-10-31: Para instrucciones largas lanza `ojos` desde Bash, no desde PowerShell. Si un aviso automático dice que falta el .md y el nombre tenía guiones bajos, lee el fichero: suele estar completo.
- [L-ojos-0005] 2026-11-23: La cuota gratis de Gemini da para una o dos revisiones de vídeo por modelo y día. Si se agota no esperes: `ojos hoja` cada 0,25 s, revisa cada corte de cerca y `ojos medir` para el audio (punto G).
- [L-ojos-0006] 2026-11-23: Al revisar una versión nueva de un vídeo, lleva la lista de todos los cambios pedidos desde el principio (no solo los últimos) y confirma cada uno con su mm:ss antes de dar el vídeo por bueno.
- [L-ojos-0007] 2026-11-29: Con un 503 o sin cuota, reintenta o cambia al modelo de respaldo; nunca dejes el trabajo parado en la revisión final.
- [L-20261201-30a8] 2026-12-07: Con flash-lite, en vídeos largos dibujados por código, los avisos de desincronía voz/imagen y de «texto pequeño» suelen ser falsos: compruébalos con `ojos hoja` en ese tramo antes de cambiar nada.
- [L-20261202-984b] 2026-12-07: Con subtítulos palabra a palabra, Gemini (sobre todo flash-lite) puede leer la línea a medio escribir más la completa como una repetición de la voz, o inventar una caja tras el texto: compruébalo con una transcripción del audio y un fotograma antes de corregir. (provisional)
- [L-20261202-9e0d] 2026-12-07: La cuota diaria puede estar agotada en todos los modelos que dan nota a la vez si otras tareas la gastaron ese día: en trabajos nocturnos, haz la revisión con Gemini lo antes posible y ten lista la del punto G. (provisional)
- [L-20261203-0976] 2026-12-07: Si flash-lite dice que falta o está mal pronunciada una palabra de la locución, recorta esa frase y pídele solo la transcripción literal, sin darle el guion; si la palabra sale, era un falso positivo.
- [L-20261203-c418] 2026-12-07: Si Gemini dice que la voz se adelanta o se retrasa a un evento visual, mide antes de tocar: arranque real de la voz con silencedetect en su pista y `ojos hoja` cada 0,1 s alrededor del evento. A 4 fps da desfases de hasta 0,75 s que no existen.
- [L-20261204-0894] 2026-12-07: A 4 fps Gemini se inventa desfases de unos 250 ms (un fotograma de muestreo), saltos de orden en listas y cortes de audio en seco: compruébalos con `ojos hoja` fina, los tiempos del código o `ojos medir` antes de corregir.
- [L-20261204-820f] 2026-12-07: La nota de Gemini mide el acabado, no la retención. Para redes, añade la pregunta de espectador frío («¿en qué segundo exacto lo dejarías y por qué?», «¿qué pregunta sin resolver te hace seguir?»): separa mucho más que la nota. (provisional)
- [L-20261205-b6ec] 2026-12-07: Si solo contesta flash-lite (a veces sin nota y con fallos inventados), trátalo como «sin revisión», no como suspenso: guarda la revisión que da nota para cuando se renueve la cuota o mira la cuota antes de producir.
- [L-20261206-71a9] 2026-12-07: En listas numeradas, Gemini (también 3.5 y 3.8-flash) inventa números, tildes y cambios de color: comprueba cada pega en fotogramas a tamaño real antes de tocar nada. `--salida` es la ruta del .md, no un formato.
- [L-20261206-f4e9] 2026-12-07: Si una revisión sale sin «VEREDICTO:» y «NOTA: N/10» o marca como error una fecha actual, repítela: desde el 07-12-2026 `ojos` ya le da la fecha de hoy y le exige esas dos líneas; en prompts propios a Gemini, haz lo mismo.
- [L-20261206-f9c5] 2026-12-07: Gemini sitúa mal en píxeles los textos de un 9:16 (dice que un subtítulo cae en la zona de botones cuando está por encima): antes de corregir una pega de zona segura, mídela en un fotograma a tamaño real de ese segundo.
