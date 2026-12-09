## ADDED Requirements

### Requirement: Guiñote arrastrado en el cliente
Las opciones del Guiñote MUST permitir elegir la modalidad, clásico (por defecto) o arrastrado, en local y al crear una sala en red. Con el arrastrado MUST permitir elegir 3, 4 o 5 jugadores y el contrafallo, y la meta de la partida; las opciones de 2 o 4 en parejas, el cambio del 7 y montar sobre el compañero solo se aplican al clásico.

**Mesa:** MUST enseñar a todos los rivales con sus cartas, bazas y tantos, el triunfo con el pinte o la carta del que reparte, el botón de cambiar el pinte cuando se puede, y los botones de cantar y de cantar el tute.

**Resumen y fin:** al terminar cada mano, un resumen con los tantos de bazas, cantes, últimas y acumulados de cada uno; la pantalla de fin, con la clasificación.

**Menú y guía:** la descripción del Guiñote MUST mencionar el arrastrado, y la guía MUST explicarlo con un ejemplo comprobado con el motor. Textos en español, inglés y portugués.

#### Scenario: Partida del arrastrado de 5
- **WHEN** el jugador elige el arrastrado con 5 jugadores y empieza
- **THEN** ve a cuatro rivales, tiene 8 cartas y ve el palo de triunfo

#### Scenario: Cambiar el pinte
- **WHEN** en el arrastrado de 3, durante la primera baza, el jugador tiene el 7 de triunfo
- **THEN** ve el botón de cambiar el pinte y, al tocarlo, el 7 queda boca arriba y el pinte pasa a su mano

#### Scenario: A 360 px
- **WHEN** se juega el arrastrado de 5 en una pantalla de 360 × 640
- **THEN** la mesa entra sin scroll horizontal
