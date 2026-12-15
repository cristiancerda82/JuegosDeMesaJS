# juego-poker-chino Specification

## Purpose
TBD - created by archiving change juego-poker-chino. Update Purpose after archive.

## Requirements

### Requirement: Reparto del Póker chino
El Póker chino MUST jugarse con la baraja francesa de 52 cartas, de 2 a 4 jugadores (4 por defecto), cada uno por su cuenta. En cada mano, la baraja MUST barajarse y repartirse 13 cartas a cada jugador; con menos de 4 jugadores, las sobrantes no se usan ni se ven.

#### Scenario: Reparto con 4 jugadores
- **WHEN** empieza una partida de 4 jugadores
- **THEN** cada uno tiene 13 cartas sin colocar y nadie ha confirmado

### Requirement: Colocar y confirmar las filas
Todos los jugadores MUST colocar sus cartas a la vez, sin turnos, en tres filas:
- **arriba**, de 3 cartas;
- **en medio**, de 5;
- **abajo**, de 5.

Hasta confirmar, cada jugador MUST poder:
- poner una carta de su mano en una fila que no esté llena;
- quitar una carta de una fila y devolverla a la mano.

Cuando las 13 cartas están colocadas, MUST poder confirmar. Tras confirmar ya no puede cambiar nada. Se puede confirmar unas filas que hacen falta, y se paga como falta. Cuando todos han confirmado, se comparan las manos.

#### Scenario: Poner y quitar
- **WHEN** un jugador pone el As de picas arriba y luego lo quita
- **THEN** el As de picas vuelve a su mano y la fila de arriba queda vacía

#### Scenario: Confirmar con todo colocado
- **WHEN** un jugador tiene 12 cartas colocadas
- **THEN** todavía no puede confirmar

#### Scenario: Todos a la vez
- **WHEN** empieza una mano
- **THEN** todos los jugadores pueden poner cartas, sin esperar a los demás

### Requirement: Valor de las filas y falta
Las filas de 5 cartas MUST valer como manos de póker: escalera de color, póker, full, color, escalera, trío, doble pareja, pareja y carta alta, con los desempates del Texas Hold'em. La fila de arriba, de 3 cartas, MUST valer solo como trío, pareja o carta alta; las escaleras y los colores no cuentan en ella. Las filas de 3 y de 5 cartas MUST compararse en la misma escala.

La mano es **falta** si la fila del medio vale menos que la de arriba, o la de abajo menos que la del medio. Si valen lo mismo, no es falta.

#### Scenario: Falta
- **WHEN** un jugador pone una pareja de reyes arriba y una pareja de cincos en medio
- **THEN** su mano es falta

#### Scenario: Tres cartas seguidas arriba
- **WHEN** un jugador pone el 5, el 6 y el 7 de corazones arriba
- **THEN** la fila vale como carta alta del 7, no como escalera ni color

### Requirement: Comparación y puntos del Póker chino
Cuando todos han confirmado, las filas MUST enseñarse y cada jugador MUST compararse con cada rival:
- **sin faltas:** cada fila ganada vale +1 y cada perdida −1, y un empate 0. Quien gana las tres filas a un rival se lleva +6 de él en vez de +3, y el rival −6.
- **con una falta:** quien hace falta paga 6 a cada rival que no la hace.
- **con dos faltas:** entre ellos no se paga nada.

Los puntos de cada mano MUST sumar cero entre todos. El resultado de cada mano MUST registrar las filas de cada uno, quién hizo falta, los puntos entre cada pareja de jugadores y el total de cada uno.

#### Scenario: Dos filas de tres
- **WHEN** A gana arriba y abajo a B y pierde en medio
- **THEN** A se lleva +1 y B −1

#### Scenario: Scoop
- **WHEN** A gana las tres filas a B
- **THEN** A se lleva +6 y B −6

#### Scenario: Falta contra dos rivales
- **WHEN** en una mano de 3 jugadores A hace falta y B y C no
- **THEN** A paga 6 a B y 6 a C, y B y C se comparan entre ellos

### Requirement: Naturales del Póker chino
Con la opción de los naturales (activada por defecto), un jugador cuyas cartas forman un natural MUST cobrar sus puntos de cada rival en vez de comparar filas con él. Los naturales, de mayor a menor:
- **dragón:** 13 cartas de valores distintos, del 2 al As (13 puntos);
- **seis parejas:** seis parejas y una carta más; un póker cuenta como dos parejas (6 puntos);
- **tres escaleras:** las tres filas son escaleras, la de arriba de 3 cartas seguidas (4 puntos);
- **tres colores:** cada fila es de un solo palo (3 puntos).

El dragón y las seis parejas MUST reconocerse con las 13 cartas, sin mirar las filas, y su dueño no necesita colocarlas. Las tres escaleras y los tres colores MUST reconocerse en las filas confirmadas, siempre que no hagan falta.

Entre dos jugadores con natural, cobra el mayor sus puntos del otro, y si son del mismo tipo no se paga nada. Un jugador con natural no paga falta a nadie. Si alguien tiene más de un natural, cuenta el mayor.

#### Scenario: Dragón
- **WHEN** a un jugador le tocan las 13 cartas del 2 al As
- **THEN** cobra 13 de cada rival sin comparar filas

#### Scenario: Sin la opción
- **WHEN** con los naturales desactivados un jugador tiene seis parejas
- **THEN** coloca sus filas y se compara como los demás

### Requirement: Fin de la partida del Póker chino
La partida MUST durar el número de manos configurado (4, 8 o 12; 8 por defecto). Gana quien suma más puntos al final, y hay empate entre los que empatan en lo más alto.

#### Scenario: Fin por manos
- **WHEN** termina la octava mano
- **THEN** la partida termina y gana quien suma más puntos

### Requirement: Vista del jugador del Póker chino
La vista de cada jugador MUST mostrar:
- sus cartas sin colocar y sus tres filas;
- si su colocación hace falta y si tiene un natural;
- de cada rival, si ya ha confirmado;
- el número de mano y los puntos de cada uno;
- las filas de todos en las manos ya comparadas.

MUST NOT mostrar las cartas ni las filas de los rivales antes de la comparación, ni las cartas sobrantes.

#### Scenario: Filas ajenas ocultas
- **WHEN** un rival ha colocado y confirmado sus filas y otro jugador no ha confirmado
- **THEN** la vista del segundo dice que el rival ha confirmado, pero no muestra ninguna de sus cartas
