## ADDED Requirements

### Requirement: IA del Póquer de dados nivel básico
La IA básica del Póquer de dados MUST guardar los dados que forman su jugada (el grupo más grande y, con doble pareja, las dos parejas; con cuatro de una escalera, esos cuatro) y volver a tirar los demás. MUST plantarse en estos casos:
- cuando no abre y su jugada ya gana a la mejor de la mesa;
- cuando abre y tiene full o algo mejor.

Si no abre y su jugada no gana a la mejor de la mesa, MUST seguir tirando mientras le queden tiradas.

#### Scenario: Guarda el trío
- **WHEN** la IA tiene K, K, K, 9 y J tras la primera tirada y no gana a la mesa
- **THEN** guarda los tres reyes y tira los otros dos

#### Scenario: Se planta si ya gana
- **WHEN** la IA no abre y su jugada ya gana a la mejor de la mesa
- **THEN** se planta

#### Scenario: Póquer de dados contra el azar
- **WHEN** la IA básica juega 200 partidas a 2 contra la IA aleatoria
- **THEN** gana claramente más de la mitad
