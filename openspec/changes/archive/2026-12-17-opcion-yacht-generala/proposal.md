## Why

El Yacht es el antepasado de los juegos de cinco dados con hoja de casillas, y se juega igual que la Generala: tres tiradas por turno, guardando dados, y una casilla por turno. Cambian las casillas y lo que valen, así que basta una opción de la Generala para tenerlo, como el Gana-pierde en el Dominó. Sigue al Farkle en la tanda de dados. Se llama «Yacht» y no con el nombre comercial que le dio una marca. El usuario decidió:
- las reglas clásicas, sin bono por los números;
- el full por la suma de los cinco dados y el póker por la suma de los cuatro iguales.

## What Changes

- **Nueva opción de la Generala, «Reglas»:** Generala (por defecto, como hasta ahora) o Yacht.
- **El Yacht**, con los mismos dados, tiradas, jugadores (de 2 a 4) y turnos que la Generala, y una hoja de 12 casillas:
  - del 1 al 6: la suma de los dados con ese número;
  - full (tres iguales y otros dos iguales entre sí): la suma de los cinco dados;
  - póker (al menos cuatro iguales): la suma de los cuatro iguales;
  - escalera menor (1-2-3-4-5): 30;
  - escalera mayor (2-3-4-5-6): 30;
  - a elegir: la suma de los cinco dados, sin condición;
  - Yacht (cinco iguales): 50.
- En el Yacht no hay jugadas servidas: nada vale más por salir en la primera tirada y la generala servida no gana. Sin bono por los números: el total es la suma de las casillas. La partida termina cuando todos han llenado sus 12 casillas y gana quien más suma, como en la Generala.
- **IA:** la básica y la difícil juegan también el Yacht, con lo que suele valer cada una de sus casillas y guardando para las dos escaleras.
- **Cliente:**
  - en las opciones de la Generala, «Reglas» con Generala y Yacht; con el Yacht se oculta la opción de la generala servida;
  - la mesa muestra la hoja de 12 casillas del Yacht, con lo que daría cada una;
  - el buscador encuentra la Generala por «Yacht»;
  - la guía de la Generala con una sección «El Yacht» y un ejemplo comprobado de sus puntos, el modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `juego-generala`: las reglas del Yacht como opción; las casillas, las jugadas servidas y el fin dependen de las reglas.
- `ia-jugadores`: la IA básica de la Generala juega también el Yacht.
- `niveles-ia`: el nivel difícil de la Generala también con el Yacht.
- `mesa-cliente`: la opción «Reglas» y la hoja del Yacht en la mesa.

## Impact

- `packages/engine/src/juegos/generala.ts`: `ConfigGenerala.reglas`, las casillas del Yacht, sus puntos y las casillas de cada reglas.
- `packages/engine/src/ia/generala-basica.ts` y `ia/reconstruir/generala.ts`: valores medios y guardados del Yacht.
- Cliente: `Opciones.svelte`, `MesaGenerala.svelte`, `catalogo.ts`, los textos de la Generala, su guía y sus ejemplos, el asistente.
- Las partidas guardadas y las salas sin `reglas` siguen siendo de Generala. El servidor de Railway debe actualizarse antes que el cliente.
