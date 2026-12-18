# juego-matador Specification

## Purpose

Las reglas del Matador: el dominó en el que cada ficha que se pone tiene que sumar 7 con el extremo (10 con el doble 9), con las matadoras como comodín, robo voluntario y una partida a puntos de cada uno por su cuenta.

## Requirements

### Requirement: Fichas y reparto del Matador
El Matador MUST jugarse cada uno por su cuenta con uno de dos juegos de fichas, según la opción:
- **Doble 6** (por defecto): las 28 fichas, de 2 a 4 jugadores. Se suma 7.
- **Doble 9:** las 55 fichas, de 2 a 6 jugadores. Se suma 10.

Al empezar cada mano, las fichas MUST barajarse con la semilla y repartirse; las que sobran forman el pozo, boca abajo. Con doble 6, 7 fichas a cada uno con 2 jugadores y 5 con 3 o 4. Con doble 9, 7 a cada uno.

#### Scenario: Reparto a 2
- **WHEN** empieza una partida de Matador de 2 jugadores con doble 6
- **THEN** cada uno tiene 7 fichas y quedan 14 en el pozo

#### Scenario: Reparto a 4
- **WHEN** empieza una partida de Matador de 4 jugadores con doble 6
- **THEN** cada uno tiene 5 fichas y quedan 8 en el pozo

#### Scenario: Doble 9 a 6
- **WHEN** empieza una partida de Matador de 6 jugadores con doble 9
- **THEN** cada uno tiene 7 fichas y quedan 13 en el pozo

#### Scenario: Demasiados jugadores
- **WHEN** se intenta crear una partida de Matador de 5 jugadores con doble 6, o una en parejas
- **THEN** la partida se rechaza

### Requirement: La salida del Matador
En la primera mano MUST salir el jugador que tiene el doble más alto, y su única jugada MUST ser ese doble. Si nadie tiene un doble, MUST salir quien tiene la ficha de más puntos (y, a igualdad, la del número mayor), con esa ficha.

En las manos siguientes MUST salir quien ganó la mano anterior, con la ficha que quiera. Si la anterior terminó sin ganador, MUST salir el jugador siguiente al que salió en ella.

La primera ficha de la mano MUST dejar sus dos números como extremos.

#### Scenario: Sale el doble más alto
- **WHEN** empieza una partida de Matador de 2 jugadores y el doble más alto repartido es el 5-5
- **THEN** le toca a quien lo tiene, su única jugada es ponerlo y los extremos quedan en 5 y 5

### Requirement: Poner en el Matador
Una ficha que no es matadora MUST poder ponerse en un extremo si uno de sus números y el del extremo suman 7 (10 con doble 9). Ese número MUST quedar junto al extremo y el otro MUST quedar como extremo nuevo. Los dobles MUST ponerse en línea, como las demás fichas.

Un extremo en blanco (0) MUST aceptar solo matadoras.

#### Scenario: Suma siete
- **WHEN** un extremo es un 6 y el jugador tiene el 1-4
- **THEN** puede ponerlo en ese extremo con el 1 junto al 6, y el extremo nuevo es un 4

#### Scenario: Un doble en línea
- **WHEN** un extremo es un 4 y el jugador pone el 3-3
- **THEN** el extremo nuevo es un 3

#### Scenario: No suma siete
- **WHEN** los extremos son el 6 y el 2, y el jugador solo tiene el 6-6 y el 2-4
- **THEN** no puede poner ninguna ficha

#### Scenario: El blanco solo acepta matadoras
- **WHEN** un extremo es un 0 y el otro un 3
- **THEN** en el 0 solo se puede poner una matadora

### Requirement: Las matadoras
Las matadoras MUST ser las fichas cuyos dos números suman 7 (6-1, 5-2 y 4-3), o 10 con doble 9 (5-5, 6-4, 7-3, 8-2 y 9-1), y el doble blanco (0-0). Una matadora MUST poder ponerse en cualquier extremo, sea cual sea su número, y se pone atravesada. Quien la pone MUST elegir cuál de sus dos números queda como extremo nuevo; el doble blanco deja un 0.

#### Scenario: La matadora en cualquier extremo
- **WHEN** los extremos son el 2 y el 0, y el jugador pone el 6-1 en el 0
- **THEN** elige si el extremo nuevo es el 6 o el 1

#### Scenario: El doble blanco
- **WHEN** el jugador pone el doble blanco en un extremo que es un 5
- **THEN** el extremo nuevo es un 0

#### Scenario: Matadoras del doble 9
- **WHEN** se juega con doble 9
- **THEN** son matadoras el 5-5, el 6-4, el 7-3, el 8-2, el 9-1 y el doble blanco, y el 6-1 es una ficha más

### Requirement: Robar y pasar en el Matador
Mientras en el pozo queden más de dos fichas, el jugador al que le toca MUST poder robar una, aunque tenga ficha que poner, y le MUST seguir tocando. Si no puede poner, MUST robar. Si no puede poner y en el pozo quedan dos fichas o menos, MUST pasar. Al pasar, la vista MUST apuntar que no tiene fichas que pongan en los extremos ni matadoras; al poner, se olvida lo apuntado de ese jugador.

#### Scenario: Robar pudiendo poner
- **WHEN** le toca a un jugador con una ficha que pone y quedan 10 fichas en el pozo
- **THEN** puede poner o robar, y si roba le sigue tocando

#### Scenario: Las dos últimas no se roban
- **WHEN** le toca a un jugador sin ficha que poner y quedan 2 fichas en el pozo
- **THEN** su única jugada es pasar

### Requirement: Dominó y cierre en el Matador
La mano MUST terminar:
- **con dominó**, en cuanto un jugador pone su última ficha: suma los puntos que les quedan a todos los demás;
- **con cierre**, en cuanto nadie puede poner y no se puede robar: gana quien tiene menos puntos en la mano y suma la diferencia con cada uno de los demás. Si varios empatan con menos puntos, nadie suma.

La mano MUST quedar apuntada con su ganador, el motivo, los puntos y las fichas que le quedaban a cada uno, que pasan a verse.

#### Scenario: Dominó
- **WHEN** en un Matador a 3 un jugador pone su última ficha y a los otros les quedan 12 y 9 puntos
- **THEN** suma 21 puntos

#### Scenario: Cierre
- **WHEN** en un Matador a 3 la mano se cierra con 15, 19 y 22 puntos en las manos
- **THEN** gana el de 15 y suma 11 (4 + 7)

### Requirement: Partida del Matador
La partida MUST jugarse a 50, 100 o 200 puntos: por defecto, a 100 con doble 6 y a 200 con doble 9. Cuando al terminar una mano alguien llega a los puntos de la partida o los supera, la partida MUST terminar y ganar quien tiene más puntos. Si no, MUST empezar otra mano con un reparto nuevo. La partida MUST poder terminarse antes por acuerdo, con el marcador de las manos terminadas.

#### Scenario: Fin de la partida
- **WHEN** en una partida a 50 un jugador con 41 puntos gana una mano de 12
- **THEN** la partida termina y gana ese jugador, con 53 puntos

### Requirement: Vista del Matador
La vista de un jugador MUST incluir sus fichas, cuántas tiene cada uno y cuántas quedan en el pozo, la línea con las matadoras atravesadas y los dos extremos, a quién le toca, lo que se sabe que no tiene cada uno, la última jugada, el marcador y las manos terminadas. MUST NOT incluir las fichas de los demás ni las del pozo mientras dura la mano. Un espectador MUST ver lo mismo salvo la mano propia.

#### Scenario: Sin fichas ajenas
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** ve sus fichas y cuántas tienen los demás, pero no cuáles
