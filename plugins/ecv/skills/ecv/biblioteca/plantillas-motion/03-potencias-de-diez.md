# 03 · Potencias de diez
**Para:** una toma continua que baja por niveles anidados de un objeto cotidiano hasta su escala más pequeña (o sube hasta la más grande), con una regla lateral que dice en todo momento a qué escala estamos. **Dura:** 20-40 s. **Coste en una máquina sin GPU:** alto: three.js con varios niveles; se contiene con mallas de pocos polígonos, solo dos niveles vivos a la vez y render por tramos.
**Fuente:** `acoramaa-053577` (https://x.com/Acoramaa/status/2103833991879053577) e `irinatoxi-962937` (https://x.com/irinatoxi/status/2104212841657962937), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- 9:16 con voz: cada nivel entra en su palabra, no por un zoom constante.
- La regla de escala va a la izquierda: a la derecha la tapan los botones de la red.
- El traspaso de nivel no es solo acercarse: algo cambia (se levanta una tapa, se corta, cambia el material).
- Fuera el «sin cortes» a toda costa: si un nivel es caro, el traspaso puede ser un fundido por coincidencia de forma.

## Prompt
<entradas>
- {{OBJETO}} = «un móvil»; {{FINAL}} = «un átomo de silicio con sus cuatro vecinos».
- {{NIVELES}} = 6-8, cada uno con nombre, tamaño real y qué cambia al entrar. Ejemplo: móvil (15 cm) → placa (5 cm)
  → chip (1 cm) → núcleo del chip (1 mm) → capas de cobre (10 µm) → transistores (50 nm) → red cristalina (1 nm) → átomo.
- {{GUION}} con una clave por nivel (mejor un verbo: «se abre», «aparece»); {{TIEMPOS}} = `tiempos.json`.
</entradas>
<direccion>
Documental de precisión, frío y claro. Paleta: {{COLOR_FONDO}} = #0C0F14, {{COLOR_METAL}} = grises cálidos,
{{COLOR_COBRE}} = #C27A4A, {{COLOR_SILICIO}} = #6E7F9A, {{COLOR_REGLA}} = #E8E6DF, {{COLOR_ACENTO}} = #E9A23B (solo
el nivel activo en la regla). Etiqueta del nivel: nombre corto + tamaño con su unidad (µm, nm), cifras tabulares.
Prohibido: túnel de luz o estela entre niveles; glow en los transistores; partículas flotando «para dar escala»;
la regla con decimales que bailan; la misma velocidad de zoom en todos los niveles; texto que tapa el punto de fuga.
</direccion>
<estructura>
| Nivel | Cuelga de | Traspaso (qué cambia) | Regla |
|---|---|---|---|
| 0 Gancho | 0 s | el objeto entero, la pregunta escrita, deriva | marca en 10⁻¹ m |
| 1 | T.nivel1 | la carcasa se separa y deja ver la placa | baja a 10⁻² m |
| 2 | T.nivel2 | el blindaje del chip se levanta | 10⁻³ m |
| 3 | T.nivel3 | corte de sección: aparecen las capas apiladas | 10⁻⁵ m |
| 4 | T.nivel4 | las capas se vuelven filas de celdas | 10⁻⁷ m |
| 5 | T.nivel5 | una celda se resuelve en aletas y puertas | 10⁻⁸ m |
| 6 Final | T.final | la red cristalina y un átomo con sus enlaces; aguante con deriva | 10⁻⁹ m o menos |
Cada nivel dura 2,5-4,5 s: ninguno pasa de 5 s sin cambio. En la pausa antes de cada clave la cámara ya entra; en la
clave el traspaso termina (llegada − 3 f).
</estructura>
<construccion>
1. HyperFrames, 1080x1920, three.js. Una variable de escala `L(t)` en log10 de metros, interpolada por tramos entre
   niveles con `sine.inOut`; la cámara y la regla leen solo `L(t)`.
2. Cada nivel es una escena hija con su tamaño propio, posicionada dentro de la anterior en un punto de fuga fijo; la
   cámara se reescala por nivel (cambio de unidades) para no perder precisión de coma flotante.
3. Vivos solo el nivel actual y el siguiente; el resto se crea y se libera en `seek(t)` de forma determinista.
4. Traspaso: la pieza del nivel N hace su acción (abrirse, cortarse) mientras el N+1 aparece por coincidencia de forma.
5. Regla izquierda en SVG: escala logarítmica, marcas por potencia de diez, el cursor sigue `L(t)`; la cifra cambia de
   unidad solo en las potencias enteras.
6. Iluminación fija de dos luces y materiales simples; nada de mapas de entorno pesados ni sombras suaves en tiempo real.
7. Deriva mínima de rotación siempre (0,5-1 grado por segundo), que cambia de sentido entre niveles alternos.
8. Render por tramos de 7-8 s con `video fondo` y `video unir`; subtítulos sin caja en la zona segura.
</construccion>
<trampas>
- Un zoom continuo sin acciones de traspaso parece un salvapantallas: cada nivel necesita su verbo.
- Pérdida de precisión al acercarse 10⁸ veces en un mismo sistema de coordenadas: temblor de vértices.
- Niveles inventados o tamaños mal: cada tamaño con su fuente; si no se sabe, se dice «del orden de».
- La regla a la derecha queda bajo los botones; el punto de fuga bajo los subtítulos.
- Tres niveles seguidos con el mismo empuje: alterna con un giro lateral o un corte de sección.
</trampas>
<arranque>
Antes de código: hoja de golpes con una clave por nivel y 6 stills con nombre: «objeto-entero», «placa-a-la-vista»,
«corte-de-capas», «filas-de-celdas», «red-cristalina», «atomo-final» (cada uno con la regla visible). Después, render
corto de dos traspasos, `video timing --zona nivel3=<caja del punto de fuga>` y `video cortes`.
</arranque>
