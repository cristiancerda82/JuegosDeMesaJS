## ADDED Requirements

### Requirement: IA del Tute gana-pierde con las reglas del cabrón
Con las reglas del cabrón, la IA básica del Tute gana-pierde MUST:
- **Sin ninguna baza, a por el mínimo:** al responder, si puede ganar la baza y lo que hay en la mesa más su carta no pasa de 10 tantos (o le quedan 5 cartas o menos), ganarla con la carta más alta; si es la última en jugar, ganarla siempre que pueda; al salir con 5 cartas o menos, salir con la más fuerte; y cuando no puede ganar, descartarse de las cartas más flojas y guardar las fuertes.
- **A por el máximo, con 85 tantos o más:** salir con una carta baja y, obligada a ganar la baza, ganarla con la carta que menos tantos añade.
- **Con 3 jugadores:** una vez empezada la mano, ir siempre a por el mínimo.

Con 3 o 4 jugadores, MUST cumplir las garantías de siempre y llevarse menos penalizaciones que los jugadores al azar.

#### Scenario: Asegurar una baza
- **WHEN** con las reglas del cabrón la IA va a por el mínimo, no ha ganado ninguna baza y puede ganar la baza en curso, que no tiene tantos
- **THEN** la gana con la carta más alta

#### Scenario: Salir fuerte con pocas cartas
- **WHEN** con las reglas del cabrón la IA va a por el mínimo, no ha ganado ninguna baza, sale y le quedan 3 cartas
- **THEN** sale con la más fuerte

#### Scenario: Cerca de 100 con 4
- **WHEN** en el cabrón de 4 la IA va a por el máximo con 90 tantos y sale
- **THEN** sale con una carta baja

#### Scenario: Contra el azar
- **WHEN** en el cabrón de 3 o de 4 la IA juega muchas partidas contra jugadores al azar
- **THEN** se lleva menos penalizaciones que cada uno de ellos, de media

#### Scenario: Partidas de 4
- **WHEN** se juegan partidas del cabrón de 4 entre IAs con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal
