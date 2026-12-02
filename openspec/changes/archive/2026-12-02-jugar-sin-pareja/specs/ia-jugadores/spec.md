## ADDED Requirements

### Requirement: IA sin compañero en los juegos de parejas opcionales
En la Escoba, la Scopa, la Brisca, la Cirulla, el Tute y el Pishti, cuando la partida es sin parejas, la IA MUST tratar a todos los demás jugadores como rivales en todos sus niveles.
- No le deja bazas, cartas ni capturas a un compañero.
- En el modo difícil, sus estimaciones de las manos ajenas MUST repartir las cartas desconocidas entre todos los rivales y valorar el resultado frente a todos ellos.

#### Scenario: Sin ceder la baza
- **WHEN** en un Tute de 3 el asiento 2 gana la baza y la IA del asiento 0 puede superarla
- **THEN** la IA no deja pasar la baza con el argumento de que la gana su compañero

#### Scenario: Partida completa de 3
- **WHEN** tres IAs juegan una partida completa de 3 jugadores de cualquiera de estos juegos
- **THEN** todas sus acciones son legales y la partida termina
