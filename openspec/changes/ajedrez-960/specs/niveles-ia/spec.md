## MODIFIED Requirements

### Requirement: Niveles por búsqueda en los juegos de tablero
En los juegos de tablero con toda la información a la vista (el 4 en raya, el Reversi, el Molino, las Damas y el Ajedrez, clásico y 960), los tres niveles MUST salir de una búsqueda de las jugadas posibles hasta cierta profundidad, en lugar de la simulación con cartas reconstruidas:
- **Normal:** la IA básica del juego, que busca a poca profundidad.
- **Difícil:** MUST buscar más hondo que la normal, sin pasar del tiempo de respuesta de 500 ms.
- **Fácil:** decide como la normal salvo en el 30 % de sus decisiones, en las que juega al azar, como en el resto de juegos.

Cuando una jugada gana en el acto, cualquier nivel salvo el fácil en sus errores MUST elegirla. Cuando el rival puede ganar en su próxima jugada y hay una jugada que lo impide, la normal y la difícil MUST impedirlo.

En cada juego de tablero, la IA difícil MUST ganar claramente más partidas que la normal cuando se enfrentan. En el Ajedrez MUST ganarlas también en el 960.

#### Scenario: Gana cuando puede
- **WHEN** la IA normal o la difícil tiene una jugada que gana la ronda
- **THEN** la elige

#### Scenario: Bloquea la amenaza
- **WHEN** en el 4 en raya el rival tiene tres en línea con la cuarta casilla jugable y la IA normal puede ocuparla
- **THEN** la IA la ocupa, salvo que tenga una jugada que gane en el acto

#### Scenario: Difícil contra normal
- **WHEN** en cada juego de tablero la IA difícil juega 200 partidas contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Difícil contra normal en el 960
- **WHEN** la IA difícil juega 200 partidas 960 contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la búsqueda
- **WHEN** la IA difícil decide desde cualquier posición de una partida
- **THEN** responde en menos de 500 ms
