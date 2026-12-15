## ADDED Requirements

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
