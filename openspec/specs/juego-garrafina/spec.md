# juego-garrafina Specification

## Purpose

Las reglas de la Garrafina: el dominó de doble 6 en cruz, de 3 o 4 jugadores, con un brazo por jugador que queda libre para el vecino cuando su dueño pasa, y una partida a puntos como la del Dominó.

## Requirements

### Requirement: Fichas y reparto de la Garrafina
La Garrafina MUST jugarse con las 28 fichas del doble 6, de 3 o 4 jugadores, cada uno por su cuenta. Al empezar cada mano, las fichas MUST barajarse con la semilla y repartirse 7 a cada uno. A 3, las 7 que sobran MUST formar el montón, que no se roba. Los puntos de la partida MUST ser 50, 100 o 200.

#### Scenario: Reparto a 4
- **WHEN** empieza una partida de Garrafina de 4 jugadores
- **THEN** cada uno tiene 7 fichas y no hay montón

#### Scenario: Reparto a 3
- **WHEN** empieza una partida de Garrafina de 3 jugadores
- **THEN** cada uno tiene 7 fichas y quedan 7 en el montón

#### Scenario: Configuración no válida
- **WHEN** se intenta crear una partida de Garrafina de 2 o de 5 jugadores, a 75 puntos, o con el trueque a 4
- **THEN** la partida se rechaza

### Requirement: La salida de la Garrafina
En la primera mano MUST salir quien tiene el 6-6, poniéndolo en el centro; a 3, si nadie lo tiene, MUST salir quien tiene el doble más alto, con él. En cada mano siguiente, la salida MUST pasar al jugador siguiente al que salió en la anterior, que MUST salir con el doble que elija; si no tiene ningún doble, la salida MUST pasar al siguiente. Si a 3 ningún jugador tiene un doble, las fichas MUST volver a barajarse y repartirse. Después de la salida MUST jugar el siguiente al que salió.

#### Scenario: La primera salida
- **WHEN** empieza una partida de Garrafina a 4 y el asiento 2 tiene el 6-6
- **THEN** su única jugada es poner el 6-6 en el centro, y después le toca al asiento 3

#### Scenario: Salir sin doble
- **WHEN** empieza la segunda mano, la primera la abrió el asiento 0 y el asiento 1 no tiene ningún doble
- **THEN** sale el asiento 2, con el doble que elija

### Requirement: Los brazos de la Garrafina
Cada jugador MUST tener un brazo que sale del doble central. La primera ficha de un brazo MUST tener el número del doble central, y cada ficha siguiente MUST casar su número con el extremo del brazo, que pasa a ser el otro número de la ficha.

#### Scenario: Empezar el propio brazo
- **WHEN** el doble central es el 6-6 y a un jugador con el brazo vacío le toca con el 6-2
- **THEN** puede ponerlo en su brazo, y el extremo de su brazo pasa a ser un 2

### Requirement: Dónde se puede poner en la Garrafina
En su turno, un jugador MUST poder poner en su brazo y, si está libre, en el brazo del vecino de la izquierda (el jugador anterior en el turno), y en ningún otro. Si puede poner en su brazo, MUST poner. Poner en el brazo del vecino MUST ser voluntario: si solo puede poner ahí, MUST poder pasar.

#### Scenario: Obligado en el propio brazo
- **WHEN** un jugador tiene una ficha que casa con el extremo de su brazo
- **THEN** no puede pasar

#### Scenario: El brazo libre del vecino es voluntario
- **WHEN** un jugador no puede poner en su brazo y solo tiene una ficha que casa en el brazo libre del vecino de la izquierda
- **THEN** puede ponerla ahí o pasar

#### Scenario: Otros brazos ajenos
- **WHEN** el brazo del vecino de la derecha está libre
- **THEN** el jugador no puede poner en él

### Requirement: Pasar y los brazos libres
Quien pasa MUST dejar su brazo libre, y el brazo MUST seguir libre hasta el final de la mano, aunque su dueño vuelva a poner en él. Al pasar, la vista MUST apuntar que ese jugador no tiene el número del extremo de su brazo.

#### Scenario: Pasar deja el brazo libre
- **WHEN** un jugador no puede poner y pasa
- **THEN** su brazo queda libre y el jugador de su derecha puede poner en él

#### Scenario: El brazo sigue libre
- **WHEN** el dueño de un brazo libre vuelve a poner en él
- **THEN** el brazo sigue libre

### Requirement: El trueque de la Garrafina
La Garrafina MUST tener a 3 jugadores la opción del trueque, desactivada por defecto. Con el trueque, quien sale MUST poder cambiar, justo después de poner el doble central, las fichas que le quedan por las del montón, o quedarse con las suyas. Si no cambia, cada uno de los demás MUST poder cambiar sus fichas por las del montón en su primer turno de la mano, antes de poner, mientras nadie haya cambiado en la mano.

#### Scenario: Cambiar tras salir
- **WHEN** con el trueque, el que sale pone el 6-6
- **THEN** puede cambiar sus 6 fichas por las 7 del montón o quedarse con las suyas, y después le toca al siguiente

#### Scenario: Solo un trueque por mano
- **WHEN** un jugador ya cambió sus fichas en la mano
- **THEN** nadie más puede cambiar en esa mano

### Requirement: Lo que cuesta el trueque
Al cambiar, las fichas que se dejan MUST pasar a ser el montón, y quien cambió MUST verlas. Si quien cambió no gana la mano, los puntos de la mano MUST valer el doble; si la gana, valen lo normal.

#### Scenario: Quien cambió pierde
- **WHEN** el que cambió no gana la mano y el ganador se lleva 20 puntos de los demás
- **THEN** el ganador suma 40

### Requirement: Fin de la mano de la Garrafina
La mano MUST terminar en cuanto un jugador pone su última ficha (dominó), y entonces la gana él. También MUST terminar cuando todos los jugadores pasan seguidos (la cruz está cerrada), aunque alguno hubiera podido poner en el brazo de su vecino: la gana quien tiene menos puntos en la mano y, si varios empatan con menos, nadie la gana.

#### Scenario: Dominó
- **WHEN** en una Garrafina a 3 un jugador pone su última ficha
- **THEN** la mano termina y la gana él

### Requirement: Puntos de la mano de la Garrafina
Quien gana la mano MUST sumar los puntos de las fichas de los demás jugadores; el montón no cuenta. La mano MUST quedar apuntada con quién la terminó, el motivo, el ganador, los puntos, si hubo trueque y las fichas que le quedaban a cada uno, que pasan a verse.

#### Scenario: Puntos del dominó
- **WHEN** en una Garrafina a 3 un jugador domina y a los otros les quedan 12 y 9 puntos
- **THEN** él suma 21

#### Scenario: Cruz cerrada
- **WHEN** todos pasan seguidos y a los jugadores les quedan 4, 10 y 15 puntos
- **THEN** gana el de 4 y suma 25

#### Scenario: Cruz cerrada con empate
- **WHEN** todos pasan seguidos y los dos jugadores con menos puntos tienen los mismos
- **THEN** nadie suma

### Requirement: Partida de la Garrafina
La partida MUST terminar al acabar una mano en la que alguien llega a los puntos de la partida, y la MUST ganar quien tiene más. La partida MUST poder terminarse antes por acuerdo, con el marcador de las manos terminadas.

#### Scenario: Llegar a 100
- **WHEN** en una partida a 100 un jugador con 90 gana una mano de 15 puntos
- **THEN** la partida termina y gana él, con 105

### Requirement: Vista de la Garrafina
La vista de un jugador MUST incluir:
- sus fichas, cuántas tiene cada uno y cuántas hay en el montón;
- el doble central y cada brazo, con sus fichas, su extremo y si está libre;
- a quién le toca, si se puede cambiar y quién cambió;
- lo que se sabe que no tiene cada uno, la última jugada, el marcador y las manos terminadas.

#### Scenario: Ve los brazos
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** ve sus fichas, el doble central y los brazos, y cuántas fichas tienen los demás

### Requirement: Lo que se oculta en la vista de la Garrafina
La vista MUST NOT incluir las fichas de los demás ni las del montón mientras dura la mano, salvo que el jugador haya cambiado: entonces MUST ver las del montón, que son las suyas. Un espectador MUST ver lo mismo, salvo la mano propia.

#### Scenario: Sin fichas ajenas
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** no ve cuáles son las fichas de los demás ni las del montón

#### Scenario: Quien cambió ve el montón
- **WHEN** un jugador cambió sus fichas por el montón
- **THEN** su vista incluye las fichas del montón, y la de los demás no
