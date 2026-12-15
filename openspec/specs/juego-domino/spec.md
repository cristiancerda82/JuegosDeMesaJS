# juego-domino Specification

## Purpose
TBD - created by archiving change juego-domino. Update Purpose after archive.

## Requirements

### Requirement: Fichas, reparto y pozo del Dominó
El Dominó MUST jugarse con las 28 fichas del doble seis: cada combinación de dos números del 0 al 6, con los siete dobles. Los puntos de una ficha MUST ser la suma de sus dos números. Se MUST poder jugar:
- con 4 jugadores en parejas (0 y 2 contra 1 y 3), que es la modalidad por defecto;
- con 2, 3 o 4 jugadores, cada uno por su cuenta.

Al empezar cada mano, las fichas MUST barajarse con la semilla y repartirse 7 a cada jugador; las que sobran forman el pozo, boca abajo: 14 con 2 jugadores, 7 con 3 y ninguna con 4.

#### Scenario: Reparto en parejas
- **WHEN** empieza una partida de 4 en parejas
- **THEN** cada jugador tiene 7 fichas, no hay pozo y la línea está vacía

#### Scenario: Reparto a 2
- **WHEN** empieza una partida de 2 jugadores
- **THEN** cada uno tiene 7 fichas y quedan 14 en el pozo

### Requirement: La salida del Dominó
En la primera mano de la partida MUST salir el jugador que tiene el doble más alto, y su única jugada MUST ser ese doble. Si nadie tiene un doble, MUST salir quien tiene la ficha de más puntos (y, a igualdad de puntos, la del número mayor), con esa ficha. En las manos siguientes MUST salir el jugador que ganó la mano anterior, con la ficha que quiera; si la mano anterior terminó sin ganador, MUST salir el jugador siguiente al que salió en ella.

#### Scenario: Sale el doble seis
- **WHEN** empieza una partida de 4 jugadores
- **THEN** le toca a quien tiene el doble seis, y su única jugada es ponerlo

#### Scenario: Sale el ganador
- **WHEN** termina la primera mano con un dominó de un jugador
- **THEN** en la segunda mano le toca salir a ese jugador, que puede poner cualquier ficha

### Requirement: Poner, robar y pasar en el Dominó
En su turno, el jugador MUST poner una ficha de su mano que tenga un número igual al de uno de los dos extremos de la línea, junto a ese extremo; el extremo nuevo es el otro número de la ficha. Si la ficha casa con los dos extremos y son distintos, el jugador MUST elegir en cuál la pone. Si no tiene ninguna ficha que case, MUST robar una ficha del pozo, y seguir robando de una en una mientras no pueda poner; si no queda pozo, MUST pasar. Cuando un jugador pasa, la vista MUST apuntar que no tiene ninguno de los dos números de los extremos; lo apuntado de un jugador MUST olvidarse cuando pone una ficha. Robar no apunta nada, porque la ficha robada puede tener esos números.

#### Scenario: Elegir el extremo
- **WHEN** los extremos son el 2 y el 5 y el jugador pone el 2-5
- **THEN** puede ponerlo junto al 2, dejando un 5 en ese extremo, o junto al 5, dejando un 2

#### Scenario: Robar hasta poder
- **WHEN** en una partida a 2 el jugador no tiene ninguna ficha que case y queda pozo
- **THEN** su única jugada es robar, y le sigue tocando hasta que pueda poner o se acabe el pozo

#### Scenario: Pasar
- **WHEN** en una partida de 4 el jugador no tiene ninguna ficha que case
- **THEN** su única jugada es pasar, y la vista apunta que no tiene los números de los extremos

### Requirement: Dominó y cierre
La mano MUST terminar:
- **Con dominó:** en cuanto un jugador pone su última ficha. Su bando gana la mano y suma los puntos de las fichas que les quedan a los rivales (en parejas, los dos rivales; sin parejas, todos los demás).
- **Con cierre:** en cuanto nadie puede poner y no queda pozo. Gana el bando con menos puntos en la mano (en parejas, la suma de los dos) y suma los puntos de los rivales. Si los bandos con menos puntos empatan, nadie suma.

Al terminar, la mano MUST quedar apuntada con su ganador, el motivo, los puntos y las fichas que le quedaban a cada uno, que pasan a verse.

#### Scenario: Dominó en parejas
- **WHEN** un jugador pone su última ficha y a los dos rivales les quedan fichas de 12 y 9 puntos
- **THEN** su pareja suma 21 puntos

#### Scenario: Cierre
- **WHEN** nadie puede poner, no queda pozo y a un bando le quedan 10 puntos y al otro 18
- **THEN** gana la mano el bando de 10 y suma 18

### Requirement: Partida del Dominó
La partida MUST jugarse a 100 puntos por defecto, o a 50 o 200 según la opción. Tras cada mano que no termina la partida, MUST empezar otra con un reparto nuevo. Gana la partida el primer bando que llega a los puntos de la partida o los supera. La partida MUST poder terminarse antes por acuerdo, con el marcador de las manos terminadas.

#### Scenario: Fin de la partida
- **WHEN** en una partida a 100 un bando que tiene 88 puntos gana una mano de 15
- **THEN** la partida termina y gana ese bando, con 103 puntos

### Requirement: Vista del Dominó
La vista de un jugador MUST incluir:
- sus fichas;
- cuántas fichas tiene cada uno y cuántas quedan en el pozo;
- la línea, con la orientación de cada ficha, y los dos extremos;
- a quién le toca y quién salió;
- los números que se sabe que no tiene cada jugador;
- la última jugada;
- el marcador y las manos terminadas.

MUST NOT incluir las fichas de los demás ni las del pozo mientras dura la mano. Un espectador MUST ver lo mismo salvo la mano propia.

#### Scenario: Sin fichas ajenas
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** ve sus fichas y cuántas tienen los demás, pero no cuáles
