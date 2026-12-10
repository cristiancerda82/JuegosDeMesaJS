## ADDED Requirements

### Requirement: Mus sin parejas en el cliente
Las opciones del Mus MUST permitir elegir 4 jugadores en parejas (por defecto), o 2 o 3 cada uno por su cuenta, en local y al crear una sala en red.

**Mesa:** con 2 o 3, MUST enseñar a cada rival con sus cartas, lo que ha hablado y si se ha retirado del lance, y las piedras y los juegos de cada jugador, sin hablar de parejas.

**Conteo y fin:** el conteo de cada mano MUST tener una columna por jugador, y la pantalla de fin la clasificación por juegos.

**Guía:** MUST explicar el Mus de 2 y de 3, con un ejemplo de envite con 3 comprobado con el motor. Textos en español, inglés y portugués.

#### Scenario: Partida de 3
- **WHEN** el jugador elige el Mus con 3 jugadores y empieza
- **THEN** ve a dos rivales, tiene 4 cartas y el marcador da las piedras de cada uno

#### Scenario: Retirarse de un envite
- **WHEN** en un Mus de 3 un rival no quiere un envite que el otro ha querido
- **THEN** la mesa lo muestra retirado y no le vuelve a tocar hablar en ese lance

#### Scenario: A 360 px
- **WHEN** se juega el Mus de 3 en una pantalla de 360 × 640
- **THEN** la mesa entra sin scroll horizontal
