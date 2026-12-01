# juego-crapette Specification

## Purpose
TBD - created by archiving change juego-crapette. Update Purpose after archive.

## Requirements

### Requirement: Cartas y reparto del Crapette
El Crapette MUST jugarse entre 2 jugadores, cada uno con su propia baraja francesa de 52 cartas. Cada jugador MUST formar con la suya:
- su crapette, de 11 cartas, con la de arriba a la vista;
- 4 cartas boca arriba, una en cada una de sus cuatro casillas de la mesa;
- su mazo, con las 37 restantes boca abajo.

En el centro MUST haber ocho bases vacías. MUST empezar quien tenga la carta de arriba de la crapette más alta (el As vale 1); si empatan, el primer jugador.

#### Scenario: Reparto
- **WHEN** empieza una partida
- **THEN** cada jugador tiene 11 cartas en la crapette, 37 en el mazo y el pozo vacío, hay ocho casillas con una carta y ocho bases vacías

### Requirement: Bases y casillas del Crapette
En una base vacía MUST poder ponerse solo un As, y sobre cada carta de una base, solo la siguiente del mismo palo, hasta el Rey. En una casilla vacía MUST poder ponerse cualquier carta, y sobre la carta de arriba de una casilla, solo una de color distinto y un número más baja.

#### Scenario: Subir a una base
- **WHEN** una base tiene el 4 de corazones y el jugador tiene el 5 de corazones a mano
- **THEN** puede ponerlo en esa base

#### Scenario: Bajar en una casilla
- **WHEN** una casilla tiene arriba el 9 de picas
- **THEN** se puede poner el 8 de corazones o el de diamantes, pero no el de tréboles

### Requirement: Cargar al rival en el Crapette
Un jugador MAY poner una carta sobre la de arriba de la crapette o del pozo del rival si es del mismo palo y un número más alta o más baja. Una crapette o un pozo vacíos MUST NOT poder cargarse.

#### Scenario: Cargar la crapette del rival
- **WHEN** la crapette del rival tiene arriba el 8 de corazones y el jugador tiene el 9 de corazones a mano
- **THEN** puede ponerlo sobre la crapette del rival

### Requirement: Turno, mazo y pozo del Crapette
En su turno, el jugador MAY mover la carta de arriba de su crapette, la de arriba de una casilla o la que acaba de volver de su mazo, a una base, a una casilla o sobre la crapette o el pozo del rival. Su propio pozo no se juega. Cuando no puede o no quiere mover más, MUST volver la carta de arriba de su mazo y, si no la coloca, MUST dejarla en su pozo, y el turno pasa al rival. Si su mazo está vacío al volver, MUST dar la vuelta al pozo, que forma el mazo nuevo. Si no tiene mazo, ni pozo, ni nada que mover, MUST pasar.

#### Scenario: La carta vuelta no se coloca
- **WHEN** el jugador vuelve una carta del mazo y la deja en su pozo
- **THEN** el turno pasa al rival

#### Scenario: Mazo agotado
- **WHEN** el jugador vuelve una carta con el mazo vacío y cartas en el pozo
- **THEN** el pozo se da la vuelta, forma el mazo nuevo y se vuelve su primera carta

### Requirement: Orden de las jugadas del Crapette
Si alguna carta que el jugador puede mover puede subir a una base, MUST subirla antes de hacer otra cosa. Mientras tiene una carta vuelta del mazo, MUST colocarla o dejarla en el pozo antes de volver otra. Sin carta vuelta, MUST NOT volver una carta del mazo mientras la de arriba de su crapette se pueda colocar en algún sitio. En cada turno MUST haber un límite de 80 movimientos; después, solo MAY subir a las bases, volver y dejar en el pozo.

#### Scenario: Primero las bases
- **WHEN** el jugador tiene en una casilla una carta que puede subir a una base
- **THEN** solo puede hacer jugadas que suban cartas a las bases

#### Scenario: La crapette antes que el mazo
- **WHEN** la carta de arriba de la crapette se puede poner en una casilla
- **THEN** el jugador no puede volver una carta del mazo

### Requirement: Fin del Crapette
MUST ganar el primer jugador que se queda sin cartas en la crapette, el mazo y el pozo, y sin carta vuelta; sus puntos MUST ser las cartas que le quedan al rival en esos sitios. Si entre los dos han dado 6 vueltas al pozo sin que ninguna carta haya subido a una base desde la última vez que subió una, la partida MUST terminar y ganar quien tenga menos cartas; si tienen las mismas, empatan.

#### Scenario: Quedarse sin cartas
- **WHEN** el jugador sube a una base la última carta de su crapette sin mazo ni pozo
- **THEN** gana, y sus puntos son las cartas que le quedan al rival

#### Scenario: Partida bloqueada
- **WHEN** se dan 6 vueltas al pozo sin que suba ninguna carta a las bases
- **THEN** la partida termina y gana quien tiene menos cartas

### Requirement: Vista del jugador del Crapette
La vista de cada jugador MUST mostrar, de los dos, cuántas cartas tiene cada uno en la crapette y cuál es la de arriba, cuántas en el mazo y el pozo entero; la carta vuelta, las bases y las casillas; el turno, los movimientos del turno, las vueltas del pozo y lo último que se hizo. MUST NOT mostrar las cartas de las crapettes por debajo de la de arriba ni las de los mazos.

#### Scenario: Lo que no se ve
- **WHEN** un jugador pide su vista
- **THEN** ve la carta de arriba de cada crapette y cuántas cartas tiene cada mazo, pero no las cartas tapadas
