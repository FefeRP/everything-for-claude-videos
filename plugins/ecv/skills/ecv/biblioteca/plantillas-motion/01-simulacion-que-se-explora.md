# 01 · Simulación que se explora
**Para:** explicar un fenómeno físico que tiene un antes, un estallido y unas consecuencias (terremoto, rayo, avalancha, erupción) como si alguien recorriera una simulación viva, no una lámina. **Dura:** 45-60 s. **Coste en una máquina sin GPU:** medio-alto: three.js con un corte de terreno de pocos polígonos y ondas como líneas; nada de volumen ni de shader a pantalla completa.
**Fuente:** `egeberkina-949521` (https://x.com/egeberkina/status/2105029713445949521), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- 9:16 con voz en off; los tramos cuelgan de las claves de la voz, no de «algo nuevo cada pocos segundos».
- El instrumento (sismógrafo o el que toque) va acoplado a la simulación: lee los mismos datos, no es un adorno.
- Fuera el temblor de cámara y los «brillos de tensión»: la tensión se ve en la deformación de las capas y en un mapa de color plano.
- Fuera la ciudad detallada: tres o cuatro bloques de edificio que oscilan según la distancia; la cámara no tiembla.

## Prompt
<entradas>
- {{FENOMENO}} = «cómo se produce un terremoto».
- {{FASES}} = carga (tensión que se acumula) → liberación (deslizamiento) → propagación (ondas) → réplicas.
- {{INSTRUMENTO}} = sismógrafo que dibuja en una tira; lee la misma variable de energía que la simulación.
- {{CIFRAS_VERIFICADAS}} = solo las comprobadas con fuente (p. ej. velocidades típicas de ondas P y S en la corteza, en rango).
- {{GUION}} con una clave por frase entre asteriscos y {{TIEMPOS}} = `tiempos.json` de `video tiempos`.
</entradas>
<direccion>
Tono de documental sereno: curiosidad, no catástrofe. Paleta: {{COLOR_FONDO}} = #0E1116, {{COLOR_ROCA}} = escala de
ocres apagados, {{COLOR_TENSION}} = #E2763A (solo donde hay tensión), {{COLOR_ONDA_P}} = #7FB2D9, {{COLOR_ONDA_S}} = #D9A54A.
Tipografía: una grotesca sobria para etiquetas cortas (2-3 palabras), cifras tabulares. Etiquetas que siguen al objeto.
Prohibido: sacudir la cámara o la pantalla; glows de neón; partículas de polvo decorativas; lava o fuego; textos largos
en pantalla; flechas de libro de texto; el mismo empuje de cámara en dos tramos seguidos.
</direccion>
<estructura>
| Tramo | Cuelga de | Qué se ve | Cámara |
|---|---|---|---|
| Gancho | 0 s | el corte ya montado, la falla marcada, la pregunta escrita | deriva lateral lenta |
| Carga | T.bloquea | las placas avanzan, la falla no; las capas se curvan; el color de tensión sube | empuje suave hacia la falla |
| Aviso | T.acumula | el sismógrafo empieza a temblar en pequeño (la misma variable) | se abre el instrumento a un lado |
| Liberación | T.salta | la falla desliza de golpe; la curva del sismógrafo se dispara en el mismo fotograma | acento corto, sin sacudida |
| Ondas | T.viajan | frentes P (rápidos, compresión) y S (lentos, cizalla) como anillos de línea | baja con los frentes |
| Superficie | T.superficie | los bloques oscilan con amplitud según distancia al epicentro | barrido lateral |
| Réplicas | T.replicas | destellos pequeños alrededor de la falla, el sismógrafo los anota | vuelve bajo tierra |
| Cierre | T.sistema | vista completa del sistema, la cifra o la frase final | alejamiento largo con deriva |
Ningún tramo pasa de 5 s sin cambio de escena: si la voz alarga una fase, se parte en dos encuadres.
</estructura>
<construccion>
1. HyperFrames: un HTML 1080x1920, three.js para el corte y SVG/Canvas 2D encima para etiquetas e instrumento.
2. Un solo estado `sim(t)` puro: carga, deslizamiento y energía como funciones analíticas del tiempo (curvas, no
   integración paso a paso); `seek(t)` lo calcula de cero en cualquier orden.
3. El sismógrafo pinta la historia de `energia(t)` muestreada de 0 a t: misma fuente que la simulación.
4. Capas de roca: malla de tiras con desplazamiento por vértice según la tensión; color de tensión por vértice.
5. Ondas: anillos de polilínea con radio = velocidad · (t − t_salta); la S sale detrás de la P en su proporción real.
6. Bloques de superficie: oscilación amortiguada con retraso = distancia / velocidad; amplitud que cae con la distancia.
7. Réplicas con PRNG con semilla, ubicadas en la falla, tiempos fijos tras T.replicas.
8. Cada llegada en `T.clave − 3/fps`; la cámara viaja en las pausas (timing-con-voz §4).
9. Subtítulos sin caja en la zona segura (subtitulos); nada de etiqueta bajo la franja de subtítulos.
</construccion>
<trampas>
- La liberación llega antes que la palabra: el premio no puede adelantarse al razonamiento.
- El sismógrafo como animación aparte se desincroniza; tiene que leer `energia(t)`.
- Ondas con blur o halo a pantalla completa: fotogramas negros y render lento. Líneas finas y opacidad.
- Confundir P y S (la P llega primero) o dar una velocidad sin rango: se revisa contra la fuente.
- Tres empujes seguidos (carga, aviso, ondas): alterna con barridos y alejamientos.
</trampas>
<arranque>
Antes de código: hoja de golpes (timing-con-voz) con las claves de {{FASES}} y 5 stills con nombre: «corte-quieto»,
«tension-maxima», «instante-del-salto», «frentes-P-y-S», «sistema-completo». Después, render corto del tramo de la
liberación, `video timing --zona salta=<caja de la falla>` y `video cortes` sobre la pieza entera.
</arranque>
