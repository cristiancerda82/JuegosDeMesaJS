## Why

El Backgammon es el juego de tablero con dados más jugado del mundo y el penúltimo de la vía de tablero, antes del Ajedrez. Junta lo que ya tiene la app (los dados de la Generala, la búsqueda de los juegos de tablero) con algo nuevo: el azar en mitad de la búsqueda y el cubo de doblar, que convierte cada partida en una apuesta dentro de un match.

## What Changes

- Nuevo juego **Backgammon** para 2 jugadores, contra la IA y en red.
- **Tablero:**
  - 24 puntos, la barra y la casilla de salida;
  - 15 fichas por jugador en la posición clásica;
  - cada uno mueve en sentido contrario hacia su cuadrante de casa.
- **La salida:** cada jugador tira un dado. Empieza quien saca más y juega esos dos dados; si empatan, se vuelve a tirar.
- **Mover:**
  - en su turno, el jugador tira dos dados y mueve una ficha por cada dado;
  - con dobles, juega el número cuatro veces;
  - no puede caer en un punto con dos o más fichas rivales;
  - si cae sobre una ficha rival sola, la come y la manda a la barra;
  - con fichas en la barra, tiene que entrarlas antes de mover ninguna otra;
  - hay que usar todos los dados que se pueda; si solo se puede usar uno, el mayor que se pueda;
  - si no puede mover, pierde el turno.
- **Sacar fichas:** con las 15 en casa, se sacan con el dado exacto, o con uno mayor si no hay fichas en puntos más altos.
- **Valor de la partida:** gana quien saca antes todas sus fichas, y la partida vale, multiplicado por el cubo:
  - 1 punto (simple);
  - 2 si el rival no sacó ninguna (gammon);
  - 3 si además le queda alguna en la barra o en la casa del ganador (backgammon).
- **El cubo de doblar:**
  - antes de tirar, el jugador puede ofrecer doblar el valor de la partida;
  - el rival acepta, y se queda el cubo para redoblar, o rechaza y pierde lo que valía la partida.
- **El match:**
  - a 1, 3, 5 o 7 puntos (5 por defecto), con la regla Crawford: en la partida siguiente a que alguien se quede a un punto de ganar no se puede doblar;
  - entre partida y partida, la mesa enseña el resultado hasta «Siguiente partida».
- **Opciones:** los puntos del match, el cubo (activado por defecto), el nivel de la IA y el modo asistido.
- **IA del Backgammon:**
  - **Normal:** elige, de todas las formas de jugar sus dados, la posición que mejor valora (carrera, fichas solas expuestas, puntos hechos, bloqueos y casa).
  - **Difícil:** simula sus mejores candidatas unas jugadas por delante, empezando por cada tirada posible del rival, y elige la que más partidas gana.
  - **Cubo:** las dos deciden doblar, aceptar o rechazar con una estimación de sus posibilidades según la carrera y la posición, teniendo en cuenta el marcador del match.
- El servidor de salas admite el Backgammon como un juego más en red.
- **Cliente:**
  - un `TableroBackgammon` dibujado por la app, con los triángulos, la barra, la salida, los dados y el cubo;
  - **Mesa:**
    - tirar y doblar;
    - se toca una ficha y después su destino, dado a dado, y se puede deshacer dentro del turno antes de terminarlo;
    - el turno se envía entero al usar todos los dados;
    - los avisos;
    - el marcador del match;
  - el Backgammon en la familia «Tablero», con su miniatura;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - la regla Jacoby y los dobles automáticos;
  - los beavers;
  - otras variantes (Nackgammon, Plakoto, Tavla).

## Capabilities

### New Capabilities
- `juego-backgammon`: reglas del Backgammon:
  - tablero y salida;
  - mover y comer;
  - entrar desde la barra;
  - uso obligatorio de los dados;
  - sacar fichas;
  - valor de la partida;
  - el cubo;
  - el match y la regla Crawford;
  - vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Backgammon.
- `niveles-ia`: el Backgammon entra en los juegos con tres niveles, con la difícil simulando las tiradas del rival.
- `mesa-cliente`: el menú incluye el Backgammon con su mesa y su fin de partida.
- `menu-juegos`: el Backgammon entra en la familia «Tablero».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/backgammon.ts` e `ia/backgammon-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado (tiene marcador de match).
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `tablero/TableroBackgammon.svelte` y `mesas/MesaBackgammon.svelte`.
  - **Cambian:**
    - las miniaturas (`backgammon`) y el catálogo;
    - el registro y las opciones;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-damas`.
