## ADDED Requirements

### Requirement: Molino en la suite
El menú MUST incluir el Molino en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- quién empieza (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar);
- si se puede volar con 3 fichas.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Molino
- **WHEN** el jugador elige el Molino, deja que empiece él y empieza
- **THEN** se abre su mesa con el tablero de tres cuadrados vacío, las 9 fichas por poner de cada uno y los 24 puntos marcados

### Requirement: Mesa del Molino
La mesa del Molino MUST mostrar:
- el tablero de tres cuadrados con sus líneas y sus 24 puntos;
- las fichas de cada jugador en su color;
- junto a cada nombre, las fichas por poner y las quitadas;
- a quién le toca y la fase: poner, mover, volar o quitar.

Cuando le toca, el jugador MUST poder:
- tocar un punto marcado para poner;
- tocar una ficha suya que se puede mover y después uno de los destinos marcados;
- tras un molino, tocar una ficha marcada del rival para quitarla.

Un aviso MUST decir cuándo alguien hace molino. La pantalla de fin MUST mostrar las fichas de cada uno y quién gana, o las tablas.

#### Scenario: Mover
- **WHEN** en la fase de mover el jugador toca una ficha suya y después un punto vecino marcado
- **THEN** la ficha pasa a ese punto y le toca al rival

#### Scenario: Quitar
- **WHEN** el jugador forma un molino
- **THEN** las fichas del rival que puede quitar se marcan y, al tocar una, sale del tablero
