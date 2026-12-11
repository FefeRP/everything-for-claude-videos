# 07 · Por dentro: corte de sección
**Para:** la serie «X por dentro» (un órgano, una máquina, un instrumento): primero por fuera, luego lo que no se ve con un corte de sección, después el movimiento real y al final el despiece con etiquetas. Sirve como pieza suelta o como capítulo de serie con la misma plantilla. **Dura:** 30-50 s. **Coste en una máquina sin GPU:** medio-alto: three.js con modelos hechos por código (primitivas y tornos), materiales simples, sin mapas de entorno pesados.
**Fuente:** `aichrislee-378670` (https://x.com/aichrislee/status/2107985027254378670), con la serie hermana del mismo autor en la lista, awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- Era un modelo interactivo (arrastrar, rueda, botón de despiece, pasar el ratón); aquí todo es un recorrido de cámara
  colgado de la voz y el despiece llega en su clave.
- 9:16: el objeto se encuadra en vertical y las etiquetas van a un solo lado, fuera de los botones de la red.
- Fuera los brillos de combustión, el fuego y el humo de las otras piezas de la serie; el calor, si hace falta, es color plano.
- El movimiento tiene que ser el real (ritmo, orden y sentido), no una animación que «parezca» funcionar.

## Prompt
<entradas>
- {{OBJETO}} = «un reloj mecánico» (otros que encajan: corazón, motor de pistones, objetivo de cámara, motor a reacción).
- {{PIEZAS}} = 6-9 piezas, cada una con nombre corto y una línea de qué hace. Ejemplo: muelle real (guarda la energía),
  tren de engranajes (la reparte), rueda de escape (la suelta a golpes), áncora (la frena), volante con espiral (marca
  el ritmo), rubíes (reducen el roce), esfera y agujas (lo enseñan).
- {{MOVIMIENTO_REAL}} = el ritmo de verdad. Ejemplo: volante a 4 Hz (28.800 alternancias por hora); la segundera avanza
  a saltitos de 1/8 s.
- {{GUION}} con una clave por pieza y otras para «por fuera», «corte», «movimiento» y «despiece»; {{TIEMPOS}}.
</entradas>
<direccion>
Ilustración técnica de museo: precisa, limpia, con materiales creíbles pero sin fotorrealismo forzado. Paleta:
{{COLOR_FONDO}} = #121417, {{COLOR_METAL_1}} = latón #B89656, {{COLOR_METAL_2}} = acero #9AA3AD, {{COLOR_ACENTO}} = #C2453F
(rubíes o la pieza que habla), etiquetas #ECEAE4. Etiquetas: nombre en grotesca, línea de función en tamaño menor,
unidas a la pieza con un trazo fino de ángulo recto.
Prohibido: glow al resaltar una pieza (se resalta bajando el resto al 40 %); etiquetas que flotan sin trazo; todas las
piezas despiezando a la vez con la misma curva; órbita continua de 360 grados como único movimiento; humo, chispas,
destellos; reflejos de entorno que cuestan más que la pieza.
</direccion>
<estructura>
| Tramo | Cuelga de | Qué se ve | Cámara |
|---|---|---|---|
| Gancho | 0 s | el objeto por fuera, entero, la pregunta escrita | deriva y giro lento de 15 grados |
| Por fuera | T.fuera | detalles de la superficie que dan escala | empuje a un detalle |
| Corte | T.corte | un plano de sección avanza y abre el objeto; dentro, todo quieto | barrido lateral con el plano |
| Movimiento | T.late (o T.marcha) | arranca el movimiento real; la cámara sigue el recorrido de la energía | sigue la cadena pieza a pieza |
| Pieza a pieza | T.pieza1 … T.piezaN | cada pieza se resalta en su nombre, con su etiqueta | encuadre en cada una, 2-4 s |
| Despiece | T.despiece | las piezas se separan por capas a lo largo de un eje, etiquetas a un lado | alejamiento y elevación |
| Cierre | T.vuelve | se recomponen; el objeto por fuera otra vez y la frase final | deriva con giro contrario al inicio |
</estructura>
<construccion>
1. HyperFrames, 1080x1920, three.js. Modelo por código: tornos (`LatheGeometry`) para cuerpos, extrusiones para
   engranajes con dientes calculados; nada de modelos descargados sin licencia.
2. Corte de sección con planos de recorte del renderer (`clippingPlanes`), y una tapa plana de color en la cara cortada.
3. Movimiento real como función de `t`: ángulos de engranajes encadenados por su relación de dientes; el escape avanza
   a pasos cuantizados contados desde su llegada; nada de rotar por fotograma.
4. Despiece: cada pieza tiene su vector de salida y su orden; escalonado irregular de 0,05-0,08 s, total ≤0,8 s, con
   muelle de amortiguación 0,6-0,7 que llega en `T.despiece − 3/fps`.
5. Etiquetas en una capa HTML o SVG encima, posicionadas proyectando el punto 3D de cada pieza; sin `backdrop-filter`.
6. Resaltado: el resto baja de opacidad o de saturación; la pieza que habla, en su color.
7. Dos luces fijas y sombras horneadas o ninguna; deriva de cámara siempre, con trayectoria distinta en cada tramo.
8. Render por tramos de 7-8 s; subtítulos sin caja en la zona segura, etiquetas nunca en esa franja.
</construccion>
<trampas>
- El movimiento inventado (engranajes que giran todos igual, válvulas a destiempo) se nota y quita la credibilidad.
- Las etiquetas se pisan en el despiece: alterna lados por altura o reparte en columna.
- Planos de recorte sin tapa: se ve el interior hueco de las mallas.
- Las enumeraciones de piezas, todas al principio: una por nombre.
- La órbita como único movimiento de cámara: efecto PowerPoint en 3D.
</trampas>
<arranque>
Antes de código: lista de {{PIEZAS}} con su función comprobada, la hoja de golpes y 6 stills con nombre: «por-fuera»,
«plano-de-corte», «interior-quieto», «cadena-en-marcha», «pieza-resaltada», «despiece-etiquetado». Después, render corto
del corte y del despiece, `video timing --zona despiece=<caja del objeto>` y `video cortes`.
</arranque>
