## ADDED Requirements

### Requirement: Pishti sin parejas
La configuración MUST admitir 3 jugadores, cada uno por su cuenta, y 4 jugadores en parejas o cada uno por su cuenta. Sin parejas, cada jugador MUST ser un bando, con sus pishtis y lo que se lleva.
- **Reparto:** 4 cartas al montón y 4 a cada jugador. Hay 4 repartos con 3 jugadores y 3 repartos con 4.
- **Puntos:** los 3 puntos de las cartas MUST ser de quien tenga más que cada uno de los demás. Si dos o más empatan en lo más alto, no son para nadie.
- **Partida:** termina al cerrar una mano en la que alguien llega a la meta. Gana quien tenga más puntos, y si varios empatan en lo más alto, se juega otra mano.

Una configuración sin la marca de parejas y con 4 jugadores MUST jugarse en parejas, como antes de este cambio.

#### Scenario: Reparto de 3 jugadores
- **WHEN** empieza la primera mano de 3 jugadores
- **THEN** hay 4 cartas en el montón, cada jugador tiene 4 y quedan 36 en el mazo

#### Scenario: Cartas empatadas
- **WHEN** termina una mano de 4 jugadores sin parejas y dos de ellos tienen 16 cartas, más que los otros dos
- **THEN** los 3 puntos de las cartas no son para nadie
