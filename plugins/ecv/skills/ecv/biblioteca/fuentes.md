# Fuentes revisadas

Catálogos y repos externos que se han exprimido para estas skills. Para volver a repasar uno, se compara solo lo nuevo
desde el commit apuntado:

```
git clone <url> && git log --oneline <commit>..HEAD -- <ruta de los datos>
```

Después, en los datos, se miran las entradas añadidas.

Se lee y se reescribe: nunca se instala ni se ejecuta nada de estos repos. El clon va a un temporal aislado y se borra
al acabar.

## awesome-opus5-5-videos (prompts de vídeo por código)
- **URL:** https://github.com/yihui-dev/awesome-opus5-5-videos
- **Licencia:** MIT.
- **Commit revisado:** `92aee2f586ac0715cb3cbcb6384834f98a33383d`, del 13-10-2026.
- **Repaso:** 08-12-2026.
- **Qué había:**
  - 703 prompts en `prompts/` y `data/videos.json`: 369 de motion, 116 explicativos, 117 de 3D y 101 interactivos;
  - 207 eran parciales (la publicación sin el prompt entero);
  - 100 destacados en el README;
  - 285 nuevos en la tanda del 12-10-2026 (son los que traen `title`; 295 llevan esa fecha en `added`).
- **Para comparar la próxima vez:** el campo `added` de `data/videos.json` (la última fecha vista es 2026-10-12) y
  `git log 92aee2f..HEAD`.
- **Qué se cogió:**
  - **`efectos-por-codigo.md`:**
    - interfaz como una sola forma con muelles sumados;
    - indicador con dos bordes;
    - cursor que lleva la acción;
    - recursos para explicar: potencias de diez, escala real, mando que cambia el sistema, simulación que se explora,
      tres carriles, física precalculada, ida y vuelta de una petición, corte de sección;
    - pasos entre escenas: inundar y contraer, iris de láminas, el mundo dentro de un punto, caer por una silueta;
    - reacción graduada al golpe;
    - bucle perfecto;
    - desenfoque por subfotogramas;
    - trampas.
  - **`plantillas-motion/`:** 17 plantillas reescritas (marco y 16 piezas) y su índice.
  - **`motion` §1:** escribir el plano como prompt por bloques con una puerta antes del código.
- **Qué se descartó y por qué:**

  | Grupo | Cuántos | Por qué se descartó |
  |---|---|---|
  | Publicaciones sin prompt («lo hice con Opus y Remotion») | ~180 | No traen técnica |
  | Encargos de una línea («showreel de 15 s, go all out», «launch video para URL») | ~90 | Sin estructura que reutilizar |
  | Juegos y demos interactivas | ~90 | No son vídeo; solo se salvó el congelado de impacto |
  | Escenas 3D de exhibición sin explicación (castillos, ciudades, monumentos) | ~35 | Ni explican ni venden |
  | Shaders a pantalla completa, raymarching, demoscene, fractales, WebGPU, Blender | ~25 | Imposibles o carísimos sin GPU |
  | Videoclips, cortos artísticos, anime, terror, plastilina, brainrot | ~45 | Fuera del tono sobrio de las reglas |
  | Glitch, flash en cada golpe, confeti, sacudidas | ~10 | Chocan con «sobrio» |
  | Música sintetizada en código | ~5 | Suena a videojuego (L-video-0116) |
  | Vídeo con IA y sincronía de labios | ~5 | Gastan dinero y son de `clips-ia` |
  | Megaprompts de estrategia de anuncios | ~3 | Son de estrategia de redes, no de vídeo |
  | Temas políticos, caricaturas de personas reales | ~8 | Riesgo y nada de oficio |
  | Prompts repetidos (la misma plantilla de interfaz copiada 7 veces, el «SaaS launch» copiado 6 veces) | — | Se quedó una versión de cada uno |

## awesome-claude-video-skills (catálogo de skills de vídeo)
- **URL:** https://github.com/zhuyansen/awesome-claude-video-skills
- **Commit revisado:** `a95df60e03647878a58436b76f341ad03c3e5d1b` (el último antes del repaso, del 04-12-2026).
- **Repaso:** 05-12-2026.
- **Qué había:** 611 entradas en `data/skills.json`. Las 27 con `security_grade` caution o unknown no se abrieron; se
  leyeron a fondo 77 repos, en dos tandas.
- **Qué se cogió:**
  - `timing-con-voz`, con el método de kazi (MIT, documentación CC BY 4.0);
  - `clonar-estilo`;
  - `video tiempos`, `timing`, `sfx` y `cortes`;
  - `transiciones-con-motivo.md`, `planos-explicador.md` y `sonido-en-cortes.md`, cada uno con su fuente citada dentro;
  - `sonidos/`: 28 CC0 con su licencia en `sonidos/LICENCIAS.md`.
- **Qué se descartó:**
  - generadores de IA de pago y nube (ya está `clips-ia`);
  - editores de cara a cámara y de podcast;
  - avatares, doblaje y clonado de voz;
  - duplicados y listas vacías;
  - código AGPL o sin licencia (solo se tomaron ideas, reescritas).
- Si una fuente choca con una regla de la casa, manda la regla.

## visual-marketing-skills (solo su reel de marketing)
- **URL:** https://github.com/C4rI0s/visual-marketing-skills
- **Versión:** v2.5.2.
- **Licencia:** MIT.
- **Repaso:** 05-12-2026.
- **Qué se cogió:** tiempo de lectura, tarjeta final ≥1,5 s, aviso a partir de 100 MB y hoja de revisión, todo en
  `render-y-entrega`.
- **Fuera de estas skills:** las piezas estáticas (imagen).
