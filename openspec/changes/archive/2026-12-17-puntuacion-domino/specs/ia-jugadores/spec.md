## MODIFIED Requirements

### Requirement: IA del Dominó nivel básico
La IA básica del Dominó MUST elegir entre sus jugadas con estas preferencias:
- soltar los dobles y las fichas de más puntos;
- quedarse con fichas de números variados, para tener respuesta en los turnos siguientes;
- dejar en los extremos números que el jugador siguiente (si es rival) no tiene;
- en parejas, no dejar números que su compañero no tiene;
- con Siempre cinco, Treses y cincos o Bergen, hacer los puntos que pueda con la jugada, por delante de las demás preferencias.

Si no puede poner, MUST robar o pasar. Con «robar una», si la ficha robada casa, MUST ponerla. Las mismas preferencias MUST valer con doble 9 y con cualquier número de jugadores, de 2 a 6.

#### Scenario: Suelta el doble
- **WHEN** la IA puede poner el doble cinco o el 0-1 en el mismo extremo y nada más las distingue
- **THEN** pone el doble cinco

#### Scenario: Ahoga al rival
- **WHEN** la IA puede dejar en un extremo un 4 o un 6, y se sabe que el rival siguiente no tiene cuatros
- **THEN** deja el 4

#### Scenario: Hace los puntos
- **WHEN** en Siempre cinco la IA puede poner una ficha que deja los extremos en 10 u otra más pesada que no puntúa
- **THEN** pone la que hace 10

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana claramente más de las que le corresponderían

#### Scenario: Dominó cubano contra el azar
- **WHEN** la IA básica juega con doble 9 contra cinco IA aleatorias, y con doble 9 a 2 contra una
- **THEN** gana claramente más de las que le corresponderían

#### Scenario: Puntuaciones contra el azar
- **WHEN** la IA básica juega a 2 contra la IA aleatoria en Siempre cinco, en Treses y cincos y en Bergen
- **THEN** en cada una gana claramente más de las que le corresponderían

#### Scenario: Todas las opciones terminan
- **WHEN** las IA juegan partidas con cada puntuación, con cada modo de robo, con y sin capicúa en la clásica, con doble 6 y doble 9 y de 2 a 6 jugadores
- **THEN** todas las partidas terminan con solo jugadas legales
