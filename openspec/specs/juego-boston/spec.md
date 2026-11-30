# juego-boston Specification

## Purpose
TBD - created by archiving change juego-boston. Update Purpose after archive.

## Requirements

### Requirement: Baraja, reparto y triunfo del Boston
El Boston MUST jugarse entre 4 jugadores, cada uno por su cuenta, con la baraja francesa de 52 cartas. En cada mano MUST repartirse 13 cartas a cada uno; la última, la del que reparte, MUST descubrirse y su palo MUST ser el triunfo, y el que reparte MUST quedársela. El que reparte MUST pasar al siguiente jugador en cada mano jugada.

#### Scenario: Reparto
- **WHEN** empieza una partida
- **THEN** cada jugador tiene 13 cartas y la carta del triunfo es una de las del que reparte, a la vista de todos

### Requirement: El boston
La Jota de diamantes («el boston») MUST contar como un triunfo más y MUST ser la carta más alta del juego, por encima del As de triunfo. Si el triunfo es diamantes, el boston MUST ser la Jota de corazones. Las demás cartas de cada palo MUST ordenarse, de mayor a menor, As, Rey, Reina, Jota, 10 y así hasta el 2.

#### Scenario: El boston gana a la Reina de triunfo
- **WHEN** con el triunfo de picas un jugador echa la Reina de picas y otro, después, la Jota de diamantes
- **THEN** la baza la gana la Jota de diamantes

#### Scenario: Con triunfo de diamantes
- **WHEN** el triunfo es diamantes
- **THEN** el boston es la Jota de corazones, y la Jota de diamantes es un triunfo como los demás

### Requirement: Hablar en el Boston
Antes de jugar cada mano, empezando por el de la izquierda del que reparte, cada jugador MUST hablar una vez:
- **Paso:** no juega el contrato.
- **Pido:** se compromete a hacer al menos 5 bazas. Solo si nadie ha pedido ni declarado independencia.
- **Sostengo:** se asocia con quien pidió, y entre los dos se comprometen a hacer al menos 8 bazas. Solo si hay un pido sin sostén.
- **Independencia:** anula lo anterior y se compromete a hacer al menos 8 bazas él solo. Después, los demás solo pueden pasar.

Si todos pasan, el mismo repartidor MUST volver a repartir, y la mano no cuenta.

#### Scenario: Sostener un pido
- **WHEN** el primero pide y el segundo sostiene
- **THEN** los dos forman bando y tienen que hacer 8 bazas entre los dos

#### Scenario: Independencia
- **WHEN** después de un pido otro jugador declara independencia
- **THEN** el pido queda anulado y los demás solo pueden pasar

#### Scenario: Todos pasan
- **WHEN** los cuatro pasan
- **THEN** el mismo jugador vuelve a repartir y el plato no cambia

### Requirement: Bazas del Boston
Sale el de la izquierda del que reparte, y después quien gana cada baza. Cada jugador MUST seguir el palo de salida si puede (con el boston como triunfo); si no, MAY echar cualquier carta, sin obligación de fallar. La baza la MUST ganar el triunfo más alto o, si no hay triunfos, la carta más alta del palo de salida.

#### Scenario: No hay que fallar
- **WHEN** un jugador no tiene el palo de salida y tiene triunfos
- **THEN** puede echar cualquier carta de su mano

#### Scenario: Seguir el palo
- **WHEN** se sale de corazones y un jugador tiene corazones
- **THEN** solo puede echar corazones

### Requirement: Fichas y plato del Boston
Cada jugador MUST empezar con 0 fichas, que pueden ser negativas. Cuando el plato está vacío al empezar una mano, el que reparte MUST poner 8 fichas en el plato y cada uno de los demás 4.

Al acabar la mano, el bando del contrato (el declarante y, si lo hay, su sostén) MUST cumplir si hace al menos las bazas comprometidas entre todos sus jugadores:
- **Si cumple:** se lleva el plato (con dos socios, la mitad cada uno, y la ficha impar al declarante). Además, cada defensor paga a cada jugador del bando 16 fichas si el bando hizo las 13 bazas; si no, 10 con independencia, o una por cada baza de más con pido o sostén.
- **Si no cumple:** el bando dobla el plato poniendo en él otras tantas fichas, repartidas igual, y cada jugador del bando paga a cada defensor 10 fichas con independencia, o una por cada baza que le faltó.

#### Scenario: Pido con bazas de más
- **WHEN** un jugador pidió, hizo 7 bazas y el plato tiene 20 fichas
- **THEN** se lleva las 20 fichas y cobra 2 de cada uno de los otros tres

#### Scenario: Pido fallado
- **WHEN** un jugador pidió, hizo 3 bazas y el plato tiene 20 fichas
- **THEN** pone 20 fichas más en el plato y paga 2 a cada uno de los otros tres

#### Scenario: Independencia cumplida
- **WHEN** un jugador declaró independencia e hizo 9 bazas
- **THEN** se lleva el plato y cobra 10 fichas de cada uno de los demás

#### Scenario: Capote
- **WHEN** un jugador hace las 13 bazas
- **THEN** cobra 16 fichas de cada uno de los demás, además del plato

### Requirement: Fin de la partida del Boston
La partida MUST terminar después de las manos jugadas elegidas en las opciones (4, 8 o 12; por defecto, 8). MUST ganar quien tiene más fichas; si varios empatan, MUST ganar todos ellos.

#### Scenario: Partida de 4 manos
- **WHEN** se han jugado 4 manos en una partida de 4
- **THEN** la partida termina y gana quien tiene más fichas

### Requirement: Vista del jugador del Boston
La vista de cada jugador MUST mostrar:
- su mano, cuántas cartas tienen los demás y la carta del triunfo mientras el que reparte no la haya jugado;
- lo que ha dicho cada jugador y el contrato;
- la baza en curso, la última, las cartas ya jugadas en la mano, los palos de salida que cada uno no siguió y cuántas bazas lleva cada uno;
- el plato, las fichas de cada jugador, el número de mano y los resultados de las manos anteriores.

La vista no MUST mostrar las cartas de las manos de los demás.

#### Scenario: Las manos ajenas no se ven
- **WHEN** un jugador pide su vista
- **THEN** ve su mano y la carta del triunfo, y solo cuántas cartas tienen los demás
