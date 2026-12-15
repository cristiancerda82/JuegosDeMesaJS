## ADDED Requirements

### Requirement: IA del Póker chino nivel básico
La IA básica del Póker chino MUST recorrer todas las formas de repartir sus 13 cartas en las tres filas sin hacer falta. Elige la que más suma la probabilidad estimada de ganar cada fila, sacada de una tabla con la jugada de la fila y su carta más alta. Si tiene un natural, coloca las filas que lo forman.

Coloca las cartas de esa colocación una a una y confirma cuando están todas. Su decisión MUST tardar menos de 250 ms, también la primera de cada mano.

#### Scenario: Nunca hace falta
- **WHEN** la IA básica coloca las filas en 100 manos al azar
- **THEN** ninguna de sus colocaciones hace falta

#### Scenario: Lo fuerte abajo
- **WHEN** la IA tiene un póker de reyes y nada más que valga
- **THEN** pone el póker en la fila de abajo

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas de 4 jugadores contra jugadores que colocan sus cartas al azar
- **THEN** gana claramente más de las que le corresponderían si todos fueran iguales
