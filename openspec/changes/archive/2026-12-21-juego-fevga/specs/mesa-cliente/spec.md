## ADDED Requirements

### Requirement: Fevga en la suite
El menú MUST incluir el Fevga en la familia «Tablero», y el buscador MUST encontrarlo también por «Tavli» y «Φεύγα». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los puntos del match (1, 3, 5 o 7).

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Fevga
- **WHEN** el jugador elige el Fevga con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 15 fichas en su punto 24, las del rival en su punto 12, el marcador del match a 5 y los dados de la salida

#### Scenario: Buscar el Fevga
- **WHEN** el jugador escribe «Fevga» en el buscador del menú
- **THEN** aparece el Fevga

### Requirement: Mesa del Fevga
La mesa del Fevga MUST mostrar el tablero desde el lado del jugador con las fichas sacadas, los dados con los ya usados marcados y el marcador del match.

#### Scenario: Las fichas del rival en la mesa
- **WHEN** empieza una partida
- **THEN** la mesa muestra las 15 fichas del rival en el punto 12 del jugador

### Requirement: Turno en la mesa del Fevga
Cuando le toca, el jugador MUST tirar con un botón y mover tocando una ficha marcada y uno de sus destinos (un punto o la salida), un dado por movimiento, con «Deshacer» hasta completar el turno, que se envía al completar una forma legal. Solo MUST marcarse las fichas y los destinos que permiten la regla de la primera ficha y la de las barreras. Si no puede mover, un aviso MUST decirlo. Los movimientos del rival MUST verse resaltados.

#### Scenario: La primera ficha en la mesa
- **WHEN** al jugador le toca mover y solo tiene una ficha fuera de su punto 24, sin llegar a su punto 12
- **THEN** solo esa ficha se marca como ficha que puede moverse

### Requirement: Fin de partida en la mesa del Fevga
Al acabar cada partida del match, la mesa MUST enseñar quién la ganó, cuántos puntos vale (simple o doble) y el marcador, hasta que el jugador pulse «Siguiente partida». La pantalla de fin MUST mostrar los puntos del match de cada uno y quién gana.

#### Scenario: Partida doble
- **WHEN** el jugador saca su última ficha y el rival no ha sacado ninguna
- **THEN** la mesa enseña que el jugador gana la partida doble y suma 2 puntos
