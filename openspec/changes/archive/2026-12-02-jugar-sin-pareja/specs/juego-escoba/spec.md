## ADDED Requirements

### Requirement: Escoba sin parejas
La configuración MUST admitir 3 jugadores, cada uno por su cuenta, y 4 jugadores en parejas o cada uno por su cuenta. Sin parejas, cada jugador MUST ser un bando: se le apuntan sus escobas y las cartas que recoge.
- **Reparto:** 4 cartas a la mesa y 3 a cada jugador. Hay 4 repartos con 3 jugadores y 3 repartos con 4.
- **Puntos:** los puntos de más cartas, más oros y más sietes MUST ser de quien tenga más que cada uno de los demás. Si dos o más empatan en lo más alto, ese punto no es para nadie.
- **Partida:** termina al cerrar una mano en la que alguien llega a la meta. Gana quien tenga más puntos. Si varios empatan en lo más alto, se reparte otra mano.

Una configuración sin la marca de parejas y con 4 jugadores MUST jugarse en parejas, como antes de este cambio.

#### Scenario: Reparto de 3 jugadores
- **WHEN** empieza una mano de 3 jugadores
- **THEN** hay 4 cartas en la mesa, cada jugador tiene 3 y quedan 27 en el mazo

#### Scenario: Cuatro sin parejas
- **WHEN** termina una mano de 4 jugadores sin parejas
- **THEN** el resultado tiene los puntos de cada uno de los 4 jugadores por separado

#### Scenario: Empate en oros entre dos de tres
- **WHEN** termina una mano de 3 jugadores y dos de ellos tienen 4 oros y el tercero 2
- **THEN** el punto de los oros no es para nadie

#### Scenario: Configuración antigua de 4
- **WHEN** se carga una partida de 4 jugadores guardada sin la marca de parejas
- **THEN** se juega en parejas, los asientos 0 y 2 contra 1 y 3
