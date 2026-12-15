## ADDED Requirements

### Requirement: Modalidad habanero
La configuración del Tute MUST tener la modalidad `clasico` (por defecto) o `habanero`. Una configuración sin modalidad MUST jugarse como la clásica. La modalidad habanero MUST rechazarse con 3 o 4 jugadores.

En el habanero, con 2 jugadores:
- **Mientras queda mazo** (incluida la muestra): si la salida es de triunfo y el jugador tiene triunfos, solo sus triunfos son legales, sin obligación de montar. Con cualquier otra salida, toda la mano es legal.
- **Agotado el mazo:** las obligaciones de siempre.
- **Sin tute:** cantar el tute MUST NOT ser legal.
- **Lo demás** (reparto, robo, cantes, cambio del 7, 10 de últimas y resultado por puntos) es igual que en el clásico.

#### Scenario: Triunfo a triunfo con baceta
- **WHEN** en el habanero queda mazo, el rival sale con el caballo de triunfo y el jugador tiene el 4 de triunfo y cartas de otros palos
- **THEN** solo el 4 de triunfo es una jugada legal

#### Scenario: Otra salida con baceta
- **WHEN** en el habanero queda mazo y el rival sale con una carta que no es de triunfo
- **THEN** todas las cartas de la mano son jugadas legales

#### Scenario: Sin tute en el habanero
- **WHEN** en el habanero el jugador que ganó la última baza tiene los 4 reyes
- **THEN** cantar el tute no está entre sus acciones legales

#### Scenario: Modalidad inválida
- **WHEN** se crea un Tute de 3 jugadores con la modalidad habanero
- **THEN** la creación falla con un error

### Requirement: Capote en el habanero
En el habanero, durante la primera baza tras agotarse el mazo, el jugador en turno que aún no ha echado carta en esa baza MUST poder cantar capote, si nadie lo ha cantado en la mano. El capote MUST ser visible para los dos jugadores. Después:
- Si el rival de quien cantó capote gana una baza, la mano MUST terminar en el acto y la gana el rival.
- Si quien cantó capote gana las ocho bazas, gana la mano, sean cuales sean los puntos.
- El resultado de la mano MUST indicar si el capote se hizo o falló.

#### Scenario: Capote hecho
- **WHEN** en el habanero un jugador canta capote al acabarse el mazo y gana las ocho bazas, aunque sume menos puntos que el rival
- **THEN** gana la mano y el resultado indica capote hecho

#### Scenario: Capote fallido
- **WHEN** en el habanero un jugador canta capote y el rival gana la tercera baza tras el mazo
- **THEN** la mano termina en el acto, la gana el rival y el resultado indica capote fallido

#### Scenario: Fuera de tiempo
- **WHEN** en el habanero ya se ha resuelto la primera baza tras acabarse el mazo
- **THEN** cantar capote no está entre las acciones legales de ningún jugador

#### Scenario: Sin capote en el clásico
- **WHEN** en la modalidad clásica se agota el mazo
- **THEN** cantar capote no está entre las acciones legales

### Requirement: Cambio del pinte en el Tute arrastrado
Con 3 jugadores, durante la primera baza de la mano, el jugador en turno que aún no ha echado carta y tiene la carta de cambio del pinte MUST poder cambiarla por el pinte. Esa carta es el 7 de triunfo, o el 2 de triunfo si el pinte es un 7 o una carta menor. El pinte pasa a su mano y la carta de cambio queda boca arriba como pinte, sin jugarse. Si la opción del cambio del 7 es `no`, el cambio MUST NOT ser legal; cualquier otro valor lo permite.

#### Scenario: Cambiar el pinte
- **WHEN** en una partida de 3 el pinte es el rey de oros, nadie ha ganado aún una baza y el jugador en turno tiene el 7 de oros
- **THEN** cambiar el pinte está entre sus acciones legales y, al hacerlo, el rey de oros pasa a su mano, el 7 de oros queda como pinte y el triunfo sigue siendo oros

#### Scenario: Pasada la primera baza
- **WHEN** en una partida de 3 ya se ha resuelto una baza y el jugador en turno tiene el 7 de triunfo
- **THEN** cambiar el pinte no está entre sus acciones legales

### Requirement: Las cuarenta antes que las veinte en el Tute arrastrado
Con 3 jugadores, si el jugador puede cantar en el palo de triunfo, cantar en cualquier otro palo MUST NOT ser legal en ese turno.

#### Scenario: Obligado a cantar las cuarenta
- **WHEN** en una partida de 3 el jugador que ganó la última baza tiene rey y caballo de triunfo y de espadas, sin cantar
- **THEN** cantar las 40 está entre sus acciones legales y cantar las 20 en espadas no
