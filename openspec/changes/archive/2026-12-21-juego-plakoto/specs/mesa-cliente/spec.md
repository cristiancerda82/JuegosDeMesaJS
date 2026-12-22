## ADDED Requirements

### Requirement: Plakoto en la suite
El menú MUST incluir el Plakoto en la familia «Tablero», y el buscador MUST encontrarlo también por «Tavli» y «Πλακωτό». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los puntos del match (1, 3, 5 o 7).

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Plakoto
- **WHEN** el jugador elige el Plakoto con las opciones por defecto y empieza
- **THEN** se abre su mesa con las 15 fichas de cada uno en su punto 24, el marcador del match a 5 y los dados de la salida

#### Scenario: Buscar por Tavli
- **WHEN** el jugador escribe «Tavli» en el buscador del menú
- **THEN** aparece el Plakoto

### Requirement: Mesa del Plakoto
La mesa del Plakoto MUST mostrar el tablero desde el lado del jugador con las fichas sacadas, las fichas atrapadas (debajo de la que las atrapa y distinguibles de las libres), la madre de cada uno mientras sigue sola en su punto 24, los dados con los ya usados marcados y el marcador del match.

#### Scenario: Atrapar en la mesa
- **WHEN** el jugador mueve una ficha a un punto con una sola ficha del rival
- **THEN** la ficha del rival se ve atrapada debajo de la suya

### Requirement: Turno en la mesa del Plakoto
Cuando le toca, el jugador MUST tirar con un botón y mover tocando una ficha libre marcada y uno de sus destinos (un punto o la salida), un dado por movimiento, con «Deshacer» hasta completar el turno, que se envía al completar una forma legal. Si no puede mover, un aviso MUST decirlo. Los movimientos del rival MUST verse resaltados, con un aviso cuando atrapa o suelta una ficha.

#### Scenario: Ficha atrapada sin jugadas
- **WHEN** el jugador tiene una ficha atrapada y le toca mover
- **THEN** esa ficha no se marca como ficha que puede moverse

### Requirement: Fin de partida en la mesa del Plakoto
Al acabar cada partida del match, la mesa MUST enseñar quién la ganó, cuántos puntos vale (simple, doble o la madre) y el marcador, hasta que el jugador pulse «Siguiente partida». La pantalla de fin MUST mostrar los puntos del match de cada uno y quién gana.

#### Scenario: Partida ganada por la madre
- **WHEN** el rival atrapa la madre del jugador
- **THEN** la mesa enseña que el rival gana la partida por la madre y suma 2 puntos
