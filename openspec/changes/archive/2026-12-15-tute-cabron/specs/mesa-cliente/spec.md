## ADDED Requirements

### Requirement: Tute cabrón en el cliente
Las opciones del Tute gana-pierde MUST permitir elegir las reglas, gana-pierde (por defecto) o cabrón, en local y al crear una sala en red. Con el cabrón MUST permitir elegir 3 o 4 jugadores.

**Mesa:** con 4 jugadores MUST enseñar a los tres rivales.

**Resumen de la mano:** MUST tener una fila por jugador con sus bazas y, para cada penalizado, el motivo: sin bazas, más de 100 o en medio.

**Menú:** la descripción del Tute gana-pierde MUST mencionar el Tute cabrón, para que la búsqueda lo encuentre.

**Guía:** MUST explicar la variante del cabrón con un ejemplo de quién pierde comprobado con el motor.

#### Scenario: Partida del cabrón de 4
- **WHEN** el jugador elige las reglas del cabrón con 4 jugadores y empieza
- **THEN** ve a tres rivales y tiene 10 cartas

#### Scenario: El motivo en el resumen
- **WHEN** termina una mano del cabrón en la que un jugador no ha hecho ninguna baza
- **THEN** el resumen marca su penalización como «sin bazas»

#### Scenario: Buscar el Tute cabrón
- **WHEN** el jugador busca «cabrón» en el menú
- **THEN** aparece el Tute gana-pierde
