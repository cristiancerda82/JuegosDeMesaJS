# juego-tren-mexicano Specification

## Purpose

Las reglas del Tren mexicano: el dominó de doble 12 de 2 a 8 jugadores, con un tren por jugador y uno común, dobles por cubrir y una partida de varias manos en la que gana quien suma menos.

## Requirements

### Requirement: Fichas y reparto del Tren mexicano
El Tren mexicano MUST jugarse con las 91 fichas del doble 12, de 2 a 8 jugadores, cada uno por su cuenta. Al empezar cada mano, el doble de la estación MUST apartarse y las demás fichas MUST barajarse con la semilla y repartirse: 15 a cada uno con 2 a 4 jugadores, 12 con 5 o 6 y 10 con 7 u 8. Las que sobran forman el pozo, boca abajo.

#### Scenario: Reparto a 4
- **WHEN** empieza una partida de Tren mexicano de 4 jugadores
- **THEN** cada uno tiene 15 fichas, el 12-12 está en la estación y quedan 30 en el pozo

#### Scenario: Reparto a 8
- **WHEN** empieza una partida de Tren mexicano de 8 jugadores
- **THEN** cada uno tiene 10 fichas y quedan 10 en el pozo

#### Scenario: Jugadores no válidos
- **WHEN** se intenta crear una partida de Tren mexicano de 1 o de 9 jugadores
- **THEN** la partida se rechaza

### Requirement: La estación y las manos del Tren mexicano
La mano `k` (contando desde 0) MUST empezar con el doble `12 − k` en la estación. La partida MUST tener 13 manos, del 12-12 al 0-0, o 7 en la partida corta, del 12-12 al 6-6. MUST empezar cada mano el jugador siguiente al que empezó la anterior; la primera, el asiento 0.

#### Scenario: La segunda mano
- **WHEN** termina la primera mano de una partida de Tren mexicano
- **THEN** la segunda empieza con el 11-11 en la estación y le toca al asiento 1

### Requirement: Los trenes del Tren mexicano
Cada jugador MUST tener un tren propio y MUST haber además un tren mexicano común. Un tren vacío MUST empezarse con una ficha que tenga el número de la estación, y cada ficha siguiente MUST casar su número con el extremo del tren, que pasa a ser el otro número de la ficha.

En su turno, un jugador MUST poder poner en su tren, en el tren mexicano o en el tren de otro jugador que esté abierto, y en ningún otro.

#### Scenario: Empezar el propio tren
- **WHEN** la estación es el 12-12, le toca a un jugador con el tren vacío y tiene el 12-5
- **THEN** puede ponerlo en su tren o empezar con él el tren mexicano, y el extremo pasa a ser un 5

#### Scenario: Un tren ajeno cerrado
- **WHEN** el tren de un rival está cerrado
- **THEN** nadie más puede poner en él

### Requirement: Robar, pasar y los trenes abiertos
Si un jugador no puede poner, MUST robar una ficha del pozo. Si la robada casa en un sitio permitido, MUST poder ponerla; si no, o si el pozo está vacío, MUST pasar, y su tren MUST quedar abierto. Un tren abierto MUST cerrarse en cuanto su dueño pone en él. Al pasar, la vista MUST apuntar que ese jugador no tiene los números de los extremos donde podía poner.

#### Scenario: Pasar abre el tren
- **WHEN** un jugador no tiene ficha que case, roba una que tampoco casa y pasa
- **THEN** su tren queda abierto y los demás pueden poner en él

#### Scenario: Cerrar el tren propio
- **WHEN** un jugador con el tren abierto pone una ficha en su tren
- **THEN** su tren vuelve a estar cerrado

### Requirement: Los dobles por cubrir
Quien pone un doble que no es la última ficha de su mano MUST volver a jugar, y sus jugadas MUST ser solo cubrir ese doble con una ficha de su número. Si no puede cubrirlo, MUST robar y, si la robada tampoco lo cubre, pasar, abriendo su tren. Mientras haya un doble sin cubrir, cualquier jugador MUST poder poner solo encima de él.

#### Scenario: Cubrir el propio doble
- **WHEN** un jugador pone el 7-7 en su tren y tiene el 7-2
- **THEN** le sigue tocando y su única forma de poner es el 7-2 sobre el 7-7

#### Scenario: El doble queda abierto
- **WHEN** un jugador pone un doble, no puede cubrirlo, roba y pasa
- **THEN** el siguiente solo puede poner encima de ese doble, o robar y pasar

### Requirement: Fin de la mano del Tren mexicano
La mano MUST terminar en cuanto un jugador pone su última ficha, o cuando el pozo está vacío y todos los jugadores han pasado seguidos. Cada jugador MUST sumar a su marcador los puntos de las fichas que le quedan. La mano MUST quedar apuntada con quién la terminó, el motivo, los puntos de cada uno y las fichas que le quedaban a cada uno, que pasan a verse.

#### Scenario: Dominó
- **WHEN** en un Tren mexicano a 3 un jugador pone su última ficha y a los otros les quedan 23 y 41 puntos
- **THEN** él suma 0, los otros 23 y 41, y empieza la mano siguiente

#### Scenario: Cierre
- **WHEN** el pozo está vacío y todos pasan seguidos
- **THEN** la mano termina y cada uno suma los puntos que le quedan

### Requirement: Partida del Tren mexicano
Tras la última mano, la partida MUST terminar y ganar quien tiene menos puntos; si varios empatan, ganan todos ellos. La partida MUST poder terminarse antes por acuerdo, con el marcador de las manos terminadas.

#### Scenario: Gana el de menos puntos
- **WHEN** termina la séptima mano de una partida corta con marcadores de 120, 85 y 140
- **THEN** la partida termina y gana el jugador con 85 puntos

### Requirement: Vista del Tren mexicano
La vista de un jugador MUST incluir:
- sus fichas, cuántas tiene cada uno y cuántas quedan en el pozo;
- la estación y cada tren, con sus fichas, su extremo y si está abierto;
- el doble por cubrir, si lo hay, y a quién le toca;
- lo que se sabe que no tiene cada uno, la última jugada, el marcador y las manos terminadas.

MUST NOT incluir las fichas de los demás ni las del pozo mientras dura la mano. Un espectador MUST ver lo mismo, salvo la mano propia.

#### Scenario: Sin fichas ajenas
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** ve sus fichas y los trenes, y cuántas fichas tienen los demás, pero no cuáles
