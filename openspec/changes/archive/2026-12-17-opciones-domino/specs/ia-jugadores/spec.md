## MODIFIED Requirements

### Requirement: IA del Dominó nivel básico
La IA básica del Dominó MUST elegir entre sus jugadas con estas preferencias:
- soltar los dobles y las fichas de más puntos;
- quedarse con fichas de números variados, para tener respuesta en los turnos siguientes;
- dejar en los extremos números que el jugador siguiente (si es rival) no tiene;
- en parejas, no dejar números que su compañero no tiene.

Si no puede poner, MUST robar o pasar. Con «robar una», si la ficha robada casa, MUST ponerla. Las mismas preferencias MUST valer con doble 9 y con cualquier número de jugadores, de 2 a 6.

#### Scenario: Suelta el doble
- **WHEN** la IA puede poner el doble cinco o el 0-1 en el mismo extremo y nada más las distingue
- **THEN** pone el doble cinco

#### Scenario: Ahoga al rival
- **WHEN** la IA puede dejar en un extremo un 4 o un 6, y se sabe que el rival siguiente no tiene cuatros
- **THEN** deja el 4

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana claramente más de las que le corresponderían

#### Scenario: Dominó cubano contra el azar
- **WHEN** la IA básica juega con doble 9 contra cinco IA aleatorias, y con doble 9 a 2 contra una
- **THEN** gana claramente más de las que le corresponderían

#### Scenario: Todas las opciones terminan
- **WHEN** las IA juegan partidas con cada modo de robo, con y sin capicúa, con doble 6 y doble 9 y de 2 a 6 jugadores
- **THEN** todas las partidas terminan con solo jugadas legales
