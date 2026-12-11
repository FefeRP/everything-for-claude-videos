# 08 · Película de producto contenida
**Para:** la pieza principal de un software, plataforma o panel que tiene que parecer caro y maduro, sin recorrer funciones: una idea continua en tres momentos fuertes, con versiones cortas sacadas del mismo código. **Dura:** máster 30 s (tope 45), cortes de 15 y 6 s, y un 9:16 recompuesto. **Coste en una máquina sin GPU:** medio: interfaz HTML sin 3D ni shaders (~4-6 min el máster), pero son cuatro renders.
**Fuente:** `daniel-haida-636937` (https://x.com/daniel_haida/status/2104139720829636937), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- 30 s en vez de 15 y colgado de las claves de la voz o de los golpes de la música, no de segundos fijos.
- El original abre con un destello que revela la marca: aquí la marca va solo al final y el primer segundo es el caos.
- Brillo ambiental, bloom y grano salen del motor y van al máster con ffmpeg; el reflejo especular es una banda degradada recortada a la superficie, nunca blur.
- Cámara con deriva en todo plano (el original admite quietud); ningún tramo de más de 5 s sin cambio de escena.
- La banda sonora sintetizada se sustituye por `voz-y-audio`; el 9:16 se rehace, no se recorta.

## Prompt
<entradas>
- {{PRODUCTO}}: nombre (solo para el cierre). {{LINEA_FINAL}}: una frase de cierre de 2-4 palabras, sacada del posicionamiento real.
- {{RUTA_TOKENS}}: `tokens.css` sacado del CSS real (colores, tipografías, radios, espaciados). Sin él no se empieza.
- {{CAPTURAS}}: capturas actuales de las 2-3 pantallas más fuertes ({{PANTALLA_1}}, {{PANTALLA_2}}, {{PANTALLA_3}}); la más reciente manda sobre las viejas.
- {{LOGO}}: el fichero real del logotipo; nunca redibujado.
- {{CIFRAS_VERIFICADAS}}: los números que se ven; si son de ejemplo, que se note que lo son y sin datos de clientes ni de pruebas reales.
- {{SINTOMA_CAOS}}: el desorden que el producto ordena hoy (por defecto: datos sueltos en sitios distintos).
- {{VOZ}}: guion con una clave por frase entre asteriscos, o {{MUSICA}} a 110-120 BPM con sus golpes medidos.
</entradas>
<direccion>
Película de producto, no explicador ni recorrido de funciones. Una idea por plano, el producto es el protagonista y la contención da la confianza. Paleta solo de {{RUTA_TOKENS}}: {{COLOR_FONDO}}, {{COLOR_SUPERFICIE}} (2-3 niveles), {{COLOR_ACENTO}} como algo valioso y escaso, {{COLOR_POSITIVO}} solo para un estado que de verdad lo es. Tipografía de la app; cifras en su monoespaciada si la usa. Texto en pantalla: como mucho 3-4 palabras por plano, una línea, movida como objeto (nunca palabra a palabra).
Prohibido: fundidos cruzados, barridos al azar, giros, glitch, deslizar a la izquierda de plantilla, zoom con blur, rebotes en la interfaz, tarjetas 3D girando, partículas, neón, cristal por todas partes, desenfocar la interfaz para que parezca cine, párrafos de marketing, cinco capturas deslizándose, pantallas o funciones que la app no tiene.
</direccion>
<estructura>
Arco: CAOS → CONTROL → CLARIDAD → MARCA. Tres momentos extraordinarios valen más que diez funciones.
| Tramo (máster 30 s) | Cuelga de | Qué pasa | Costura a lo siguiente |
|---|---|---|---|
| 0,0-1,2 gancho | f0 | {{SINTOMA_CAOS}} ya en pantalla, con la frase gancho | las piezas sueltas se alinean |
| 1,2-5 caos → orden | T.ordena | los fragmentos encajan y son las celdas de {{PANTALLA_1}} | la rejilla es la pantalla |
| 5-12 CONTROL (momento 1) | T.control | {{PANTALLA_1}} en capas: la cifra principal se fija, la gráfica se dibuja, lo secundario llega después; a mitad, plano nuevo al detalle | un objeto (punto de gráfica, píldora, cifra) crece y es el borde de lo siguiente |
| 12-19 momento 2 | T.cambia | {{PANTALLA_2}}: un estado cambia, una cifra viaja a su sitio; dos encuadres | la cifra pasa a ser la de {{PANTALLA_3}} |
| 19-25 CLARIDAD (momento 3) | T.claro | {{PANTALLA_3}}: varias señales se juntan en una vista tranquila; el ritmo baja | la cámara se aleja |
| 25-30 MARCA | T.final | la interfaz se pliega en una sola superficie, vuelve la oscuridad, {{LOGO}} y {{LINEA_FINAL}}; ≥1,2 s de aguante con deriva | — |
Toda costura tiene que hacer pensar «claro que salió de ahí»: forma compartida, máscara con formas reales de la app, empuje a través de un elemento. Corte seco solo si cae en un golpe y suma.
Versiones: 15 s = gancho + momento 1 + momento 3 + marca; 6 s = gancho + momento 1 + marca. Cada una con su tabla de escenas sobre las mismas escenas, nunca un recorte del máster.
</estructura>
<construccion>
1. Lee {{RUTA_TOKENS}} y {{CAPTURAS}}; apunta qué pantallas existen hoy y qué hace cada una. Lo que no esté, no sale.
2. HyperFrames, un HTML por versión con escenas compartidas en un módulo: cámara-superficie, marco de producto, revelado por máscara, revelado de regiones, luz ambiente, elemento compartido. Nada de un componente de mil líneas.
3. Cada pantalla se rehace en HTML con los tokens (no una captura gigante escalada), troceada en regiones que se animan por separado; la captura real al lado para comparar.
4. Todo sale de seek(t) leyendo `tiempos.json` (`T.clave − 3/fps`); entradas quint-out, viajes in-out, sobrepaso <2 %, llegadas escalonadas e irregulares.
5. Cámara con un solo valor por plano: empuje 1,03-1,07 o deriva lateral, alternando para no empujar tres planos seguidos; profundidad con paralaje 1 : 0,6 : 0,3.
6. 9:16: misma historia, encuadres cerrados ×2,5-3 o piezas un 30-36 % mayores, lo importante al centro.
7. Bloom suave, viñeta y grano en el máster con `../ecv/biblioteca/recetas-ffmpeg.md`.
</construccion>
<trampas>
- Inventar una pantalla «que quedaría bien» o una cifra que parece de un cliente real.
- Que el arco se convierta en lista de funciones: si hay un cuarto momento, sobra uno.
- El dorado o el acento inundando la interfaz: pierde valor.
- Texto saliente y entrante en el mismo sitio a la vez; el saliente se va antes.
- Las versiones cortas pierden la costura (saltan de una pantalla a otra sin objeto compartido): cada versión tiene sus propias costuras.
- El final sin aguante: el logotipo tiene que leerse quieto (con deriva), no a la vez que llega.
</trampas>
<arranque>
Antes de código: la lista de pantallas reales elegidas, la hoja de golpes (clave, llegada −3 f, qué hace, sonido) y 6 stills con nombre (`00-caos`, `01-orden`, `02-control`, `03-cambio`, `04-claridad`, `05-marca`) comparados con {{CAPTURAS}}. Después, render corto del tramo 0-8 s, `video timing --zona` en cada clave y `video cortes` (nada >5 s sin cambio). Solo entonces el máster y, al final, las versiones.
</arranque>
