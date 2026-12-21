## MODIFIED Requirements

### Requirement: IA del Backgammon nivel básico
La IA básica del Backgammon MUST elegir, de todas las formas legales de jugar sus dados, la que deja la posición mejor valorada. La valoración MUST tener en cuenta:
- la carrera (los puntos que le faltan a cada uno para sacar todas sus fichas);
- las fichas solas que el rival puede comer;
- los puntos hechos, sobre todo en su casa, y los bloqueos de puntos seguidos;
- las fichas del rival en la barra.

Con el cubo, MUST doblar cuando su estimación de ganar la partida es alta, aceptar cuando no es demasiado baja y rechazar en otro caso, teniendo en cuenta el marcador del match. MUST jugar igual con la salida clásica y con la del Nackgammon.

#### Scenario: Come cuando conviene
- **WHEN** la IA puede comer una ficha rival y dejar sus fichas a salvo
- **THEN** la come

#### Scenario: Rechaza un doble perdido
- **WHEN** el rival dobla en una carrera en la que la IA está muy por detrás
- **THEN** la IA rechaza

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas

#### Scenario: Contra el azar en el Nackgammon
- **WHEN** la IA básica juega 200 partidas de Nackgammon contra la IA aleatoria
- **THEN** gana casi todas
