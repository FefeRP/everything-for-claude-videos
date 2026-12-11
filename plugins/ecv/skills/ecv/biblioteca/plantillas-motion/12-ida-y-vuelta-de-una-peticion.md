# 12 · Ida y vuelta de una petición
**Para:** explicar qué pasa entre un toque en la pantalla y la respuesta cuando el producto es infraestructura (alojamiento, servidores, red, API): un viaje de escala de dispositivo a red, centro de datos, máquina y chip, y vuelta, con la latencia contada en milisegundos medidos. **Dura:** 30-40 s. **Coste en una máquina sin GPU:** medio: SVG y canvas 2D con un zoom continuo en escala logarítmica (~5-7 min); sin three.js ni shaders.
**Fuente:** `adomicael-707503` (https://x.com/adomicael/status/2104977482818707503), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada; completada con la estructura «vida de una petición» (resolución de nombre, conexión, cifrado, servidor, respuesta).
**Qué cambia respecto al original:**
- De pieza interactiva a vídeo: el recorrido lo marcan las claves de la voz, no los clics.
- El viaje sobre un mapa de un país concreto y las «8 tarjetas» del original se sustituyen por el recorrido real del producto ({{ORIGEN}} → {{UBICACION_CPD}}) y sus máquinas reales.
- Se añade un contador de milisegundos que acumula cada etapa con cifras medidas; la vuelta, más rápida.
- El chip es una ilustración honesta y breve, no una afirmación sobre el hardware si no se sabe.
- Mapa vectorial simplificado y sin claves de servicios de mapas; cámara con deriva en cada nivel.

## Prompt
<entradas>
- {{DISPOSITIVO}}: desde dónde se pide (por defecto: un móvil). {{ACCION_USUARIO}}: qué pide (abrir una web, entrar a un servidor).
- {{ORIGEN}} y {{UBICACION_CPD}}: ciudad del usuario de ejemplo y ubicación real del centro de datos.
- {{CIFRAS_VERIFICADAS}}: tiempos por etapa medidos (p. ej. `curl -w` con resolución, conexión, cifrado, primer byte y total; mediana de 10 tiradas), con fecha y desde dónde se midió. {{TOTAL_MS}} sale de ahí.
- {{ETAPAS_SERVIDOR}}: lo que hay de verdad dentro (por defecto: balanceador, aplicación, base de datos). {{HARDWARE}}: solo si está confirmado.
- {{RUTA_TOKENS}} y {{CAPTURAS}} si al final sale el panel. {{LOGO}}, {{LINEA_FINAL}}. {{VOZ}} con una clave por nivel.
</entradas>
<direccion>
Explicador de escala, claro y técnico, con el ritmo de un viaje: cada nivel es un mundo propio que se abre del anterior. Fondo {{COLOR_FONDO}}, trazos finos en {{COLOR_TEXTO}}, el paquete y su estela en {{COLOR_ACENTO}}, el contador en la monoespaciada de los tokens. Cada nivel con su textura de fondo por capas (ciudad, cables, nave, rack, placa), hecha por código.
Prohibido: tiempos redondeados a ojo o «de ejemplo» presentados como medidos, prometer velocidad que no se ha medido, mapas con datos de otro proveedor, partículas por todas partes, glows de neón en el paquete, sacudidas al llegar, zoom con blur a pantalla completa, más de 4 rótulos nuevos a la vez.
</direccion>
<estructura>
| Tramo | Cuelga de | Nivel | Qué pasa | Contador |
|---|---|---|---|---|
| 0-1 | f0 | {{DISPOSITIVO}} | el dedo toca; la pregunta en pantalla | 0 ms visible |
| 1-5 | T.sale | ciudad y red | el paquete sale; resolución del nombre y conexión | suma sus ms |
| 5-9 | T.cruza | mapa | viaja por la línea {{ORIGEN}} → {{UBICACION_CPD}}; cifrado | suma |
| 9-13 | T.entra | centro de datos | zoom logarítmico: nave → pasillo → rack → máquina | — |
| 13-18 | T.dentro | máquina | recorre {{ETAPAS_SERVIDOR}}, cada una se enciende con su ms | suma hasta primer byte |
| 18-21 | T.calcula | chip | acercamiento final a la placa: «aquí se hace el trabajo»; breve | — |
| 21-26 | T.vuelve | vuelta | el mismo zoom al revés y más rápido; la respuesta llega a {{DISPOSITIVO}} | se para en {{TOTAL_MS}} |
| 26-32 | T.final | resumen | las etapas se apilan en una barra de tiempos; {{LOGO}} y {{LINEA_FINAL}} | fijo |
Si la voz es más larga, se estiran los tramos, nunca uno pasa de 5 s sin cambiar de nivel o de encuadre.
</estructura>
<construccion>
1. HyperFrames a 1920x1080. Un solo valor de cámara `z` (escala en logaritmo) y `c` (posición) para toda la pieza; cada nivel vive entre dos escalas y se dibuja solo en su rango.
2. Entre niveles, el siguiente ya está dentro del anterior (la máquina es un píxel del rack); al atravesar, el nivel saliente se funde en escala log antes de llenar el cuadro.
3. El paquete es un único objeto cuya posición sale de un trazado por nivel; su estela, un trazo con `strokeDashoffset`, no partículas.
4. Contador: cifras tabulares, sube por tramos que arrancan 0,9 s antes de la clave y se fijan en ella; los valores solo de {{CIFRAS_VERIFICADAS}}.
5. Fondos de cada nivel horneados a PNG si llevan muchos degradados o clip-path (más de ~40 a la vez dan fotogramas negros).
6. Vuelta: misma tabla de cámara invertida con duración ~0,6× (repetir = la segunda vuelta, más rápida).
</construccion>
<trampas>
- Destello de un fotograma al atravesar un nivel con cámara logarítmica: fundir antes de llenar el cuadro.
- El contador que no cuadra con la barra final: los dos leen la misma tabla.
- Medir desde nuestro servidor y presentarlo como lo que ve un usuario de {{ORIGEN}}: se dice desde dónde se midió.
- El chip con un modelo o un número de núcleos que nadie ha confirmado.
- Tres empujes hacia dentro seguidos (el descenso entero): entre niveles, alterna deriva lateral y giro suave.
</trampas>
<arranque>
Antes de código: la tabla de {{CIFRAS_VERIFICADAS}} con fecha y origen de la medida, la hoja de golpes por nivel y 6 stills con nombre (`00-toque`, `01-mapa`, `02-nave`, `03-maquina`, `04-chip`, `05-barra`), más uno en cada cruce de nivel. Después, render corto de 5-13 s, `video timing --zona` en el contador y en cada llegada de nivel, y `video cortes` y `video revisar` (destellos).
</arranque>
