---
name: clips-ia
description: "Planos de video generados con IA (Seedance, Kling, Wan, Veo y similares) dentro de una pieza: decidir si de verdad hace falta IA o se puede por codigo, repartir los planos entre un modelo caro y uno barato segun importen, estimar el coste con tope antes de gastar y pedir el si del usuario, mantener la continuidad (misma cara, luz y estilo), el logo y la interfaz siempre por codigo, lipsync y etiquetado de lo realista. Usala cuando un video necesite planos generados, cuando pidan 'hazlo con IA', o cuando un clip generado no convenza. El prompt y la direccion de arte, con creative-architect:direccion-de-arte."
---

# clips-ia

**Antes de nada, lee `APRENDIDO.md` en la carpeta de esta skill: manda sobre lo de abajo.**

Herramientas: `video` (unir, formato, revisar), `ojos` (mirar). Dirección de arte y prompts:
tu skill de dirección de arte, si tienes una.

## Reglas por defecto (cámbialas a tu gusto)
- Sobrio y profesional, pero con movimiento: sobrio no es parado. Nada «antidopamina».
- Sin emojis ni pegatinas. Subtítulos sin caja (blanco, contorno y sombra suave).
- Promos: máx. 45 s, gancho en el primer segundo, historia antes que anuncio, la marca poco y al final.
- Nunca prometer lo que el producto no hace hoy. Motion graphics con el modelo más capaz que tengas.
- Por código antes que pagar IA; todo gasto con la cifra dicha antes. Horizontal salvo reels (9:16, zonas seguras).
- Cada versión lleva todos los cambios pedidos.

## 1. ¿Hace falta IA?
Interfaces, logos, cifras, diagramas, fondos abstractos, texto: por código (motion), siempre. IA solo para lo
que no se puede: personas, lugares reales, acción física. Si un plano IA lleva la marca, solo el símbolo y metido en
la imagen de partida o en el último fotograma (recibe luz y perspectiva), nunca superpuesto encima.

## 2. Reparto y coste
1. Lista de planos con su duración (5, 10 o 15 s) y si son clave: personaje hablando de frente, plano narrativo.
2. Clave → modelo caro de calidad; el resto (POV, paisajes, de espaldas, secundarios) → modelo barato. Busca el mejor
   calidad-precio, no el más potente, salvo que haga falta algo especial (lipsync).
3. Estima el coste total con los precios del día y un tope en dólares. Dile al usuario la cifra exacta; si es caro, dos
   opciones con su precio. Nada de pago sin su sí. Si falta la voz u otra pieza clave, no generes todavía.

## 3. Continuidad
- Los mismos fotogramas de referencia, la misma cara, la misma luz y el mismo estilo de cámara en ambos modelos.
- Si un plano barato desentona, se rehace con el caro; demasiado modelo barato en una escena rompe la continuidad.
- Al montar, todo a la misma cadencia y el mismo grano (render-y-entrega, lección de mezclar generadores).

## 4. Voz y lipsync
El lipsync mueve la boca con su propio audio: recoloca después tu voz palabra a palabra con sus tiempos. Nunca
escribas «without moving» en el prompt.

## 5. Revisar y corregir
- `video revisar` y `revisar-video-audio` como espectador sin contexto: una nota de si se entiende la historia y
  otra de calidad visual. Con eso decides qué plano rehacer, sin regenerar a ciegas.
- Corrección cara: dos opciones con precio y su sí.
- Etiqueta como IA los planos realistas al publicar (lo exige la ley europea de IA).
