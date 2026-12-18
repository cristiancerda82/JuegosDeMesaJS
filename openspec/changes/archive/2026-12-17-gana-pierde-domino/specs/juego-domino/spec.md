## ADDED Requirements

### Requirement: Jugadores y reparto del Gana-pierde
Con la puntuación Gana-pierde, el Dominó MUST jugarse con doble 6, de 3 o 4 jugadores, cada uno por su cuenta, con 7 fichas a cada uno: con 3 quedan 7 en el pozo y con 4, ninguna. La partida MUST rechazar el Gana-pierde con 2 jugadores, con parejas, con doble 9 o con capicúa.

#### Scenario: Reparto a 3
- **WHEN** empieza una partida de Gana-pierde de 3 jugadores
- **THEN** cada uno tiene 7 fichas y quedan 7 en el pozo

#### Scenario: Gana-pierde en parejas
- **WHEN** se intenta crear una partida de Gana-pierde de 4 en parejas, de 2 jugadores o con doble 9
- **THEN** la partida se rechaza

### Requirement: Quién gana la mano en el Gana-pierde
Se pone, se roba y se pasa como en la clásica, y la mano termina igual, con dominó o con cierre. Al terminar, MUST ganar la mano el jugador al que le quedan más puntos en la mano, y MUST sumar lo que les queda a todos los demás. Si los que tienen más puntos empatan, nadie suma.

#### Scenario: Quien domina no gana
- **WHEN** en Gana-pierde a 3 un jugador pone su última ficha y a los otros dos les quedan 12 y 20 puntos
- **THEN** gana la mano el de 20 y suma 12 (los 12 del otro y los 0 de quien dominó)

#### Scenario: Cierre en Gana-pierde
- **WHEN** en Gana-pierde a 4 la mano se cierra y a los jugadores les quedan 5, 18, 9 y 11 puntos
- **THEN** gana la mano el de 18 y suma 25

#### Scenario: Empate con lo más
- **WHEN** en Gana-pierde la mano termina y a dos jugadores les quedan 15 puntos, lo más de la mesa
- **THEN** nadie suma

### Requirement: Salida y partida del Gana-pierde
La primera mano MUST salir como en la clásica, con el doble más alto. En las siguientes MUST salir quien ganó la mano anterior, con la ficha que quiera; si no hubo ganador, el siguiente al que salió.

La partida MUST jugarse a 50, 100 o 200 puntos, a 100 por defecto, y se decide al terminar la mano, como en la clásica: gana quien tiene más puntos cuando alguien llega.

#### Scenario: Sale el del peor juego
- **WHEN** termina la primera mano de Gana-pierde y la gana un jugador que no dominó
- **THEN** en la segunda mano sale ese jugador, con la ficha que quiera

#### Scenario: Puntos de la partida
- **WHEN** se intenta crear una partida de Gana-pierde a 150
- **THEN** la partida se rechaza

## MODIFIED Requirements

### Requirement: Puntuación del Dominó
El Dominó MUST jugarse con una de cinco puntuaciones, según la opción:
- **Clásica** (por defecto): solo se puntúa al final de la mano.
- **Siempre cinco**, **Treses y cincos** y **Bergen**: además, se puntúa durante la mano según cómo quedan los extremos tras cada ficha.
- **Gana-pierde**: solo se puntúa al final de la mano, y gana la mano quien se queda con más puntos.

Una partida o una sala sin la opción de puntuación MUST jugarse con la clásica.

#### Scenario: Sin la opción
- **WHEN** se crea una partida sin la opción de puntuación
- **THEN** se juega con la puntuación clásica y nadie suma durante la mano

#### Scenario: Gana-pierde sin puntos durante la mano
- **WHEN** en Gana-pierde un jugador pone una ficha que deja los extremos en 10
- **THEN** nadie suma hasta que termina la mano
