## ADDED Requirements

### Requirement: Escalera a cuarenta en la suite
El menú MUST incluir la Escalera a cuarenta junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de jugadores (de 2 a 4). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Escalera a cuarenta
- **WHEN** el jugador elige la Escalera a cuarenta con 2 jugadores y empieza
- **THEN** se abre su mesa con sus 13 cartas, un rival, el mazo y el montón con una carta

### Requirement: Mesa de la Escalera a cuarenta
La mesa de la Escalera a cuarenta MUST mostrar:
- la mano del jugador, que MAY ordenar por palos o por números, y las de los rivales boca abajo;
- el mazo y el montón, marcados cuando se puede robar de ellos, y el montón entero si se pide;
- las combinaciones de la mesa de cada jugador, con las provisionales marcadas;
- los puntos del jugador, el límite de 101 y, mientras no ha tirado, cuántos puntos lleva bajados de los 40 que necesita;
- a quién le toca y lo último que hizo cada rival.

El jugador MUST poder elegir cartas de su mano y bajarlas como combinación (eligiendo la forma si hay varias), añadirlas a una combinación de la mesa, cambiar un comodín tocándolo con su carta, retirar lo provisional y descartar. Al terminar cada mano, MUST mostrar un resumen con quién cerró, los puntos de cada jugador, los totales y los eliminados.

La pantalla de fin MUST mostrar el resumen de la última mano y los totales.

#### Scenario: Tirar desde la mesa
- **WHEN** el jugador, sin haber tirado, elige un grupo de tres Reyes y pulsa «Bajar»
- **THEN** el grupo queda en la mesa como provisional y la mesa dice que lleva 30 de 40

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con los puntos de cada jugador y los totales
