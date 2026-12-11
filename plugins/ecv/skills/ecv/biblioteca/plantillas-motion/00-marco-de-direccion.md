# 00 · Marco de dirección (léelo antes de cualquier plantilla)
**Para:** cualquier pieza de motion por código (promo, reel, demo de producto). Va antes de la plantilla concreta y
manda sobre ella si chocan. **Dura:** lo que pida la pieza (promos ≤45 s). **Coste en una máquina sin GPU:** el de la pieza.
**Fuente:** `everestchris6-399895` (https://x.com/everestchris6/status/2104965415164399895), lista
awesome-opus5-5-videos (MIT) @92aee2f, más la estructura de bloques común a la lista. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- Fuera el kit externo que había que clonar y los constructores en paralelo sin pedir permiso: aquí mandan
  `motion`, `timing-con-voz` y el kit HyperFrames del proyecto de edición.
- Los tiempos cuelgan de las claves de la voz (`T.clave`), no solo de la música.
- Reglas de una máquina sin GPU sin GPU y de interfaces fieles añadidas; 9:16 con zonas seguras por defecto.

## El esqueleto de bloques (lo usan todas las plantillas)
- `<entradas>`: qué datos hacen falta, cada uno como `{{VARIABLE}}` con su valor por defecto. Con interfaz, siempre
  `{{RUTA_TOKENS}}` (tokens.css sacado del DOM real) y `{{CAPTURAS}}`. Las cifras y frases que salen en pantalla
  vienen de `{{CIFRAS_VERIFICADAS}}` (un fichero): nada que no esté ahí.
- `<direccion>`: tono, paleta `{{COLOR_*}}`, tipografía y una lista «Prohibido:» concreta.
- `<estructura>`: tabla de escenas colgadas de `T.clave` (o de los golpes de la música si no hay voz).
- `<construccion>`: pasos técnicos numerados; todo calculado en `seek(t)`, determinista.
- `<trampas>`: los fallos conocidos de esa pieza.
- `<arranque>`: la puerta antes del código y las medidas después.

## Principios de movimiento
1. Lo que está delante del plano es la transición: un rótulo u objeto viene hacia cámara y debajo ya espera lo siguiente.
2. Un objeto cruza los planos sin perder su identidad (forma, color, tamaño) y cose la pieza en una sola.
3. Un movimiento principal manda y otros menores van debajo, solapados: el cuadro nunca arranca ni para entero a la vez.
4. La velocidad siempre cambia: llega despacio para leerse, se va rápido y lo siguiente frena al llegar. Nunca linear.
5. Un corte solo si coinciden tamaño, sentido y sujeto a los dos lados (ley del vector, `transiciones-con-motivo.md`).
6. Toda acción deja un resultado visible: un toque crea un estado, un envío crea una confirmación.
7. La letra también se mueve: entra por lados opuestos, descubre la escena siguiente y nunca va sobre imagen cargada
   sin algo detrás que la haga legible.
8. Cambia la escala (cerca, abierto, cenital, letra a cuadro lleno); nunca dos planos con la misma composición.

## Guion visual (antes de animar nada)
| Tiempo (`T.clave`) | Qué se ve | Para qué está | Cómo sale | Qué objeto pasa al siguiente |
|---|---|---|---|---|
- 12-15 composiciones por cada 30 s, de 1,4 a 3,5 s cada una; ningún tramo >5 s sin cambio de escena.
- El sujeto llena casi todo el cuadro: nada de tarjetitas flotando en un vacío.
- El fotograma 0 es una imagen acabada y ya cuenta el gancho; nunca una palabra a medio entrar.
- Tres momentos firma escritos como lo que el espectador ve que pasa, sin nombres de efectos («el aviso que
  llega cae justo donde el pulgar lo tocará», no «transición con máscara»).
- Se entiende sin sonido: léelo en voz baja mirando solo los stills.
- Lo pasa un crítico nuevo antes de construir.

## Ronda de crítica (quien construye no se juzga)
- Tras el guion visual, cada escena y cada render completo: crítico nuevo (subagente sin contexto + `ojos`) con el render,
  el pedido y las referencias. No se le dice qué se cree arreglado: saca sus fotogramas y mide.
- Mira una hoja cada 0,2 s y hojas densas en cada costura; mide congelados (`video revisar`), tramos (`video cortes`) y
  volumen. Devuelve fallos ordenados con su tiempo y «entregar» u «otra vuelta».
- Se arregla primero lo más grave. El crítico siguiente revisa cada punto anterior (arreglado, a medias, sigue) y busca lo
  que se haya roto. Un libro de rondas con lo hallado, lo cambiado y las cifras de antes y después.

## 3D (solo si explica algo físico: capas, piezas, sitio, escala)
- Etiquetas en HTML proyectadas desde la escena en cada fotograma; nunca texto dentro del 3D.
- Cámara entre 35 y 55°: nunca recto hacia abajo sobre una superficie grande ni acabar cerrado sobre una plana.
- Luz de foto de producto: principal suave de un lado y contraluz detrás. Sin piezas flotando, sin huecos en las
  juntas, sin cristal negro plano, sin texturas repetidas. El fondo renderizado se mide y se ajusta al token de color.
- Máquina sin GPU: nada de backdrop-filter en 3D ni blur sobre preserve-3d (L-video-0109); mundos grandes por anillos
  de detalle (L-video-0110).

## Reglas de la casa que valen para todas
- Sobrio y profesional pero vivo; cámara nunca quieta (empuje 1,03-1,07 y deriva); nada de efecto PowerPoint.
- 9:16 a 1080x1920 con zonas seguras (`video zonas`) salvo que se pida otro formato.
- Interfaz recreada desde su DOM/CSS real y sus tokens; nunca inventada ni con funciones que no tenga hoy.
- Sin glows de neón, partículas gratuitas ni sacudidas. Cristal = copia desenfocada (horneada a PNG) de la imagen de
  detrás recortada a la forma, con tinte y borde; nada de backdrop-filter ni blur a pantalla completa; nada de
  `will-change` en lo que escala la cámara.
- Imágenes o clips generados solo de apoyo y rotulados como concepto. Nunca un trabajo, cliente, reseña o resultado falso.
- Sonido: un soplido suave por cambio de escena real, clics solo en acciones reales en pantalla, cada uno por su golpe;
  efectos nunca por encima de la música; mezcla a −14 LUFS; se guarda también la versión solo música.
- Puerta de calidad medida: ≤1 s quieto por cada 30 s, ninguna racha quieta >0,5 s, contraste de texto ≥4,5:1, nada
  de texto que choque o atraviese otro, y que alguien que lo ve por primera vez lo entienda sin sonido.

## Esqueleto vacío para copiar
```
# NN · Título corto
**Para:** … **Dura:** … s. **Coste en una máquina sin GPU:** …
**Fuente:** `<slug>` (post_url), lista awesome-opus5-5-videos (MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:** …

## Prompt
<entradas></entradas>
<direccion></direccion>
<estructura></estructura>
<construccion></construccion>
<trampas></trampas>
<arranque></arranque>
```
