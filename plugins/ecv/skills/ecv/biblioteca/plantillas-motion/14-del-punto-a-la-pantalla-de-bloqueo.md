# 14 · Del punto a la pantalla de bloqueo
**Para:** promo de una app que trabaja sola mientras el negocio o el usuario duerme (recordatorios, reservas, avisos) y
cuyo premio es lo que encuentras al despertar. **Dura:** 24-30 s. **Coste en una máquina sin GPU:** medio: todo 2D, pero los
paneles de cristal piden copias desenfocadas horneadas y el desenfoque por subfotogramas multiplica el tramo donde va.
**Fuente:** `twoclipping-747965` (https://x.com/twoclipping/status/2105927781678747965), lista awesome-opus5-5-videos
(MIT) @92aee2f. Reescrita y adaptada, no copiada.
**Qué cambia respecto al original:**
- De cuadrado a 9:16 con zonas seguras; los tiempos cuelgan de la voz, no solo de la música.
- Fuera el puntero y la isla de estado de un sistema concreto: cursor y píldora genéricos dibujados en SVG.
- La división «gomosa» por desenfoque y umbral se cambia por un puente geométrico (sin blur de capa).
- Sin calendario ni gráfica de ingresos inventados: solo cifras del fichero de hechos.

## Prompt
<entradas>
- {{PRODUCTO}}: nombre en minúsculas, sale como logotipo con un punto final (def.: el de `{{RUTA_TOKENS}}`).
- {{TAREA}}: el encargo que se deja antes de dormir, en una frase (def.: «recuerda las citas de mañana»).
- {{RESULTADOS}}: tres resultados que encuentra por la mañana, sacados de {{CIFRAS_VERIFICADAS}} (sin hechos, se pregunta).
- {{FOTO_NOCHE}} y {{FOTO_DIA}}: el mismo sitio de noche y de día, alineadas, con licencia; {{FOTO_FUERA}}: una de día.
- {{HORAS}}: las horas del chip (def.: 23:40, 02:15, 05:05, 07:00). {{RUTA_TOKENS}}, {{CAPTURAS}} de la app y de sus
  notificaciones reales. {{VOZ}} con `tiempos.json` o {{MUSICA}} con su rejilla de golpes.
</entradas>
<direccion>
Una sola toma que vuelve a empezar: todo pasa dentro del punto del logotipo. Fuera es de día ({{FOTO_FUERA}} detrás
del logotipo en {{COLOR_TINTA}}); dentro es la noche con paneles de cristal. Cada forma crece de la anterior: se funden
formas, viajan puntos, el color cambia por inundación. Los cambios de forma duran 0,8 s con una in-out suave y la
cámara usa la misma curva. Tipografía de interfaz de los tokens; sombras que crecen con la altura de cada pieza.
Paleta: {{COLOR_FONDO}}, {{COLOR_TINTA}}, {{COLOR_ACENTO}} (los checks), {{COLOR_CRISTAL}} (tinte).
Prohibido: fondos degradados planos hechos por código, zoom de cámara hacia un punto descentrado, cortes duros,
fundidos entre escenas, muelles de dibujo animado en lo grande, partículas, glows, sacudidas, aguantes >1 s, letra
cortada, notificaciones con textos que la app no manda.
</direccion>
<estructura>
| Escena | Cuándo | Qué pasa | Qué pasa a la siguiente |
|---|---|---|---|
| Abre | 0 → `T.noche` | las letras entran en el punto, el punto se centra y se abre en iris; dentro, dos frases suben por una línea-máscara | el iris |
| Pide | `T.encarga` | una píldora de cristal entra; el cursor la pulsa, se alarga a campo y se escribe {{TAREA}} | el campo |
| Trabaja | `T.busca` | enviar encoge el campo a un punto que se abre en rejilla; una línea la barre y se encienden los aciertos con contador | los puntos encendidos |
| Noche | `T.duerme` | los puntos caen en un disco de cristal con anillo de progreso; el chip pasa por {{HORAS}} y el cielo va de noche a alba | el disco |
| Resultados | `T.listo` | el disco se oscurece y se parte en tres píldoras; los checks entran en {{COLOR_ACENTO}} | las píldoras |
| Mañana | `T.despierta` | las píldoras se juntan en la píldora superior, que crece hasta pantalla de bloqueo con {{FOTO_DIA}}, fecha y hora grande; tres avisos se apilan y el cursor abre el primero | el aviso |
| Cierre | `T.marca` | el aviso abierto encoge a un punto, toda la escena se cierra en iris hacia él y las letras salen del punto; sube el lema | el punto (último = primero) |
Ninguna escena pasa de 5 s; la de noche lleva el chip y el cielo cambiando para no quedarse quieta.
</estructura>
<construccion>
1. Un fichero HyperFrames a 1080x1920. Todo sale de `seek(t)`: ni temporizadores, ni transiciones CSS, ni estado
   entre fotogramas. Los tiempos se leen de `tiempos.json` (`T.clave − 3/fps`), nunca escritos a mano.
2. Un solo elemento cambia de forma (tamaño, radio, color, material) según una tabla de golpes: retemporizar es editar
   una fila.
3. El mundo de dentro va en su capa; la de fuera lleva un agujero radial que se abre (máscara en la que se va,
   L-video-0102). Nunca se hace zoom de cámara hacia el punto.
4. Cristal: copia de la foto de noche pre-desenfocada y horneada a PNG, recortada a la forma, más tinte y borde en
   degradado. Una copia por tamaño de panel, no un filtro en vivo.
5. Partir y juntar píldoras: dos círculos y un cuello entre ellos que se estrecha hasta romper (camino SVG calculado).
6. Noche a día: las dos fotos alineadas con mezcla de opacidad ligada al chip de hora; el chip cambia de una en una,
   sin vuelta extra (L-video-0106).
7. Sonido: un efecto de `../ecv/biblioteca/sonidos` por acción real, colocado por su golpe; la música entra en su golpe
   fuerte con la primera píldora. −14 LUFS.
8. Desenfoque por subfotogramas (4) solo en los tramos rápidos (iris, fusiones); el resto, un fotograma.
</construccion>
<trampas>
- Un iris que se cierra, suavizado por radio, salta en sus primeros fotogramas: suavízalo por área (radio ∝ √p).
- Una función que toca la opacidad global debe devolverla como estaba, o las tarjetas que se funden saltan.
- Los contadores leen el tiempo del fotograma, no del subfotograma, o las cifras se emborronan.
- La pantalla de bloqueo es genérica, pero los avisos son los de la app: texto, icono y orden de {{CAPTURAS}}.
- Las letras que entran en el punto pasan cerca del borde superior: compruébalo con `video zonas`.
</trampas>
<arranque>
Antes del código: pide las entradas, escribe la hoja de golpes (clave, segundo, llegada −3 f, qué hace, sonido) y
enseña 6 stills con nombre: abre, trabaja, noche, resultados, bloqueo, cierre. Con el visto bueno, render corto de la
escena de noche; después `video timing --zona` en cada clave, `video cortes` (ningún tramo >5 s) y `video revisar`.
</arranque>
