## ADDED Requirements

### Requirement: IA del Omaha nivel básico
La IA básica del Omaha MUST jugar por la fuerza de sus cartas, con la regla de las dos propias y tres comunes:
- **Antes del flop:** puntúa sus 4 cartas (parejas, y más las altas; cartas que se conectan para escalera; dos cartas del mismo palo, o dos parejas de palo). Sube con una mano fuerte, iguala con una buena si el precio es pequeño y, si no, pasa o se retira.
- **Después del flop:** juega por su mejor jugada con dos propias y tres comunes, y por sus proyectos de color o de escalera. Apuesta con una jugada fuerte, sigue con una media o con un proyecto si el precio compensa y, si no, pasa o se retira.
- **El tamaño:** nunca apuesta más de lo que permite el límite del bote.

#### Scenario: Sube con dobles ases y palos dobles
- **WHEN** antes del flop la IA tiene el As de picas, el As de corazones, el K de picas y el K de corazones
- **THEN** sube

#### Scenario: No cuenta un color que no tiene
- **WHEN** tiene cuatro corazones en la mano, hay un solo corazón en la mesa y un rival apuesta
- **THEN** no juega como si tuviera color

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas de 4 jugadores contra jugadores que eligen acciones legales al azar
- **THEN** gana claramente más de las que le corresponderían si todos fueran iguales
