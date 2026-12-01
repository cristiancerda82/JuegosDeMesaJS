## ADDED Requirements

### Requirement: Crapette en la suite
El menú MUST incluir el Crapette junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA y el modo asistido. Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Crapette
- **WHEN** el jugador elige el Crapette y empieza
- **THEN** se abre su mesa con las dos crapettes, los dos mazos, las ocho casillas con una carta y las ocho bases vacías

### Requirement: Mesa del Crapette
La mesa del Crapette MUST mostrar:
- arriba, la crapette, el mazo y el pozo del rival;
- en el centro, las ocho casillas con sus cartas y las ocho bases;
- abajo, la crapette, el mazo, la carta vuelta y el pozo del jugador;
- a quién le toca y lo último que hizo el rival.

El jugador MUST poder elegir una carta que puede mover (la de arriba de su crapette, la de una casilla o la vuelta) y después su destino, que la mesa MUST marcar. Tocar el mazo MUST volver una carta, y un botón MUST dejar la vuelta en el pozo.

La pantalla de fin MUST mostrar cuántas cartas le quedan a cada jugador y quién gana.

#### Scenario: Mover una carta
- **WHEN** el jugador toca la carta de arriba de su crapette y después una casilla marcada
- **THEN** la carta pasa a esa casilla

#### Scenario: Volver y dejar en el pozo
- **WHEN** el jugador toca su mazo y después «Al pozo»
- **THEN** la carta vuelta queda en su pozo y el turno pasa al rival
