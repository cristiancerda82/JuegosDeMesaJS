## ADDED Requirements

### Requirement: IA del Cerdo nivel básico
La IA básica del Cerdo MUST seguir tirando hasta llevar 20 puntos en el turno (15 con dos dados) y entonces plantarse. MUST plantarse antes si con los puntos del turno llega a la meta. En la última ronda, MUST seguir tirando hasta pasar al que va primero, y plantarse en cuanto le pase.

#### Scenario: Se planta con 20
- **WHEN** la IA lleva 21 puntos en el turno con un dado
- **THEN** se planta

#### Scenario: Llega a la meta
- **WHEN** la IA tiene 95 puntos a 100 y lleva 6 en el turno
- **THEN** se planta

#### Scenario: Persigue en la última ronda
- **WHEN** en la última ronda el primero tiene 103 y la IA tiene 80 y lleva 20 en el turno
- **THEN** sigue tirando

#### Scenario: Cerdo contra el azar
- **WHEN** la IA básica juega 200 partidas a 2 contra la IA aleatoria
- **THEN** gana claramente más de la mitad
