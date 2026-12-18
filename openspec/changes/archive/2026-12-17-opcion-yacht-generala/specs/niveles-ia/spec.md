## MODIFIED Requirements

### Requirement: Nivel difícil de la Generala
En la Generala no hay nada oculto salvo los dados que aún no se han tirado. Su IA difícil MUST probar cada opción razonable del turno (cada casilla en la que puede apuntar y cada forma de guardar dados que tenga sentido) simulando el resto del turno con dados al azar sacados de su propio azar, y MUST quedarse con la que mejor sale de media: los puntos que consigue en el turno frente a lo que suele valer la casilla que gasta con las reglas de la partida. MUST ganar claramente más partidas a la normal de las que pierde, con las reglas de la Generala y con las del Yacht.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas a 2 contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Difícil contra normal en el Yacht
- **WHEN** la IA difícil juega 200 partidas de Yacht a 2 contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Reproducible
- **WHEN** se pide dos veces la decisión de la IA difícil con la misma vista y el mismo azar
- **THEN** elige la misma acción
