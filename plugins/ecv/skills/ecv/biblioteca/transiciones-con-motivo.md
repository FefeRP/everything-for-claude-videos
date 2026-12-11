# Transiciones con motivo

Consulta de `motion` y `montaje`: cómo pasar de una escena a otra en un reel animado sin que se note el
corte, con cifras. Reescrito con nuestras palabras el 05-12-2026 a partir de lo leído en skills públicas de motion:
- HyperFrames y video-shotcraft, Apache-2.0: se citan sus cifras;
- saas-motion-kit, motionboard, animated-explainer y reel-animated-explainer, MIT;
- un documental en plano continuo sin licencia clara: solo ideas, sin nada copiado.

Fotogramas (f) a 30 fps.

## Reglas de costura
1. **La transición la provoca algo que está en pantalla.** La cámara se mueve hacia algo, un objeto tapa, una forma se
   convierte en otra, una línea se dibuja. Nunca un fundido cruzado entre mundos «porque toca».
2. **Ley del vector.**
   - A los dos lados de la costura, mismo eje y mismo sentido, nunca en espejo: sale con `power4.in` y entra con
     `power4.out`.
   - La costura cae en pleno movimiento: nada arranca de reposo justo después.
   - En Z, el sentido lo da que la escala suba o baje.
3. **La corriente.**
   - Una dirección dominante por pieza (por ejemplo, hacia la derecha); las demás significan algo:
     - hacia arriba, conclusión;
     - Z hacia delante, profundizar;
     - Z hacia atrás, premio o vista general;
     - estallido, salir de un mundo.
   - Nunca dos costuras seguidas en sentidos opuestos.
4. **Un solo movimiento, nunca dos pasos.** Dos movimientos que deben leerse como uno (la capa cercana cae mientras la
   lejana se acerca) comparten inicio, duración y ventana. Si uno acaba antes, el ojo ve «desliza y luego zoom».
5. **Nunca un fotograma vacío ni negro en la costura.**
   - Si la suma de opacidades de las dos escenas baja de 1, se ve el fondo: el contenedor raíz va opaco.
   - Una zambullida apunta a algo claro, nunca a un rincón oscuro.
6. **Algo sobrevive al corte (carry).**
   - En cada frontera, un elemento sigue en pantalla y se mueve ≥2 % de la diagonal o crece ≥10 %. Puede ser:
     - el mismo objeto;
     - una palabra fija en el mismo píxel;
     - la causa que provoca el efecto;
     - el detalle que se convierte en el todo.
   - Frontera vacía (corte seco, barrido, fundido) solo en una ráfaga o hacia la tarjeta final.
   - Es la gramática del viral de «una sola toma».
7. **Entre la acción y su resultado, 0,3-0,75 s.**
8. **Variedad:**
   - 3-5 tipos de paso por pieza y al menos 3 familias en cada 5 costuras;
   - el mismo paso nunca dos veces seguidas, ni más de 2 veces en total (3 si pasa de 60 s);
   - como mucho un tercio de cortes secos;
   - más de 18 s sin una sorpresa visual es un tramo muerto.
   - Excepción: un **motivo** repetido a propósito (el mismo iris en cada capítulo) se declara en el plan como motivo.
9. **Sonido:** el paso grande lleva su whoosh a mitad del solape; los pasos cortos van secos o con un swish bajo. No
   suena todo (ver `sonido-en-cortes.md`).
10. **Salidas** un 40-50 % más cortas que las entradas y solapadas un 30-50 % con ellas. La escena siguiente empieza
    donde empieza la salida de la anterior.

## Cuál elegir
| Lo que pasa en el guion | Paso |
|---|---|
| Es el mismo objeto con otra forma o a otra escala | match de forma, morph, objeto que se vuelve mundo |
| Entramos en un detalle («por dentro…») | zambullida, atravesar una foto, zoom a través de una letra o un hueco |
| Volvemos a la vista general, el premio | alejamiento que revela la escala (macro-pull-out) |
| Sigue la misma dirección del movimiento | látigo (whip), deslizamiento con parallax |
| Cambio de capítulo con calma | subida de grúa, barrido con objeto, papel que cae |
| Giro narrativo («pero…», «todo cambió») | fondo que se invierte, corte seco en la palabra acentuada |
| Una causa lleva a su efecto | línea que se dibuja y la cámara sigue su punta (line-carry) |
| Cambia la información pero no el sitio | corte seco en la palabra (con J-cut del sonido 2-4 f antes) |
| Ráfaga hacia una revelación | accelerando de cortes (ver `planos-explicador.md`) |

## Catálogo con cifras
| Paso | Qué se ve | Duración y curva | El truco |
|---|---|---|---|
| **Zambullida** | Empujón fuerte hacia un detalle; la escena siguiente se enfoca debajo | Empuje 1,45 s `power2.in` hasta ~2,5×; desenfoque 0→16 px en los últimos 0,7 s. La siguiente empieza 0,3 s antes del final con desenfoque 18-20→0 px en 0,6-0,75 s | Apuntar a algo claro |
| **Atravesar una foto o un marco** | La cámara entra en una foto hasta que la foto *es* la escena siguiente | Hasta 3,3-3,9×, `sine.out`. Zoom interpolado en logaritmo | El recuadro tiene la proporción del fotograma (9:16) y contiene la imagen siguiente; arranca desaturada y recupera el color |
| **Zoom a través** (HyperFrames) | Se atraviesa un elemento | Sale 1→1,2 con desenfoque 0→10 px en 0,2 s; entra de 0,75 a 1 en 0,5 s `expo.out`. Un botón: del 8 % al 250 % en 0,35 s | — |
| **Zoom a través de una letra** | La palabra es la puerta a la escena | Escala 28^t en 60 f; el desenfoque, dividido entre la escala | Letra de ≥360 px de alto |
| **Alejamiento que revela** | Del detalle al todo | 4×→1× en 1,2 s `expo.out`; o hold de 20 f en el detalle y 3,2→1 en 100 f `out-quad` | La escala nunca pasa de 5× en un zoom infinito |
| **Objeto que se vuelve mundo / morph compartido** | Un elemento viaja y se convierte en el plano siguiente | 0,65 s; o 25 f con `cubic-bezier(.4,0,.2,1)` hasta 1,03 y 10 f `out-cubic` | — |
| **Match de forma** | Misma forma, posición y orientación en los dos planos | Corte; puente de 1-3 f de desenfoque | Con 1-2 f de desajuste se rompe. El círculo nuevo se ve al 40 % antes del corte |
| **Iris anclado** | Se abre un círculo desde algo que ya estaba (un planeta, un ojo, una lupa) | 22→2100 px en 45 f `inOut cubic`; o corto, 0,32 s | Anclarlo en un círculo de la escena, no en el centro sin más |
| **Látigo (whip-pan)** | Barrido rápido en la dirección del movimiento | Hold ≥20 f antes; sale en 0,32 s `power3.in` y entra en 0,34 s con 26 px de sobrepaso; skewX −9° | Desenfoque solo en x, hasta 56 px; la escena nueva entra por el lado contrario. Más de 5 en 45 s cansan |
| **Deslizamiento con parallax** | La cámara se desplaza y las capas se mueven a distinta velocidad | 0,8-2,2 s `sine.inOut` | Capas a 0,3 / 1 / 1,4× |
| **Columna que pasa** | La cámara pasa junto a una columna (humo, espuma, un tronco) pegada al objetivo; a un lado el mundo viejo, al otro el nuevo | ~2,2 s `sine.inOut`; desenfoque que sube y baja a mitad | Máscara con borde suave de ~110 px que sigue la x de la columna |
| **Objeto que tapa (oclusión)** | Algo en primer plano, más ancho que el fotograma, tapa al pasar | Tarjeta a escala 1,6 que tapa en 14 f con `cubic-bezier(.3,0,.7,1)` | Se cambia de mundo a mitad del tramo tapado; desenfoque máximo a mitad del paso |
| **Subida de grúa** | La capa cercana cae y crece por abajo mientras la lejana se acerca | 1,45 s en una sola ventana; caída `power2.in`, acercamiento `sine.inOut` | Si el acercamiento empieza tarde, se ven dos pasos |
| **Línea que se dibuja (line-carry)** | Una línea brillante (ruta, flecha) avanza y la cámara sigue su punta hasta la escena siguiente | 0,5-2,7 s `sine.inOut`; la cámara arranca 0,05 s antes con la misma curva | 1-2 por minuto |
| **Fondo que se invierte** | Giro narrativo | El fondo se invierte en 0,36 s; el texto sale desenfocándose y el nuevo entra 0,6 s después | Solo en el giro |
| **Relevo de foco (rack focus)** | El foco pasa de una capa a otra | Desenfoque 0↔8-12 px en 10-16 f, desfase 2-4 f | Como mucho una vez cada 8 s |
| **Fuga de luz** | Tres manchas cálidas suben y se corta en el pico | Sube 27 f; corte en el pico; baja 43 f | — |
| **Deslizamiento oscuro** | Sale en una dirección y entra en la misma | Sale en 8-12 f, 4-8 f oscuro, llega en 10-14 f desde escala 0,6 | — |
| **Oscurecer y cortar (dip cut)** | Corte seco con respiro | Oscurece un 40 % 3 f antes del corte | — |
| **Barrido de paneles** | Dos paneles inclinados −14° cruzan el fotograma | 0,8 s `power3.inOut`; el segundo, 0,09 s detrás | El sentido alterna en cada corte |
| **Corte seco en la palabra** | Cambio de información sin cambio de sitio | En la sílaba tónica de la palabra acentuada | El sonido de la escena nueva entra 2-4 f antes (J-cut) |

**Barrido de cámara barato en cada corte:** las 3 capas se desplazan lejana 6 px, media 14 px y cercana 26 px en 1,1 s
con `power2.out`, alternando el sentido. Así ningún corte llega quieto.

## Comprobar las costuras
- `video cortes reel.mp4`:
  - dice dónde hay cortes duros y cambios graduales (iris, zambullidas);
  - mide el tramo más largo sin ningún cambio (más de 5 s es un tramo muerto en un reel);
  - mide el tiempo quieto.
- Fotos de cada costura en corte −0,2 s, 0 y +0,2 s. Las tres tienen que leerse como un solo movimiento, sin fotograma
  vacío.
- En cada costura, el elemento que pasa de una escena a otra:
  - no está quieto (>15 px/s);
  - lleva el sentido del plan;
  - no salta más de 12 px ni cambia más de un 5 % de tamaño entre corte −1 f y corte +1 f;
  - la escena que entra no se ve antes de la costura, ni la que sale después.
