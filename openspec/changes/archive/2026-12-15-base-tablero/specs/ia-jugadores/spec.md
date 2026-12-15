## ADDED Requirements

### Requirement: IA del 4 en raya nivel básico
La IA básica del 4 en raya MUST elegir su columna buscando unas pocas jugadas por delante, con una valoración de la posición que premia las líneas de dos y tres fichas propias con hueco para completarse y castiga las del rival, y que prefiere las columnas centrales. Con varias columnas igual de buenas, MUST desempatar con su propio azar.

#### Scenario: Gana en el acto
- **WHEN** la IA tiene tres fichas en línea y la cuarta casilla es jugable
- **THEN** juega en esa columna

#### Scenario: Prefiere el centro
- **WHEN** la IA empieza una ronda con el tablero vacío
- **THEN** juega en la columna central

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 rondas contra la IA aleatoria, alternando quién empieza
- **THEN** gana casi todas
