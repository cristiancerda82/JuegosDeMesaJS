## ADDED Requirements

### Requirement: IA del Giley nivel básico
La IA básica del Giley MUST jugar con sus cartas y los consejos de los libros:
- **Primer envite (2 cartas):** envida con dos cartas del mismo palo, reenvida con el As y otra del mismo palo, acepta con dos del mismo palo o con un As, y si no, pasa o no quiere.
- **Segundo envite (4 cartas):** juega según sus puntos y cuántas cartas tiene de su mejor palo: envida o acepta con tres o más del mismo palo, o con dos del mismo palo y un As; si no, pasa o no quiere.
- **Descarte:** se queda con las cartas de su mejor palo y se descarta del resto; si su mejor palo tiene una sola carta, se queda solo con su As o, si no lo tiene, con su carta más alta.
- **Envite final:** envida o reenvida con 37 o más, acepta con 30 o más y, si no, pasa o no quiere.

#### Scenario: Envida con dos del mismo palo
- **WHEN** en el primer envite nadie ha envidado y la IA tiene el Rey y el Siete de oros
- **THEN** la IA envida

#### Scenario: Se descarta de lo que no es de su palo
- **WHEN** la IA tiene el As, el Rey y el Tres de espadas y el Dos de copas
- **THEN** se descarta del Dos de copas

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas de 4 jugadores contra jugadores que eligen acciones legales al azar
- **THEN** gana claramente más de las que le corresponderían si todos fueran iguales
