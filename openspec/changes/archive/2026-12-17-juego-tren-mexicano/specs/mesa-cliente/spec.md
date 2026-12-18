## ADDED Requirements

### Requirement: Tren mexicano en la suite
El menú MUST incluir el Tren mexicano en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 8;
- la partida: completa, de 13 manos, o corta, de 7.

El buscador MUST encontrarlo también por «Mexican Train». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tren mexicano
- **WHEN** el jugador elige el Tren mexicano y empieza con las opciones por defecto
- **THEN** se abre su mesa con el 12-12 en la estación, sus 15 fichas y tres rivales con 15 cada uno

### Requirement: Mesa del Tren mexicano
La mesa MUST mostrar:
- la estación;
- un tren por jugador y el mexicano, cada uno con sus últimas fichas, cuántas tiene, su extremo y si está abierto;
- el doble por cubrir, si lo hay;
- las fichas del jugador, con las que puede poner marcadas;
- cuántas fichas tiene cada rival, el pozo, a quién le toca, lo último que hizo cada rival y el marcador.

Debe caber en 360 × 640, también con 8 jugadores. Al terminar cada mano MUST salir un resumen con los puntos de cada uno y el marcador.

#### Scenario: Resumen de la mano del Tren mexicano
- **WHEN** termina una mano de Tren mexicano
- **THEN** sale el resumen con quién la terminó, las fichas que le quedaban a cada uno, sus puntos y el marcador

#### Scenario: Ocho jugadores en el móvil
- **WHEN** se juega a 8 en una pantalla de 360 × 640
- **THEN** se ven los nueve trenes y la mano sin desplazarse a lo ancho

### Requirement: Jugadas en la mesa del Tren mexicano
Tocar una ficha jugable MUST ponerla. Si puede ponerse en varios trenes, la mesa MUST ofrecer cada uno: «Tu tren», «Tren mexicano» o el tren de cada rival abierto. Un botón MUST robar cuando no se puede poner, y otro pasar cuando es la única jugada.

#### Scenario: Elegir el tren
- **WHEN** le toca al jugador y toca una ficha que casa en su tren y en el mexicano
- **THEN** la mesa le ofrece los dos trenes, y al elegir uno la ficha aparece al final de ese tren

#### Scenario: Cubrir un doble
- **WHEN** hay un doble por cubrir y le toca al jugador
- **THEN** solo están marcadas las fichas que lo cubren, y el aviso dice qué doble hay que cubrir
