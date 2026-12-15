## ADDED Requirements

### Requirement: Reversi en la suite
El menú MUST incluir el Reversi en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y quién lleva las negras (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Reversi
- **WHEN** el jugador elige el Reversi, se queda con las negras y empieza
- **THEN** se abre su mesa con las cuatro fichas centrales y sus cuatro casillas jugables marcadas

### Requirement: Mesa del Reversi
La mesa del Reversi MUST mostrar el tablero de 8 × 8 con casillas cuadradas sobre tapete, las fichas negras y blancas, las casillas donde el jugador puede poner (solo cuando le toca), la última ficha puesta y el recuento de fichas de cada uno junto a su nombre. Tocar una casilla marcada MUST poner la ficha y voltear las encerradas con una animación. Cuando el jugador tiene que pasar, un botón «Pasar» MUST ser su única jugada; cuando pasa el rival, un aviso MUST decirlo.

La pantalla de fin MUST mostrar las fichas de cada uno y quién gana.

#### Scenario: Poner y voltear
- **WHEN** le toca al jugador y toca una casilla marcada
- **THEN** su ficha aparece en ella, las fichas encerradas giran a su color y el recuento cambia

#### Scenario: Pasar
- **WHEN** el jugador no tiene ninguna casilla jugable
- **THEN** no hay casillas marcadas y el botón «Pasar» pasa el turno
