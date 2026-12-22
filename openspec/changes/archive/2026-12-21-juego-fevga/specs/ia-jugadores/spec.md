## ADDED Requirements

### Requirement: IA del Fevga nivel básico
La IA básica del Fevga MUST elegir, de todas las formas legales de jugar sus dados, la que deja la posición mejor valorada. La valoración MUST tener en cuenta:
- la carrera (los puntos que le faltan a cada uno para sacar todas sus fichas);
- los puntos propios que cierran el camino del rival, más cuanto más seguidos estén y más fichas del rival tengan detrás;
- la libertad de sus fichas: los puntos del rival que tiene delante y las fichas que le quedan en el punto 24.

#### Scenario: Cierra el camino del rival
- **WHEN** la IA puede ocupar con sus dados un punto libre justo delante de las fichas del rival, o mover sin cerrar nada, con la misma carrera
- **THEN** ocupa ese punto

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas
