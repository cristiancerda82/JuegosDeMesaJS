## ADDED Requirements

### Requirement: IA del Reversi nivel básico
La IA básica del Reversi MUST elegir su casilla buscando unas pocas jugadas por delante, con una valoración de la posición que:
- premia las esquinas y los bordes estables;
- castiga las casillas junto a una esquina libre;
- premia tener más jugadas posibles que el rival;
- al final de la partida, cuenta las fichas.

Si no tiene jugada, MUST pasar.

#### Scenario: Toma la esquina
- **WHEN** la IA puede poner en una esquina
- **THEN** la pone, salvo que otra jugada gane la partida

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas
