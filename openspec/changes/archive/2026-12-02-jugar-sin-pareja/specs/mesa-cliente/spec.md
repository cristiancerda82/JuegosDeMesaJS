## ADDED Requirements

### Requirement: Elegir jugar sin pareja
En las opciones de la Escoba, la Scopa, la Brisca, la Cirulla, el Tute y el Pishti, el jugador MUST poder elegir el número de jugadores:
- **Escoba y Pishti:** 2 jugadores, 3 cada uno por su cuenta, 4 en parejas o 4 cada uno por su cuenta.
- **Scopa, Cirulla, Brisca y Tute:** 2 jugadores, 3 cada uno por su cuenta, o 4 en parejas. En la Brisca, la opción de 3 avisa de que se juega sin el 2 de oros.

Las opciones que solo tienen sentido en parejas, como las señas de la Brisca o montar sobre el compañero en el Tute, MUST ocultarse cuando no hay parejas. La misma elección MUST estar disponible al crear una sala en red.

#### Scenario: Escoba de 3
- **WHEN** el jugador elige 3 jugadores en las opciones de la Escoba y empieza
- **THEN** la mesa muestra tres asientos, el suyo y dos rivales controlados por la IA

#### Scenario: Escoba de 4 sin parejas
- **WHEN** el jugador elige «4 jugadores, cada uno por su cuenta» en la Escoba
- **THEN** la partida se juega cada uno por su cuenta y los marcadores muestran a los cuatro jugadores

#### Scenario: Tute de 3
- **WHEN** el jugador elige 3 jugadores en el Tute
- **THEN** la opción de montar sobre el compañero no se muestra, y la mesa muestra el pinte

### Requirement: Marcadores por jugador sin parejas
En estos seis juegos, cuando la partida es sin parejas, los marcadores de la mesa, el resumen de la mano y la pantalla final MUST mostrar los puntos de cada jugador por separado, con su nombre o su asiento, en lugar de «nosotros» y «ellos». La guía de cada juego MUST explicar la variante de 3 jugadores y, en la Escoba y el Pishti, la de 4 sin parejas.

#### Scenario: Resumen de la mano de 3
- **WHEN** termina una mano de una Escoba de 3
- **THEN** el resumen muestra una columna de puntos para cada uno de los tres jugadores
