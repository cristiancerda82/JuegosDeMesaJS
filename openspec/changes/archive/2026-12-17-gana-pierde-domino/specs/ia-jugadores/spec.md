## ADDED Requirements

### Requirement: IA básica del Dominó en el Gana-pierde
En el Gana-pierde, la IA básica del Dominó MUST preferir al revés que en la clásica: soltar las fichas de menos puntos y guardarse los dobles y las pesadas, quedarse sin respuesta para los extremos que deja (así pasa y guarda sus puntos) y no ahogar al jugador siguiente (que así tendría que poner). Si no puede poner, MUST robar o pasar como en la clásica.

#### Scenario: Se guarda la pesada
- **WHEN** en Gana-pierde la IA puede poner el doble cinco o el 0-1 en el mismo extremo y nada más las distingue
- **THEN** pone el 0-1

#### Scenario: Gana-pierde contra el azar
- **WHEN** la IA básica juega 200 partidas de Gana-pierde a 3 contra dos IA aleatorias
- **THEN** gana claramente más de las que le corresponderían

#### Scenario: Las partidas de Gana-pierde terminan
- **WHEN** las IA juegan partidas de Gana-pierde a 3 y a 4, con cada modo de robo
- **THEN** todas las partidas terminan con solo jugadas legales
