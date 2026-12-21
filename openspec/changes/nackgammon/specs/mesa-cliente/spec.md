## MODIFIED Requirements

### Requirement: Backgammon en la suite
El menú MUST incluir el Backgammon en la familia «Tablero», y el buscador MUST encontrarlo también por «Nackgammon». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- la salida: Clásica (por defecto) o Nackgammon;
- los puntos del match (1, 3, 5 o 7);
- si se juega con el cubo de doblar.

Como el resto de juegos con IA, MUST poder jugarse en red, también el Nackgammon.

#### Scenario: Empezar una partida de Backgammon
- **WHEN** el jugador elige el Backgammon con las opciones por defecto y empieza
- **THEN** se abre su mesa con las fichas en la posición inicial, el marcador del match a 5 y los dados de la salida

#### Scenario: Empezar un Nackgammon
- **WHEN** el jugador elige la salida Nackgammon y empieza
- **THEN** la mesa muestra «Nackgammon» y tiene 2 fichas suyas en su punto 24 y 2 en el 23

#### Scenario: Buscar el Nackgammon
- **WHEN** el jugador escribe «nackgammon» en el buscador
- **THEN** aparece el Backgammon

### Requirement: Mesa del Backgammon
La mesa del Backgammon MUST mostrar:
- el tablero con sus 24 puntos, desde el lado del jugador, la barra y las fichas sacadas de cada uno;
- con la salida del Nackgammon, su nombre;
- los dados tirados, marcando los ya usados en el turno;
- el cubo con su valor y su dueño;
- el marcador del match.

Cuando le toca tirar, el jugador MUST poder tirar y, si puede, doblar; si no puede doblar, los dados se tiran solos. Cuando el rival dobla, MUST poder aceptar o rechazar. Para mover, MUST tocar una ficha que pueda moverse y después uno de los destinos marcados (un punto o la salida); cada movimiento usa un dado, y el jugador MUST poder deshacer los movimientos de su turno antes de terminarlo. El turno MUST enviarse al completar una forma legal de jugar los dados. Si no puede mover, un aviso MUST decirlo antes de pasar el turno. Los movimientos del rival MUST verse resaltados.

Al acabar cada partida del match, la mesa MUST enseñar quién la ganó, cuántos puntos vale (simple, gammon o backgammon, por el cubo) y el marcador, hasta que el jugador pulse «Siguiente partida». La pantalla de fin MUST mostrar los puntos del match de cada uno y quién gana.

#### Scenario: Mover una ficha
- **WHEN** el jugador ha tirado un 6 y un 1, toca una ficha marcada y después el destino marcado del 6
- **THEN** la ficha avanza seis puntos y solo queda por jugar el 1

#### Scenario: Deshacer en el turno
- **WHEN** el jugador ha movido una ficha con el primer dado y pulsa «Deshacer»
- **THEN** la ficha vuelve a su punto y los dos dados quedan por jugar

#### Scenario: Doblar
- **WHEN** le toca tirar al jugador con el cubo en el centro y pulsa «Doblar»
- **THEN** el rival decide si acepta o rechaza

#### Scenario: Nackgammon en red
- **WHEN** el anfitrión crea una sala de Backgammon con la salida del Nackgammon y empieza la partida
- **THEN** los dos jugadores ven «Nackgammon» y la misma posición inicial
