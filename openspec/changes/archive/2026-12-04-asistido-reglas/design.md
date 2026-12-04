## Context

- El motor explica cada sugerencia con un `CodigoMotivo` (`engine/src/ia/asistente/explicar.ts`) y unos datos.
- El cliente convierte el código en frase con `T.asistente.fraseMotivo` y muestra los consejos de fase por su clave (`claveConsejo`).
- La guía de cada juego es una lista de secciones en `T.ayuda[juego]` (título, texto y ejemplo opcional), con el mismo orden en los tres idiomas. `ComoSeJuega.svelte` las muestra.

## Goals / Non-Goals

**Goals:**

- del mensaje a la regla en un toque, sin salir de la partida;
- un mapa que no depende del idioma;
- una comprobación automática de que el mapa no apunta a secciones que no existen.

**Non-Goals:**

- escribir reglas nuevas: se usa la guía que ya existe;
- cambiar las frases del asistente.

## Decisions

1. **Mapa en `ayuda/temas.ts`:** `Partial<Record<CodigoMotivo | ClaveConsejo, number>>` con el índice de la sección.
   - Se generó con reglas de palabras clave sobre los títulos en español (la baza, el valor de las cartas, el triunfo, la escoba, la subasta, el descarte…), con un resultado por juego.
   - Como las secciones no tienen identificador, se referencian por índice. El test comprueba que existen en los tres idiomas y fija algunos títulos.
2. **El panel de la regla es `ComoSeJuega`** con una sola sección (`seccion`) y el botón «Ver la guía completa»: así comparte el render, los ejemplos y el cierre con la guía.
   - Pausa la sesión con `sesion.pausar()` y `sesion.reanudar()`, como la guía.
3. **Botón en `Asistente.svelte`:** se muestra si el mapa tiene sección para el código del mensaje en ese juego.
4. **Frase resaltada:** queda para más adelante. Con una sola sección a la vista, la regla ya se encuentra sin buscar.

## Risks / Trade-offs

- **Llenar el mapa de todos los juegos** es trabajo de contenido. Se reduce con los mapas por familia, y los juegos sin mapa no muestran el botón.
- **Reordenar una guía** rompe los índices. El test con los títulos lo detecta.
