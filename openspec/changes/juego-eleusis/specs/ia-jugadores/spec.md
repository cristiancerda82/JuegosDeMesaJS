## ADDED Requirements

### Requirement: IA del Eleusis nivel básico
La IA básica del Eleusis MUST deducir con lo que ve. Las **reglas posibles** son las del catálogo de la partida que cumplen todas las cartas de la fila, que ninguna rechazada cumple y que nadie ha descartado al adivinar.
- **Jugar:** juega la carta de su mano que cumplen más reglas posibles. A igualdad, juega la primera.
- **«No tengo jugada»:** lo dice cuando ninguna carta de su mano cumple ninguna regla posible.
- **Adivinar:** adivina cuando solo queda una regla posible.

#### Scenario: Adivina con una sola regla posible
- **WHEN** la fila y las rechazadas solo dejan una regla posible del catálogo
- **THEN** la IA adivina esa regla

#### Scenario: Juega la carta más segura
- **WHEN** quedan posibles `alternarColor` y `alternarParidad`, la anterior es el 4 de picas y la IA tiene el 7 de corazones y el 8 de corazones
- **THEN** juega el 7 de corazones, que cumple las dos

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 100 partidas contra jugadores aleatorios
- **THEN** gana la gran mayoría
