## ADDED Requirements

### Requirement: Cirulla de tres jugadores
La configuración MUST admitir 3 jugadores, cada uno por su cuenta. Con 4 jugadores, la Cirulla sigue siendo en parejas. Con 3, cada jugador MUST ser un bando, con sus escobas, sus acuses y lo que recoge.
- **Reparto:** 4 cartas a la mesa y 3 a cada jugador, en 4 repartos por mano. La mesa inicial y los acuses siguen las mismas reglas.
- **Puntos:** el de cartas, el de oros y el de primiera MUST ser de quien tenga más que cada uno de los demás. Si dos o más empatan en lo más alto, ese punto no es para nadie. El settebello, la cirulla grande y la pequeña son de quien los tenga.
- **Partida:** quien se lleve los diez oros gana la partida. Si nadie lo hace, termina al cerrar una mano en la que alguien llega a la meta. Gana quien tenga más puntos, y si varios empatan en lo más alto, se juega otra mano.

#### Scenario: Reparto de 3 jugadores
- **WHEN** empieza una mano de 3 jugadores
- **THEN** hay 4 cartas en la mesa, cada jugador tiene 3 y quedan 27 en el mazo

#### Scenario: Los diez oros con tres jugadores
- **WHEN** en una partida de 3 jugadores uno se lleva los diez oros en una mano
- **THEN** la partida termina y gana ese jugador
