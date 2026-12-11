# 15 · Estados de interfaz en una sola forma
**Para:** pieza corta (reel, bucle de cabecera, separador de una promo) que enseña los componentes de una app como un
único contenedor que va pasando de un estado a otro guiado por un cursor. **Dura:** 14-20 s en bucle.
**Coste en una máquina sin GPU:** bajo: 2D, un contenedor y pocos elementos; sube a medio solo por los subfotogramas de los tramos rápidos.
**Fuente:** `morse-369333` (https://x.com/__morse/status/2103485566570369333), `okapi-fukugyo-166351`
(https://x.com/okapi_fukugyo/status/2103586082336166351) y `twoclipping-402193`
(https://x.com/twoclipping/status/2103273003555402193), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y
adaptada, no copiada.
**Qué cambia respecto al original:**
- Los estados no son una lista de componentes de muestra: son los de la app real, sacados de su DOM y sus tokens.
- 9:16 en vez de cuadrado; golpes de la música o claves de la voz, no siempre 120 BPM.
- Fuera los nombres de piezas de un sistema concreto (isla de estado, atajo de teclado de una marca).
- Desenfoque por subfotogramas solo donde se mueve rápido, no en toda la pieza (máquina sin GPU).

## Prompt
<entradas>
- {{ESTADOS}}: 8-12 estados reales de la app en orden (def.: botón, cargando, hecho, aviso superior, reproductor,
  barra de avance, volumen, interruptor, pestañas, gráfica, buscador de órdenes, aviso breve, vuelta al botón).
- {{RUTA_TOKENS}} (tokens.css del DOM real) y {{CAPTURAS}} de cada estado; lo que no esté en ellas no sale.
- {{COLOR_FONDO}} (def.: gris cálido claro), {{COLOR_TINTA}} y {{COLOR_PIEZA}} (blanco y negro), {{COLOR_ACENTO}}
  opcional (uno solo). {{MUSICA}} de ~120 BPM con licencia o {{VOZ}} con `tiempos.json`.
</entradas>
<direccion>
Movimiento de interfaz de catálogo de diseño: una forma, ningún corte. Cada estado es el mismo elemento cambiando de
tamaño, radio y color; su contenido se cambia con un desenfoque corto y local. Un cursor provoca cada cambio con clics
y arrastres reales. Muelles en todo, como mucho un sobrepaso mínimo (amortiguación 0,8-0,85 en el contenedor).
La cámara acerca o abre para que cada estado llene el cuadro dentro de la zona segura. El último fotograma es el primero.
Prohibido: rebote de dibujo animado, estallidos de partículas, glows, degradados en el cromo de la interfaz, iconos con
grosores de trazo distintos, tiempo muerto, cualquier cosa con aire de plantilla, componentes que la app no tiene.
</direccion>
<estructura>
Rejilla de golpes (de `video tiempos` o del análisis de la música): algo pasa en cada golpe y cada estado dura 1-2 s.
| Golpe | Estado | Qué hace el cursor | Qué se lleva el siguiente |
|---|---|---|---|
| 0 | {{ESTADOS}}[0] | entra y pulsa | el contenedor encoge a indicador de carga |
| … | uno por fila, en el orden de {{ESTADOS}} | clic, arrastre o tecleo | el mismo contenedor |
| último | vuelta al primero | misma posición y velocidad que en el golpe 0 | el bucle |
Con voz: el cambio de estado llega en `T.clave − 3 f`; sin voz, en el golpe. Nunca más de 5 s en un mismo estado.
</estructura>
<construccion>
1. Un fichero HyperFrames a 1080x1920. Cada estilo se calcula en `seek(t)`: sin transiciones CSS, temporizadores ni
   estado entre fotogramas.
2. Muelle crítico en forma cerrada, con ω = 2π / respuesta (respuesta 0,35-0,5 s):
   `s(τ) = τ < 0 ? 0 : 1 − (1 + ω·τ)·e^(−ω·τ)`.
   Para un sobrepaso mínimo, el subamortiguado: `1 − e^(−ζωτ)·(cos(ω_d τ) + (ζω/ω_d)·sin(ω_d τ))`, con
   ω_d = ω·√(1−ζ²) y ζ 0,8-0,85.
3. Un valor que cambia de objetivo muchas veces es la suma de un muelle por cambio:
   `v(t) = v₀ + Σᵢ (objetivoᵢ − objetivoᵢ₋₁)·s(t − tᵢ)`. Sigue siendo función pura del tiempo y nunca salta, aunque un
   cambio llegue antes de que acabe el anterior.
4. Indicador de pestañas y bola del interruptor con dos bordes: cada borde es su propia suma de muelles; el que va
   delante en el sentido del viaje lleva ω ×1,4 y el de detrás ω ×0,8, así se estira al salir y se recoge al llegar.
5. Arrastres de manipulación directa: mientras el cursor aprieta, el valor sale de su posición. Pasado el tope se
   estira con resistencia `tope + d·k/(d + k)`. Al soltar, muelle desde donde quedó: `v = reposo + (suelto − reposo)·(1 − s(t − t_suelta))`.
6. El texto que cambia dentro del contenedor tiene su propia salida y su propia entrada (sale entero antes de que entre
   el nuevo); el desenfoque del cambio va solo sobre ese texto, nunca sobre el cuadro.
7. Cámara: un único transform en el contenedor padre, zoom en logaritmo, deriva lenta entre golpes; nunca quieta.
8. Sonido: un clic o toque de `../ecv/biblioteca/sonidos` por acción del cursor, por su golpe; la pieza arranca en un primer
   tiempo de compás. Render mudo y audio después con `video cambiar-audio`.
9. Desenfoque por subfotogramas (4, mezclados con tmix de ffmpeg) solo en los tramos donde la cámara o el contenedor
   pasan de cierta velocidad; se renderizan aparte y se unen con `video unir`.
</construccion>
<trampas>
- `will-change` en algo que escala la cámara deja el texto borroso: no lo pongas.
- El bucle salta si el último fotograma no es idéntico al primero, cursor y su velocidad incluidos: calcula el cursor
  con la misma suma de muelles cerrada sobre sí misma.
- Un muelle lanzado «en el golpe» llega tarde: se calcula para asentarse en la llegada.
- Estados copiados de un catálogo de muestra en vez de la app: compáralos con {{CAPTURAS}} still a still.
- En vertical la interfaz solo se lee con planos cerrados o piezas un 30 % más grandes (L-video-0114).
</trampas>
<arranque>
Antes del código: la lista de estados sobre la rejilla de golpes (hoja de golpes) y 4-6 stills con nombre (botón,
reproductor, arrastre pasado el tope, pestañas a medio estirar, buscador, vuelta). Luego render corto de un tramo con
arrastre; después `video timing --zona` en cada cambio, `video cortes` y comparar primer y último fotograma.
</arranque>
