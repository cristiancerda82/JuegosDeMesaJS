## Why

El Nackgammon es el Backgammon con otra salida: cada jugador empieza con cuatro fichas atrás en vez de dos, y por eso las partidas son más largas y de más juego. Es la segunda variante de la tanda de tablero. Como solo cambia la posición inicial, basta con una opción del Backgammon, igual que el 960 en el Ajedrez.

El usuario decidió:
- solo el Nackgammon, sin otras salidas como el Hypergammon;
- las IA de siempre, sin ajustar su valoración. Hay que medir que la difícil siga ganando a la normal.

## What Changes

- **Nueva opción del Backgammon, «Salida»:** Clásica (por defecto, como hasta ahora) o Nackgammon.
- **La salida del Nackgammon:** cada jugador pone, en su numeración, 2 fichas en el punto 24, 2 en el 23, 4 en el 13, 3 en el 8 y 4 en el 6. Siguen siendo 15 fichas por jugador.
- **Las demás reglas no cambian:** la tirada de salida, mover, comer, entrar desde la barra, sacar fichas, el cubo, el gammon y el backgammon, el match y la partida Crawford. Cada partida del match empieza con la salida elegida.
- **IA:** la básica y la difícil juegan también el Nackgammon, sin cambios.
- **Cliente:**
  - la opción «Salida», también en red;
  - la mesa muestra «Nackgammon» cuando se juega con esa salida;
  - el buscador encuentra el Backgammon por «Nackgammon»;
  - la guía del Backgammon tiene una sección del Nackgammon con un ejemplo comprobado de las dos salidas;
  - textos en español, inglés y portugués.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `juego-backgammon`: la salida del Nackgammon como opción, y la vista con la salida de la partida.
- `ia-jugadores`: la IA básica del Backgammon juega también el Nackgammon.
- `niveles-ia`: los niveles del Backgammon valen también para el Nackgammon.
- `mesa-cliente`: la opción «Salida», el nombre en la mesa y la búsqueda.

## Impact

- `packages/engine/src/juegos/backgammon.ts`: `ConfigBackgammon.salida` y `posicionInicialBackgammon(salida)`, usada al crear la partida y al empezar cada partida del match.
- Tests de la IA: el Nackgammon en la tabla de niveles y en la prueba de fuerza.
- **Cliente:** `Opciones.svelte`, `MesaBackgammon.svelte`, `catalogo.ts`, los textos del Backgammon, su guía y sus ejemplos.
- **Compatibilidad:** las partidas guardadas y las salas sin `salida` siguen siendo de Backgammon clásico.
- **Despliegue:** el servidor de Railway debe actualizarse antes que el cliente.
