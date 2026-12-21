## Why

El Plakoto es el juego griego de la familia del Backgammon: se juega en el mismo tablero y con los mismos dados, pero no se come. La ficha que cae sobre una ficha sola del rival la deja atrapada debajo hasta que se va. Es la tercera pieza de la tanda de variantes de tablero. Las reglas cambian lo bastante (no hay barra ni cubo, todas las fichas salen del mismo punto y está la regla de la madre) para que sea un juego aparte de la familia «Tablero». Reutiliza el tablero del Backgammon y tiene su propia IA.

El usuario decidió:
- el Plakoto aparte, con su IA (el Fevga queda para otro change);
- la puntuación del Tavli, sin cubo: 1 punto por partida, 2 si el rival no ha sacado ninguna ficha, y un match a 1, 3, 5 o 7 puntos (5 por defecto);
- quien deja atrapada su madre (la última ficha en su punto de salida) pierde doble, 2 puntos, en el acto.

El empate cuando las dos madres están atrapadas, que traen algunos reglamentos, no puede darse aquí: la partida acaba al atrapar la primera madre.

## What Changes

- **Nuevo juego, el Plakoto,** en la familia «Tablero», para 2 jugadores, contra la máquina y en red:
  - cada jugador empieza con sus 15 fichas en su punto 24 y las mueve hasta su casa, los puntos 1 a 6, para sacarlas;
  - la tirada de salida, los dobles cuatro veces, usar los dos dados si se puede (si no, el mayor) y sacar fichas, como en el Backgammon;
  - no se come: caer sobre una ficha sola del rival la atrapa, y el punto pasa a ser de quien atrapa hasta que se van todas sus fichas de allí;
  - no se puede caer en un punto con dos o más fichas del rival ni en uno que el rival tiene atrapando;
  - quien saca antes sus 15 fichas gana 1 punto, o 2 si el rival no ha sacado ninguna;
  - quien atrapa la madre del rival gana la partida en el acto y 2 puntos;
  - un match a 1, 3, 5 o 7 puntos (5 por defecto), sin cubo ni partida Crawford.
- **IA:** una básica que valora la carrera, las fichas atrapadas de cada uno, las fichas solas que el rival puede atrapar y la madre; una difícil que simula sus mejores jugadas como la del Backgammon; la fácil, como en el resto de juegos.
- **Cliente:**
  - la mesa del Plakoto con el tablero del Backgammon y las fichas atrapadas a la vista;
  - sus opciones (nivel, modo asistido y puntos del match) y el catálogo con «Plakoto», «Tavli» y «Πλακωτό» en la búsqueda;
  - la guía con ejemplos comprobados y su historia, el consejo del modo asistido y textos en español, inglés y portugués.

## Capabilities

### New Capabilities

- `juego-plakoto`: las reglas del Plakoto, su puntuación, el match y la vista.

### Modified Capabilities

- `menu-juegos`: el Plakoto en la familia «Tablero».
- `ia-jugadores`: la IA básica del Plakoto.
- `niveles-ia`: el Plakoto entre los juegos con tres niveles, y sus niveles.
- `mesa-cliente`: el Plakoto en la suite y su mesa.

## Impact

- **Motor:**
  - `packages/engine/src/juegos/plakoto.ts`, nuevo;
  - `ia/plakoto-basica.ts`, nuevo, con la básica y la difícil;
  - el registro en `ias.ts`, `index.ts` y `red.ts`;
  - los tests del motor y de la IA, la tabla de niveles y la prueba de fuerza.
- **Cliente:**
  - `mesas/MesaPlakoto.svelte`, nueva, con `tablero/TableroBackgammon.svelte`, que pasa a poder marcar fichas atrapadas;
  - el registro del juego nuevo: `sesion/juegos.ts`, `partida.ts`, `PantallaPartida.svelte`, `Fin.svelte`, `Opciones.svelte`, `catalogo.ts`, `miniaturas.ts`, `temas.ts` y el asistente;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts` y `docs/ficha-play.md`;
  - textos y guía en los tres idiomas, y E2E.
- **Compatibilidad:** el Backgammon no cambia.
- **Despliegue:** el servidor de Railway debe actualizarse antes que el cliente.
