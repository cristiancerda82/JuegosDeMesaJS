## ADDED Requirements

### Requirement: Matador en la suite
El menú MUST incluir el Matador en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido, las fichas (doble 6 o doble 9), los jugadores (de 2 a 4, o hasta 6 con doble 9) y los puntos de la partida (50, 100 o 200). Al cambiar de fichas, los puntos MUST pasar a los suyos por defecto. El buscador MUST encontrarlo también por «todo sietes». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Matador
- **WHEN** el jugador elige el Matador y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 7 fichas, un rival con 7 y 14 fichas en el pozo

#### Scenario: Matador con doble 9
- **WHEN** el jugador elige doble 9 en las opciones del Matador
- **THEN** puede elegir hasta 6 jugadores y los puntos pasan a 200

### Requirement: Mesa del Matador
La mesa del Matador MUST mostrar la línea como la del Dominó, con las matadoras atravesadas y los dobles en línea, las fichas del jugador con las que puede poner marcadas, cuántas fichas tiene cada rival y el pozo, a quién le toca, lo último que hizo cada rival y el marcador. Al terminar cada mano, MUST salir un resumen como el del Dominó.

#### Scenario: Resumen de la mano del Matador
- **WHEN** termina una mano de Matador
- **THEN** sale el resumen con el ganador, el motivo, los puntos y las fichas que le quedaban a cada uno

### Requirement: Jugadas en la mesa del Matador
Tocar una ficha jugable MUST ponerla. Si hay varias formas de ponerla, la mesa MUST ofrecer cada una: junto a qué extremo y, con una matadora, qué número queda abierto. Un botón MUST robar mientras se pueda, y otro pasar cuando es la única jugada.

#### Scenario: Poner una matadora
- **WHEN** le toca al jugador y toca el 5-2 con los extremos en 3 y 6
- **THEN** la mesa le ofrece ponerlo junto al 3 o junto al 6 dejando abierto el 5 o el 2, y al elegir una, la ficha queda atravesada con ese número como extremo

#### Scenario: Robar pudiendo poner
- **WHEN** le toca al jugador, tiene ficha que poner y quedan más de dos fichas en el pozo
- **THEN** ve marcadas sus fichas y también el botón de robar
