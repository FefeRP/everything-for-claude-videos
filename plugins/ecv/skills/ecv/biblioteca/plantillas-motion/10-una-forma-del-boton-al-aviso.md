# 10 · Una forma, del botón al aviso
**Para:** enseñar una acción del producto de principio a fin (crear, desplegar, generar) en una sola toma: un único contenedor que se transforma de campo a botón, anillo de progreso, vista previa y aviso de hecho. Para redes o la cabecera de una web, en bucle. **Dura:** 14 s (28 golpes a 120 BPM). **Coste en una máquina sin GPU:** bajo: un rectángulo, texto y una captura; sin 3D ni blur (~1,5-2 min).
**Fuente:** `0xnicc0-516612` (https://x.com/0xnicc0/status/2107217691505516612), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- Cuadrado 1440 → 16:9 (o 9:16 recompuesto con el contenedor al 80 % del ancho).
- Los pasos del anillo y la vista previa son los del producto de verdad, no un estudio creativo de ejemplo.
- Fuera la órbita y el planeta decorativos y la marca letra a letra: la vista previa enseña el resultado real y la marca va pequeña al final.
- «Hecho en X s» solo con una cifra medida; si no la hay, se quita.
- La cámara sigue cada momento y además deriva siempre; lienzo y colores de los tokens del producto.

## Prompt
<entradas>
- {{ACCION}}: la acción que se enseña (por defecto: crear un servidor). {{PETICION}}: el texto que se escribe en el campo real.
- {{PASOS}}: 3-4 pasos que el producto hace de verdad en esa acción, con su nombre corto (de los registros o la interfaz).
- {{CAPTURA_RESULTADO}}: captura real de lo que queda al acabar. {{TEXTO_AVISO}}: el aviso real de la app.
- {{CIFRA_TIEMPO}}: duración medida de la acción (de {{CIFRAS_VERIFICADAS}}); opcional.
- {{RUTA_TOKENS}}, {{CAPTURAS}} del campo, el botón y el aviso reales. {{LOGO}}. {{MUSICA}} ~120 BPM sin derechos.
</entradas>
<direccion>
Interfaz de lanzamiento en una toma: no hay cortes ni fundidos entre escenas, los objetos se transforman. Un cursor provoca cada cambio con clics de verdad. Lienzo {{COLOR_FONDO}}, contenedor {{COLOR_SUPERFICIE}}, un solo {{COLOR_ACENTO}}; tipografía de la app. Muelles con sobrepaso pequeño (amortiguación 0,6-0,7). La cámara se acerca para que cada momento llene el cuadro y nunca se para.
Prohibido: fundidos cruzados, degradados en la interfaz, partículas, brillos, curvas rebotonas, golpes muertos (algo pasa en cada golpe), pasos que la app no da, tiempos inventados, aspecto de plantilla.
</direccion>
<estructura>
Golpe g = 0,5 s desde el primer tiempo fuerte medido de {{MUSICA}}.
| Golpes | Qué pasa |
|---|---|
| g0-3 | el campo está en pantalla desde f0 y se va escribiendo {{PETICION}} |
| g4 | clic en enviar |
| g5 | el campo se encoge en un círculo |
| g6-13 | el círculo es un anillo que se llena en {{PASOS}} tramos; en cada tramo sale una etiqueta con el nombre del paso |
| g14-15 | las etiquetas vuelan a una fila (línea de tiempo) y el círculo se abre en ventana de vista previa |
| g16-19 | la vista previa enseña {{CAPTURA_RESULTADO}}; una barra recorre la fila de pasos |
| g20-21 | la vista previa llena el cuadro (cambio de escena) |
| g22-23 | se encoge en el aviso {{TEXTO_AVISO}}; un punto de la vista previa vuela y es su marca de hecho |
| g24-25 | «Hecho en {{CIFRA_TIEMPO}}» (o se alarga g22-23) y {{LOGO}} pequeño al lado |
| g26-27 | el aviso vuelve a ser el campo vacío: último fotograma = primero |
</estructura>
<construccion>
1. Un HTML a 1920x1080 (o 1080x1920). Todo se dibuja en seek(t): ni transiciones CSS, ni temporizadores, ni estado entre fotogramas.
2. Muelles en forma cerrada (respuesta al escalón). Cuando un valor cambia de destino varias veces, una suma de muelles, uno por cambio: sigue siendo función pura del tiempo.
3. El protagonista es un solo rectángulo redondeado: ancho, alto, radio, posición y color, cada uno una cadena de muelles.
4. Escritura derivada del tiempo: letras = floor(progreso × largo); el cursor de texto parpadea solo en reposo.
5. Cuadrícula de golpes medida en {{MUSICA}} (empieza en un tiempo fuerte); cada clic, salida y campanilla en su pico (`video mezclar --efecto f@^S`).
6. Cámara: escala en logaritmo, con sine.inOut, siguiendo el foco de cada golpe, más una deriva de 1-2 px/s que no se apaga.
7. Render con el kit a 60 fps, mudo; audio con `video cambiar-audio` a −14 LUFS.
</construccion>
<trampas>
- El texto dentro de una forma que cambia necesita su propio recorte y sus entradas y salidas aparte.
- Dos textos en el mismo hueco: el cambio lleva su propio fundido corto y nunca se solapan.
- El cursor tiene que acabar en el punto exacto donde empezó o el bucle da un tirón.
- El anillo con un arco SVG `A` parpadea al cerrar: círculo con strokeDasharray y rotate.
- Un paso inventado para que cuadren los golpes: si la app da 3, son 3 y se reparte el tiempo.
</trampas>
<arranque>
Antes de código: la lista de pasos reales con su fuente, la hoja de golpes (g, segundo, qué cambia, sonido) y 5 stills con nombre (`00-campo`, `01-anillo`, `02-vista`, `03-pantalla`, `04-aviso`). Después, un still por golpe para cazar apretones y desfases; render corto g0-g16, `video timing --zona` en el anillo y el aviso, y `video cortes`.
</arranque>
