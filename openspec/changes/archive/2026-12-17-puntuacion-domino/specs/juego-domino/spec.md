## ADDED Requirements

### Requirement: Puntuación del Dominó
El Dominó MUST jugarse con una de cuatro puntuaciones, según la opción:
- **Clásica** (por defecto): solo se puntúa al final de la mano.
- **Siempre cinco**, **Treses y cincos** y **Bergen**: además, se puntúa durante la mano según cómo quedan los extremos tras cada ficha.

Una partida o una sala sin la opción de puntuación MUST jugarse con la clásica.

#### Scenario: Sin la opción
- **WHEN** se crea una partida sin la opción de puntuación
- **THEN** se juega con la puntuación clásica y nadie suma durante la mano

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

## MODIFIED Requirements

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
