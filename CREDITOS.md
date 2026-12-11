# Créditos y licencias de terceros

El código y los textos de ECV van con licencia MIT ([LICENSE](LICENSE)). Lo de esta lista viene de terceros y conserva
su propia licencia.

## Incluido en el repo
| Qué | Dónde | Licencia | Notas |
|---|---|---|---|
| GSAP 3.15.0 (`gsap.min.js`) | `skills/motion-graphics/kit/comun/vendor/` | [Licencia estándar «no charge» de GSAP](https://gsap.com/standard-license) | Gratis, también para uso comercial. El aviso de copyright va en el propio fichero. |
| Fuentes: Inter, Barlow, EB Garamond, Instrument Serif, JetBrains Mono, Montserrat, Sora, Source Serif 4, Syne, Urbanist | `skills/motion-graphics/kit/comun/fuentes/` | SIL Open Font License 1.1 | Cada una con su `OFL-*.txt` al lado. |
| Shader «Caustics Background» (Kokonut UI, @dorianbaffier) | `skills/motion-graphics/kit/piezas/biblioteca.html` | MIT | Copiado tal cual; el aviso de autor y licencia está dentro del `<script>`. |
| 28 efectos de sonido | `skills/ecv/biblioteca/sonidos/` | CC0 1.0 | 12 de [Kenney](https://kenney.nl) y 16 sintetizados por el autor de `kmilo93sd/agent-video-editor` (MIT). El detalle está en `sonidos/LICENCIAS.md`. |
| Plantillas de motion (17) | `skills/ecv/biblioteca/plantillas-motion/` | MIT (origen) | Reescritas y adaptadas a partir de la lista `yihui-dev/awesome-opus5-5-videos` (MIT). Cada plantilla cita su fuente. |

## Dependencias (se instalan con npm y no vienen en el repo)
| Qué | Licencia |
|---|---|
| [HyperFrames](https://www.npmjs.com/package/hyperframes) 0.9.34 (motor del kit principal) | Apache-2.0 |
| gsap 3.15.0 (npm) | Licencia estándar de GSAP |
| msedge-tts (voz gratis opcional) | MIT. Revisa las condiciones de uso de la voz de Microsoft Edge antes de publicar con ella. |
| [Remotion](https://www.remotion.dev) 4 (solo el kit congelado `kit-remotion`) | [Licencia de Remotion](https://www.remotion.dev/license): gratis para personas y empresas pequeñas; las empresas más grandes necesitan una licencia de empresa. |

## Métodos e ideas (reescritos, sin copiar código)
- `timing-con-voz`: método de *kazi*. Su código es MIT y su documentación CC BY 4.0; la atribución está en la skill.
- `clonar-estilo`: ideas de *reelmimic* y *openmotion* (MIT).
- `skills/ecv/biblioteca/fuentes.md`: el registro de cada fuente consultada, con su licencia.

## Servicios externos (opcionales, con la clave de cada usuario)
- [Gemini API](https://ai.google.dev): revisión de vídeo, audio e imagen.
- [ElevenLabs](https://elevenlabs.io): voz y efectos generados.
- Proveedores de vídeo e imagen con IA (Higgsfield, Seedance, Kling y similares): solo si el usuario los conecta y
  acepta el presupuesto.

## Fórmulas reimplementadas
- `MG.azar` y `MG.desenfoque` (en `kit/comun/mg.js`) reproducen el comportamiento de `random()` y de `CameraMotionBlur`
  de [Remotion](https://www.remotion.dev) para que las piezas pasadas de Remotion a HyperFrames se vean igual. Están
  escritas de nuevo; no se copia código de Remotion.

Las marcas de las demos («foco», «ruta», «norte», «pulso», «Nubo» y `nubo.io` de la plantilla de promo) son
ficticias. Las músicas y los efectos de `kit/comun/sfx` y `kit/comun/musica` están sintetizados por los scripts del
propio kit.

## Texto de la licencia MIT de Kokonut UI
Se aplica al shader «Caustics Background» de `kit/piezas/biblioteca.html`.

```
MIT License

Copyright (c) 2025 kokonutUI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
