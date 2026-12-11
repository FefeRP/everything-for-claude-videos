# 06 · Mecanismo que demuestra
**Para:** contar un razonamiento (una demostración, una paradoja, una regla contraintuitiva) con un mecanismo visual en el que cada operación del argumento es una acción física. La imagen prueba; la voz acompaña. **Dura:** 20-40 s. **Coste en una máquina sin GPU:** bajo: SVG o Canvas 2D, geometría analítica y tipografía.
**Fuente:** `gdgtify-393073` (https://x.com/Gdgtify/status/2107054188836393073) y `gdgtify-989608` (https://x.com/Gdgtify/status/2105669567036989608), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- 9:16 con voz en vez de cuadrado mudo en bucle; el texto fijado se reduce a la clave de cada frase.
- Los tramos cuelgan de las claves de la voz, no de segundos fijos del guion gráfico.
- Se conservan la regla visual única y las tres operaciones de cámara con motivo; entre ellas, deriva mínima (nunca quieta).
- Fuera el aguante final totalmente quieto y el bucle perfecto: cierre con deriva.

## Prompt
<entradas>
- {{AFIRMACION}} = «con 23 personas en una sala, es más probable que no que dos cumplan años el mismo día».
- {{REGLA_VISUAL}} = la idea central en una frase. Ejemplo: «cada persona que entra tiende un hilo a todas las que ya
  están; los hilos son las comparaciones, y son ellos los que crecen deprisa».
- {{PAPELES}} = cada palabra clave con su papel físico. Ejemplo: «personas» = fichas en un anillo de 365 casillas;
  «parejas» = hilos entre fichas; «coincidencia» = dos fichas en la misma casilla, que encajan.
- {{CIFRAS_VERIFICADAS}} = 23 personas → 253 parejas → probabilidad ≈ 50,7 %; se comprueban antes de escribir.
- {{CAMARA}} = exactamente tres operaciones, cada una con su motivo. Ejemplo: alejamiento (cuando los hilos desbordan
  el encuadre), giro (cuando la pregunta pasa de días a parejas), igualar velocidad (seguir al contador que sube).
- {{GUION}} con una clave por operación del argumento; {{TIEMPOS}} = `tiempos.json`.
</entradas>
<direccion>
Instrumento de precisión: sobrio, exacto, satisfactorio. Paleta: {{COLOR_FONDO}} = #EFEDE6, {{COLOR_TINTA}} = #23262A,
{{COLOR_ESTRUCTURA}} = #42665A, {{COLOR_ACENTO}} = #E07F3A (solo el elemento que decide). Monoespaciada tabular para
cálculos, grotesca de peso para las afirmaciones, una serif pequeña para la conclusión.
Prohibido: decorar la voz con imágenes que no hacen nada; afirmar más de lo que el ejemplo prueba; un cuarto movimiento
de cámara; números que ruedan cuando no hay movimiento; iconos de bombilla o de cerebro; acentos de color en más de un
sitio a la vez.
</direccion>
<estructura>
| Tramo | Cuelga de | Acción del mecanismo | Cámara |
|---|---|---|---|
| Gancho | 0 s | el anillo de casillas vacío y la afirmación escrita | deriva |
| Personas | T.entran | entran fichas una por nombre de número, el contador sube | deriva |
| Parejas | T.parejas | cada ficha nueva tiende sus hilos; el número de hilos se dispara | alejamiento (operación 1) |
| Cambio de pregunta | T.parejas2 | el foco pasa de las casillas a los hilos | giro (operación 2) |
| Cifra | T.mitad | la probabilidad acumulada cruza el 50 % en la ficha 23 | igualar velocidad (operación 3) |
| Coincidencia | T.encaja | dos fichas caen en la misma casilla y encajan | deriva, acento en la ficha |
| Cierre | T.conclusion | la conclusión en serif sobre el mecanismo abierto | deriva lenta |
Ningún tramo de más de 5 s sin cambio; las fichas 2-22 se aceleran con un escalonado irregular.
</estructura>
<construccion>
1. HyperFrames, 1080x1920, SVG. Geometría analítica: el anillo, los hilos y las curvas se calculan; muestreo por
   longitud de arco para que el espaciado no cambie en las curvas.
2. `seek(t)` puro y válido fuera de orden; sin física acumulada ni azar en ejecución (las casillas de las fichas, con
   PRNG con semilla y elegidas para que la coincidencia caiga en la ficha que dice la voz).
3. Separar la transformación de cámara de la orientación del texto: en el giro, el texto activo se contrarrota y sigue
   legible.
4. Cada acción física corresponde a una operación del argumento; si una no tiene operación, se quita.
5. Contadores con dígitos que ruedan solo mientras hay movimiento y se asientan secos en la clave.
6. El texto que se está leyendo, ≥110 px de alto en 1080 de ancho; nunca viaja antes de que acabe su lectura.
7. Llegadas en `T.clave − 3/fps`; las enumeraciones (fichas) entran una por número dicho, no todas al principio.
8. Subtítulos sin caja en la zona segura; el mecanismo vive en el tercio central.
</construccion>
<trampas>
- El premio (el 50 %) aparece antes del razonamiento que lo justifica.
- Generalizar de más: el ejemplo ilustra, no prueba otro caso; la frase de la voz lo dice bien.
- Hilos como cientos de trazos con sombra: se hornean a una capa cuando dejan de cambiar.
- Más de tres operaciones de cámara, o una sin motivo: se vuelve decoración.
- Texto girado ilegible durante el giro.
</trampas>
<arranque>
Antes de código: la tabla de {{PAPELES}}, la hoja de golpes y 5 stills con nombre: «anillo-vacio», «diez-fichas»,
«hilos-desbordan», «cruce-del-50», «coincidencia-encajada». Después, render corto del giro y la cifra,
`video timing --zona mitad=<caja del porcentaje>` y `video cortes`.
</arranque>
