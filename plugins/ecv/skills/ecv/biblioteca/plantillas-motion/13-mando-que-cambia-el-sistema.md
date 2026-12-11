# 13 · El mando que cambia el sistema
**Para:** enseñar cómo responde un servicio cuando algo crece (usuarios, jugadores, visitas, datos): un cursor arrastra un control y el sistema reacciona en vivo con cifras y una red que se densifica. Sirve para explicar un plan, un escalado o un límite. **Dura:** 20-30 s. **Coste en una máquina sin GPU:** bajo: canvas 2D con ≤60 nodos y texto (~2-3 min).
**Fuente:** `drake5112-661428` (https://x.com/Drake5112/status/2108394129000661428), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- De presentación interactiva a vídeo: el cursor y el control los mueve el tiempo, colgados de las claves de la voz.
- El concepto abstracto (efecto red) pasa a ser la respuesta real del producto a {{VARIABLE_MANDO}}, con su relación medida o publicada.
- Se mantiene el cálculo de conexiones n(n−1)/2 como recurso explicativo solo si viene al caso.
- Se añaden cambios de plano cada ≤5 s (control, red, panel real, cierre) y deriva de cámara; la marca, al final.

## Prompt
<entradas>
- {{VARIABLE_MANDO}}: lo que se arrastra (por defecto: usuarios a la vez) y su rango {{MIN}}-{{MAX}}.
- {{RESPUESTA}}: lo que cambia en el sistema (memoria, núcleos, instancias, conexiones, coste) y {{RELACION}}: la función real que los une (tabla de planos, límites publicados o medida), de {{CIFRAS_VERIFICADAS}}.
- {{PARADAS}}: 3 valores del control en los que se para el arrastre (por defecto: {{MIN}}, 5×{{MIN}}, {{MAX}}).
- {{CAPTURAS}} y {{RUTA_TOKENS}} del control o panel real donde el cliente hace ese cambio, si existe.
- {{LOGO}}, {{LINEA_FINAL}}. {{VOZ}} con una clave por parada (por defecto: «*cinco* veces más usuarios»).
</entradas>
<direccion>
Explicador sobrio con un juguete en el centro: lo que se ve es causa y efecto. Fondo {{COLOR_FONDO}}, nodos y enlaces en {{COLOR_TEXTO}} con opacidad según densidad, el control y la cifra que responde en {{COLOR_ACENTO}}, {{COLOR_AVISO}} solo si se pasa de un límite real. Cifras en la monoespaciada de los tokens y tabulares. El texto se limita a las cifras y a una etiqueta por parada.
Prohibido: relaciones inventadas «para que se vea exponencial», cifras sin fuente, curvas que no salen de {{RELACION}}, un control con una forma que el producto no tiene presentado como suyo, nodos con glow o blur, partículas sueltas, sacudidas al llegar a la parada, cámara quieta mientras se arrastra.
</direccion>
<estructura>
| Tramo | Cuelga de | Plano | Qué pasa |
|---|---|---|---|
| 0-1 | f0 | control + red | ya en pantalla: pocos nodos, el control en {{MIN}} y la pregunta gancho |
| 1-5 | T.uno | red | el cursor agarra el tirador; la cifra de {{RESPUESTA}} y la red en su estado inicial |
| 5-10 | T.cinco | control → red | arrastre a la 2.ª parada: los nodos entran escalonados, los enlaces se multiplican, la cifra sube y se fija en la clave; a mitad, encuadre nuevo sobre la cifra |
| 10-15 | T.maximo | red cerrada | arrastre a {{MAX}}: la red se densifica; comparación «×{{FACTOR_ENTRADA}} entra, ×{{FACTOR_SALIDA}} sale» si {{RELACION}} lo da |
| 15-20 | T.panel | panel real | el control se convierte en el control real del producto ({{CAPTURAS}}) haciendo ese mismo cambio |
| 20-25 | T.final | cierre | el panel se aleja, la red queda de fondo tenue; {{LOGO}} y {{LINEA_FINAL}}; aguante ≥1,2 s con deriva |
</estructura>
<construccion>
1. HyperFrames a 1920x1080; red en un único canvas 2D (los enlaces crecen al cuadrado: nunca un elemento DOM por enlace).
2. Una sola función `valor(t)` da la posición del control; todo lo demás se deriva de ella: nodos visibles = f(valor), enlaces, cifra = {{RELACION}}(valor). Nada guardado entre fotogramas.
3. Posiciones de los nodos con generador con semilla y una relajación precalculada al cargar (no simulada en vivo); cada nodo nuevo entra desde 0,85 de escala con su escalonado.
4. El arrastre del cursor: arranque con ease-in corto, viaje in-out, parada asentada 3 fotogramas antes de la clave; el tirador va pegado al cursor sin retraso.
5. La cifra: contador que arranca 0,9 s antes y queda fija en la clave; sin vuelta extra de rueda.
6. Cámara: deriva siempre; en cada parada un acento propio (empuje corto a la cifra) y entre paradas alejamiento suave para ver la red entera.
</construccion>
<trampas>
- La cifra y la red que no salen de la misma `valor(t)`: se desincronizan en cuanto cambia un tiempo.
- Con muchos enlaces la red se vuelve una mancha: opacidad del enlace = k/√enlaces y grosor ≤1 px.
- Una relación lineal presentada como si se disparara (o al revés) por el dibujo de la curva.
- El salto al panel real sin costura: el control abstracto tiene que caer encima del real, misma posición y tamaño.
- Las enumeraciones de golpe: cada parada llega en su palabra, no las tres al principio.
</trampas>
<arranque>
Antes de código: la tabla de {{RELACION}} con su fuente y las cifras de cada parada, la hoja de golpes (clave, llegada −3 f, valor del control, cifra) y 5 stills con nombre (`00-gancho`, `01-parada1`, `02-parada2`, `03-maximo`, `04-panel`). Después, render corto de 5-15 s, `video timing --zona` en la cifra de cada parada y `video cortes`.
</arranque>
