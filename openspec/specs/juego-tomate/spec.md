# juego-tomate Specification

## Purpose
TBD - created by archiving change juego-tomate. Update Purpose after archive.

## Requirements

### Requirement: Reparto y muestra del Tomate
El Tomate MUST jugarse con la baraja española de 40 cartas, de 3 a 6 jugadores (5 por defecto), cada uno por su cuenta.

En cada mano, quien da MUST:
1. poner 3 fichas en el plato, o las que le queden si tiene menos;
2. repartir 3 cartas a cada jugador que tiene fichas;
3. dejar boca arriba la carta siguiente del mazo, la **muestra**, cuyo palo es el triunfo.

Las cartas que sobran forman el mazo, boca abajo. El turno de dar pasa al siguiente jugador con fichas en cada mano, y es **mano** el siguiente a quien da. La primera mano la da el último asiento, así que el asiento 0 es mano.

#### Scenario: Reparto con 5 jugadores
- **WHEN** empieza una partida de 5 jugadores
- **THEN** cada uno tiene 3 cartas, la muestra está a la vista y marca el triunfo, quedan 24 cartas en el mazo y el plato tiene 3 fichas

### Requirement: Tomar la muestra
Antes de ver sus cartas, quien da MUST poder **tomar la muestra** o mirar sus cartas sin tomarla. Hasta que decide, solo ve la muestra.

Si la toma:
- la muestra pasa a su mano y se descarta en el acto de una de sus 4 cartas, boca abajo;
- juega la mano por obligación;
- necesita 2 bazas para no llevarse tomate.

#### Scenario: Tomar la muestra
- **WHEN** quien da toma la muestra
- **THEN** tiene 4 cartas, se descarta de una, sigue con 3 y está obligado a jugar

### Requirement: Jugar o pasar en el Tomate
Cada jugador, desde la mano hasta quien da, MUST decidir si **juega** o **pasa**, y las decisiones son visibles para todos. Quien pasa no juega cartas en esa mano, ni cobra ni paga.

Cuando todos han decidido:
- **si nadie juega**, la mano termina y el plato se queda entero para la mano siguiente;
- **si juega uno solo**, llega el turno de la baceta;
- **si juegan dos o más**, se juegan las bazas.

#### Scenario: Nadie juega
- **WHEN** pasan todos, también quien da
- **THEN** la mano termina sin cobros ni pagos y el plato pasa entero a la mano siguiente, donde quien da añade 3

### Requirement: La baceta
Si juega uno solo, los que pasaron MUST poder, por orden desde la mano, **tomar la baceta**: las 3 cartas de arriba del mazo, con las que juegan las bazas contra él. La toma el primero que quiere, y ya no se pregunta a los demás. Si nadie la toma, quien juega MUST cobrar el plato entero sin jugar.

La baceta MUST jugarse de una de estas dos formas, elegida antes de empezar la partida:
- **para la mesa** (por defecto): quien la toma no cobra ni paga. Sus bazas no se cobran y su parte queda en el plato.
- **para sí:** quien la toma cobra y paga como cualquier jugador, y se lleva tomate si no hace ninguna baza.

#### Scenario: Nadie toma la baceta
- **WHEN** juega solo el asiento 2 y los demás no toman la baceta
- **THEN** el asiento 2 cobra el plato entero y la mano termina

#### Scenario: Baceta para la mesa
- **WHEN** con la baceta para la mesa y un plato de 3, el que juega solo hace 1 baza y quien tomó la baceta hace 2
- **THEN** el que juega cobra 1 ficha, quien tomó la baceta no cobra nada y quedan 2 fichas en el plato

### Requirement: Bazas del Tomate
Los que juegan MUST jugar 3 bazas entre ellos, en orden de asiento y saltando a los que pasaron. Sale en la primera el primero que juega desde la mano, y cada baza la abre quien ganó la anterior.

El orden de las cartas es As, Tres, Rey, Caballo, Sota, 7, 6, 5, 4 y 2. Cada jugador MUST cumplir las obligaciones del Julepe:
- seguir el palo de salida y superar con él la carta que va ganando si puede;
- si no tiene el palo, jugar triunfo y superar el triunfo más alto si puede;
- si no tiene ni el palo ni triunfo, jugar cualquier carta.

#### Scenario: Fallar con triunfo
- **WHEN** la salida es de copas, el jugador no tiene copas y tiene un triunfo
- **THEN** tiene que jugar el triunfo

### Requirement: Cobro y tomate
Al terminar las 3 bazas, cada jugador que jugó MUST cobrar del plato la tercera parte de lo que valía al repartir por cada baza ganada, redondeada hacia abajo; lo que sobra se queda en el plato.

Se lleva **tomate** quien jugó y no hizo ninguna baza, o quien tomó la muestra e hizo menos de 2. Quien se lleva tomate MUST pagar lo que valía el plato al repartir, que va al plato de la mano siguiente; si no tiene tantas fichas, paga las que le queden.

Un jugador que se queda sin fichas MUST quedar eliminado. El resultado de cada mano MUST registrar:
- quién jugó y quién tomó la baceta;
- las bazas de cada uno;
- lo que cobró y lo que pagó cada uno;
- el plato y las fichas tras la mano.

#### Scenario: Cobro y tomate
- **WHEN** con un plato de 9 juegan tres jugadores y hacen 2, 1 y 0 bazas
- **THEN** cobran 6, 3 y 0 fichas, y el tercero paga 9 de tomate al plato de la mano siguiente

#### Scenario: Tomó la muestra y hace una baza
- **WHEN** quien tomó la muestra hace una sola baza
- **THEN** cobra esa baza y se lleva tomate igualmente

### Requirement: Fin de la partida del Tomate
Cada jugador MUST empezar con 30 fichas. La partida MUST terminar al acabar el número de manos configurado (12 por defecto, o 6 o 20), o antes si solo un jugador tiene fichas. Las fichas que queden en el plato no son de nadie. Ganan el jugador o los jugadores con más fichas, y la puntuación de cada uno son sus fichas.

#### Scenario: Fin por manos
- **WHEN** termina la duodécima mano
- **THEN** la partida termina y gana quien tiene más fichas

### Requirement: Vista del jugador del Tomate
La vista de cada jugador MUST mostrar:
- su mano (para quien da, solo la muestra hasta que decide si la toma) y el número de cartas de los demás;
- la muestra mientras esté en la mesa o en la mano de quien la tomó, y el triunfo;
- quién da, la mano, la fase y a quién le toca;
- quién juega, quién pasa y quién tomó la baceta o la muestra;
- la baza en curso, las bazas jugadas y las bazas de cada uno;
- el plato, las fichas de cada uno, los eliminados y el número de mano;
- los resultados de las manos anteriores.

MUST NOT mostrar las cartas en mano de los demás, ni las del mazo, ni la carta de la que se descartó quien tomó la muestra.

#### Scenario: Manos ajenas ocultas
- **WHEN** se pide la vista de un jugador
- **THEN** no contiene ninguna carta de la mano de los demás, ni del mazo, ni la descartada
