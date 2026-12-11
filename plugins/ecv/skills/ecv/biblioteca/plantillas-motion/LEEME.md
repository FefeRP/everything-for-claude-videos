# Plantillas de motion por código

Plantillas de prompt para empezar una pieza de `motion` (HyperFrames o Remotion). Hay 17: el marco y 16 piezas.

Origen: 1 de cada ~40 prompts de la lista awesome-opus5-5-videos (MIT, commit `92aee2f`, repasada el 08-12-2026; ver
`../fuentes.md`).

Están reescritas en español, sin marcas y con nuestras reglas encima:
- 9:16 por defecto;
- tiempos colgados de las claves de la voz;
- cámara nunca quieta;
- interfaz fiel desde su DOM real;
- Máquina sin GPU.

## Cómo se usan
1. Lee `00-marco-de-direccion.md`: manda sobre cualquier plantilla.
2. Elige la plantilla por lo que tiene que **pasar en pantalla**, no por el tema. Copia su bloque `## Prompt`.
3. Rellena las `{{VARIABLES}}` con lo del proyecto:
   - marca, paleta y voz salen del proyecto, nunca de aquí;
   - las cifras, de `{{CIFRAS_VERIFICADAS}}`.
4. Pasa la puerta de `<arranque>`: hoja de golpes (`timing-con-voz`) y stills antes del código. Mide después con
   `video timing --zona` y `video cortes`.

Se pueden combinar: por ejemplo, el gancho de la 02, el cuerpo de la 03 y el cierre de la 14. Los recursos sueltos
están en `../efectos-por-codigo.md`.

## Índice
| Nº | Plantilla | Qué pasa en pantalla | Dura | Coste |
|---|---|---|---|---|
| 00 | `00-marco-de-direccion.md` | Principios, guion visual, rondas de crítica, 3D y el esqueleto de bloques | — | — |

**Divulgación** (curiosidades, ciencia y tecnología con voz en off):

| Nº | Plantilla | Qué pasa en pantalla | Dura | Coste |
|---|---|---|---|---|
| 01 | `01-simulacion-que-se-explora.md` | Una simulación acoplada a un instrumento: tensión, liberación, ondas, réplicas | 45-60 s | medio |
| 02 | `02-comparacion-a-escala-real.md` | Objetos a escala real; la cámara se aleja hasta que uno desaparece y remata una cifra | 10-15 s | bajo |
| 03 | `03-potencias-de-diez.md` | Toma continua por niveles anidados con una regla de escala | 20-40 s | alto |
| 04 | `04-tres-carriles.md` | El mismo estímulo a tres sistemas en paralelo | 25-45 s | bajo |
| 05 | `05-divulgacion-con-cifras-reales.md` | Simular en vez de dibujar; cada cifra con su rango y su fuente | 45-60 s | medio |
| 06 | `06-mecanismo-que-demuestra.md` | Una regla visual central; cada palabra clave hace algo físico | 20-40 s | bajo |
| 07 | `07-por-dentro-corte-de-seccion.md` | «X por dentro»: corte de sección, flujos de color, despiece con etiquetas | 30-50 s | medio |

**Promo de producto o servicio técnico** (plataforma, nube, panel):

| Nº | Plantilla | Qué pasa en pantalla | Dura | Coste |
|---|---|---|---|---|
| 08 | `08-pelicula-de-producto-contenida.md` | Caos, control, claridad y marca: tres momentos firma y versiones de 30, 15 y 6 s | 30 s (+15 y 6 s) | medio |
| 09 | `09-producto-en-18-segundos.md` | Al segundo, con una barra fija que une todos los planos | 18-22 s | bajo |
| 10 | `10-una-forma-del-boton-al-aviso.md` | Un contenedor: campo, anillo de pasos, vista previa, aviso «hecho» | 14 s | bajo |
| 11 | `11-cada-transicion-una-funcion.md` | El flujo se corta, se congela, reconecta y sigue: cada paso demuestra algo | 20-25 s | bajo |
| 12 | `12-ida-y-vuelta-de-una-peticion.md` | Dispositivo, red, centro de datos y máquina, ida y vuelta con los ms medidos | 30-40 s | medio |
| 13 | `13-mando-que-cambia-el-sistema.md` | Un cursor mueve un control y el sistema responde con cifras | 20-30 s | bajo |

**App móvil** (estados, tarjetas, avisos):

| Nº | Plantilla | Qué pasa en pantalla | Dura | Coste |
|---|---|---|---|---|
| 14 | `14-del-punto-a-la-pantalla-de-bloqueo.md` | Del punto del logo se abre la escena; pasa la noche y los avisos se apilan en la pantalla de bloqueo | 24-30 s | medio |
| 15 | `15-estados-de-interfaz-en-una-forma.md` | Una forma pasa por todos los estados de la app, guiada por un cursor, con muelles sumados | 14-20 s | bajo |
| 16 | `16-recorrido-de-app-en-toma-continua.md` | Recorrido por la app en una toma; el último icono se convierte en el logo | 15-22 s | medio |

## Mantenerlas
- Una plantilla nueva entra con su fuente (slug, enlace y commit) y un «Qué cambia respecto al original».
- Máximo 20: si entra una mejor, sale la peor de su grupo.
- Lo que aprendas al usarlas, apúntalo en el `APRENDIDO.md` de la skill que corresponda.
