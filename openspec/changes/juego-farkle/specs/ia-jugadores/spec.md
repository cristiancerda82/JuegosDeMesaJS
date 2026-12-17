## ADDED Requirements

### Requirement: IA del Farkle nivel básico
La IA básica del Farkle MUST apartar todos los dados que puntúan, con la combinación que más vale. MUST plantarse cuando sus puntos del turno llegan a lo que pide según los dados que le quedan (300 con 1 o 2, 500 con 3, 1.000 con 4 y 2.000 con 5), o cuando llega a la meta, siempre que pueda plantarse por la entrada. Con los seis dados de nuevo, MUST seguir tirando salvo que llegue a la meta.

#### Scenario: Aparta todo lo que puntúa
- **WHEN** la IA saca 1, 5, 2, 2, 2 y 6
- **THEN** aparta el 1, el 5 y los tres doses

#### Scenario: Se planta con pocos dados
- **WHEN** la IA, ya entrada, lleva 350 puntos en el turno y le quedarían 2 dados
- **THEN** se planta

#### Scenario: Farkle contra el azar
- **WHEN** la IA básica juega 200 partidas a 2 contra la IA aleatoria
- **THEN** gana claramente más de la mitad
