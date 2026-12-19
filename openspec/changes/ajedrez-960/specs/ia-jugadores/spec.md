## MODIFIED Requirements

### Requirement: IA del Ajedrez nivel básico
La IA básica del Ajedrez MUST elegir su jugada con una búsqueda de unas pocas jugadas por delante, terminada con una búsqueda de las capturas hasta que la posición quede tranquila. Su valoración MUST tener en cuenta:
- el material: peón 1, caballo y alfil 3, torre 5 y dama 9;
- la posición de cada pieza;
- la seguridad del rey;
- la estructura de los peones.

Entre las jugadas, MUST probar primero las capturas de piezas valiosas con piezas baratas. Cuando le ofrecen tablas, MUST aceptarlas solo si va claramente peor. Nunca ofrece tablas ni se rinde. MUST jugar igual el clásico y el 960, con el enroque de cada variante en su búsqueda.

#### Scenario: No deja piezas colgadas
- **WHEN** la IA puede capturar una pieza que el rival no defiende
- **THEN** la captura

#### Scenario: Da mate en una
- **WHEN** la IA tiene un jaque mate en una jugada
- **THEN** lo da

#### Scenario: Rechaza tablas ganando
- **WHEN** el rival ofrece tablas y la IA tiene una dama de ventaja
- **THEN** las rechaza

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas contra la IA aleatoria
- **THEN** no pierde ninguna y gana casi todas

#### Scenario: Contra el azar en el 960
- **WHEN** la IA básica juega 100 partidas 960 contra la IA aleatoria
- **THEN** no pierde ninguna y gana casi todas

#### Scenario: Jugadas del 960
- **WHEN** la IA básica decide en una posición 960 en la que puede enrocar
- **THEN** sus jugadas posibles son las mismas que las legales del motor, enroque incluido, y la que elige es una de ellas
