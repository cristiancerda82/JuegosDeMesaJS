## Why

El modo asistido sugiere la jugada y dice por qué («ganas la baza y te llevas 11 puntos», «recoges un 7 de oros»), pero no enseña la regla que hay detrás. Quien aprende no sabe de dónde salen esos puntos, por qué una carta gana a otra ni cuándo se aplica cada regla. La guía «¿Cómo se juega?» tiene esa información, pero hay que abrirla aparte y buscar la sección.

## What Changes

- **Regla relacionada en cada mensaje:** las sugerencias, los comentarios de tus jugadas y los consejos de fase del modo asistido llevan, cuando hay una regla relacionada, un botón «📖 Regla».
- **Flotante con la regla:** al pulsarlo se abre un panel flotante, sin salir de la partida, con la sección de la guía que explica esa regla (título, texto y su ejemplo si lo tiene) y un enlace «Ver la guía completa».
  - Mientras está abierto, la partida se pausa como con la guía.
  - Se cierra con ✕, con «Atrás» o al tocar fuera.
- **Dónde se aplica:** el flotante resalta la frase de la sección que corresponde al motivo, y el mensaje del asistente marca las cartas a las que se refiere, como ya hace con la sugerencia.
- **Contenido:** cada juego con modo asistido relaciona los motivos del asistente (gana la baza, recoge oros, escoba, cantar, descartar…) con la sección de su guía. Es un mapa por juego que no depende del idioma, porque las secciones de la guía tienen el mismo orden en español, inglés y portugués.

## Capabilities

### New Capabilities

### Modified Capabilities

- `modo-asistido`: los mensajes del asistente enlazan con la regla de la guía que explica el motivo, en un panel flotante.

## Impact

- **Cliente** (`packages/client/src`):
  - `ayuda/temas.ts`: el mapa de cada juego, de código de motivo (`CodigoMotivo` del motor) y clave de consejo de fase a sección de la guía (y frase, si hace falta);
  - `asistente/Asistente.svelte`: el botón «📖 Regla» y el flotante `ReglaFlotante.svelte`, que reutiliza el render de las secciones de `ComoSeJuega`;
  - textos del botón y del flotante en español, inglés y portugués.
- **Contenido:** el mapa cubre los juegos con modo asistido, por familias: un mapa por defecto por familia (bazas, captura, combinaciones…) y excepciones por juego. Un test comprueba que cada sección referida existe en los tres idiomas.
- **Motor:** sin cambios; los códigos de motivo ya existen.
- **App Android:** hace falta un AAB nuevo para que llegue a la app.
