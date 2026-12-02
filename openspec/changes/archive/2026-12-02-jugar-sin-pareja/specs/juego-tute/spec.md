## ADDED Requirements

### Requirement: Tute de tres jugadores
La configuración MUST admitir 3 jugadores, cada uno por su cuenta. Con 4 jugadores, el Tute sigue siendo en parejas.
- **Reparto:** se reparten 39 cartas, 13 a cada uno, sin mazo. La cuadragésima queda boca arriba en la mesa: es el pinte. Su palo es el triunfo, MUST ser visible para todos y no se juega.
- **Salida:** sale el jugador siguiente al repartidor.
- **Obligaciones:** sin mazo, siempre MUST seguirse el palo y montar, o fallar si no se tiene el palo. No hay compañero, así que la opción de no montar sobre él no se aplica.
- **Cantes y tute:** cada uno canta por su cuenta. Quien canta el tute gana la mano.
- **Resultado de la mano:** gana quien sume más puntos con sus bazas, sus cantes y, si le toca, el 10 de últimas. El pinte no es de nadie. Si dos o más empatan en lo más alto, la mano es empate.
- **Al mejor de N:** la partida termina cuando alguien gana las manos necesarias o se juegan las N. Gana quien haya ganado más manos. Si varios empatan en lo más alto, la partida es empate.

#### Scenario: Reparto de 3 jugadores
- **WHEN** empieza una mano de 3 jugadores
- **THEN** cada uno tiene 13 cartas, no hay mazo y el pinte está boca arriba en la mesa y define el triunfo

#### Scenario: El pinte no se juega
- **WHEN** termina una mano de 3 jugadores
- **THEN** se han jugado 13 bazas de 3 cartas y el pinte sigue en la mesa sin contar para nadie

#### Scenario: Ganar la mano entre tres
- **WHEN** termina una mano de 3 jugadores con 60, 40 y 30 puntos
- **THEN** gana la mano el jugador de 60
