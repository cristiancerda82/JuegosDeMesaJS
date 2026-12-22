## Why

El Fevga es el tercer juego del Tavli griego, junto al Portes (casi el Backgammon) y el Plakoto. Se juega en el mismo tablero y con los mismos dados, pero los dos jugadores mueven en el mismo sentido desde esquinas opuestas y no se come ni se atrapa: una sola ficha basta para cerrar un punto al rival. Por eso es un juego de bloqueos y carrera, muy distinto del Plakoto. Quedó fuera del change del Plakoto para hacerse aparte.

El usuario decidió:
- el Fevga como juego aparte en la familia «Tablero», con su IA, igual que el Plakoto;
- las dos reglas clásicas de bloqueo: la primera ficha que sale tiene que llegar al cuadrante de salida del rival antes de mover otra, y no se puede formar una barrera de 6 puntos seguidos sin ninguna ficha del rival delante de ella;
- la puntuación del Plakoto: 1 punto, o 2 si el rival no ha sacado ninguna ficha, sin cubo, y un match a 1, 3, 5 o 7 puntos (5 por defecto).

## What Changes

- **Nuevo juego, el Fevga,** en la familia «Tablero», para 2 jugadores, contra la máquina y en red:
  - cada jugador empieza con sus 15 fichas en su punto 24; el punto 24 de uno es el 12 del otro, y los dos mueven en el mismo sentido, del 24 al 1 en su numeración;
  - la tirada de salida, los dobles cuatro veces, usar los dos dados si se puede (si no, el mayor) y sacar fichas, como en el Backgammon y el Plakoto;
  - no se come: no se puede caer en un punto donde haya alguna ficha del rival, aunque sea una;
  - hasta que la primera ficha que sale del punto 24 no llega al cuadrante de salida del rival (los puntos 12 a 7 de quien mueve), no puede salir otra;
  - no se puede formar una barrera de 6 puntos seguidos, en el camino del rival, si no hay ninguna ficha del rival delante de ella;
  - quien saca antes sus 15 fichas gana 1 punto, o 2 si el rival no ha sacado ninguna;
  - un match a 1, 3, 5 o 7 puntos (5 por defecto), sin cubo ni partida Crawford.
- **IA:** una básica que valora la carrera, los puntos que cierran el camino del rival, las barreras y la libertad de sus propias fichas; una difícil que simula sus mejores jugadas como la del Plakoto; la fácil, como en el resto de juegos.
- **Cliente:**
  - la mesa del Fevga con el tablero del Backgammon;
  - sus opciones (nivel, modo asistido y puntos del match) y el catálogo con «Fevga», «Tavli» y «Φεύγα» en la búsqueda;
  - la guía con ejemplos comprobados y su historia, el consejo del modo asistido y textos en español, inglés y portugués.

## Capabilities

### New Capabilities

- `juego-fevga`: las reglas del Fevga, su puntuación, el match y la vista.

### Modified Capabilities

- `menu-juegos`: el Fevga en la familia «Tablero».
- `ia-jugadores`: la IA básica del Fevga.
- `niveles-ia`: el Fevga entre los juegos con tres niveles, y sus niveles.
- `mesa-cliente`: el Fevga en la suite y su mesa.

## Impact

- **Motor:**
  - `packages/engine/src/juegos/fevga.ts`, nuevo;
  - `ia/fevga-basica.ts`, nuevo, con la básica y la difícil;
  - el registro en `ias.ts`, `index.ts` y `red.ts`;
  - los tests del motor y de la IA, la tabla de niveles y la prueba de fuerza.
- **Cliente:**
  - `mesas/MesaFevga.svelte`, nueva, sobre `tablero/TableroBackgammon.svelte` sin cambios;
  - el registro del juego nuevo: `sesion/juegos.ts`, `partida.ts`, `PantallaPartida.svelte`, `Fin.svelte`, `Opciones.svelte`, `catalogo.ts`, `miniaturas.ts`, `temas.ts` y el asistente;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts`, `e2e/menu.spec.ts` y `docs/ficha-play.md`;
  - textos y guía en los tres idiomas, y E2E.
- **OpenSpec:** los requisitos modificados de `menu-juegos` y `niveles-ia` parten de los del change `juego-plakoto`, que aún no está archivado: hay que archivar el Plakoto antes que el Fevga.
- **Compatibilidad:** el Backgammon y el Plakoto no cambian.
- **Despliegue:** el servidor de Railway debe actualizarse antes que el cliente.
