## ADDED Requirements

### Requirement: Brisca de tres jugadores
La configuración MUST admitir 3 jugadores, cada uno por su cuenta. Con 4 jugadores, la Brisca sigue siendo en parejas.
- **Baraja:** antes de barajar se MUST retirar el 2 de oros, y se juega con 39 cartas.
- **Reparto:** cada uno recibe 3 cartas. La siguiente es la muestra, y el mazo queda con 29 cartas además de ella. Se roba como con 2, de uno en uno en el orden de la mesa.
- **Resultado de la mano:** gana quien sume más puntos. Si dos o más empatan en lo más alto, la mano es empate.
- **Al mejor de N:** la partida termina cuando alguien gana las manos necesarias o se juegan las N. Gana quien haya ganado más manos. Si varios empatan en lo más alto, la partida es empate.
- **Señas:** con 3 jugadores no hay señas.

#### Scenario: Reparto de 3 jugadores
- **WHEN** empieza una mano de 3 jugadores
- **THEN** el 2 de oros no está en el juego, cada uno tiene 3 cartas y el mazo tiene 29 además de la muestra

#### Scenario: Ganar la mano entre tres
- **WHEN** termina una mano de 3 jugadores con 50, 40 y 30 puntos
- **THEN** gana la mano el jugador de 50
