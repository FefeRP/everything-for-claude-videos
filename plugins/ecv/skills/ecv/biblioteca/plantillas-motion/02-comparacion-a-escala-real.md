# 02 · Comparación a escala real
**Para:** una micro-pieza (o un bloque dentro de un reel) que hace sentir una diferencia de tamaño: objetos a su escala real en el mismo plano, la cámara se aleja hasta que el pequeño casi desaparece y la cifra remata. **Dura:** 10-15 s. **Coste en una máquina sin GPU:** bajo: SVG o Canvas 2D, círculos y siluetas planas.
**Fuente:** `nft-chen-068069` (https://x.com/NFT_Chen/status/2107653056771068069), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada (del catálogo de 15 estilos de ese post solo se toma el de comparación a escala).
**Qué cambia respecto al original:**
- 9:16 y con voz: los objetos entran en su palabra, no en un ritmo fijo.
- El alejamiento va en logaritmo de la escala y se parte en dos (acercar en la pausa, golpe en la clave).
- La cifra final con su fuente y su redondeo dicho («unos», «cerca de»); el original la daba seca.
- Fuera los estilos ajenos del mismo post (sombras chinescas, píxel, pizarra): aquí solo la comparación.

## Prompt
<entradas>
- {{OBJETOS}} = Tierra, Júpiter, Sol, con su tamaño real en la misma unidad (radio medio en km).
- {{CIFRA_FINAL}} = «en el Sol cabrían unos 1,3 millones de Tierras» (por volumen; se dice «por volumen»).
- {{FUENTE}} = la de los radios (agencia espacial o tabla de referencia); se anota en la descripción, no en pantalla.
- {{GUION}} de 2-3 frases con una clave por objeto y otra para la cifra; {{TIEMPOS}} = `tiempos.json`.
</entradas>
<direccion>
Sobria, de lámina científica limpia. Paleta: {{COLOR_FONDO}} = #0F1218, {{COLOR_OBJETO_1}} = #5C8FD6,
{{COLOR_OBJETO_2}} = #C9A27A, {{COLOR_OBJETO_3}} = #F0C35A (relleno plano con un degradado radial suave horneado),
{{COLOR_TEXTO}} = #F2F0EA. Cifras grandes tabulares; nombre del objeto en versalitas pequeñas junto a él.
Prohibido: halos de neón alrededor del astro; estrellas de relleno que titilan; escalar los objetos «para que se vean»
(la escala es real o no es la pieza); flechas de «x veces más grande»; rebotes de dibujo animado en la cifra.
</direccion>
<estructura>
| Tramo | Cuelga de | Qué pasa | Cámara |
|---|---|---|---|
| Gancho | 0 s | el objeto pequeño ocupa el plano, la pregunta escrita | deriva y empuje 1,04 |
| Segundo | T.objeto2 | entra el mediano al lado, a su escala; la cámara ya se ha alejado en la pausa | alejar ×10 en log |
| Tercero | T.objeto3 | el grande entra por el borde; el pequeño queda en un punto | alejar ×10 más, más lento |
| Remate | T.cifra | la cifra aparece junto al punto del pequeño; un anillo fino lo señala | deriva mínima, aguante ≥1 s |
Si la pieza pasa de 10 s, el aguante final no supera 2 s y sigue la deriva.
</estructura>
<construccion>
1. HyperFrames, 1080x1920, SVG. Un mundo en km; la cámara es una escala `s(t)` y un centro `c(t)`.
2. `s(t)` se interpola en logaritmo: `s = exp(lerp(ln s0, ln s1, ease(u)))` con `sine.inOut`; si no, el final se
   come todo el viaje.
3. Los objetos se colocan alineados por su base o por su borde izquierdo (decide uno y mantenlo) para que la
   comparación se lea.
4. Llegada de cada objeto en `T.clave − 3/fps`; aparece ≥12 f antes por el borde, con quint-out.
5. Grosor de trazo y tamaño de etiqueta en píxeles de pantalla, no del mundo: no deben crecer ni desaparecer con el zoom.
6. Cuando un objeto baja de ~6 px, se sustituye por un punto con anillo para que no parpadee.
7. La cifra es un contador que arranca 0,9 s antes de la clave y se fija en ella; formato con separador español.
8. Subtítulos sin caja en la zona segura; la cifra en el tercio central, nunca bajo los botones de la red.
</construccion>
<trampas>
- Zoom lineal: el último 10 % del tiempo hace todo el viaje y parece un corte.
- El objeto pequeño desaparece del todo y la cifra señala a la nada.
- Mezclar radio y volumen en la frase: «1,3 millones» es por volumen; por diámetro serían unas 109 veces.
- Escalones de antialias en círculos enormes: dibuja solo el arco visible cuando el radio supera la pantalla.
</trampas>
<arranque>
Antes de código: hoja de golpes con las claves de cada objeto y la cifra, y 4 stills con nombre: «solo-el-pequeno»,
«dos-a-escala», «el-grande-entra», «punto-y-cifra». Después, render corto completo, `video timing --zona cifra=<caja de
la cifra>` y `video cortes` (ningún tramo >5 s sin cambio).
</arranque>
