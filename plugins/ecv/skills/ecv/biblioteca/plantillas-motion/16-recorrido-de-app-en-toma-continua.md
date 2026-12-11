# 16 · Recorrido de app en toma continua
**Para:** promo o reel que cuenta el flujo principal de una app de negocio local de principio a fin sin un solo corte,
y acaba en un pin o icono que se convierte en el logotipo. Ejemplo por defecto: tarjeta de sellos. **Dura:** 15-22 s.
**Coste en una máquina sin GPU:** medio: 2D con fotos reales y una inundación de color a pantalla completa (barata: es un círculo
plano), pero cámara con zoom ×3 que obliga a texto nítido y algún tramo con subfotogramas.
**Fuente:** `ultimaxbt-549714` (https://x.com/ultimaxbt/status/2108210884799549714), lista awesome-opus5-5-videos (MIT)
@92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- La historia de pedir comida a un asistente pasa a un ejemplo genérico: sello → tarjeta llena → aviso → canje.
- Fuera el brillo iridiscente girando alrededor del campo (es un glow) y el objeto-cacerola que lanza ingredientes.
- 9:16 con zonas seguras en vez de 16:9; tiempos de la voz, no solo de la música.
- Pantallas desde el DOM real de la app, no un móvil dibujado de memoria; 4 subfotogramas solo en tramos rápidos, no 8.

## Prompt
<entradas>
- {{NEGOCIO}}: tipo de local (def.: cafetería de barrio) y {{PRODUCTO}}: la app (def.: la de `{{RUTA_TOKENS}}`).
- {{SELLOS}}: sellos de la tarjeta (def.: 8) y {{PREMIO}}: lo que se canjea (def.: «un café gratis»), de {{CIFRAS_VERIFICADAS}}.
- {{RUTA_TOKENS}} y {{CAPTURAS}} de: tarjeta vacía, tarjeta con sellos, aviso de premio, pantalla de canje y
  confirmación. Si alguna pantalla no existe en la app, no se inventa: se quita el paso.
- {{FOTOS}}: 1-3 fotos reales del local o del producto, con licencia. {{LOGO}} en SVG. {{VOZ}} con `tiempos.json`
  o {{MUSICA}} de ~130 BPM con una subida clara.
</entradas>
<direccion>
Una toma continua: cada escena crece de la anterior. El texto sube desde una línea-máscara, los botones se abren en
páginas y el color inunda desde un objeto antes de recogerse en otro. Un movimiento de cámara con su curva por escena;
nunca acercar y alejar seguidos, nunca tres empujes hacia dentro seguidos, nunca invertir el sentido a mitad.
Paleta de los tokens: {{COLOR_FONDO}} (blanco cálido), {{COLOR_TINTA}}, {{COLOR_ACENTO}} (sellos e inundación),
{{COLOR_ACCION}} (botón principal). Tipografía de interfaz de la app; el nombre del producto en la del logotipo.
Prohibido: fundidos entre escenas, entradas desenfocadas, 3D, partículas, glows o halos de color girando, sacudidas,
cámara que da marcha atrás, aguantes >1 s, sellos o premios que la app no da, fotos de stock genéricas.
</direccion>
<estructura>
| Escena | Cuándo | Qué pasa | Qué pasa a la siguiente |
|---|---|---|---|
| Sello | 0 → `T.sello` | cámara muy cerca de la tarjeta (≈×3); un sello cae en su hueco y deja marca | el sello |
| Tarjeta | `T.sello` → `T.llena` | la cámara abre y deja ver el móvil; los sellos siguientes entran uno por golpe, irregulares | el último hueco |
| Llena | `T.llena` | el último sello aterriza y de él sale un círculo de {{COLOR_ACENTO}} que llena el cuadro en ~0,35 s | la inundación |
| Aviso | `T.premio` | la inundación se recoge en el aviso de premio, que baja desde arriba con su texto real | el aviso |
| Canje | `T.canjea` | el cursor toca el aviso, se abre la pantalla de canje, pulsa el botón → cargando → hecho | el botón |
| Final | `T.marca` | el botón se abre hasta llenar la página sin perder la forma de píldora; dos frases palabra a palabra; un punto recorre un trayecto hasta un pin del local; el pin se vuelve el logotipo y el nombre sale de detrás | el logotipo |
Cada escena 1,4-3,5 s; ninguna más de 5 s.
</estructura>
<construccion>
1. Un fichero HyperFrames a 1080x1920; cada estilo sale de `seek(t)`, sin transiciones CSS, temporizadores ni estado
   entre fotogramas. Tiempos de `tiempos.json`: llegada en `T.clave − 3/fps`.
2. Las pantallas son la instantánea del DOM de la app en un iframe a su ancho móvil, escalado; botones y huecos de
   sello medidos con getBoundingClientRect en ejecución (L-20261202-838e), nunca a ojo.
3. Una sola cámara: transform en un contenedor, claves [tiempo, zoom, x, y] con tramos suavizados y el zoom interpolado
   en logaritmo; `sine.inOut` en la cámara, expo/quint en los objetos.
4. Muelles cerrados para cada llegada y asentamiento (amortiguación 0,6-0,7 en lo grande; nunca desde escala 0).
5. Cada traspaso es un elemento compartido: la inundación lleva una copia del texto del aviso; el botón lleva su
   etiqueta a la página y la etiqueta crece a titular antes de salir.
6. La inundación es un círculo plano que crece por área desde el centro del último sello; nada de blur.
7. Sonido de `../ecv/biblioteca/sonidos`, uno por acción (sello, inundación, aviso, toque, hecho, logotipo), por su golpe;
   −14 LUFS. Render mudo y audio con `video cambiar-audio`.
8. Desenfoque por subfotogramas (4, tmix) solo en la inundación y en la apertura del botón.
</construccion>
<trampas>
- Con zoom ×3 la interfaz escalada se emborrona si lleva `will-change` o si se rasteriza pequeña: renderiza el iframe
  a su tamaño final y escala hacia abajo, no al revés.
- Los sellos soltados todos al principio en vez de uno por golpe (o por palabra) son el fallo del primer borrador.
- El «hecho» no puede llegar antes que el toque que lo provoca.
- La inundación que llega al borde descentrada deja una esquina sin cubrir un fotograma: radio hasta la esquina más lejana.
- El pin y el logotipo deben compartir centro y tamaño exactos en el fotograma del cambio.
</trampas>
<arranque>
Antes del código: pide las entradas, escribe la hoja de golpes y enseña 5 stills con nombre: sello de cerca, tarjeta
llena, aviso, canje hecho, logotipo. Luego render corto de sello → inundación; después `video timing --zona` en cada
clave, `video cortes` (ningún tramo >5 s) y compara cada pantalla contra {{CAPTURAS}}.
</arranque>
