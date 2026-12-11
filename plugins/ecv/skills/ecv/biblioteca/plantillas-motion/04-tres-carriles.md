# 04 · Tres carriles
**Para:** explicar una diferencia poniendo el mismo estímulo a la vez en tres sistemas y dejando que el espectador compare sin que nadie se lo diga (el mismo sonido en tres materiales, la misma comida en tres cuerpos, la misma lluvia en tres suelos). **Dura:** 25-45 s. **Coste en una máquina sin GPU:** bajo-medio: Canvas 2D o SVG, tres simulaciones sencillas en paralelo.
**Fuente:** `curieuxexplorer-016717` (https://x.com/CurieuxExplorer/status/2103373314354016717), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- Era una pieza interactiva en 3D; aquí es vídeo 9:16 con voz, sin botones ni deslizadores que nadie puede tocar.
- Los tres sistemas van en franjas horizontales apiladas (en vertical no caben tres columnas legibles).
- El «deslizador de intacto a roto» se queda como gesto narrativo: un mando dibujado que la voz mueve en su clave.
- Fuera el recorrido del cuerpo entero hasta la molécula: una sola escala, la que hace visible la diferencia.

## Prompt
<entradas>
- {{ESTIMULO}} = «un mismo golpe de sonido».
- {{SISTEMAS}} = aire (~343 m/s), agua (~1.480 m/s), acero (~5.900 m/s); cada uno con su nombre y su cifra con fuente.
- {{VARIABLE}} = lo que se compara y se ve en los tres (aquí, cuánto ha avanzado el frente en el mismo tiempo).
- {{GIRO}} = opcional: un mando que cambia una condición en un carril (p. ej. la temperatura del aire).
- {{GUION}} con una clave por sistema, una para la comparación y otra para el giro; {{TIEMPOS}} = `tiempos.json`.
</entradas>
<direccion>
Clara y tranquila, de laboratorio ordenado. Paleta: {{COLOR_FONDO}} = #10141A, {{COLOR_CARRIL_1}} = #7FB2D9,
{{COLOR_CARRIL_2}} = #5FA89A, {{COLOR_CARRIL_3}} = #B9A27C, {{COLOR_MARCA}} = #E9A23B (solo el resaltado de la
diferencia), texto #EEECE6. Nombre del carril a la izquierda; su cifra a la derecha del frente, tabular.
Prohibido: un ganador con trofeo o tick verde; colores de semáforo; carriles que arrancan desfasados (el estímulo es
uno y el mismo instante); flechas de «más rápido»; partículas que no representan nada; los tres carriles entrando con
el mismo movimiento a la vez.
</direccion>
<estructura>
| Tramo | Cuelga de | Qué pasa | Cámara |
|---|---|---|---|
| Gancho | 0 s | los tres carriles vacíos con su nombre, la pregunta escrita | deriva vertical lenta |
| Primer sistema | T.sistema1 | encuadre cerrado en el carril 1, se presenta su medio | empuje suave |
| Los otros dos | T.sistema2, T.sistema3 | la cámara se abre y entran uno por nombre | alejamiento escalonado |
| Disparo | T.golpe | el mismo estímulo sale en los tres en el mismo fotograma | quieta no: deriva mínima |
| Carrera | T.avanza | los frentes avanzan a su velocidad real escalada; un reloj común arriba | barrido con el frente lento |
| Comparación | T.compara | se congela el reloj; la diferencia se resalta con una línea entre frentes | acento corto |
| Giro | T.cambia | el mando mueve la condición de un carril y su frente cambia | encuadre en ese carril |
| Cierre | T.cierre | las tres cifras juntas y la frase final | alejamiento con deriva |
</estructura>
<construccion>
1. HyperFrames, 1080x1920; tres franjas de ~420 px de alto dentro de la zona segura, separadas por aire, no por cajas.
2. Un único reloj de simulación `ts(t)` (tiempo físico escalado) compartido por los tres carriles; cada carril calcula
   su estado como función pura de `ts`.
3. Escala común: la misma relación píxeles/metro en los tres; si el carril rápido se sale, la cámara lo sigue y los
   otros se quedan atrás a la vista (eso es la explicación).
4. El frente se dibuja como un arco de líneas finas con opacidad decreciente; nada de blur.
5. El mando del giro es un control dibujado que se mueve con un muelle de amortiguación 0,7 que llega en `T.cambia − 3 f`.
6. Cada carril entra por su nombre en la voz (≥12 f antes, llegada en clave − 3 f), escalonado irregular.
7. Cifras con contador que se fija en su clave; el resaltado de la diferencia es la llegada del verbo «comparar».
8. Subtítulos sin caja en la zona segura, debajo del tercer carril, sin pisarlo.
</construccion>
<trampas>
- Las enumeraciones se sueltan a la vez al principio: los carriles entran uno por nombre.
- Tres relojes distintos acaban desincronizados al hacer `seek` fuera de orden: uno solo.
- Escalar cada carril a su manera para que «quepa» destruye la comparación.
- Temas de salud: cifras con fuente y una línea de «no es consejo médico» en la descripción, nunca en la imagen.
- Más de 5 s en la carrera sin cambio: parte el tramo con un cambio de encuadre al frente lento.
</trampas>
<arranque>
Antes de código: hoja de golpes con las claves de cada sistema, el disparo, la comparación y el giro, y 5 stills con
nombre: «carriles-vacios», «tres-presentados», «disparo-comun», «diferencia-resaltada», «giro-en-un-carril». Después,
render corto del disparo y la carrera, `video timing --zona compara=<caja de la línea entre frentes>` y `video cortes`.
</arranque>
