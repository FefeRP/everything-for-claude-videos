# Planos de explicador: fichas, ritmo y cámara

Consulta de `motion` y `montaje` para reels de divulgación animados en 2D. Una ficha por recurso: qué hace,
cuándo usarlo, cifras y trampas. Reescrito con nuestras palabras el 05-12-2026 a partir de skills públicas:
- video-shotcraft y HyperFrames, Apache-2.0: las cifras se citan de ellas;
- motion-kit, unclejobs motion-video, animated-explainer, explainer-video, animated-documentary y motionboard, MIT;
- un documental en plano continuo sin licencia clara: solo ideas.

f = fotogramas a 30 fps (a 24 fps, multiplica por 0,8). Las cifras son el punto de partida: se mira la hoja y se ajusta.

## 1. Cómo se elige
- **Una técnica protagonista por pieza.** Las demás, al servicio de ella.
- **Topes por pieza** (más cansa):

  | Recurso | Tope |
  |---|---|
  | Golpes a pantalla completa | 3, bien separados |
  | Crash-zoom | 2 |
  | Pseudo dolly-zoom | 1 |
  | Accelerando de cortes | 1 |
  | Congelado con anotación | 2 |
  | Rótulo sobre negro | 2 en 30 s |
  | Destello | 1 |

- **Una idea por plano.** Cada mecanismo que se afirma merece un minidiagrama animado de 3-6 s, no un rótulo: «más largo
  y enseñado gana a más corto y afirmado».
- **El penúltimo momento es un clímax o una prueba, no un resumen.**
- **Orden para inventar un plano:**
  1. Qué se dice y qué le cuesta entender al espectador.
  2. Qué trabajo visual lo resuelve, dónde va la atención y qué elemento tiene cuerpo.
  3. Qué acción causal hay, los estados clave y un solo pico.
  4. Cómo se asienta.

## 2. Ritmo
- **Contraste de duraciones:**
  - planos que difieren ≥4×; nunca dos duraciones iguales seguidas;
  - más del 60 % de los planos con la misma duración (±0,25 s) suena a metrónomo.
  - Lo medido: un viral de animación tenía un coeficiente de variación de la duración del plano de 4,8; un primer
    render, 2,1. Nuestro «cambio cada 2-3 s» sale uniforme: hay que romperlo.
- **Ráfaga y aguante:**
  - ≥3 cambios grandes en 1,5 s (planos de 0,11-0,13 s);
  - luego un aguante largo (≥1 s) en la frase clave, vivo con deriva o líneas que hierven.
  - Es el único aguante largo; el resto sigue la regla de «≤10-15 % quieto».
- **Lo que se percibe:** el ritmo es unas 2 veces el de los cortes, porque cuentan también los elementos que aparecen
  dentro del plano. Un reel «lento» suele tener pocos *builds*, no pocos cortes.
- **Documental animado:**
  - planos de 2-6 s (se parte cualquiera de más de 8 s);
  - **3-4 planos en los primeros 7 s**;
  - como mucho 5 planos seguidos en el mismo decorado;
  - un giro cada 20-45 s;
  - algo pasa cada 1,5-2,5 s.
- **Ningún tramo de más de 5 s sin un cambio de escena** en un reel: lo mide `video cortes` en «lo más largo sin ningún
  cambio». Un reel nuestro tenía 14 s seguidos en la misma escena justo donde la gente se iba.
- **Arco de energía:**

  | Tramo | % de la pieza | Energía |
  |---|---|---|
  | Apertura | 8-12 % | Baja o gancho seco |
  | Desarrollo | 55-65 % | Alterna alta y baja |
  | Final | 13-16 % | Pico |

  Entre bloques intensos, un rótulo de respiro (50-55 f), 2-4 por pieza.
- **Romper el patrón** al ~30 % y al ~60 % de la pieza: cambio de ambiente, barrido en sentido contrario, una explosión.
- **Retención:**
  - el último momento con contenido de cada escena cae al 70-85 % de su duración (si no, se recorta la cola);
  - ninguna escena con un hueco de más de 4 s sin un momento.
  - Para cubrir el hueco, por orden de coste:
    1. mover más tarde un momento que ya existe;
    2. un pulso de recuerdo con los objetos de la escena;
    3. un micro-momento nuevo.
  - Nunca se rellena con movimiento ambiental.

### Fichas de ritmo
| Ficha | Cifras | Cuándo |
|---|---|---|
| **Accelerando** | Cortes en f 0 / 49 / 65 / 77 / 85 / 91 / 95 (huecos 16→12→8→6→4) y aguante de 35 f; un tic por corte con el volumen en escalera 0,40→0,25. Máx. 1 | Ráfaga hacia una revelación |
| **Triple corte** | 3 planos de 10 f: quieto 4 f, acción 3 f, quieto 3 f | Un proceso a toda velocidad («lo mezclas, lo calientas, lo sirves») |
| **Apagón y golpe** | 12 f de negro; golpe de escala 1,35→1 en 5 f; sacudida 10 px·e^(−t/2,5) | Cargar y estallar |
| **Dominó** | Sacudidas que se apagan [A, −0,6A, 0,3A, −0,12A]; aguante de 50 f | Cadena de causas |
| **Punch-in a saltos** | Escala 1→1,6→2,6, ≥35 f por escalón; tic de brillo de 2 f | Acercarse a saltos a un detalle |
| **Congelar y anotar** | Rampa de velocidad hasta 0,2× (contraste ≥10×) ≥40 f; congelado ≥45 f; círculo dibujado en 8 f. Máx. 2 | «Fíjate en esto» |
| **Rampa hacia un golpe** | f 0-20 al 100 %; f 20-28 bajando al 25 % (ease-out); f 28, el golpe (el fotograma más lento cae en él); f 28-40 vuelve al 100 % | Impacto |
| **Animación en doses** | La pose cambia cada 3 f (`floor(f/3)·3`), pasos ≥30 px; en el clímax pasa a cada fotograma | Aspecto de animación 2D a mano |
| **Smear** | 4 copias separadas 2 f, opacidad 0,45 / 0,30 / 0,18 / 0,09, solo si la velocidad pasa de 25 px/f | Velocidad de cómic sin motion blur |
| **Pantalla partida** | 4 escenas a la vez, eventos cada 3-6 f | «Todo esto pasa a la vez» |

## 3. Cámara
- **La cámara es un objeto de estado:** (escala, cx, cy), con cx, cy el punto del plano que queda en el centro.
  - Una función aplica la transformación al contenedor: escala con origen arriba a la izquierda y desplazamiento =
    centro − punto·escala.
  - GSAP anima esos tres números y la función se vuelve a aplicar en cada búsqueda de instante. Exacto en cada
    fotograma.
- **El zoom se anima en logaritmo:** se anima `ln(escala)` y se aplica `exp`. De 1× a 4× se percibe a velocidad
  constante y no se dispara al final.
- **Curvas de la cámara:**
  - travellings y panorámicas, `sine.inOut`;
  - llegadas, `power2/3.out`;
  - zambullidas, `power3.in`;
  - la deriva, lineal.
  - Los objetos llevan expo o quint.
- **Nunca quieta** (regla de la casa):
  - mientras se lee, deriva mínima (+0,03-0,07 de escala por plano);
  - el viaje grande, en las pausas de la voz;
  - el acento, en la palabra;
  - el segundo antes de la clave, más calmado.
- **Cifras de empuje:**

  | Movimiento | Escala | Tiempo y curva |
  |---|---|---|
  | Empuje de escena | 1,0→1,12-1,6 | — |
  | Atravesar algo | 0,8→3,3-3,9 | — |
  | Golpe de zoom en frase clave | — | sube 0,2 s, aguanta, baja 0,4 s |
  | Empuje de tensión | 1→1,14 | 4 s `ease-in quad`, viñeta 0→0,5 y corte seco a una escena clara |
  | Alejamiento que aísla | 2,2→0,62 | 110 f `out-cubic`; los vecinos se apagan uno cada 8 f |

- **El «efecto PowerPoint»** (medido en piezas que su autor aprobó y rechazó):
  - el fallo es hacer **el mismo movimiento en todos los planos**, lento o rápido:
    - un empuje uniforme del 7,5 % en cada plano «parece un PPT»;
    - 48 empujes hacia dentro en 102 s, «demasiados»;
    - lo aprobado: quieto o deriva → empuje rápido de 0,28 s del 18-32 % → asentarse.
  - **Nunca 3 planos seguidos empujando hacia dentro**: lo que entra tiene que volver a salir (alejarse, desplazarse).
  - El mismo movimiento 3 veces seguidas suena a metrónomo.
  - Acentos (empuje rápido, golpe, barrido) en **≤1/3 de los planos**. Más de 8 empujes por minuto es aviso; el gancho
    (3 s) queda exento.
  - Cortar no obliga a volver a empujar. Alternativas:
    - entrar desde un detalle y alejarse;
    - entrar con un paneo;
    - cortar al mismo tamaño de plano.
  - Antes de mover la cámara, tres preguntas:
    1. ¿Se lee bien con este encuadre? Si se lee, el movimiento grande sobra (queda la deriva de la regla de la casa).
    2. ¿Es un paso o un acento? Los pasos llevan movimientos suaves; los rápidos son solo para revelar, girar o soltar la
       cifra.
    3. ¿Cuál fue el movimiento anterior?
- **Tabla de movimientos:**

  | Movimiento | Cifras |
  |---|---|
  | Empuje suave | 0,6-1,5 s `sine.inOut`, 10-40 % (hasta que se lea) |
  | Alejamiento | 0,8-2 s, arranca rápido y cae con cola larga `(.33,0,.2,1)` |
  | Paneo al siguiente objeto | 0,5-0,9 s (1,3-1,8 s si sigue una línea) |
  | Empuje rápido | 0,25-0,35 s, 18-32 %, y se asienta |
  | Barrido | 0,26-0,30 s con desenfoque de movimiento |
  | Golpe | 0,17 s, escala 1,55→0,94→1,0; máx. 1 por plano |
  | Deriva 1-4 %/s | la base mientras se lee (nunca quieta, regla de la casa); como único movimiento de todos los planos es el PPT |

- **Atravesar una abertura circular** de radio r: la escala final ≥ (distancia del centro a la esquina más lejana) / r
  (unas 1100/r en 1080p). Si no, el último fotograma salta. Antes de entrar, se para ≥0,3 s y se ilumina la abertura.
- **Una cámara que sigue a algo en horizontal nunca retrocede:** el objetivo es el máximo alcanzado, suavizado. Los
  rebobinados de 70-250 px no los ve una medida numérica y el ojo los ve al instante.
- **Dos cronologías:** la cámara se mueve en todos los fotogramas y los elementos pueden ir a doses (12 fps). Todo suave
  parece vídeo corporativo; todo a saltos tiembla. La cuantización a doses se cuenta desde la llegada (`step(t − at)`),
  no desde 0, o el elemento asoma 1-2 fotogramas antes de su palabra.
- **Cámara en relevos:**
  - cada movimiento de cámara empieza cuando el anterior va por el 65-84 % y sus desplazamientos se suman: así nunca
    se para del todo, sin deriva artificial;
  - el «casi quieto» y los tirones se miden en el **50 % central** del cuadro, porque un fondo animado esconde una
    cámara parada.
- **Cámara según la acción:**
  - leer un dato, casi quieta (deriva);
  - un detalle pequeño, empujón corto;
  - una acción real, la sigue;
  - capas, parallax.
- **Parallax con un solo valor de cámara:**
  - se anima un número `c` (la distancia recorrida) y cada capa va en `x = base − factor·c`. Un solo control y el
    parallax sale coherente siempre.
  - Factores:

    | Capa | Factor |
    |---|---|
    | Lejana | 0,2-0,35 |
    | Media | 0,7 |
    | Sujeto | 1-1,2 |
    | **Primer plano por delante** | **1,4-2,2** (más rápido que la cámara) |

  - Entre capas, ≥2×; como mucho 4 capas.
  - Desenfoque: fondo 2 px, primer plano 2-3 px, y solo en las esquinas para no tapar el texto.
  - Nuestro 1 : 0,6 : 0,3 solo cubría las capas de detrás: **falta la de delante.**
- **Sacudidas:**
  - solo en impactos, con caída e^(−t/τ) (6-18 px, τ 1,6-2,5 f);
  - se sacude la capa interior, dentro de un marco con `overflow:hidden`;
  - nada de cámara en mano continua en divulgación.
- **Desenfoque por velocidad:** 0 por debajo de 18 px/f; por encima, (v−18)·0,045 px, con tope de 3,8 px. Solo en el eje
  del movimiento.

### Fichas de cámara
| Ficha | Cifras | Cuándo |
|---|---|---|
| **Crash-zoom** | Empuje ease-in en 6 f hasta 2,4-2,8× (o 0,40 s `power4.inOut` hasta 104,5 % en versión suave); rebote 3-6 % o sacudida; aguante ≥30 f antes y ≥45 f después. Máx. 2 | «Mira esto», clavar la vista en un dato |
| **Pseudo dolly-zoom** | Fondo a escala 1→2-2,5 con desenfoque 0→3,5 px; el sujeto, fijo. Máx. 1 | Momento de presión o vértigo |
| **Dron** | rotateX 72→0 y escala 0,42→1,35: 25 f ease-in (82 % del recorrido) y 20 f de frenada | Plano de situación que baja del cielo |
| **Despiece** | Las piezas se separan en Z 60-320 px en 14 f con `back.out(1,7)` | «Cómo funciona por dentro» |
| **Subida de grúa / del detalle al todo** | Aguante de 20 f en el detalle; 3,2→1 en 100 f `out-quad`; 30 f quieto | Revelar la escala |
| **Tilt desde arriba** | rotateX −80→0 y escala 3,2→1 | Plano de situación cenital |
| **Recorrido por estaciones** | 3-4 puntos de vista, vuelos de ~1 s; vista general a escala ~3 | Tres pasos o una hoja de ruta |
| **Línea temporal** | Tiempo remapeado [0; 0,15; 0,88; 1]→[0; 0,055; 0,9; 1] (arranca lento, cruza rápido, frena); empuje final 1→1,28 en 10 f | Recorrer siglos y frenar en «hoy» |

## 4. Fichas de explicador
| Ficha | Cómo se hace | Cuándo |
|---|---|---|
| **Población como personajes** | Las cantidades son minipersonajes, no puntos; en la prueba llevan las dos insignias | Cualquier «cuántos» |
| **Fusión** | N objetos aterrizan en fila, una silueta aparece encima y se transforma en el concepto mientras cambia de color | «Los mismos objetos con otra forma» |
| **Varias causas, un efecto** | Fuentes que convergen por curvas hacia un nodo | Explicar por qué pasa algo |
| **Colisión forzada** (clímax) | Intención → fallo → consecuencia: el segundo objeto *intenta* esquivar (vaivén en x), no puede, y la zona solapada brilla. Lo vivo es el intento | El choque o la paradoja |
| **Tentar y romper** | La respuesta tentadora brilla y late 3 veces, luego «muere» (opacidad 0,25, escala 0,92, −3°, ease-in) y entra la buena con un sello | Desmontar un mito |
| **Giro de tarjeta** | 18 f + 8 f; se pasa a 192° y vuelve; ✓ que se cambia por ✗ con golpe y destello del fondo | Función → resultado; mito → verdad |
| **Sello** | 1 fotograma de anticipación a 0,86; luego de 2,6 y −14° a 1 y 0° en 0,35 s `power4.out` | Veredicto |
| **Caer con peso** | Al tocar suelo, aplastamiento: escala X 1,45 / Y 0,55 con origen abajo; escalonado 0,09 s | Objetos que llegan con peso |
| **El elemento tiene cuerpo** | Estirar según la velocidad (scaleX hasta 2,2, scaleY hasta 0,72) y aterrizaje de 8 f | Algo que viaja rápido |
| **Diagrama progresivo** | Nodos → aristas → etiquetas. Cada paso aguanta 0,5-1,5 s; lo inactivo al 35 %; nodos 0,8→1 con `back.out(1,5)` en 0,45 s y escalonado 0,3; aristas dibujadas en 0,4-0,7 s. El color es significado y no se reasigna nunca | Procesos, sistemas |
| **Árbol que brota** | La línea aparece 8 f antes que su nodo; nodos con muelle | Una idea que se ramifica |
| **Ciclo** | 3 etapas en bucle con nodos que se transforman | Ciclo del agua, del carbono… |
| **Anillos anotados** | Sujeto → anillos concéntricos con flechas hacia el centro → se desplaza a un lado para anotar; legible a los 30 f | Capas de algo (la Tierra, una célula) |
| **A + B → conclusión** | Una plataforma, dos sujetos que se levantan con bisagra, la conclusión sube; 30 f quieto | Comparar y concluir |
| **Isométrico** | Ejes a ±30°; se sube en Z, nunca se escala para fingir altura; cara de arriba clara, izquierda media, derecha oscura; se construye de abajo arriba con escalonado 0,12-0,15 s y `back.out(1,4)`; deriva de cámara diminuta `sine.inOut` 6-12 s | Construcciones, ciudades, máquinas |
| **Barras de arena** | ~50 partículas por barra, 6 f de escalonado | Acumular («cada año se suma…») |
| **Gráfico vivo** | Una línea con 320 puntos («cada punto es uno»); el eje se reescala de golpe cuando el dato no cabe | Magnitudes que se salen de la escala |
| **Rejilla que se tiñe** | Rejilla radial y se tiñe el 15 % | «Entre muchos, unos pocos» |
| **Antes y después** | Barrido rápido de 12 f frente a lento de 48 f | Comparar dos estados |
| **Cuentakilómetros** | El dígito i arranca en 20+i·7 f; se pasa medio renglón y vuelve en 6 f; pulso 1,035 en 8 f; aguante ≥45 f | La cifra estrella a pantalla completa |
| **Lupa que lee** | Visor 1,75→1 con `back.out` y anotación | Leer un detalle |
| **Foco que recorre** | Un foco lineal ilumina partes de un fondo oscuro | Señalar partes por orden |
| **Retícula** | Línea → panel en 5 f + 9 f; retícula con rebote 0,94 | Señalar sin congelar |
| **Líneas que hierven** | Turbulencia con escala 8, semilla nueva cada 3 f, frecuencia base 0,015 | Mantener vivo un aguante con aspecto de dibujo |
| **Forma que se convierte en otra** | Remuestrear las dos siluetas en 140 puntos polares e interpolar | Morph entre conceptos |
| **Foto de familia** (cierre) | Todos los elementos vistos vuelven: uno cada 3 f, 12 f cada uno, `cubic-bezier(.34,1.4,.44,1)` | Resumen visual sin decir «en resumen» |
| **Guiño final** | Un detalle escondido de 12 f que enlaza con el principio. Máx. 1 | Cierre que invita a volver a verlo |
| **Texto sobre objetos** | El texto va escrito en letreros, pizarras o periódicos de la escena, o en perspectiva sobre una superficie (≈18° en X, −12° en Y), nunca flotando sin más | Documental animado |

## 5. Tipografía cinética
- **Tiempo por palabra según la intención:**

  | Intención | Tiempo por palabra |
  |---|---|
  | Martillo, tres palabras a golpes | ~30 f, escala 1,18→1 en 6 f, ±2,5° y destello del fondo de 2 f |
  | Lista que rota en un hueco | 21 f, cambio en 8 f con `back(1,4)` |
  | Lectura | 45-60 f |
  | Cascada de rótulo | 3,5-4 f de escalonado |

- **Escalonado:**
  - letras a 1-2 f (solo en títulos), palabras 40-120 ms, líneas 60-100 ms;
  - **total ≤800 ms**;
  - irregular mejor que uniforme: desfases [0, 4, 9, 15, 22, 30] f y luego +8 por cada uno.
- **Por defecto**, en este orden:
  1. corte seco del texto en su palabra;
  2. máscara que sube;
  3. cascada irregular.
- **A evitar** (tics de IA): blur-in en todo, fundirlo todo, orbes, shimmer, y el fade de 24 px con `power3.out` en
  0,4-0,6 s y escalonado uniforme de 0,08 s que el motor trae por defecto.
- **Jerarquía:**
  - una palabra acento por rótulo;
  - la primera palabra del gancho a 2,3× con empuje del 6 %;
  - el título baja a 0,3× en 20 f cuando entra el contenido;
  - subrayado que empieza 4-8 f tras el título y se traza en 8-12 f (14 f ya se ve lento).
- **Karaoke** (opcional en subtítulos): ventana por palabra con la voz y relleno lineal dentro de la palabra; ≤6 palabras
  por pantalla.
- **Lectura:**
  - el texto aguanta 0,5 s + 0,3 s por palabra, ya asentado;
  - en rótulos largos, letras ÷ 15 + 1,5 s;
  - nunca menos de 2,2 s un texto que hay que leer.
- **Un giro con valle:** antes del gran momento, un valle de energía, y el golpe de la música adelantado 0,25 s respecto
  a la imagen que revela.

## 6. Curvas y muelles
- **Base nuestra** (coincide con todas las fuentes): expo-out `cubic-bezier(.16,1,.3,1)` o quint-out `(.22,1,.36,1)` al
  entrar, in-out en recorridos, ease-in al salir (salida ≈60-65 % de la entrada).
- **Curvas con intención**, sin rebote:

  | Nombre | cubic-bezier | Uso |
  |---|---|---|
  | land | .1,.75,.15,1 | Aterrizaje de explicación |
  | heavy | .75,0,.18,1 | Algo pesado que se mueve |
  | whip | .85,0,.15,1 | Látigos y barridos |
  | leave | .55,0,.9,.35 | Salidas |
  | wind | .45,0,.55,1 | Anticipación |
  | portal | .7,0,.3,1 | Máscara-portal |
  | group | .34,1.4,.44,1 | Llegada con rebote |

- **Muelle por (respuesta, amortiguación):**
  - Amortiguación:

    | Valor | Lectura |
    |---|---|
    | 1 | Sin rebote |
    | 0,8-0,85 | Se nota pero no se ve |
    | 0,6-0,75 | Aterrizaje visible |
    | <0,55 | Dibujo animado |

  - Respuesta:

    | Valor | Lectura |
    |---|---|
    | 0,25-0,35 s | Viva |
    | 0,35-0,5 s | Estándar |
    | 0,5-0,7 s | Con peso |

  - Nuestro 0,4-0,5 de amortiguación es «dibujo animado»: vale para el estilo 2D viral, pero es una decisión, no un
    descuido.
  - Solo en transformaciones, nunca en la opacidad.
  - El asentamiento (error ≤0,2 %) dice cuándo puede empezar lo siguiente.
- **Muelle a partir de duración d y rebote b** (como en las animaciones nativas de iOS):
  - rigidez = (2π/d)², amortiguamiento = (1 − b)·4π/d, masa 1;
  - las salidas, muelle sin rebote y acabado entero (×1,04 de su duración) para que no queden restos en el corte.
  - Comprobar los restos: 0,4 s después de una salida no queda nada visible.
- **Duración según la distancia:** `dur ≈ (9 + 1,15·√px)·peso` f a 60 fps, con peso 0,7 (ligero), 1 o 1,35 (pesado). Un
  recorrido largo no puede durar lo mismo que uno corto.
- **Anticipación:** contramovimiento del 5 % en 9 f (wind) y luego whip. **Arrastre:** los hijos 3 f detrás.

## 7. Gramáticas de explicador medidas
Medidas sobre vídeos reales de cada familia (de una skill MIT). Como mucho 2 gramáticas por pieza, nunca mezcladas en el
mismo tramo.

| Gramática | Ritmo | Notas |
|---|---|---|
| **Espacio y ciencia 2D** (estilo Kurzgesagt) | ~5 cortes secos/min, pero la unidad visual cambia cada 4,6-6,7 s con transiciones de 0,3-0,6 s; corte 0-0,2 s antes del inicio de la frase | Acción normal 0,83 s, pop al 90 % en 0,25 s con sobrepaso al 108 % y vuelta hacia 0,5 s; escalonado de 10-20 f a 60 fps; casi nunca nada quieto, pero **el sujeto ya colocado se queda quieto** y se mueve el ambiente; un tercio del tiempo es zoom y alejarse es más frecuente que empujar. Curva `cubic-bezier(.75,0,.25,1)` |
| **Noticia con fuentes** (estilo Vox) | Tramo lento: mediana 3,3 s (~12 cortes/min). Rápido: 1,4-1,8 s (25-33/min) | Cámara suave y elementos a doses; ningún tramo de cámara lineal; subrayado 0,5-1 s, círculo de un trazo ~1 s, fluorescente que sigue la voz; las fotos entran con el corte, sin pop |
| **Pizarra** | 6,6 s entre movimientos de cámara | El paneo mueve 0,23 del ancho, para que se vea el borde del bloque anterior; **la escritura va 0,2-0,8 s detrás de la voz** |
| **Matemática animada** | Animación de 1-3 s + ~1 s de espera; un concepto, 8-20 s | Casi sin cortes: el concepto anterior se transforma en el siguiente. Curva `6t⁵−15t⁴+10t³` |
| **Historia con personaje** | Plano medio 2,4 s | El chiste está en cortar a la reacción y callarse |
| **Cifras** | 2,5-6 s por gráfico | El contador arranca 0,9 s antes de quedarse fijo en su palabra |

**Qué gramática para cada tramo de voz:**

| Tramo | Gramática |
|---|---|
| Mecanismo | 2D de ciencia o matemática animada |
| Noticia con fuentes | Vox |
| Historia propia | Personaje |
| Lista o frase | Tipografía |
| Cifras | Gráfico |
| Razonamiento paso a paso | Pizarra |

**Reglas comunes:**
- entrada de 0,3-0,4 s y salida de ~0,18 s;
- una cifra colocada aguanta ≥0,5 s;
- el texto principal, ≥3 veces el secundario;
- 3-4 colores con significado.

**Densidad de cortes en divulgación:** de 3 a 20 por minuto según la gramática; las ráfagas, solo en momentos de
impacto. Un vídeo de espacio pasó de 54 cortes a 13 planos con dirección de pantalla fija y fue el aprobado: más cortes
no es más ritmo. Lo que da ritmo son los cambios dentro del plano.

**Guion de planos que se comprueba antes de animar:**
- columnas: objeto que se pueda señalar, **qué hace** (un verbo propio, no «aparece»), cámara y texto en pantalla;
- el primer y el último plano no son de texto; planos de texto ≤30 %;
- planos de 2-6 s (más de 8 s, rojo);
- 3 planos seguidos con el mismo movimiento o empujando, aviso;
- nunca 3 eventos seguidos del mismo tipo;
- cada cifra en pantalla está en el guion.
- Gráficos honestos: barras desde 0; si el eje no empieza en 0, se escribe; las cifras inventadas llevan «datos
  ilustrativos».

## 8. Comprobar
- **Determinismo:**
  - nada de `Date`, `requestAnimationFrame` ni transiciones CSS;
  - azar con semilla (por ejemplo, ángulos sacados del índice de cada partícula);
  - el DOM construido antes del primer tween.
  - Dos renders tienen que dar el mismo `framemd5`.
- **Límites del renderizador:**
  - más de ~40 elementos con `radial-gradient`, `blur` o `clip-path` a la vez dan fotogramas negros: se hornean a PNG;
  - filtros SVG solo mientras dura el efecto;
  - `visibility` en vez de `opacity:0` en capas grandes.
- **Solapes:** cada 0,5 s (a 1 s se escapan cosas), por pares de cajas visibles; los solapes a propósito se marcan.
  Planta antes un solape falso para comprobar que la prueba lo ve.
- **Bordes:** nada importante a menos de 44 px del borde; nada pisa la zona de subtítulos.
- **Las cuatro etiquetas de sincronía** de cada frase de contenido: SINCRONIZADA / DESFASADA / OBJETO EQUIVOCADO / MUERTA
  (ver `timing-con-voz`).
