# 09 · Producto en 18 segundos
**Para:** una promo corta y apretada de un software o panel para redes o para abrir una web: una idea visual por segundo dentro de un escenario redondeado, unidas por una barra fija del propio producto. **Dura:** 18 s (hasta 22 con voz). **Coste en una máquina sin GPU:** bajo-medio: HTML plano con perspectiva CSS ligera (~2-3 min); sube si se añade desenfoque de movimiento por submuestras.
**Fuente:** `brainextends-606193` (https://x.com/brainextends/status/2103801834930606193), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- El original abre con el icono de la marca: aquí el primer segundo es el gancho y la marca solo cierra.
- Las portadas inventadas se sustituyen por pantallas y objetos reales del producto, recreados desde su DOM/CSS.
- La barra fija ya no es un reproductor genérico: es un elemento real del producto (barra de estado, de comandos, de despliegue).
- El desenfoque por 3-5 submuestras por fotograma se quita (multiplica el render): solo, si acaso, en el único empujón rápido.
- 16:9 con escenario al 80 %; en 9:16 el escenario pasa al 90 % de ancho y 70 % de alto, recompuesto.
- Golpes de la música (≈120 BPM) o claves de la voz; deriva de cámara en todo plano.

## Prompt
<entradas>
- {{PRODUCTO}}, {{LOGO}} (fichero real) y {{LINEA_FINAL}} (2 líneas cortas: la segunda en acento).
- {{RUTA_TOKENS}} (`tokens.css` del CSS real) y {{CAPTURAS}} de las vistas que salen: {{VISTA_GENERAL}}, {{LISTA}}, {{FICHA_OBJETO}}.
- {{OBJETO_HEROE}}: la unidad del producto que protagoniza (por defecto: un servidor, un proyecto, un despliegue).
- {{BARRA_FIJA}}: elemento real que puede quedarse abajo todo el centro de la pieza (estado, uso, progreso).
- {{CONSULTA}}: lo que se escribe en el buscador o la paleta de comandos real.
- {{CIFRAS_VERIFICADAS}}: todo número visible. {{MUSICA}} o {{VOZ}} con claves.
</entradas>
<direccion>
Película de producto apretada pero limpia: cada idea ~1 s y las transiciones continuas. Escenario casi negro (o {{COLOR_SUPERFICIE}}) redondeado, al 80 % del ancho y 75 % del alto, centrado y algo por debajo del centro; fuera, fondo por capas en {{COLOR_FONDO}} con una luz suave en una esquina, hecho por código. Dentro: texto principal claro, secundario apagado, {{COLOR_ACENTO}} para lo que se pulsa y lo que importa. Una sola familia tipográfica (la de los tokens), textos de anuncio de producto, no titulares de presentación.
Prohibido: rótulos fuera del escenario, marca de agua, contador de progreso, rebotes repetidos, sobrepasos elásticos grandes, partículas, anillos de onda, destellos de lente, sacudidas, metraje de stock, fundidos a pantalla completa, títulos que se pisan, saltos de cámara, huecos vacíos.
</direccion>
<estructura>
| s | Qué pasa | Costura |
|---|---|---|
| 0,0-1,0 | gancho de 2 líneas dentro del escenario, visible en f0, revelado con máscara vertical corta | el texto sube y deja sitio |
| 1,0-2,0 | {{VISTA_GENERAL}} sube con leve inclinación y se pone de frente | — |
| 2,0-3,0 | acercamiento a la zona destacada; entra {{BARRA_FIJA}} abajo | la barra ya no se va |
| 3,0-4,0 | la zona se recoge en {{LISTA}}: 4 filas escalonadas | — |
| 4,0-5,0 | tira horizontal de {{OBJETO_HEROE}}s que se desliza, recortada por el escenario | — |
| 5,0-6,0 | buscador: se escribe {{CONSULTA}}, sale un resultado | el resultado es el héroe |
| 6,0-7,5 | el resultado crece a plano grande con su nombre debajo | — |
| 7,5-8,5 | el objeto se va a la izquierda; a la derecha {{FICHA_OBJETO}} y el botón de acción real | — |
| 8,5-10,0 | único empujón rápido hacia el objeto, recortado por el escenario | se abre a texto |
| 10,0-11,5 | frase central de 2 líneas; la barra sigue quieta debajo | — |
| 11,5-13,0 | varios objetos se reparten por el escenario con perspectiva suave | — |
| 13,0-14,5 | convergen al centro; la barra se retira | del centro sale el logo |
| 14,5-18,0 | {{LOGO}} y {{LINEA_FINAL}}; aguante ≥1,5 s con deriva | — |
Con voz, cada fila se cuelga de su T.clave y la tabla se estira hasta 22 s sin pasar de ~1,5 s por idea.
</estructura>
<construccion>
1. HyperFrames, 1920x1080 a 60 fps (30 si el render aprieta). Todo desde seek(t): transformaciones, opacidades, máscaras y estados de la interfaz reproducibles saltando a cualquier fotograma; nada de temporizadores ni física acumulada.
2. El escenario es un contenedor con `overflow: hidden` y radio de los tokens: todo zoom y todo objeto grande se recorta en él.
3. {{BARRA_FIJA}} es una sola instancia en el DOM desde 2,0 s hasta 13,0 s, en su propia capa, sin moverse con la cámara del escenario.
4. El objeto héroe conserva identidad y posición relativa en búsqueda → plano grande → ficha → empujón (una sola instancia que cambia de caja).
5. Títulos: el saliente acaba antes de que entre el siguiente en la misma zona; máscaras verticales de 0,25-0,35 s.
6. Muelles críticamente amortiguados o curvas suaves; escalonado irregular de 0,05-0,08 s.
7. Fondo exterior por capas con paralaje mínimo; la luz de la esquina es un degradado radial, no blur.
</construccion>
<trampas>
- A este ritmo el texto no se lee: cada rótulo ≥0,5 s + 0,3 s por palabra o sobra.
- La barra fija que se mueve con la cámara del escenario deja de unir los planos.
- Perspectiva con blur o backdrop-filter dentro de 3D: filas perdidas sin GPU; el cristal de la barra es una copia desenfocada recortada.
- Recortes del escenario que muerden el borde de un texto en mitad de una máscara.
- Ritmo de metrónomo: si todas las ideas duran exactamente 1,0 s, `video cortes` lo marca; alterna 0,8-1,5 s.
</trampas>
<arranque>
Antes de código: hoja de golpes al segundo (golpe o clave, llegada −3 f, qué hace) y 5 stills con nombre (`00-gancho`, `01-vista`, `02-busqueda`, `03-heroe`, `04-marca`) junto a {{CAPTURAS}}. Después, render de 0-6 s, `video timing --zona` en el resultado de búsqueda y en el héroe, y `video cortes` del render completo.
</arranque>
