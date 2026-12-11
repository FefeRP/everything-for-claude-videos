---
name: timing-con-voz
description: "Que cada elemento de un video entre exactamente en su palabra: tiempos por palabra corregidos contra el audio real (video tiempos), palabras clave marcadas en el guion, hoja de golpes de la que salen la imagen y los efectos, llegada 3 fotogramas antes de la clave, camara que viaja en la pausa y acentua en la palabra, y medicion en el render de que cada golpe cae donde toca (video timing). Usala cuando pidan 'que salga cuando lo dice', 'va desfasado con la voz', 'sincroniza la animacion con la voz', 'cada cosa en su palabra' o antes de animar cualquier pieza con locucion. La voz sale de voz-y-audio; la animacion, de motion; el ritmo de cortes, de montaje."
---

# timing-con-voz

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (`video tiempos`, `video timing`, `video mezclar --efecto f@^S`, `video sfx`, `video cortes`).
Fuente del método: kazi (MIT el código, CC BY 4.0 la documentación), medido después en nuestra cadena real
(HyperFrames + ElevenLabs) el 05-12-2026. Material de consulta: `../ecv/biblioteca/sonido-en-cortes.md` y
`../ecv/biblioteca/planos-explicador.md`.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## Por qué hace falta
- Sin método, la animación pone el movimiento grande al **empezar la frase**, 1,4-1,8 s antes de la palabra, aunque
  acierte el objeto.
- Estimar por número de letras deriva: a la décima frase ya va segundos tarde.
- Los alineadores (también las marcas de ElevenLabs) adelantan el arranque de la palabra a la pausa de antes: 0,1-0,2 s
  pronto en palabras que siguen a una coma.
- En la prueba de origen, lo que marcó la diferencia fue **medir el render**, no leer las reglas.

## 1. Guion con claves
- **Una clave por frase**, mejor un verbo o un cambio («se parte», «se duplica») que un nombre. La clave es la palabra
  en la que la imagen tiene que *haber llegado*.
- En el guion, entre asteriscos: `La Luna se *aleja* 3,8 cm cada año.` Para la misma palabra repetida, `--claves dia#2`.
- Pantalla ≠ lectura:
  - en pantalla, solo la clave o la cifra, no la frase que ya se oye;
  - como mucho 4 bloques de información nueva a la vez.
- **Pausas con sentido** (silencio que se oye, para la voz y para colocar los viajes de cámara):

  | Momento | Pausa |
  |---|---|
  | Seguir o pregunta → respuesta | 0,34-0,40 s |
  | Normal | 0,43 s |
  | Cambio de idea en el mismo bloque | 0,47-0,52 s |
  | Fin de bloque | 0,56-0,64 s |
  | Tras una frase redonda | 0,7 s |
  | Gran giro | 0,95 s |
  | Antes de la última frase | 1,2 s |

  Alternar (0,43 / 0,47 / 0,43) para no sonar mecánico. La voz la hace `voz-y-audio`.

## 2. Tiempos de verdad
```
video voz @guion.txt --voz <id> --marcas palabras.json --salida voz.mp3
video tiempos palabras.json voz.mp3 --guion guion.txt --salida tiempos.json
```
- `video tiempos`:
  - corrige el arranque de cada palabra contra la envolvente real (RMS de 10 ms; umbral entre −52 y −44 dB según la
    toma; solo hacia delante, ≤0,35 s);
  - saca el segundo de cada clave.
- **Nunca un tiempo inventado:** si una clave no está en la voz, error; se arregla el guion, no se adivina.
- Si cambia la voz (otra toma, otra velocidad), se rehace `tiempos.json` y todo lo que cuelga de él se mueve solo.

## 3. Hoja de golpes
Una tabla por escena, de la que salen **a la vez** la imagen y el sonido:

| Clave | Segundo | Llega (−3 f) | Aparece desde | Qué hace (el verbo) | Sonido (golpe) |
|---|---|---|---|---|---|
| aleja | 4,12 | 4,02 | ≤3,62 | la Luna se separa y la regla se estira | `whoosh-short@^4.02` |

- **Llegada = clave − 3 fotogramas.** Tolerancia de −6 a +1 f: después de la palabra, ya se nota tarde.
- **Lo nuevo aparece ≥12 f antes** de su llegada; nunca entra de golpe en la misma palabra.
- El código de la animación lee `tiempos.json` (`T.aleja − 3/fps`). Ni un segundo escrito a mano.
- **Ventana según qué entra:**

  | Qué entra | Dónde cae |
  |---|---|
  | Objeto, cifra, diagrama que llega | llegada en clave − 3 f (el movimiento arranca 0,1-0,3 s antes) |
  | Texto que se escribe | empieza en la palabra o hasta +0,5 s, nunca antes; y se queda ≥0,5 s + 0,3 s por palabra |
  | Trazo dibujado a mano (pizarra, subrayado) | 0,2-0,8 s detrás de la palabra; acaba ≤1 s después de la frase |
  | Contador que sube | arranca 0,9 s antes y se queda fijo en la clave |
  | Animación a doses | la cuantización se cuenta desde la llegada, no desde 0 (si no, asoma antes) |
  | Pulso de énfasis sobre algo que ya está | su pico de 0 a +3 f |
  | Escena nueva | a ≤0,5 s de cuando la voz empieza esa idea |

- **Dibujar el verbo** (qué cuenta como llegada):

  | Verbo | La llegada es… |
  |---|---|
  | crecer | cuando alcanza su tamaño final |
  | separar | cuando las dos mitades están separadas del todo |
  | filtrar | cuando el resto acaba de oscurecerse |
  | conectar | cuando la última línea conecta |
  | copiar, reemplazar | cuando la copia o el nuevo llega |
  | repetir | la segunda vuelta, más rápida |
  | comparar | cuando aparece el resaltado de la diferencia |

## 4. Cámara y muelles
- **Separar el viaje del golpe:**
  - la cámara viaja al objeto **en la pausa antes de la frase** y se asienta al empezar la frase;
  - el segundo antes de la clave va más calmado: deriva mínima, nunca quieta (regla de la casa);
  - en la clave, un acento propio de ~22 f (etiqueta que entra + el verbo del objeto).
  - Si la clave está a ≤0,5 s del inicio de la frase, el propio viaje es el golpe.
- **Error típico:** un zoom ×14 de un tirón hacia la clave. El segundo previo ya se movía y el golpe no se lee. Se parte
  en dos: acercarse en la pausa y parar; el zoom final, en la palabra.
- **Muelle que «llega en t1»:**
  - amortiguación ~0,75, calculado para asentarse justo en la llegada;
  - no se lanza «en la palabra» esperando que llegue cuando sea.
  - Con GSAP: duración = llegada − arranque y curva con su sobrepaso dentro de ese tiempo.

## 5. Sonido en los golpes
- Cada efecto se coloca **por su golpe**, no por su inicio: `video mezclar --efecto pop-1.wav@^4.02`.
  - `../ecv/biblioteca/sonidos/catalogo.json` y `video sfx` dicen dónde está el golpe de cada uno.
- No suena todo:
  - el sonido va con el movimiento de cámara grande y la aparición importante;
  - 20-30 golpes por minuto;
  - aclarado por prioridad (ver `../ecv/biblioteca/sonido-en-cortes.md`).
- Si la música va con golpes propios, su pico cae 1 fotograma después de la imagen.

## 6. Medir el render (obligatorio)
```
video timing reel.mp4 --tiempos tiempos.json --zona aleja=540,700,400,300 --zona dia=...
```
- `--zona Clave=x,y,ancho,alto`: mide cuándo llega el elemento a su sitio (la imagen deja de cambiar en esa caja).
  - BIEN de −0,1 s a +1 f respecto a la palabra; sale con 1 si alguna falla.
  - Es la medida que vale.
- **Sin `--zona`**, el medidor global compara la energía de cambio de toda la pantalla contra el azar. No sirve con
  claves a menos de ~1,4 s unas de otras (los golpes se pisan): entonces, zonas.
- **Render por tramos:** `--tramo S` mide un tramo suelto (tiempo de la tabla − S); se mide cada tramo antes de seguir.
- **Las cuatro etiquetas**, frase a frase, antes de dar la pieza por buena:

  | Etiqueta | Qué significa | Qué se hace |
  |---|---|---|
  | SINCRONIZADA | todo en orden | nada |
  | DESFASADA | el objeto correcto, fuera de tiempo | se arregla con la tabla |
  | OBJETO EQUIVOCADO | se mueve otra cosa | se cambia la animación |
  | MUERTA | no pasa nada en la clave | se añade el golpe |

- **Los dos fallos de todo primer borrador:**
  - las enumeraciones se sueltan de golpe al principio en vez de una por nombre;
  - el premio (✓, sello, cifra final) llega antes que el razonamiento que lo justifica.
- Hoja de fotogramas con una foto antes y otra después de cada clave, para ver solapes y textos tapados.
- **Sonido contra la hoja de golpes:**
  - un golpe se oye como una subida de ≥9 dB sobre los 150 ms anteriores; se acepta a ±80 ms de su sitio;
  - estados: bien, tarde, pronto, falta;
  - el pico del sonido, a ±0,17 s como mucho del pico de movimiento que acompaña.
  - **Tras cualquier cambio de tiempos, se rehace la mezcla de efectos**: si no, quedan desfasados de 0,5 a 1,8 s (fallo
    real).
- Duración del render frente a la tabla: más de 0,5 s de diferencia es un problema.

## Medido en nuestra cadena (05-12-2026)
Prueba con 3 claves, HyperFrames y ElevenLabs:
- con llegada a clave − 3 f: −47 / −55 / −48 ms, BIEN;
- desplazado +300 ms: MAL (sale con 1);
- mezcla final a −14 LUFS / −1,5 dBTP;
- la hoja de fotogramas confirma el sitio.
