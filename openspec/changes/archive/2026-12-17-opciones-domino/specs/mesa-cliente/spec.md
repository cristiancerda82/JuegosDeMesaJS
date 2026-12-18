## MODIFIED Requirements

### Requirement: Dominó en la suite
El menú MUST incluir el Dominó en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- las fichas: doble 6 (por defecto) o doble 9;
- los jugadores: 4 en parejas, o de 2 a 4 cada uno por su cuenta, y con doble 9 también 5 o 6. Si se vuelve al doble 6 con 5 o 6 elegidos, MUST quedar 4 en parejas;
- el modo de robo (robar hasta poder, robar una o sin robar), que solo se muestra cuando con esas fichas y esos jugadores hay pozo;
- la capicúa (desactivada por defecto);
- los puntos de la partida (50, 100 o 200).

El buscador MUST encontrar el Dominó también por «cubano» y por «capicúa». Como el resto de juegos con IA, MUST poder jugarse en red, con las mismas opciones.

#### Scenario: Empezar una partida de Dominó
- **WHEN** el jugador elige el Dominó y empieza con las opciones por defecto
- **THEN** se abre su mesa con sus 7 fichas, los tres rivales con 7 fichas cada uno y la línea vacía

#### Scenario: Dominó cubano de 6
- **WHEN** el jugador elige doble 9 y 6 jugadores y empieza
- **THEN** se abre la mesa con sus 9 fichas, cinco rivales con 9 fichas cada uno y 1 ficha en el pozo

#### Scenario: El robo solo con pozo
- **WHEN** el jugador elige 4 en parejas con doble 6
- **THEN** las opciones no muestran el modo de robo, y lo muestran al elegir doble 9

### Requirement: Mesa del Dominó
La mesa del Dominó MUST mostrar:
- la línea de fichas, que se dobla en filas cuando no cabe en una, con los dobles atravesados, y con las fichas de 7, 8 y 9 puntos con sus puntos;
- las fichas del jugador, con las que puede poner marcadas cuando le toca;
- cuántas fichas tiene cada rival, hasta cinco rivales, y, si hay pozo, cuántas quedan;
- a quién le toca, lo último que hizo cada rival y el marcador.

Tocar una ficha jugable MUST ponerla; si casa con los dos extremos y son distintos, la mesa MUST marcar los dos extremos para que el jugador elija. Un botón MUST robar del pozo o pasar cuando es la única jugada. Con «robar una», si la ficha robada casa, la mesa MUST marcarla como la única que se puede poner.

Al terminar cada mano, un resumen MUST mostrar:
- quién gana y si fue dominó o cierre;
- los puntos, con el aviso «capicúa» cuando valió doble;
- las fichas que le quedaban a cada uno;
- el marcador.

La pantalla de fin MUST mostrar los puntos de cada bando.

#### Scenario: Poner una ficha
- **WHEN** le toca al jugador y toca una ficha marcada que solo casa por un lado
- **THEN** la ficha pasa a la línea y le toca al siguiente

#### Scenario: Elegir el extremo en la mesa
- **WHEN** el jugador toca una ficha que casa con los dos extremos
- **THEN** los dos extremos se marcan y, al tocar uno, la ficha se pone en ese lado

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con el ganador, el motivo, los puntos y las fichas que le quedaban a cada uno

#### Scenario: Resumen con capicúa
- **WHEN** termina con capicúa una mano con la opción activada
- **THEN** el resumen avisa de la capicúa y muestra los puntos dobles
