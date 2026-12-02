## ADDED Requirements

### Requirement: Scopa de tres jugadores
La configuración MUST admitir 3 jugadores, cada uno por su cuenta. Con 4 jugadores, la Scopa sigue siendo en parejas (Scopone). Con 3, cada jugador MUST ser un bando.
- **Reparto:** 4 cartas a la mesa y 3 a cada jugador, en 4 repartos por mano.
- **Puntos:** el de cartas, el de oros y el de primiera MUST ser de quien tenga más que cada uno de los demás. Si dos o más empatan en lo más alto, ese punto no es para nadie. El settebello y las scope se apuntan igual que con 2.
- **Partida:** termina al cerrar una mano en la que alguien llega a la meta. Gana quien tenga más puntos. Si varios empatan en lo más alto, se juega otra mano.

#### Scenario: Reparto de 3 jugadores
- **WHEN** empieza una mano de 3 jugadores
- **THEN** hay 4 cartas en la mesa, cada jugador tiene 3 y quedan 27 en el mazo

#### Scenario: Cartas con tres jugadores
- **WHEN** termina una mano de 3 jugadores con 16, 14 y 10 cartas recogidas
- **THEN** el punto de las cartas es para el que tiene 16

#### Scenario: Empate en primiera
- **WHEN** dos de los tres jugadores tienen la misma primiera, mayor que la del tercero
- **THEN** el punto de la primiera no es para nadie
