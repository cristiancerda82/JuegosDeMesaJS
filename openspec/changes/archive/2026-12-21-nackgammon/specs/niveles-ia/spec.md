## MODIFIED Requirements

### Requirement: Niveles del Backgammon
Los tres niveles del Backgammon MUST salir de valorar las posiciones a las que llevan sus dados, sin conocer los dados futuros, con la salida clásica y con la del Nackgammon:
- **Normal:** la IA básica, que elige la mejor posición tras su propia jugada.
- **Difícil:** MUST simular sus mejores jugadas candidatas unas cuantas jugadas por delante, empezando por cada una de las 36 tiradas posibles del rival y con los mismos dados para todas las candidatas, y elegir la que más partidas gana, sin pasar del tiempo de respuesta de 500 ms.
- **Fácil:** decide como la normal salvo en el 30 % de sus decisiones, en las que juega al azar, como en el resto de juegos.

La IA difícil MUST ganar claramente más partidas que la normal cuando se enfrentan, también en el Nackgammon.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas sueltas contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Difícil contra normal en el Nackgammon
- **WHEN** la IA difícil juega 200 partidas sueltas de Nackgammon contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la difícil
- **WHEN** la IA difícil decide desde cualquier posición de una partida, también con dobles
- **THEN** responde en menos de 500 ms
