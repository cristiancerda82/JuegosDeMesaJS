# juego-domino Specification

## Purpose
TBD - created by archiving change juego-domino. Update Purpose after archive.

## Requirements

### Requirement: Fichas, reparto y pozo del Dominó
El Dominó MUST jugarse con uno de dos juegos de fichas, según la opción:
- **Doble 6** (por defecto): las 28 fichas, cada combinación de dos números del 0 al 6 con los siete dobles.
- **Doble 9** (el dominó cubano): las 55 fichas del 0 al 9.

Los puntos de una ficha MUST ser la suma de sus dos números.

Se MUST poder jugar:
- con 4 jugadores en parejas (0 y 2 contra 1 y 3), que es la modalidad por defecto;
- con 2, 3 o 4 jugadores, cada uno por su cuenta;
- con doble 9, también con 5 o 6 jugadores, cada uno por su cuenta.

Con doble 6, la partida MUST rechazar más de 4 jugadores.

Al empezar cada mano, las fichas MUST barajarse con la semilla y repartirse; las que sobran forman el pozo, boca abajo:
- **Doble 6 con la puntuación clásica:** 7 fichas a cada jugador. El pozo queda en 14 fichas con 2 jugadores, 7 con 3 y ninguna con 4.
- **Doble 6 con Siempre cinco o con Treses y cincos:** 7 fichas a cada jugador con 2 jugadores y 5 con 3 o 4. El pozo queda en 14, 13 u 8 fichas.
- **Doble 6 con Bergen:** 6 fichas a cada jugador. El pozo queda en 16, 10 o 4 fichas.
- **Doble 9, con cualquier puntuación:** 10 fichas a cada jugador, salvo con 6, que reciben 9. El pozo queda en 35 fichas con 2 jugadores, 25 con 3, 15 con 4, 5 con 5 y 1 con 6.

Una partida o una sala sin la opción de fichas MUST jugarse con doble 6.

#### Scenario: Reparto en parejas
- **WHEN** empieza una partida de 4 en parejas con doble 6
- **THEN** cada jugador tiene 7 fichas, no hay pozo y la línea está vacía

#### Scenario: Reparto a 2
- **WHEN** empieza una partida de 2 jugadores con doble 6
- **THEN** cada uno tiene 7 fichas y quedan 14 en el pozo

#### Scenario: Dominó cubano a 6
- **WHEN** empieza una partida de 6 jugadores con doble 9
- **THEN** cada uno tiene 9 fichas y queda 1 en el pozo

#### Scenario: Seis con doble 6
- **WHEN** se intenta crear una partida de 6 jugadores con doble 6
- **THEN** la partida se rechaza

#### Scenario: Siempre cinco a 4
- **WHEN** empieza una partida de Siempre cinco de 4 en parejas con doble 6
- **THEN** cada jugador tiene 5 fichas y quedan 8 en el pozo

#### Scenario: Bergen a 3
- **WHEN** empieza una partida de Bergen de 3 jugadores con doble 6
- **THEN** cada jugador tiene 6 fichas y quedan 10 en el pozo

### Requirement: La salida del Dominó
En la primera mano de la partida MUST salir el jugador que tiene el doble más alto, y su única jugada MUST ser ese doble. Si nadie tiene un doble, MUST salir quien tiene la ficha de más puntos (y, a igualdad de puntos, la del número mayor), con esa ficha.

En Bergen, en la primera mano MUST salir en cambio el jugador que tiene el doble más bajo, con ese doble. Si nadie tiene un doble, MUST salir quien tiene la ficha de menos puntos (y, a igualdad de puntos, la del número menor), con esa ficha.

En las manos siguientes MUST salir el jugador que ganó la mano anterior, con la ficha que quiera; si la mano anterior terminó sin ganador, MUST salir el jugador siguiente al que salió en ella.

#### Scenario: Sale el doble seis
- **WHEN** empieza una partida de 4 jugadores
- **THEN** le toca a quien tiene el doble seis, y su única jugada es ponerlo

#### Scenario: Bergen sale con el doble más bajo
- **WHEN** empieza una partida de Bergen en la que los dobles repartidos son el 1-1, el 3-3 y el 6-6
- **THEN** le toca a quien tiene el 1-1, su única jugada es ponerlo y su bando suma 2 puntos

#### Scenario: Sale el ganador
- **WHEN** termina la primera mano con un dominó de un jugador
- **THEN** en la segunda mano le toca salir a ese jugador, que puede poner cualquier ficha

### Requirement: Poner, robar y pasar en el Dominó
En su turno, el jugador MUST poner una ficha de su mano que tenga un número igual al de uno de los dos extremos de la línea, junto a ese extremo; el extremo nuevo es el otro número de la ficha. Si la ficha casa con los dos extremos y son distintos, el jugador MUST elegir en cuál la pone.

Si no tiene ninguna ficha que case, lo que hace MUST depender del modo de robo:
- **Robar hasta poder** (por defecto): MUST robar una ficha del pozo y seguir robando de una en una mientras no pueda poner. Si no queda pozo, MUST pasar.
- **Robar una:** MUST robar una sola ficha. Si esa ficha casa, MUST ponerla, y es su única jugada. Si no casa, el turno pasa al siguiente con la ficha en su mano. Si no queda pozo, MUST pasar.
- **Sin robar:** MUST pasar. El pozo se queda apartado toda la mano.

Una partida o una sala sin la opción de robo MUST jugar con «robar hasta poder».

La vista MUST apuntar que un jugador no tiene ninguno de los dos números de los extremos cuando pasa, y también cuando, con «robar una», roba una ficha que no casa y se le pasa el turno. En ese momento no tiene ninguna ficha con esos números, tampoco la robada. Robar hasta poder no apunta nada, porque la ficha robada puede tener esos números. Lo apuntado de un jugador MUST olvidarse cuando pone una ficha o roba otra.

#### Scenario: Elegir el extremo
- **WHEN** los extremos son el 2 y el 5 y el jugador pone el 2-5
- **THEN** puede ponerlo junto al 2, dejando un 5 en ese extremo, o junto al 5, dejando un 2

#### Scenario: Robar hasta poder
- **WHEN** en una partida a 2 el jugador no tiene ninguna ficha que case y queda pozo
- **THEN** su única jugada es robar, y le sigue tocando hasta que pueda poner o se acabe el pozo

#### Scenario: Robar una que casa
- **WHEN** con «robar una» el jugador no puede poner, roba y la ficha robada casa con un extremo
- **THEN** su única jugada es poner esa ficha

#### Scenario: Robar una que no casa
- **WHEN** con «robar una» el jugador roba una ficha que no casa
- **THEN** la ficha queda en su mano, la vista apunta que no tiene los números de los extremos y le toca al siguiente

#### Scenario: Sin robar
- **WHEN** con «sin robar» y pozo el jugador no tiene ninguna ficha que case
- **THEN** su única jugada es pasar, y la vista apunta que no tiene los números de los extremos

#### Scenario: Pasar
- **WHEN** en una partida de 4 con doble 6 el jugador no tiene ninguna ficha que case
- **THEN** su única jugada es pasar, y la vista apunta que no tiene los números de los extremos

### Requirement: Dominó y cierre
La mano MUST terminar de una de estas dos formas:
- **Con dominó:** en cuanto un jugador pone su última ficha. Su bando gana la mano.
- **Con cierre:** en cuanto nadie puede poner ni robar. Con «sin robar», el pozo no cuenta.

Los puntos de la mano dependen de la puntuación. «Lo que le queda» a un bando es la suma de los puntos de las fichas de sus jugadores. «Redondear a 5» es llevar al múltiplo de 5 más cercano: si sobran 1 o 2, hacia abajo; si sobran 3 o 4, hacia arriba.
- **Clásica:**
  - con dominó, el bando ganador suma lo que les queda a los rivales: en parejas, a los dos rivales; sin parejas, a todos los demás;
  - con cierre, gana el bando al que le queda menos y suma lo que les queda a los rivales. Si los bandos a los que les queda menos empatan, nadie suma.
- **Siempre cinco:**
  - con dominó, el bando ganador suma lo que le queda a cada rival, redondeado a 5 bando por bando;
  - con cierre, gana el bando al que le queda menos y suma la diferencia con cada rival, todas juntas y redondeadas a 5. Si los bandos a los que les queda menos empatan, nadie suma.
- **Treses y cincos:** como en Siempre cinco, pero suma una quinta parte de lo redondeado: un punto por cada 5.
- **Bergen:**
  - con dominó, el bando ganador suma 1 punto;
  - con cierre, gana el bando con menos dobles en la mano y, a igualdad de dobles, aquel al que le queda menos, y suma 1 punto. Si siguen empatados, nadie suma.

Con la opción de capicúa activada (por defecto, desactivada), una mano de puntuación clásica que termina con dominó MUST valer el doble de puntos si la última ficha casaba con los dos extremos de la línea y estos eran distintos. La capicúa MUST valer con los dos juegos de fichas. La partida MUST rechazar la capicúa con una puntuación que no sea la clásica. Una partida o una sala sin la opción MUST jugarse sin capicúa.

Al terminar, la mano MUST quedar apuntada con:
- su ganador y el motivo;
- los puntos del final y si hubo capicúa;
- los puntos que hizo cada bando durante la mano;
- las fichas que le quedaban a cada uno, que pasan a verse.

#### Scenario: Dominó en parejas
- **WHEN** un jugador pone su última ficha y a los dos rivales les quedan fichas de 12 y 9 puntos
- **THEN** su pareja suma 21 puntos

#### Scenario: Cierre
- **WHEN** nadie puede poner, no queda pozo y a un bando le quedan 10 puntos y al otro 18
- **THEN** gana la mano el bando de 10 y suma 18

#### Scenario: Cierre sin robar
- **WHEN** con «sin robar» quedan fichas en el pozo pero nadie puede poner
- **THEN** la mano termina con cierre

#### Scenario: Capicúa
- **WHEN** con la capicúa activada los extremos son el 3 y el 5, un jugador domina con el 3-5 y a los rivales les quedan 20 puntos
- **THEN** su bando suma 40 puntos y la mano queda apuntada como capicúa

#### Scenario: Sin capicúa con los extremos iguales
- **WHEN** con la capicúa activada los dos extremos son el 4 y un jugador domina con el 4-6
- **THEN** la mano vale los puntos normales

#### Scenario: Siempre cinco redondea
- **WHEN** en Siempre cinco a 3 un jugador domina y a los rivales les quedan 11 y 8 puntos
- **THEN** suma 20 puntos (10 + 10)

#### Scenario: Cierre en Siempre cinco
- **WHEN** en Siempre cinco a 2 la mano se cierra y a uno le quedan 6 puntos y al otro 19
- **THEN** gana el de 6 y suma 15 (la diferencia, 13, redondeada)

#### Scenario: Treses y cincos al final
- **WHEN** en Treses y cincos a 2 un jugador domina y al rival le quedan 13 puntos
- **THEN** suma 3 puntos (13 redondeado a 15, entre 5)

#### Scenario: Cierre en Bergen
- **WHEN** en Bergen a 3 la mano se cierra, el primero tiene un doble y los otros dos ninguno, y a ellos les quedan 9 y 14 puntos
- **THEN** gana la mano el de 9 y suma 1 punto

#### Scenario: Capicúa solo en la clásica
- **WHEN** se intenta crear una partida de Siempre cinco con capicúa
- **THEN** la partida se rechaza

### Requirement: Partida del Dominó
Los puntos de la partida MUST depender de la puntuación:
- **Clásica:** 100 por defecto, o 50 o 200.
- **Siempre cinco:** 100 por defecto, o 150 o 200.
- **Treses y cincos:** 61 por defecto, o 31 o 121.
- **Bergen:** 15 por defecto, o 10 o 21.

La partida MUST rechazar unos puntos que no correspondan a su puntuación.

La partida MUST decidirse al terminar una mano: si algún bando llega a los puntos de la partida o los supera, la partida termina y gana el bando con más puntos. Si un bando llega en mitad de la mano con los puntos de las jugadas, la mano MUST seguir hasta su final. Tras cada mano que no termina la partida, MUST empezar otra con un reparto nuevo. La partida MUST poder terminarse antes por acuerdo, con el marcador de las manos terminadas.

#### Scenario: Fin de la partida
- **WHEN** en una partida a 100 un bando que tiene 88 puntos gana una mano de 15
- **THEN** la partida termina y gana ese bando, con 103 puntos

#### Scenario: Se llega en mitad de la mano
- **WHEN** en Siempre cinco a 100 un bando pasa de 95 a 105 con una jugada a mitad de mano
- **THEN** la mano sigue y la partida se decide al terminarla

#### Scenario: Puntos que no corresponden
- **WHEN** se intenta crear una partida de Bergen a 100
- **THEN** la partida se rechaza

### Requirement: Vista del Dominó
La vista de un jugador MUST incluir:
- sus fichas;
- cuántas fichas tiene cada uno y cuántas quedan en el pozo;
- la línea, con la orientación de cada ficha, y los dos extremos;
- a quién le toca y quién salió;
- con «robar una», la ficha que acaba de robar si tiene que ponerla (solo en su vista);
- los números que se sabe que no tiene cada jugador;
- la última jugada, con los puntos que hizo;
- los puntos que lleva cada bando en la mano en curso;
- el marcador y las manos terminadas.

MUST NOT incluir las fichas de los demás ni las del pozo mientras dura la mano. Un espectador MUST ver lo mismo salvo la mano propia y la ficha robada.

#### Scenario: Sin fichas ajenas
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** ve sus fichas y cuántas tienen los demás, pero no cuáles

#### Scenario: Puntos de la jugada en la vista
- **WHEN** en Siempre cinco un rival pone una ficha que deja los extremos en 10
- **THEN** la vista muestra esa jugada con 10 puntos, y el marcador y los puntos de la mano de su bando con 10 más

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

### Requirement: Puntos de cada jugada en el Dominó
Un extremo MUST valer su número, o el doble si su ficha es un doble; con una sola ficha en la línea, cuenta la ficha entera. Tras poner, el bando de quien puso MUST sumar al momento:
- **Siempre cinco:** la suma de los extremos, si es múltiplo de 5 y no es 0.
- **Treses y cincos:** un punto por cada 3 de la suma si es múltiplo de 3, más uno por cada 5 si es múltiplo de 5.
- **Bergen:** con los dos extremos en el mismo número, 2 puntos, o 3 si uno es un doble; y 2 por salir con un doble.

#### Scenario: Siempre cinco con un doble en el extremo
- **WHEN** en Siempre cinco un extremo es el doble 4 y el jugador pone el 6-2 en el otro dejando un 2
- **THEN** su bando suma 10 puntos (8 + 2)

#### Scenario: Siempre cinco sin múltiplo
- **WHEN** en Siempre cinco los extremos quedan en 5 y 4 tras poner una ficha
- **THEN** nadie suma

#### Scenario: Salida con el doble cinco
- **WHEN** en Siempre cinco la mano empieza con el doble cinco
- **THEN** el bando que sale suma 10 puntos

#### Scenario: Treses y cincos con 15
- **WHEN** en Treses y cincos la suma de los extremos queda en 15
- **THEN** el bando de quien puso la ficha suma 8 puntos

#### Scenario: Treses y cincos con 10 y con 9
- **WHEN** en Treses y cincos la suma queda en 10, y en otra jugada en 9
- **THEN** la primera vale 2 puntos y la segunda 3

#### Scenario: Bergen con dos extremos iguales
- **WHEN** en Bergen los extremos son el 3 y el 5 y el jugador pone el 5-3 junto al 5
- **THEN** los dos extremos quedan en 3 y su bando suma 2 puntos

#### Scenario: Bergen con un doble en el extremo
- **WHEN** en Bergen un extremo es el doble 4 y el jugador deja el otro extremo en 4
- **THEN** su bando suma 3 puntos

#### Scenario: Bergen sale con un doble
- **WHEN** en Bergen la mano empieza con un doble
- **THEN** el bando que sale suma 2 puntos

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
