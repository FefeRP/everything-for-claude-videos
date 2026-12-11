# 05 · Divulgación con cifras reales
**Para:** el explicador de divulgación completo (voz, subtítulos, música) donde la credibilidad es la pieza: cada cifra con su rango de incertidumbre y cada proceso simulado de verdad en vez de dibujado. **Dura:** 45-60 s. **Coste en una máquina sin GPU:** medio: Canvas 2D con simulaciones ligeras; lo caro es el número de escenas, no cada una.
**Fuente:** `astrothewizard-618782` (https://x.com/AstroTheWizard/status/2103629247751618782), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- 9:16 a 30 fps en vez de horizontal a 60; subtítulos sin caja en la zona segura.
- Tono sobrio en lugar de cuento infantil: fuera el personaje con cara, las onomatopeyas y los gags.
- La música y el sonido salen de voz-y-audio (biblioteca y mezcla con ducking), no se componen en la pieza.
- La línea de tiempo paralela («mientras tanto en la Tierra») se queda, pero como franja discreta, no como chiste.

## Prompt
<entradas>
- {{TEMA}} = «el viaje de un fotón desde el centro del Sol hasta tu ojo».
- {{CIFRAS_VERIFICADAS}} = tabla con valor, rango y fuente. Ejemplo: temperatura del núcleo ~15 millones K; tiempo de salida del
  interior por camino aleatorio entre ~10.000 y ~170.000 años según el modelo; de la superficie a la Tierra ~8 min 20 s.
- {{SIMULACION}} = el proceso que se calcula de verdad (aquí, un camino aleatorio con semilla).
- {{PARALELO}} = 3-4 hitos que ocurrían en otra escala de tiempo durante el proceso (solo hechos datados con fuente).
- {{GUION}} con una clave por frase; {{TIEMPOS}} = `tiempos.json`.
</entradas>
<direccion>
Divulgación cálida pero seria. Paleta: {{COLOR_FONDO}} = #12100E, {{COLOR_CALIENTE}} = #F0A04B, {{COLOR_FRIO}} = #6E8FB5,
{{COLOR_TEXTO}} = #F3EFE6, {{COLOR_RANGO}} = el mismo color de la cifra al 35 %. Cifras grandes tabulares; el rango
siempre visible junto al valor central (barra o «entre X e Y»), nunca en letra pequeña.
Prohibido: una cifra sin rango cuando la fuente da rango; redondeos que cambian el orden de magnitud; personajes con
ojos; onomatopeyas; caminos aleatorios dibujados a mano; destellos de lente; el mismo fundido entre todas las escenas.
</direccion>
<estructura>
| Escena | Cuelga de | Qué se ve | Movimiento |
|---|---|---|---|
| Gancho | 0 s | el punto de luz y la pregunta escrita | deriva y empuje lento |
| Origen | T.nucleo | el núcleo, su temperatura con rango | contador que se fija en la clave |
| Simulación | T.rebota | el camino aleatorio real, el contador de choques | cámara que sigue al fotón |
| Escala | T.anos | el tiempo de salida como barra con su rango | alejamiento en log |
| Paralelo | T.mientras | franja inferior con los hitos datados, uno por nombre | barrido lateral |
| Salida | T.escapa | el fotón cruza la superficie y acelera | acento corto |
| Viaje | T.minutos | 8 min 20 s contra los miles de años de antes | comparación de dos barras |
| Cierre | T.ojo | la frase final; el punto llega a un ojo dibujado en línea | alejamiento con deriva |
Ninguna escena supera 5 s sin cambio de encuadre o de escena.
</estructura>
<construccion>
1. HyperFrames, 1080x1920, Canvas 2D. Un fichero `cifras.json` con valor, mínimo, máximo y fuente: la imagen lo lee y
   la descripción del vídeo cita las fuentes.
2. Simulación con PRNG con semilla (p. ej. mulberry32) precalculada al cargar en un array de posiciones; `seek(t)` solo
   indexa. Nada de integrar en cada fotograma.
3. El contador de pasos y la barra de tiempo salen del mismo array: lo que se ve y lo que se cuenta coinciden.
4. Escalas de tiempo muy distintas en log, con la unidad escrita en cada marca.
5. Cada cifra: contador que arranca 0,9 s antes de su clave y se fija en ella; el rango aparece con la cifra.
6. Transiciones con motivo (`../ecv/biblioteca/transiciones-con-motivo.md`): el fotón es el hilo que sobrevive a cada costura.
7. Grano y viñeta en el máster con ffmpeg, no en el motor.
8. Subtítulos sin caja en la zona segura (subtitulos); voz, música y efectos con voz-y-audio.
</construccion>
<trampas>
- Dar «170.000 años» como dato cerrado: el rango es la honestidad de la pieza.
- Un camino aleatorio que «queda bonito» porque se ajustó a mano: tiene que salir de la semilla.
- Hitos del paralelo sin fecha comprobada o fuera del intervalo del proceso.
- Siete escenas con el mismo fundido: efecto PowerPoint.
- Música con golpes propios que caen antes que la imagen: su pico, un fotograma después.
</trampas>
<arranque>
Antes de código: la tabla de {{CIFRAS_VERIFICADAS}} con fuentes, la hoja de golpes y 6 stills con nombre: «gancho-punto»,
«nucleo-y-rango», «camino-aleatorio», «barra-de-anos», «franja-paralela», «dos-barras-del-viaje». Después, render corto
de la simulación, `video timing --zona anos=<caja de la barra>` y `video cortes` sobre la pieza entera.
</arranque>
