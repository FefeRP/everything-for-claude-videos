---
name: montaje
description: "Montar un video: ordenar y cortar una grabacion (camara, pantalla grabada, entrevista) o unos planos ya hechos hasta tener una pieza con ritmo. Transcribir, quitar salidas en falso y frases para el editor, cortar en la rejilla de fotogramas, decidir el orden y el ritmo (un cambio visual cada 2-3 s), unir tramos sin congelados y parchear unos segundos sin rehacer todo. Usala cuando pidan 'monta este video', 'corta los fallos', 'haz un episodio con esta grabacion', 'une estos clips' o 'cambia este trozo'. Para motion graphics por codigo usa motion; para la locucion y la mezcla, voz-y-audio; para mirar el resultado, revisar-video-audio."
---

# montaje

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramienta: `video` (ver «Herramientas» en la skill `ecv`; `video --help`). Para mirar: `ojos`.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## 1. Antes de cortar
1. Planea antes de editar: qué cuenta la pieza, en cuántos bloques, cuánto dura (la fijan el guion y la marca del
   proyecto, tu skill de guion para redes, si tienes una; tutorial lo que pida, paso a paso). Escríbelo en una lista de planos (`plan.md` en la carpeta del vídeo del proyecto).
   - Por plano: tiempo, duración, qué se ve, texto en pantalla, voz, **la palabra clave en la que cae**, **cómo pasa al
     siguiente** y, si hay referencia, **a qué plano suyo responde** (`clonar-estilo`).
2. Ficha de cada fuente: `video info <fichero>`. Si el móvil grabó a fps variables, pásalo antes a fps constantes
   (`ffmpeg -i in.mp4 -fps_mode cfr -r 30 …`): los cortes por tiempo se descuadran con fps variables.
3. Transcribe con tiempos por palabra (Deepgram si su clave está activa; si no, Scribe de ElevenLabs o Gemini), sin formato automático y con las
   palabras clave y nombres propios como pistas.

## 2. Cortar
- Quita: salidas en falso (un trozo que se repite tras una pausa de 0,3 s o más), muletillas, órdenes al editor o
  frases para el asistente que se oyen en la toma, silencios largos.
- Corta cada palabra donde empieza la siguiente (el transcriptor a veces estira la anterior) y encaja cada corte en la
  rejilla de fotogramas.
- Fondos lisos (gris o negro) y sin contornos; nada de zooms sobre la cámara a pantalla completa. En los tramos de
  pantalla grabada no va gráfico encima.
- Ritmo: un cambio visual cada 2-3 s (más rápido en el gancho). Planos que nacen de un objeto del anterior mejor que
  cortes duros; nada de fundidos a negro entre bloques.
  - Las duraciones varían: planos que difieren ≥4× y nunca dos iguales seguidas. El 2-3 s fijo suena a metrónomo.
  - 3-4 planos en los primeros 7 s.
  - Ráfaga (≥3 cambios en 1,5 s) y luego un único aguante largo en la frase clave.
  - Ningún tramo de más de 5 s sin cambio de escena; algo que rompa el patrón al ~30 % y al ~60 %.
  - Más cortes no es más ritmo: en divulgación, 3-20 cortes por minuto según la gramática (`planos-explicador.md` §7).
    El ritmo lo dan los cambios dentro del plano.
  - Antes de animar, el guion de planos se revisa:
    - cada plano con un objeto que se pueda señalar y un verbo (no «aparece»);
    - planos de 2-6 s;
    - planos de texto ≤30 %;
    - ni 3 planos seguidos con el mismo movimiento.
  - Lo mide `video cortes`: cortes, cambios graduales (iris, zambullidas), hueco más largo, metrónomo y tiempo quieto.
  - Fichas de ritmo y cámara en `../ecv/biblioteca/planos-explicador.md`; costuras en `../ecv/biblioteca/transiciones-con-motivo.md`.
- Cortar con la voz:
  - el corte cae en el arranque de una frase − 3 fotogramas, o en la palabra acentuada (`video cortes --palabras`
    dice cuántos caen a mitad de palabra);
  - el sonido de la escena nueva puede entrar 2-4 f antes (J-cut).
- Pase de retención:
  - el último momento con contenido de cada escena, al 70-85 % de su duración (si no, se recorta la cola);
  - ningún hueco de más de 4 s sin un momento;
  - al recortar, se retemporiza todo lo que colgaba de tiempos absolutos.

## 3. Unir y parchear
- Unir tramos: `video unir a.mp4 b.mp4 c.mp4 --salida unido.mp4`. Recomprime con el filtro concat y avisa si queda
  imagen congelada. **Nunca** `concat -c copy` con trozos recodificados por separado.
- Parchear unos segundos sin rehacer todo: renderiza o corta solo el tramo nuevo (que cubra el plano entero si su
  cámara depende del inicio del plano) y une base-antes + tramo + base-después con `video unir`. Mira los bordes a
  10 fps (`ojos hoja` del tramo) antes de dar el parche por bueno.
- Cambiar solo el audio de un montaje ya hecho: `video cambiar-audio` (no recodifica la imagen).

## 4. Comprobar y entregar
1. `video revisar <montaje>`: destellos de un fotograma, negros, congelados y volumen.
2. `ojos hoja` (fotogramas cada 0,25-0,5 s) para el ojo y `revisar-video-audio` para que alguien sin contexto diga
   si se entiende y engancha (preguntas cerradas, sin decirle dónde mirar).
3. Formato y entrega con `render-y-entrega` (`video entregar`).
