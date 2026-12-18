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
- **Doble 6:** 7 fichas a cada jugador. El pozo queda en 14 fichas con 2 jugadores, 7 con 3 y ninguna con 4.
- **Doble 9:** 10 fichas a cada jugador, salvo con 6, que reciben 9. El pozo queda en 35 fichas con 2 jugadores, 25 con 3, 15 con 4, 5 con 5 y 1 con 6.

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
- **Con dominó:** en cuanto un jugador pone su última ficha. Su bando gana la mano y suma los puntos de las fichas que les quedan a los rivales: en parejas, a los dos rivales; sin parejas, a todos los demás.
- **Con cierre:** en cuanto nadie puede poner ni robar. Con «sin robar», el pozo no cuenta. Gana el bando con menos puntos en la mano (en parejas, la suma de los dos) y suma los puntos de los rivales. Si los bandos con menos puntos empatan, nadie suma.

Con la opción de capicúa activada (por defecto, desactivada), una mano que termina con dominó MUST valer el doble de puntos si la última ficha casaba con los dos extremos de la línea y estos eran distintos. La capicúa MUST valer con los dos juegos de fichas. Una partida o una sala sin la opción MUST jugarse sin capicúa.

Al terminar, la mano MUST quedar apuntada con:
- su ganador y el motivo;
- los puntos y si hubo capicúa;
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

### Requirement: Vista del Dominó
La vista de un jugador MUST incluir:
- sus fichas;
- cuántas fichas tiene cada uno y cuántas quedan en el pozo;
- la línea, con la orientación de cada ficha, y los dos extremos;
- a quién le toca y quién salió;
- con «robar una», la ficha que acaba de robar si tiene que ponerla (solo en su vista);
- los números que se sabe que no tiene cada jugador;
- la última jugada;
- el marcador y las manos terminadas.

MUST NOT incluir las fichas de los demás ni las del pozo mientras dura la mano. Un espectador MUST ver lo mismo salvo la mano propia y la ficha robada.

#### Scenario: Sin fichas ajenas
- **WHEN** un jugador pide su vista en mitad de una mano
- **THEN** ve sus fichas y cuántas tienen los demás, pero no cuáles
