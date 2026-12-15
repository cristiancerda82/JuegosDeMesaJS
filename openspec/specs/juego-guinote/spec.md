# juego-guinote Specification

## Purpose
TBD - created by archiving change juego-guinote. Update Purpose after archive.

## Requirements

### Requirement: Orden y valor de las cartas
Las cartas del Guiñote MUST ordenarse, de mayor a menor, así: as (11 puntos), tres (10), rey (4), sota (3), caballo (2), 7, 6, 5, 4 y 2 (0 puntos). La última baza de la mano MUST sumar 10 puntos más (10 de últimas), así que sin cantes una mano reparte 130 puntos.

#### Scenario: La sota gana al caballo
- **WHEN** sin triunfos en la baza se juegan el caballo de oros y después la sota de oros
- **THEN** gana la sota de oros

#### Scenario: Total sin cantes
- **WHEN** termina una mano sin cantes
- **THEN** los puntos de los dos bandos suman 130

### Requirement: Preparación de la mano
Cada jugador MUST recibir 6 cartas, con 2 jugadores o con 4 en 2 parejas de compañeros enfrentados. La carta siguiente MUST ponerse boca arriba al fondo del mazo: es la muestra, su palo es el triunfo y es la última carta que se roba. Sale el jugador siguiente al repartidor, y el reparto pasa al siguiente en cada mano.

#### Scenario: Reparto de 2 jugadores
- **WHEN** empieza una mano de 2 jugadores
- **THEN** cada jugador tiene 6 cartas, hay una muestra que define el triunfo y el mazo tiene 27 cartas además de la muestra

#### Scenario: Reparto de 4 jugadores
- **WHEN** empieza una mano de 4 jugadores
- **THEN** cada jugador tiene 6 cartas, hay una muestra que define el triunfo y el mazo tiene 15 cartas además de la muestra

### Requirement: Quién gana la baza
Si en la baza hay algún triunfo, MUST ganar el triunfo de mayor rango. Si no hay triunfos, MUST ganar la carta de mayor rango del palo de salida. El ganador se lleva la baza y sale en la siguiente.

#### Scenario: Gana el triunfo
- **WHEN** con triunfo en copas se juegan el as de oros y el 4 de copas
- **THEN** gana el 4 de copas

### Requirement: Robo
Tras cada baza y mientras quede mazo, cada jugador MUST robar una carta en orden de turno, empezando por el ganador de la baza. La muestra es la última carta que se roba.

#### Scenario: Robo tras la baza
- **WHEN** termina una baza y quedan cartas en el mazo
- **THEN** todos vuelven a tener 6 cartas y el ganador de la baza robó primero

### Requirement: Arrastre
Mientras quede mazo (incluida la muestra), cualquier carta de la mano MUST ser una jugada legal. Cuando se agota el mazo empieza el arrastre. En el arrastre, cada jugador MUST seguir el palo de salida si lo tiene y ganar la baza con él si puede. Si no tiene ese palo, MUST jugar triunfo si tiene y superar el triunfo más alto de la baza si puede. Si no tiene ni el palo de salida ni triunfo, puede jugar cualquier carta.

#### Scenario: Libre con mazo
- **WHEN** aún queda mazo
- **THEN** todas las cartas de la mano son jugadas legales

#### Scenario: Asistir y montar en el arrastre
- **WHEN** en el arrastre la salida es el caballo de espadas y el jugador tiene el 2 y la sota de espadas
- **THEN** solo la sota de espadas es una jugada legal

#### Scenario: Fallar en el arrastre
- **WHEN** en el arrastre el jugador no tiene el palo de salida y tiene triunfos
- **THEN** solo sus triunfos son jugadas legales, y si alguno supera al triunfo más alto de la baza, solo esos

### Requirement: Montar sobre el compañero
La configuración MUST indicar si, con 4 jugadores y en el arrastre, hay que superar la baza cuando ya la va ganando el compañero. Por defecto no es obligatorio: si la baza es del compañero, el jugador MUST seguir el palo de salida si lo tiene, pero puede jugar cualquier carta de ese palo, y si no lo tiene puede jugar cualquier carta.

#### Scenario: Baza del compañero en el arrastre
- **WHEN** con la opción por defecto el compañero va ganando la baza y el jugador tiene el palo de salida
- **THEN** cualquier carta de ese palo es una jugada legal, aunque no gane la baza

### Requirement: Cantes
El jugador que acaba de ganar una baza MUST poder, en su turno, antes de salir y mientras quede mazo, cantar una pareja de rey y sota del mismo palo que tenga en la mano. Vale 40 puntos si es del palo de triunfo y 20 si no. Solo MUST poder hacer un cante por cada baza ganada, y cada palo solo se puede cantar una vez por mano. Los puntos del cante se suman a su bando, y el cante MUST ser visible para todos los jugadores.

#### Scenario: Cantar las 40
- **WHEN** el jugador que ganó la última baza tiene el rey y la sota de triunfo, no se cantaron y queda mazo
- **THEN** cantar las 40 está entre sus acciones legales y, al hacerlo, su bando suma 40 puntos y sigue siendo su turno para salir

#### Scenario: Sin baza ganada no se canta
- **WHEN** un jugador tiene el rey y la sota de un palo pero no ganó la última baza
- **THEN** cantar no está entre sus acciones legales

#### Scenario: En el arrastre no se canta
- **WHEN** el jugador gana una baza después de agotarse el mazo y tiene el rey y la sota de un palo sin cantar
- **THEN** cantar no está entre sus acciones legales

#### Scenario: Un cante por baza
- **WHEN** un jugador ya cantó tras ganar una baza y tiene otra pareja
- **THEN** no puede volver a cantar hasta ganar otra baza

### Requirement: Cambio del 7 de triunfo
El jugador que tiene el 7 de triunfo MUST poder cambiarlo por la muestra en su turno, antes de jugar, mientras quede en el mazo al menos una carta además de la muestra. Si la muestra es un 7 o una carta menor, el cambio se hace con el 2 de triunfo. La configuración MUST permitir desactivar el cambio, permitirlo siempre o exigir que su bando haya ganado al menos una baza antes (por defecto).

#### Scenario: Cambio tras ganar una baza
- **WHEN** con la opción por defecto el jugador en turno tiene el 7 de triunfo, su bando ya ganó una baza y queda mazo
- **THEN** cambiar la muestra está entre sus acciones legales y, al hacerlo, el 7 queda como muestra y la antigua muestra pasa a su mano

#### Scenario: Sin bazas no se cambia
- **WHEN** con la opción por defecto el jugador tiene el 7 de triunfo y su bando no ganó ninguna baza
- **THEN** cambiar la muestra no está entre sus acciones legales

### Requirement: Fin de la mano
La mano MUST terminar cuando se juegan todas las cartas. Los puntos de la mano de cada bando son los de sus bazas, sus cantes y los 10 de últimas, y MUST sumarse a los puntos acumulados de la partida.

#### Scenario: Puntos con cantes
- **WHEN** termina la mano, un bando suma 70 en bazas más un cante de 20 y el otro 60
- **THEN** la mano queda 90 a 60 y esos puntos se suman a los totales de cada bando

### Requirement: Partida a 101 con vueltas
La partida MUST jugarse a 101 puntos por defecto, y la configuración MUST permitir otra meta. Al terminar una mano, si algún bando alcanza la meta con sus puntos acumulados, la partida termina y gana el bando con más puntos. Si ningún bando la alcanza, o si los dos la alcanzan con los mismos puntos, se juega otra mano (de vueltas) y los puntos se siguen acumulando.

#### Scenario: Gana en la primera mano
- **WHEN** termina la primera mano 105 a 25
- **THEN** la partida termina y gana el bando de 105

#### Scenario: De vueltas
- **WHEN** termina la primera mano 70 a 60
- **THEN** se reparte otra mano y la partida sigue con los totales 70 y 60

#### Scenario: Los dos pasan de la meta
- **WHEN** al terminar una mano de vueltas los totales quedan 140 a 120
- **THEN** la partida termina y gana el bando de 140

### Requirement: Vista del jugador
La vista de cada jugador MUST mostrar su propia mano, el número de cartas de los demás (incluido su compañero), la muestra y el palo de triunfo, las cartas que quedan en el mazo, si se está en el arrastre, la baza en curso, la última baza, las bazas ganadas por cada jugador, los cantes de la mano (quién, qué palo y cuántos puntos), los resultados de las manos anteriores y los puntos acumulados de cada bando. La vista MUST NOT mostrar las cartas en mano de los demás jugadores ni el orden del mazo.

#### Scenario: Mano del compañero oculta
- **WHEN** se pide la vista de un jugador en una partida de 4
- **THEN** no contiene ninguna carta de la mano de su compañero ni del mazo

### Requirement: Sobrefallo libre en el Guiñote
La configuración MUST tener la opción de sobrefallo libre, desactivada por defecto. Una configuración sin esta opción MUST jugarse como si estuviera desactivada.

Con la opción activa, en el arrastre, el jugador MUST poder jugar cualquier carta de su mano cuando se cumplen tres condiciones:
- no tiene el palo de salida;
- tiene triunfos;
- ninguno de sus triunfos supera al triunfo que va ganando la baza.

Si la baza no la va ganando un triunfo, sigue obligado a fallar con triunfo.

#### Scenario: Sin poder superar el fallo en el arrastre
- **WHEN** con el sobrefallo libre activo, en el arrastre, un rival ha fallado con el rey de triunfo y el jugador, sin el palo de salida, solo tiene el 2 de triunfo y cartas de otros palos
- **THEN** cualquier carta de su mano es una jugada legal

#### Scenario: Opción desactivada en el arrastre
- **WHEN** con la opción por defecto se da la misma situación
- **THEN** solo el 2 de triunfo es una jugada legal

### Requirement: Guiñote arrastrado
La configuración del Guiñote MUST admitir la modalidad `arrastrado`, de 3, 4 o 5 jugadores, cada uno por su cuenta. Sin modalidad, o con `clasico`, el Guiñote MUST jugarse como hasta ahora, de 2 o de 4 en parejas. Crear una partida del arrastrado con otro número de jugadores, o del clásico con 3 o 5, MUST dar un error.

En el arrastrado:
- **Baraja y valores:** la de 40 cartas, con el orden y los tantos del Guiñote (As 11, Tres 10, Rey 4, Sota 3, Caballo 2).
- **Reparto, sin mazo:**
  - con 3, 13 cartas a cada uno; la que sobra queda boca arriba como pinte, marca el triunfo, es visible para todos y no se juega;
  - con 4, 10 cartas a cada uno, y con 5, 8; la última carta repartida, del que reparte, marca el triunfo y es visible para todos mientras siga en su mano.
- **Salida:** sale el jugador siguiente al que reparte, y quien gana una baza sale en la siguiente. En cada mano reparte el siguiente.
- **Cambio del pinte:** con 3, durante la primera baza y antes de echar carta, quien tiene el 7 de triunfo MUST poder cambiarlo por el pinte (el 2 de triunfo si el pinte es un 7 o menor). Con 4 o 5 no hay cambio.
- **Obligaciones, desde la primera baza:**
  - seguir el palo de salida y montar si se puede;
  - sin el palo, fallar con triunfo y pisar el fallo más alto si se puede.
  - La configuración MUST tener la opción del contrafallo, desactivada por defecto: con ella, quien no puede pisar el fallo de otro puede echar cualquier carta.
- **Cantes:**
  - quien acaba de ganar una baza MUST poder, en su turno y antes de salir, cantar una pareja de Rey y Sota del mismo palo que tenga en la mano: 40 si es del palo de triunfo y 20 si no;
  - un solo cante por baza ganada, cada palo una vez por mano, y si tiene las cuarenta MUST cantarlas antes que unas veinte;
  - quien tiene los cuatro Reyes o las cuatro Sotas MUST poder cantar el tute en las mismas condiciones; el tute cierra la mano y gana la partida.
- **Fin de la mano:** cuando se juegan todas las cartas. Cada uno suma los tantos de sus bazas, sus cantes y, si ganó la última baza, 10 de últimas, y los suma a sus tantos acumulados.
- **Fin de la partida:** cuando, al terminar una mano, alguien alcanza la meta (101 por defecto) con sus tantos acumulados. Gana quien tiene más tantos; si varios empatan en lo más alto, se juega otra mano.

La vista de cada jugador MUST mostrar su mano, cuántas cartas tienen los demás, el pinte o la carta de triunfo del que reparte, la baza en curso y la última, las bazas, los tantos de las bazas y los cantes de cada uno en la mano, los resultados de las manos anteriores y los tantos acumulados. MUST NOT mostrar las cartas en mano de los demás.

#### Scenario: Reparto con 3
- **WHEN** empieza una mano del arrastrado de 3
- **THEN** cada uno tiene 13 cartas, no hay mazo y el pinte, boca arriba, marca el triunfo

#### Scenario: Reparto con 5
- **WHEN** empieza una mano del arrastrado de 5
- **THEN** cada uno tiene 8 cartas y el triunfo es el palo de la última carta del que reparte

#### Scenario: La Sota canta
- **WHEN** el jugador acaba de ganar una baza y tiene el Rey y la Sota de copas, que no es triunfo
- **THEN** puede cantar las veinte en copas; con el Rey y el Caballo de copas, no

#### Scenario: Las cuarenta antes que las veinte
- **WHEN** el jugador acaba de ganar una baza y tiene el Rey y la Sota de triunfo y los de otro palo
- **THEN** solo puede cantar las cuarenta

#### Scenario: Pisar el fallo
- **WHEN** la salida es de oros, un rival ha fallado con la Sota de triunfo y el jugador, sin oros, tiene el Rey y el 4 de triunfo
- **THEN** solo puede jugar el Rey de triunfo; con el contrafallo y solo el 4 de triunfo, puede jugar cualquier carta

#### Scenario: Partida a 101
- **WHEN** al terminar una mano los acumulados quedan 105, 90 y 40
- **THEN** la partida termina y gana el de 105

#### Scenario: Empate en lo más alto
- **WHEN** al terminar una mano dos jugadores quedan con 110 y el tercero con 60
- **THEN** se juega otra mano

#### Scenario: Sin modalidad, el clásico
- **WHEN** se crea una partida del Guiñote con una configuración sin modalidad
- **THEN** se juega el Guiñote clásico, igual que antes
