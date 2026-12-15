## ADDED Requirements

### Requirement: Tomate en la suite
El menú MUST incluir el Tomate en la familia «Bazas con contrato o subasta». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 3 a 6, 5 por defecto);
- el número de manos (6, 12 o 20, 12 por defecto);
- la baceta para la mesa o para sí (para la mesa por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tomate
- **WHEN** el jugador elige el Tomate con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 3 cartas, la muestra, el plato y las fichas de cada jugador

### Requirement: Mesa del Tomate
La mesa del Tomate MUST mostrar:
- la mano del jugador y la muestra con el triunfo;
- de cada rival, sus fichas, sus cartas, si juega, pasa o tomó la baceta, y sus bazas;
- quién da, el plato, la mano en curso y el total de manos;
- la baza en curso.

**Las acciones del jugador:** MUST poder, cuando le toca:
- tomar la muestra o mirar sus cartas, si da;
- descartarse de una carta tocándola, si tomó la muestra;
- jugar o pasar;
- tomar la baceta o no;
- jugar una carta tocándola, entre las que puede jugar.

**Al acabar cada mano:** la mesa MUST enseñar las bazas de cada uno, lo que cobró y lo que pagó de tomate hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar las fichas de cada jugador y el ganador.

#### Scenario: Pasar en la mesa
- **WHEN** el jugador pulsa «Paso»
- **THEN** la mesa lo marca como que pasa y ya no le pide cartas en esa mano

#### Scenario: Tomar la baceta en la mesa
- **WHEN** juega un rival solo y el jugador pulsa «Tomo la baceta»
- **THEN** su mano pasa a ser las 3 cartas de la baceta y juega las bazas contra ese rival
