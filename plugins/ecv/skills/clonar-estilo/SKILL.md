---
name: clonar-estilo
description: "Sacar el estilo de montaje de un video de referencia (un viral, una pieza que te guste) y hacer el nuestro con el mismo ritmo, camara, transiciones, aspecto y sonido, con otro contenido: medir la referencia (video cortes con cambios graduales, planos, tiempo quieto, hojas y tiras), escribir su ficha estilo.json + ESTILO.md con lo que debe sobrevivir, planificar cada plano contra un plano de la referencia y comparar el render con la referencia (video cortes --contra). Usala cuando digan 'hazlo con el ritmo de este video', 'quiero que se vea como este reel', 'copia el estilo de montaje', 'por que el nuestro se siente mas lento' o al recibir una referencia para un video. El esqueleto narrativo (gancho, estructura) es de redes:virales y redes:formatos; la animacion, de motion."
---

# clonar-estilo

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (`video cortes`, `video info`, `video timing`). Para mirar, `ojos`. Método reescrito con nuestras
palabras de reelmimic y openmotion (MIT, leídos el 05-12-2026) y probado con dos reels propios.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## Qué se clona y qué no
- **Sí:** ritmo de cambios, duración de planos, cámara (tipo, cuánto, con qué curva), transiciones, aspecto (brillo,
  contraste, paleta), cadencia (a unos o a doses), tipografía y su sitio, sonido (golpes en cortes, silencios antes del
  golpe, densidad).
- **No:** su imagen, personajes, logos, textos ni música. La referencia solo se analiza; el contenido es nuestro.
- La estructura narrativa (gancho, escalada, premio) sale del análisis del viral (si tienes una skill para eso); puede enlazar a un
  `estilo.json` de aquí.

## 1. Medir la referencia
1. **Conseguirla.**
   - El fichero que te pasen, o una descarga sin iniciar sesión.
   - `video info ref.mp4` para duración, fps y tamaño.
2. **Recortar lo útil** si es una grabación de pantalla.
   - Comando: `ffmpeg -t 60 -i ref.mp4 -vf fps=2,cropdetect=limit=24:round=2:reset=1 -f null -`, y la caja que más sale.
   - Si cubre más del 85 % del cuadro, no se recorta.
   - La interfaz de la red (iconos, nombre) engaña a todas las medidas: fuera.
3. **Cortes y cambios:**
   ```
   video cortes ref.mp4 --json ref-cortes.json
   ```
   - **Cortes duros:** el color cambia (correlación de histograma <0,6) y la imagen también (>0,12). Una panorámica
     rápida cambia píxeles pero no colores.
   - **Cambios dentro del plano:** iris, barridos, golpes.
   - **Cambios graduales:** miniatura gris frente a 0,5 s antes.
   - **Lo más largo sin ningún cambio**, las escenas y su variedad, y el tiempo quieto.
   - **Los cortes duros subestiman cuánto cambia la imagen.** Un reel animado puede tener 0 cortes duros y 8 cambios de
     escena. La medida que manda es `cambios10` (cortes + cambios por 10 s).
4. **Mirar:**
   - **Hoja para navegar** (1 fps):
     ```
     ffmpeg -i ref.mp4 -vf "fps=1,scale=300:-2,tile=8x8" hoja.jpg
     ```
     **Una hoja a 1 fps no es prueba de movimiento**: solo sirve para orientarse.
   - **Tira a 12 fps de cada cambio y del clímax**, para ver cómo se mueve de verdad:
     ```
     ffmpeg -ss <a> -t 1 -i ref.mp4 -vf "fps=12,scale=240:-2,tile=12x1" tira-<a>.jpg
     ```
   - **Paleta:**
     ```
     ffmpeg -i ref.mp4 -vf "fps=1,scale=160:-2,palettegen=max_colors=6" paleta.png
     ```
   - **Ojos** (`revisar-video-audio`): qué pasa en cada cambio y qué suena.
5. **En cada cambio, cuatro cosas:**
   1. De dónde viene el elemento y cómo: aparece, escala, fundido, tecleo, palabra a palabra, cortinilla.
   2. Cómo cambia en pantalla: color, relleno, cuenta, morph.
   3. Cómo se va.
   4. Cómo son sus bordes: sólido, trazo, degradado, brillo.

   Además:
   - qué persiste a través del cambio;
   - cuánto más borrosa y oscura está la capa de atrás;
   - si el blanco llega a blanco puro.

   Se reproduce lo que hay; no se añaden efectos «para pulir».
6. **Cadencia:**
   - si en el movimiento hay fotogramas repetidos de 2 en 2, está animado **a doses** (aspecto de animación a mano);
   - a unos, si no se repite ninguno.
   - Se mira en la tira de 12 fps o fotograma a fotograma.
7. **Cámara por plano:**
   - tipo: empuja, se aleja, se desplaza, gira o tiembla;
   - cuánto: empuje 5-15 %, desplazamiento en anchos de cuadro;
   - curva: se compara con `power2.out`, `power3.out`, `sine.inOut`, `expo.out` o un muelle;
   - dónde ocurre dentro del plano.
8. **Sonido:**
   - dónde caen los golpes respecto a los cortes;
   - si hay un silencio antes del gran momento (~0,4 s);
   - densidad de efectos y BPM de la música.
   - Lo mide `ojos medir` y lo escucha `ojos`.

## 2. La ficha: `estilo.json` + `ESTILO.md`
Van en la carpeta del proyecto, junto a la referencia (`referencias/<nombre>/`), nunca en la skill.
- **`estilo.json`** (medidas):
  ```json
  {"referencia": {"fichero": "...", "duracion": 42.5, "fps": 30, "recorte": null},
   "ritmo": {"cortes10": 0, "cambios10": 1.9, "huecoMax": 5.0, "escenas": {"mediana": 4.2, "contraste": 3.1, "iguales": 0.3}, "quieto": 0.1},
   "camara": {"planosMoviendose": 0.85, "tipos": {"empuje": 0.5, "desplaza": 0.3}, "curva": "power2.out", "empuje": [0.05, 0.15]},
   "cadencia": "a doses",
   "aspecto": {"paleta": ["#1B2440", "#F2B33D"], "claveBaja": 0.3},
   "texto": {"zonaY": [0.62, 0.78], "palabrasPorPagina": 3},
   "sonido": {"bpm": 112, "golpesEnCambios": 0.4, "silencioAntesDelClimax": 0.4},
   "planos": [{"n": 1, "a": 0, "b": 4.7, "que": "...", "camara": "empuje 8 % power2.out", "entra": "iris desde el planeta"}]}
  ```
  `video cortes --json` da el bloque de ritmo tal cual.
- **`ESTILO.md`** (lectura humana):
  - el medio (2D vectorial, línea, recortes…);
  - la tabla de planos: n, segundos, qué se ve, cámara, transición de entrada;
  - **lo que hace que funcione**, en 3-5 frases;
  - el clímax: rampa → respiración → golpe → cuánto sostiene → sonido;
  - **invariantes**: lo que tiene que sobrevivir al cambiar el contenido. Por ejemplo, «cada plano empuja 5-15 % con
    `power2.out`», «nunca más de 5 s sin cambio», «golpe sonoro solo en los cambios de escena»;
  - **lo reemplazable**: texto, tema, paleta si se pide.

## 3. Planificar el nuestro
- **Cada plano nuestro responde a un plano de la referencia** (su número en la tabla de planos de `montaje`). Copia
  su tipo de cámara y su ritmo: si la referencia empuja lento, empujamos lento; si casi todo se mueve, nada de planos
  muertos.
- **Dentro de ±30 % de la referencia:**
  - duración media de las escenas;
  - parte de tarjetas solo de texto;
  - parte de planos claros y oscuros.
- **No se sujeta el plan al número de cortes duros.** Se mide `cambios10`; solo se avisa si vamos **más lentos**
  (menos de 1/1,3 de la referencia). Ir más rápido es decisión del pedido.
  - Sujetarse a los cortes duros empobreció un vídeo de 14 a 8 planos.
- **Misma escena con el mismo encuadre, como mucho el 40 % del total.** En la rampa al clímax, algo nuevo cada 1-1,5 s;
  nada de un encuadre parado esperando el golpe.
- **Clímax:**
  - rampa, respiración (~0,4 s de silencio o calma), golpe en 1-2 fotogramas, sostener (~1,5 s);
  - el fotograma del golpe se hace a calidad final **antes** que el resto y se pone al lado del de la referencia: si
    pierde, no se sigue.
- **Prohibido tapar con un destello o una transición la acción que no se ha sabido hacer.**
- Las transiciones, de `../ecv/biblioteca/transiciones-con-motivo.md`; los recursos, de `../ecv/biblioteca/planos-explicador.md`.

## 4. Comparar el render con la referencia
```
video cortes nuestro.mp4 --contra ref-cortes.json --palabras palabras.json
```
- **Avisos:**
  - «Más lento que la referencia»: faltan cambios;
  - «Más tiempo quieto»: la cámara o los elementos se paran;
  - «Ritmo de metrónomo»: escenas de la misma duración.
- **Lado a lado:** cada costura y el clímax en tiras a 12 fps, la de la referencia arriba y la nuestra abajo:
  ```
  ffmpeg -i ref.jpg -i nuestro.jpg -filter_complex vstack lado.jpg
  ```
  **Los números señalan, los ojos deciden.**
- **Lo que no es estilo:** la curva de tensión y los picos describen el contenido de ese tramo, no el estilo. Solo sirven
  contra el tramo emparejado. Paleta y ritmo sí identifican el estilo.
- **Trampas de la medida:**
  - una capa fija (subtítulo quemado, marca de agua) hace parecer que la cámara no se mueve;
  - un personaje que se mueve sobre fondo liso parece cámara;
  - los iris y viñetas en espacio de pantalla esconden un empuje detrás.

## Ejemplo medido (05-12-2026, dos reels de divulgación)
| Reel | Duración | Cortes duros | Cambios graduales | Cambios por 10 s | Hueco más largo sin cambio | Quieto |
|---|---|---|---|---|---|---|
| Reel A | 42,5 s | 0 | 8 | 1,88 | **13,96 s** (21,4-35,3 s, el tramo de las mareas, donde la gente se iba) | 14 % |
| Reel B | — | — | 9 | — | 8,6 s (21,8-30,4 s) | 9 % |

En un reel de divulgación hay que apuntar a un cambio cada ≤5 s.

## Pendiente (no hecho aún)
- Medir la cámara por plano con su curva automáticamente: hoy se mira en las tiras.
- Una distancia de estilo 0-100 por componente.
