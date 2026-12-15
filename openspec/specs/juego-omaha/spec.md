# juego-omaha Specification

## Purpose
TBD - created by archiving change juego-omaha. Update Purpose after archive.

## Requirements

### Requirement: Torneo, ciegas y rondas del Omaha
El Omaha MUST jugarse de 2 a 6 jugadores (4 por defecto), cada uno por su cuenta, con la baraja francesa de 52 cartas barajada en cada mano. Del Texas Hold'em de la suite MUST seguir:
- el torneo de 100 fichas con las mismas ciegas y su subida cada 10 manos;
- el botón y las ciegas;
- las cuatro rondas de apuestas con las 5 cartas comunes (3 en el flop, 1 en el turn y 1 en el river), con el mismo orden para hablar y el mismo final de cada ronda;
- los botes principal y secundarios, el reparto de los empates, la eliminación y el fin de la partida.

En cada mano, cada jugador que sigue en la partida MUST recibir **4 cartas propias** tapadas.

#### Scenario: Empezar el Omaha
- **WHEN** empieza una partida de 4 jugadores
- **THEN** cada uno tiene 4 cartas, el asiento 1 ha puesto 1 de ciega, el asiento 2 ha puesto 2 y le toca al asiento 3

### Requirement: La jugada del Omaha
La jugada de cada jugador MUST ser la mejor mano de póker de cinco cartas formada con **exactamente dos** de sus cartas propias y **exactamente tres** de las cinco comunes. Las manos MUST valer y compararse como en el Texas Hold'em.

#### Scenario: Sin color con una sola carta del palo en la mesa
- **WHEN** un jugador tiene cuatro corazones en la mano y en la mesa solo hay un corazón
- **THEN** su jugada no es color

#### Scenario: Cuatro cartas iguales en la mesa
- **WHEN** en la mesa hay cuatro reyes y un 2, y el jugador tiene el As y la Q de picas y dos sietes
- **THEN** su jugada no es póker de reyes: usa dos propias y tres comunes, como un full de reyes con sietes

#### Scenario: Gana la mejor jugada con dos y tres
- **WHEN** en el showdown un jugador forma escalera con dos propias y tres comunes y otro solo trío
- **THEN** se lleva el bote el de la escalera

### Requirement: Límite del bote
Con las apuestas con **límite del bote** (por defecto), nadie MUST poder apostar ni subir por encima del límite del bote. La apuesta o subida máxima, como cantidad total en la ronda, es:
- lo que el jugador tiene que igualar;
- más todo lo que hay en la mesa tras igualarlo, es decir, los botes y las apuestas de la ronda.

La apuesta mínima y la subida mínima MUST ser las del Texas Hold'em, y nadie puede poner más fichas de las que tiene. **Sin límite**, la subida máxima es todas las fichas del jugador, como en el Texas Hold'em.

#### Scenario: Apostar el bote
- **WHEN** en el flop el bote es de 100 y nadie ha apostado
- **THEN** el jugador puede apostar como mucho 100

#### Scenario: Subir el bote
- **WHEN** con un bote de 100 un jugador apuesta 100 y le toca al siguiente
- **THEN** el siguiente puede subir como mucho hasta 400 en total

#### Scenario: Sin límite
- **WHEN** con las apuestas sin límite le toca a un jugador con 80 fichas
- **THEN** puede apostar todas sus fichas

### Requirement: Vista del jugador del Omaha
La vista de cada jugador MUST mostrar lo mismo que la del Texas Hold'em, con sus cuatro cartas, y en el showdown, de cada mano enseñada, las dos cartas propias y las tres comunes que forman su jugada. MUST NOT mostrar las cartas tapadas de los demás hasta el showdown ni el orden del mazo.

#### Scenario: Cartas ajenas ocultas
- **WHEN** se pide la vista de un jugador en el turn
- **THEN** ve sus cuatro cartas y las cuatro comunes, pero no las cartas de los demás
