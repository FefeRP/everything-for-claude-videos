# Sonido en cortes y apariciones

Consulta del oficio `voz-y-audio` (y de `timing-con-voz`, que coloca cada golpe). Las cifras están medidas
en reels y piezas reales leídas el 05-12-2026 (26 reels animados, 76 lanzamientos, 53 momentos profesionales, 861
golpes de una pieza larga). Son puntos de partida: se escucha y se mide en lo nuestro.

## Principio
- **Sonido atado a lo que pasa.** Nada importante entra mudo y nada suena sin un cambio en pantalla.
- **No en cada corte.** Un whoosh en cada transición cansa y abarata. Se reserva para:
  - el movimiento de cámara grande;
  - la aparición importante;
  - el cambio de escena.
- Si el plano ya suena en su primer instante (el motion trae su pop), el corte va seco.
- **Un golpe fuerte cada mucho:**
  - fuertes, 1-3 por pieza corta (8-12 en una de varios minutos);
  - medios, 1-3 por minuto;
  - ligeros (pops, ticks), 4-10 por minuto;
  - en total, 20-30 por minuto; más de 40 solo en listas o cuentas atrás.
- De 3 a 5 familias de efectos por pieza. El mismo fichero, como mucho 3 veces seguidas: alternar variantes
  (`pop-1`/`pop-2`, `impact-soft-1`/`-2`).

## Qué sonido en cada momento
Ficheros de `../ecv/biblioteca/sonidos/` (CC0) o `video sfx <tipo>` (sintetizado, sin licencia).
| Momento | Sonido | Dónde cae su golpe |
|---|---|---|
| Un elemento aparece cuando la voz lo nombra | `pop-1`, `pop-2`, `appear`, `video sfx pop` | en la llegada del elemento (= palabra − 3 fotogramas) |
| Cifra que aterriza, sello, veredicto | `impact-soft-3`, `dry-thud`, `video sfx golpe` | en la llegada |
| Título o tarjeta que se asienta | `impact-soft-1/2` | al asentarse |
| Gráfico que barre la pantalla, tarjeta que cambia | `whoosh-short`, `slide-1`, `video sfx swish` | en el momento de más velocidad |
| Paso de cámara largo, paneo, cambio de escena | `whoosh-medium-1s`, `whoosh-long-2s`, `sweep-long`, `video sfx whoosh --dur 1` | a mitad del paso (en una transición, a mitad del solape) |
| Antes de una revelación | `riser-short-2s`, `reverse-cymbal-2s`, `whoosh-reverse-1s`, `video sfx riser` | su final, en el cambio visual; **nunca bajo una palabra clave** |
| Salir de una sección, alejarse, volver a la vista general | `downlifter-2s`, `video sfx bajada` | su arranque, en el inicio del movimiento |
| Contador que sube | `tick-soft`, `video sfx tick` | un tick cada 5-6 fotogramas, muy bajo; una campana o un `check-mark` al llegar |
| Acierto, comprobación | `check-mark`, `success-chime` | en la llegada |
| Tono serio, aviso | `stinger-serious-low` | con la frase |
| Silencio entre frases que suena a «vacío digital» | `ambience-room-tone-30s` | en todo el tramo, unos 30 dB bajo la voz |
| Documental sobrio | `video sfx dron --dur <pieza>` | toda la pieza, unos 9 dB bajo la voz; casi sin más efectos |

## Colocar por el golpe, no por el inicio
- `video mezclar --efecto f.wav@^S`: la muestra más fuerte del fichero cae en el segundo S. `catalogo.json` y `video sfx`
  dicen dónde está el golpe de cada uno.
- **Adelantos de partida respecto a la palabra:**

  | Efecto | Adelanto |
  |---|---|
  | pop | 0,2-0,3 s |
  | whoosh | 0,15 s |
  | swish | 0,2 s |
  | tick o golpe | 0,1-0,3 s |
  | riser | 1,2 s (su pico al final) |

  Con `@^` no hace falta calcularlo: se pone el golpe en la llegada.
- **Sonido que acompaña un movimiento** (zoom, zambullida): el golpe cae cuando el movimiento *parece parado*, al 95 % de
  su recorrido (en un ease-out, el último 5 % ocupa cerca de un 22 % del tiempo).
- **Tolerancia:** el pico del sonido, de 1 fotograma antes a 1 después de la imagen. A 0,2 s ya se nota.
- **Mismo sonido, mismo instante:** si varios elementos entran a la vez (a ±40 ms), suena una sola vez.

## Niveles
- **Efectos:**
  - por defecto, 15 dB por debajo de la voz (rango 12-24): `@-15dB` sobre los ficheros a −22 LUFS;
  - el impacto principal, ≥10 dB bajo la voz;
  - un efecto que cae en un hueco de la voz necesita 7-8 dB menos que uno encima de la voz.
- **Fórmula de ganancia:** `ganancia = 10^((voz_LUFS − bajo_la_voz − efecto_LUFS)/20)`. Si sale por encima de 1, se cambia de
  sonido; no se amplifica.
- **Música bajo la voz:**
  - **manda la regla de la casa:** 8-10 dB por debajo al hablar (el usuario quiere la música audible);
  - lo leído no se pone de acuerdo:
    - de 12 a 18 dB en editores de divulgación;
    - ~5 dB en una pieza en la que, a 10 dB, la gente dijo «no hay música»;
  - en los huecos, unos 6 dB por debajo;
  - los huecos de menos de 1,2 s no devuelven la música, porque el «sube y baja» cansa;
  - bajada rápida (unos 80 ms) y subida lenta (0,4-0,5 s).
- **Claridad:** al hablar, la banda de 1-4 kHz de la música baja 3 dB.
- **Hueco antes del golpe:**
  - la música baja unos 6 dB desde 4 fotogramas antes de cada golpe grande y vuelve en 0,6 s;
  - antes del gran momento, la música se vacía 8-15 dB durante 0,2-0,5 s («respiración»).
- **Silencios de música:** 2-4 en la pieza, en las frases más importantes (giro, revelación, conclusión).
- **Ambiente o room tone:** unos 30 dB bajo la voz.
- **Voz:** paso alto a 70-80 Hz. Una cama con toda su energía por debajo de 150 Hz no se oye en el móvil.

- **Niveles respecto a la música** (más fácil de oír que respecto a la voz cuando hay huecos):

  | Familia | Respecto al RMS de la música |
  |---|---|
  | Ambiente | −19 / −13 dB |
  | Pops y clics | −15 / −9 dB |
  | Golpes principales | −8 / −1 dB |

- **Campanas y sonidos metálicos:** como mucho 3 por pieza y con −6 dB entre 8 y 16 kHz: son los que más cansan.
- Efectos tonales (plucks, campanas): afinados a la nota o al acorde de la música en ese momento; desafinados suenan a
  pegote.

## Aclarar los golpes (cuando hay demasiados)
1. Ordena por prioridad: impacto/campana > whoosh > pop > clic/papel > tick.
2. Acepta un golpe solo si cumple todo esto:
   - está a ≥0,3 s de cualquier otro aceptado;
   - respeta el espaciado de su tipo: impacto 0,5 s, whoosh 0,8, pop 0,25, tick 0,6;
   - hay ≤3 en ±1,5 s y ≤22 en ±30 s.

Caso real: de 58 golpes por minuto («no paran de golpear») se bajó a 23 por minuto.

## Comprobar la mezcla
- **Que se oye:**
  - en la ventana de 0,3 s de cada efecto importante, la mezcla debe sumar ≥4 dB sobre la voz sola;
  - una textura, de 1 a 3 dB;
  - en un riser, se mira su último tercio.
- **Que no tapa:** entre 250 y 3800 Hz, un efecto tapa la voz si queda a 3 dB o menos de ella.
- **Equilibrio:**
  - ningún efecto a más de 6 dB sobre la música (8 dB el golpe principal);
  - la voz, a ≥6 dB sobre la música en todo momento.
- **Silencios:** ningún corte cae a silencio digital. Un hueco por debajo de −27 dB durante ≥0,35 s es un hueco «con aire»
  que `silencedetect` no ve.
- **Final:** −14 LUFS y −1,5 dBTP medidos **después** de codificar a AAC, que sube el pico unos 0,5 dB.
