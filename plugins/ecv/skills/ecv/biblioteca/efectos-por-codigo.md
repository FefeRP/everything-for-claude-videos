# Efectos y recursos de motion por código

Consulta del oficio `motion`. Se sacó el 08-12-2026 de los 703 prompts de vídeo por código de la lista
awesome-opus5-5-videos (MIT, commit `92aee2f`; registro en `fuentes.md`). Solo entra lo que no estaba ya en
`planos-explicador.md` ni en `transiciones-con-motivo.md`. Cada recurso lleva el slug de su origen, para volver a él.
El coste se refiere a una máquina de 3 núcleos y sin GPU.

Usos:
- **D:** divulgación;
- **P:** promo de producto o servicio técnico;
- **A:** app móvil (estados, tarjetas, avisos).

Plantillas de prompt con estos recursos montados: `plantillas-motion/`.

## 1. Interfaz: una sola forma que no se corta
| Recurso | Cómo se hace | Uso | Coste |
|---|---|---|---|
| **Una forma, todos los estados** | Un solo contenedor (rectángulo redondeado) pasa de botón a cargando, a ✓, a aviso y a tarjeta. Ancho, alto, radio, posición y color son cada uno un muelle. Los estados salen de **una tabla de tiempos**: para reajustar, se cambia una línea. El contenido tiene su propio recorte: entra cuando la forma ya ha empezado a cambiar y sale antes del cambio siguiente. Al pasar de uno a otro, desenfoque corto con tiempos propios para que no se pisen. (`0xnicc0-516612`, `twoclipping-496100`, `okapi-fukugyo-166351`) | P, A | bajo |
| **Muelles sumados, función pura de t** | Cada cambio de objetivo en el instante tᵢ suma la respuesta a escalón de un muelle: `v(t) = v₀ + Σ Δᵢ·s(t − tᵢ)`. Sin rebote, el muelle crítico: `s(u) = 1 − (1 + w·u)·e^(−w·u)` con w entre 12 y 40. Con rebote, el subamortiguado con ζ de `planos-explicador.md` §6. Como no guarda estado entre fotogramas, `seek(t)` cae en cualquier punto y sale igual. (`morse-369333`, `heyiamnick-119558`) | todo | nulo |
| **Indicador con dos bordes** | El borde de delante y el de detrás de una pestaña, un interruptor o un selector van con muelles distintos (el de delante con w mayor). Se estira al moverse y se recoge al llegar, y parece líquido sin shader. (`okapi-fukugyo-166351`, `twoclipping-402193`) | P, A | nulo |
| **Cursor que lleva la acción** | Clics, escritura y arrastre de verdad. Mientras arrastra, el valor sale de la posición del cursor. Pasado el tope se estira como goma; al soltar, vuelve con un muelle desde su posición y su velocidad. El cursor apunta a donde *estará* el objetivo, no corre más de 65 px por fotograma y crece con el zoom de cámara. (`okapi-fukugyo-166351`, `flxrnc-251921`) | P, A | nulo |
| **La isla que se abre** | En plano muy cerrado de la parte de arriba del móvil, una píldora se convierte en aviso con nombre y luego en panel. Es la llegada de la notificación. (`jake11moran-414633`) | A | bajo |
| **Brillo que pasa una vez** | Un reflejo suave cruza la tarjeta o el panel una sola vez, con luz de borde. La interfaz sigue nítida. (`daniel-haida-636937`) | A, P | bajo |
| **Gota (goo)** | Desenfoque más umbral de alfa sobre una capa pequeña aparte, y encima la forma nítida. Sirve para que un orbe se parta en píldoras y vuelva a juntarse, o para que un aviso salga de la tarjeta. Solo en esa capa, nunca a pantalla completa. (`twoclipping-747965`, `twoclipping-496100`) | A | medio |
| **Cristal barato** | Copia de la imagen de fondo **ya desenfocada** (horneada a PNG), recortada a la forma, con tinte y borde degradado. Nada de `backdrop-filter` (L-video-0109). (`twoclipping-747965`) | A, P | bajo |
| **Logo en acordeón** | Para el cierre: las letras se juntan hacia el punto final estrechando el eje de anchura de una fuente variable, siempre tocándose. Luego vuelven a salir del punto. (`twoclipping-496100`) | P, A | bajo |
| **El acento viaja** | Nunca se funde de negro al color de marca: se mueve al estado siguiente un elemento que ya lleva ese color. (`verbove-268381`) | P, A | nulo |
| **Escenario fijo** | Un rectángulo redondeado oscuro ocupa ~80 % del cuadro, con ambiente fuera. Una barra fija (estado, progreso) une todos los planos en segundo plano. (`brainextends-606193`) | P | bajo |

## 2. Explicar: el mecanismo demuestra, no decora
| Recurso | Cómo se hace | Uso | Coste |
|---|---|---|---|
| **Potencias de diez con regla** | Toma continua que baja por niveles anidados (objeto → pieza → componente → átomo). Una regla lateral marca la escala que se ve (de 1 m a 2 nm). Cada nivel es una escena que se cambia en el traspaso, con zoom logarítmico y el fundido en escala log (L-20261205-6bc3). (`acoramaa-053577`, `irinatoxi-962937`) | D, P | medio |
| **Comparación a escala real** | Varios objetos con sus tamaños reales en el mismo plano. La cámara se aleja hasta que el primero casi desaparece y una cifra remata («caben 1,3 millones»). (`nft-chen-068069`) | D | bajo |
| **Mando que cambia el sistema** | Un cursor arrastra un control en pantalla y el sistema responde con cifras (temperatura → ciudad encendida; ×5 usuarios → ×27 conexiones). (`drake5112-661428`, `konstantinsaifo-587629`) | D, P | bajo |
| **Simulación que se explora** | La explicación es una simulación que alguien «toca», acoplada a un instrumento: la tensión se acumula, las zonas brillan, un sismógrafo reacciona y llega la liberación. (`egeberkina-949521`) | D | medio |
| **Tres carriles** | El mismo estímulo llega a la vez a tres sistemas en paralelo, sincronizados (sano / con fallo / con solución). (`curieuxexplorer-016717`) | D, P | bajo |
| **Física precalculada** | La física se simula fuera (Node, con semilla) y las trayectorias se guardan en JSON. `seek(t)` solo las lee. Cada choque da un clic en su fotograma y el sonido sale de los mismos datos. Es determinista y barato. (`rneayan-417829`, `parkerrex-701462`, `apoorvjain25-945542`) | D, P | bajo |
| **Simular, no dibujar** | Si se cuenta un paseo aleatorio, que sea un paseo aleatorio de verdad. Cifras reales con su incertidumbre a la vista. (`astrothewizard-618782`) | D | bajo |
| **Ida y vuelta de una petición** | Dispositivo → red → centro de datos → máquina → chip, y la respuesta vuelve por el mismo camino con la latencia contada en ms. (`adomicael-707503`, `deedydas-407965`) | P, D | bajo |
| **Cada transición, una función** | El flujo se interrumpe, se congela, reconecta y sigue desde el mismo punto, y encaja la ✓. Lo que cambia en pantalla demuestra algo, no solo cambia el rótulo. (`howdevelop-733090`) | P | bajo |
| **Corte de sección y rayos X** | En three.js, un plano de recorte abre la pieza; los sistemas pasan a transparentes y cada uno lleva un flujo de color (entra azul, sale rojo). (`mrkindey-267498`, `aichrislee-378670`) | D, P | medio |
| **Revelado de rayos X en 2D** | Dos imágenes apiladas. La de dentro lleva `mask-image: radial-gradient` (radio ~165 px, borde suave ~45 px) que sigue un recorrido. (`iamtanzil`) | D, P | bajo |
| **Mapa de calor sobre la pieza** | Un color de esfuerzo calculado sobre el modelo y una grieta que crece en cada golpe. (`chang-200908`) | P | medio |
| **Del boceto a la pieza** | Cuatro fases: líneas (`EdgesGeometry`), volúmenes, detalle y material. (`cryptowluha-060792`) | P, D | medio |
| **Tres tintas** | La misma geometría como lápiz sobre papel, plano azul y holograma de líneas de escaneo. Se pasa de una a otra con una forma que inunda el cuadro con borde duro o con una sola línea de escaneo. El acento de una fase es el fondo de la siguiente. (`heyiamnick-119558`) | D | bajo |
| **Caja 3D sin WebGL** | Cada cara es un canvas con transformación afín, sombreado según su normal y proyección ortográfica. Racks, servidores y cajas a coste de canvas 2D. (`twoclipping-551116`) | P | bajo |
| **Mosaico que se vuelve cartel** | Las teselas sacan el color de la imagen final. Las que serán texto se montan primero del color del fondo y al final se dan la vuelta de izquierda a derecha. ≤20 000 instancias. (`tanabe-fragm-322001`) | P, A | medio |
| **Paso del tiempo con un chip de hora** | Un chip pasa por 11:42, 3:17, 5:02 y 6:59 mientras el cielo va de noche a amanecer: «mientras duermes». (`twoclipping-747965`) | P, A | bajo |

## 3. Pasos entre escenas (completan `transiciones-con-motivo.md`)
- **Inundar y contraer:** una forma oscura llena el cuadro y se encoge hasta ser la escena siguiente. Se pasa de las
  esquinas y dura unos 0,3 s, o media pantalla cambia en un solo fotograma. (`twoclipping-496100`)
- **Iris de 6 láminas** (diafragma de cámara) que se cierra sobre una etiqueta y se abre sobre una foto: para un cambio
  de capítulo. Cada lámina, con sus dos vértices, la prolongación de sus bordes y el arco corto. (`twoclipping-496100`)
- **El mundo dentro de un punto:** la escena interior se pinta en un canvas aparte y se revela con una máscara circular
  desde el punto. **Nunca** se hace zoom de cámara hacia un punto descentrado: la imagen se desvía de lado y da un
  salto. El iris se suaviza por área (r ∝ √t), no por radio, o saltan sus primeros fotogramas. (`twoclipping-747965`)
- **Caer a través de una silueta:** la escena siguiente va enmascarada por la silueta, que crece con curva cúbica. Lo de
  dentro escala menos que la máscara, y así se lee profundidad. (`twoclipping-041659`)
- **El texto que sale es la máscara del que entra:** los contornos de la palabra que se va revelan la siguiente. Un
  tachón se convierte en el subrayado de la frase nueva: sirve para pasar del mito a la verdad. (`techhalla`)
- **Para costuras perfectas:** el último fotograma de una escena es el primero de la siguiente.

## 4. Ritmo y golpes
- **Reacción graduada:** ligera en cada golpe (una deformación, un toque de cámara), media en los fuertes (una parte
  sale hacia cámara) y grande solo 1-2 veces por pieza (el tiempo se congela y la cámara gira). Débil y corta, nunca
  todo a la vez. Si un valor no está claro, se sacan 5-6 variantes en una hoja y se elige. (`pluvio9yte-662953`)
- **Congelado de impacto** de 50-100 ms, con un pequeño impulso de zoom, solo en el golpe más fuerte. Es la única
  sacudida admitida, y una sola vez. (`froessell-562325`)
- **Desajuste de impresión solo en el golpe:** dos copias del texto desplazadas 2-4 px en los acentos al 40 %, solo en
  los fotogramas de impacto. Con mesura, y solo en piezas de juego. (`techhalla`)
- **Lista que gira y frena en la buena:** ~30 elementos demasiado rápido para leerlos, frenada larga en el bueno y una
  marca 0,2 s después. (`jake11moran-414633`)
- **«Llega rápido, aterriza suave»:** cada fotograma recorre el 12-19 % de lo que falta (exponencial por fotograma).
  (`notdwd-766641`)
- **Bucle perfecto:** el último fotograma es igual al primero, también en la posición y la velocidad del cursor. Se
  exporta [0, duración) sin repetir el fotograma final, y lo que se mueve se recoloca mientras algo lo tapa. Ayuda a
  que el reel se vuelva a ver. (`thegrootdev-966114`)
- Un patrón que gira **un paso por golpe parece que tartamudea**: gira continuo y el golpe se marca con otra cosa.
  (`twoclipping-551116`)

## 5. Render
- **Desenfoque de movimiento por subfotogramas:**
  - se renderizan 4 instantes por fotograma (8 en los látigos: con 4 salen fantasmas) y se mezclan con
    `ffmpeg -vf tmix=frames=4`;
  - los contadores leen el tiempo del fotograma, no el del subfotograma, para que las cifras no se emborronen;
  - multiplica el render ×4-8: **solo en los tramos rápidos**, renderizados aparte y unidos con `video unir`.
  - (`twoclipping-551116`, `twoclipping-747965`)
- **Vídeo real dentro del HTML:**
  - recodificar con todo fotogramas clave (`-g 1`), cargar como blob y esperar a `seeked` antes de dibujar;
  - o pasar una secuencia de JPG y cambiar la imagen en cada fotograma.
  - (`twoclipping-496100`)
- **Varias versiones desde un solo código:**
  - 30, 15 y 6 s, cada una como una lista de escenas distinta;
  - el vertical se recompone, no se recorta;
  - (`daniel-haida-636937`, `l3d1c-632524`).
- **Etiquetas 3D:** son HTML proyectado desde el 3D en cada fotograma, nunca texto dentro del 3D. Cámara entre 35° y 55°
  y luz principal suave más contraluz. (`everestchris6-399895`)

## 6. Trampas
- `will-change` en lo que escala la cámara deja el texto borroso.
- Un hijo con `visibility: visible` se ve aunque su padre esté oculto: hay que usar `inherit`.
- El texto dentro de una forma que cambia necesita su propio recorte y su propia entrada y salida.
- Los contadores van con el reloj global: siguen durante los insertos y las pausas. Un contador congelado es un render
  roto.
- `backdrop-filter: url()` lee mal los mapas de desplazamiento en Chromium.
- Un servidor local sin peticiones de rango (`python http.server`) no deja saltar dentro de un vídeo: sírvelo como blob.
- **Cristal líquido real, shaders a pantalla completa, raymarching, WebGPU:** fuera en una máquina sin GPU. Se hace con la versión
  barata de arriba.
