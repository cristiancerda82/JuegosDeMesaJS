## ADDED Requirements

### Requirement: Boston en la suite
El menú MUST incluir el Boston junto al resto de juegos. Antes de empezar, sus opciones MUST permitir elegir el nivel de la IA, el modo asistido y el número de manos (4, 8 o 12). Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Boston
- **WHEN** el jugador elige el Boston y empieza
- **THEN** se abre su mesa con sus 13 cartas, tres rivales, el triunfo y el plato de 20 fichas

### Requirement: Mesa del Boston
La mesa del Boston MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los rivales boca abajo;
- el triunfo, cuál es el boston, el contrato, el plato y las fichas del jugador;
- junto a cada jugador, lo que ha dicho, sus bazas y si está en el bando del contrato;
- la carta del triunfo a la vista mientras el que reparte no la juegue;
- la baza en curso y a quién le toca.

Cuando le toca hablar, la mesa MUST ofrecerle las declaraciones que puede hacer. Si todos pasan, MUST avisar de que se vuelve a repartir. Al terminar cada mano, MUST mostrar un resumen con el contrato, las bazas del bando, si cumplió, lo que cobra o paga cada jugador y las fichas de cada uno.

La pantalla de fin MUST mostrar las fichas de cada jugador y quién gana.

#### Scenario: Hablar desde la mesa
- **WHEN** al jugador le toca hablar y nadie ha declarado
- **THEN** la mesa le ofrece «Paso», «Pido» e «Independencia»

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con el contrato, las bazas y las fichas de cada jugador
