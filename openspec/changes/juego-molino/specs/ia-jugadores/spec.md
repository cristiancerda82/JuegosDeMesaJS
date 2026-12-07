## ADDED Requirements

### Requirement: IA del Molino nivel básico
La IA básica del Molino MUST elegir su jugada buscando unas pocas jugadas por delante, con una valoración que premia tener más fichas, molinos y molinos a falta de una ficha con el punto libre, y tener más movimientos que el rival. Al quitar, MUST preferir las fichas del rival que le cierran un molino o que están a punto de formarlo.

#### Scenario: Cierra el molino
- **WHEN** la IA puede formar un molino con su jugada
- **THEN** lo forma, salvo que otra jugada sea claramente mejor

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas
