## ADDED Requirements

### Requirement: Dominó en la suite
El menú MUST incluir el Dominó en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los jugadores (4 en parejas, o 2, 3 o 4 cada uno por su cuenta);
- los puntos de la partida (50, 100 o 200).

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Dominó
- **WHEN** el jugador elige el Dominó y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 7 fichas, los tres rivales con 7 fichas cada uno y la línea vacía

### Requirement: Mesa del Dominó
La mesa del Dominó MUST mostrar:
- la línea de fichas, que se dobla en filas cuando no cabe en una, con los dobles atravesados;
- las fichas del jugador, con las que puede poner marcadas cuando le toca;
- cuántas fichas tiene cada rival y, si hay pozo, cuántas quedan;
- a quién le toca, lo último que hizo cada rival y el marcador.

Tocar una ficha jugable MUST ponerla; si casa con los dos extremos y son distintos, la mesa MUST marcar los dos extremos para que el jugador elija. Un botón MUST robar del pozo o pasar cuando es la única jugada.

Al terminar cada mano, un resumen MUST mostrar quién gana, si fue dominó o cierre, los puntos, las fichas que le quedaban a cada uno y el marcador. La pantalla de fin MUST mostrar los puntos de cada bando.

#### Scenario: Poner una ficha
- **WHEN** le toca al jugador y toca una ficha marcada que solo casa por un lado
- **THEN** la ficha pasa a la línea y le toca al siguiente

#### Scenario: Elegir el extremo en la mesa
- **WHEN** el jugador toca una ficha que casa con los dos extremos
- **THEN** los dos extremos se marcan y, al tocar uno, la ficha se pone en ese lado

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con el ganador, el motivo, los puntos y las fichas que le quedaban a cada uno
