# juego-tamalou Specification

## Purpose
TBD - created by archiving change juego-tamalou. Update Purpose after archive.

## Requirements

### Requirement: Cartas y reparto del Tamalou
El Tamalou MUST jugarse con una baraja francesa de 52 cartas, de 2 a 6 jugadores, cada uno por su cuenta. Cada carta vale su número: el As 1, del 2 al 10 su número, la J 11, la Q 12 y la K 13.

Al empezar cada ronda:
- se MUST repartir 4 cartas boca abajo a cada jugador, en una fila de cuatro puestos que no se puede reordenar;
- se MUST poner una carta boca arriba, que empieza el pozo;
- el resto MUST quedar como mazo boca abajo;
- cada jugador MUST conocer solo sus 2 cartas del centro.

El reparto MUST pasar al siguiente jugador en cada ronda, y empieza a jugar el de su derecha. El orden de las cartas MUST salir del azar de la partida.

#### Scenario: Empezar una ronda a 4
- **WHEN** empieza una partida de Tamalou a 4
- **THEN** cada jugador tiene 4 cartas boca abajo, conoce las 2 del centro, hay una carta en el pozo y quedan 35 en el mazo

### Requirement: El turno del Tamalou
En su turno, el jugador MUST elegir una de estas opciones:
- **Robar del mazo.** Ve la carta robada y después MUST cambiarla por una carta de su fila o descartarla.
  - Al cambiarla, la carta de la fila va boca arriba al pozo y la robada ocupa su puesto boca abajo; el jugador la conoce.
- **Tomar la carta del pozo.** MUST cambiarla por una carta de su fila.
  - La carta tomada queda boca arriba en ese puesto, a la vista de todos.
  - La de la fila va boca arriba al pozo.
- **Cantar «¡Tamalou!»**, si nadie lo ha cantado en la ronda. Termina su turno sin robar.

Una carta boca arriba en una fila MUST seguir a la vista de todos hasta que salga de la fila.

#### Scenario: Cambiar la carta robada
- **WHEN** un jugador roba un 2 y lo cambia por la carta de su primer puesto
- **THEN** esa carta va boca arriba al pozo y el 2 queda boca abajo en el primer puesto, y el jugador sabe que es un 2

#### Scenario: Tomar del pozo
- **WHEN** un jugador toma un 3 del pozo y lo cambia por la carta de su tercer puesto
- **THEN** el 3 queda boca arriba en el tercer puesto y la carta que había va al pozo

### Requirement: Los poderes del Tamalou
Cuando un jugador roba del mazo una carta del 7 a la Q y la descarta sin cambiarla, MUST poder usar su poder, o no usarlo:
- **7 y 8, mirar:** ve una carta boca abajo de su fila, que sigue boca abajo en su puesto.
- **9 y 10, espiar:** ve una carta boca abajo de la fila de un rival, que sigue boca abajo en su puesto.
- **J y Q, cambiar:** cambia una carta de su fila por una de la fila de un rival, sin verlas. Cada carta conserva su estado (boca arriba o boca abajo) y ocupa el puesto de la otra.

Lo que ve cada uno MUST ser solo para él. Todos MUST saber qué puesto se miró, se espió o se cambió.

Las cartas descartadas tras cambiarlas por una de la fila, y las del pozo, no dan poder.

#### Scenario: Mirar con un 7
- **WHEN** un jugador roba un 7, lo descarta y mira su primer puesto
- **THEN** conoce esa carta y los demás solo saben que miró su primer puesto

#### Scenario: Cambiar con una J
- **WHEN** un jugador roba una J, la descarta y cambia su cuarto puesto por el segundo de un rival
- **THEN** las dos cartas se intercambian de fila, y el jugador que las conocía sigue sabiendo cuáles son y dónde están

#### Scenario: El pozo no da poder
- **WHEN** un jugador toma un 9 del pozo
- **THEN** no puede espiar

### Requirement: Igualar en el Tamalou
Con la opción de igualar (activada por defecto), cada vez que una carta va al pozo se MUST abrir la ronda de igualar. Por orden de juego, empezando por quien descartó, cada jugador MUST poder tirar al pozo una carta de su fila, aunque no la conozca, o pasar.
- **Si la carta tiene el mismo número que la de arriba del pozo,** sale de la fila (su puesto queda vacío) y el jugador puede volver a igualar.
- **Si no,** la carta queda boca arriba en su puesto y el jugador roba la carta de arriba del mazo como castigo. La añade a su fila en un puesto nuevo, boca abajo y sin verla; si el mazo está vacío, no hay carta de castigo. Después ya no iguala más en esa ronda de igualar.
- **Quien pasa** ya no iguala más en esa ronda de igualar.

Las cartas tiradas al igualar no dan poder ni abren otra ronda de igualar.

Sin la opción, no hay ronda de igualar.

#### Scenario: Igualar con acierto
- **WHEN** un rival descarta un 5 y un jugador tira el 5 de su segundo puesto
- **THEN** el 5 sale de su fila y su segundo puesto queda vacío

#### Scenario: Igualar con error
- **WHEN** un rival descarta un 5 y un jugador tira una carta que resulta ser un 8
- **THEN** el 8 queda boca arriba en su puesto y el jugador recibe una carta de castigo boca abajo que no conoce

### Requirement: Fin de ronda y puntuación del Tamalou
Cuando un jugador canta «¡Tamalou!», cada uno de los demás MUST jugar un turno más y la ronda termina. La ronda también MUST terminar si al acabar un turno el mazo está vacío.

Al terminar, se destapan todas las cartas y cada jugador suma lo que valen las de su fila; una fila vacía suma 0. Cada jugador se apunta:
- **Si se cantó y quien cantó tiene menos que todos los demás:** quien cantó 0, los demás su suma.
- **Si se cantó, nadie tiene menos que quien cantó y alguno empata con él:** quien cantó y los empatados 0, los demás su suma.
- **Si se cantó y alguno tiene menos que quien cantó:** los que tienen menos 0, quien cantó su suma más 10 de castigo, los demás su suma.
- **Si no se cantó:** cada uno su suma.

La partida MUST tener tantas rondas como jugadores, y gana quien tiene menos puntos al final. Con empate a puntos, ganan todos los empatados.

#### Scenario: Canta y tiene menos
- **WHEN** un jugador canta con 6 y los demás tienen 12, 9 y 20
- **THEN** se apunta 0 y los demás 12, 9 y 20

#### Scenario: Canta y otro tiene menos
- **WHEN** un jugador canta con 8 y los demás tienen 5, 8 y 15
- **THEN** quien cantó se apunta 18, el que tiene 5 se apunta 0, el que tiene 8 se apunta 8 y el último 15

#### Scenario: Se acaba el mazo
- **WHEN** se acaba el mazo sin que nadie haya cantado
- **THEN** cada jugador se apunta la suma de sus cartas

#### Scenario: Fin de la partida
- **WHEN** termina la cuarta ronda de una partida a 4
- **THEN** la partida acaba y gana quien tiene menos puntos

### Requirement: Vista del Tamalou
La vista de cada asiento MUST mostrar:
- de cada puesto de cada fila, si está vacío, boca arriba (con su carta), o boca abajo (con su carta solo si ese jugador la conoce);
- la carta de arriba del pozo y cuántas cartas tiene el mazo;
- la carta robada, solo a quien la robó;
- quién cantó «¡Tamalou!» y los turnos que quedan;
- la ronda, el repartidor y los puntos de cada ronda;
- la última acción, con el puesto mirado, espiado o cambiado, sin la carta vista.

La vista MUST NOT incluir ninguna carta boca abajo que ese jugador no conozca. Lo que un jugador conoce MUST mantenerse cuando su carta cambia de puesto o de fila por un cambio de un rival.

#### Scenario: Lo que no se conoce no se ve
- **WHEN** se pide la vista de un jugador al empezar la ronda
- **THEN** ve sus dos cartas del centro y ninguna otra carta boca abajo

#### Scenario: Lo conocido sigue a la carta
- **WHEN** un rival cambia con una Q la carta conocida del segundo puesto de un jugador
- **THEN** el jugador sigue viendo esa carta en el puesto de la fila del rival donde quedó
