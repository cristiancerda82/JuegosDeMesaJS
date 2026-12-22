# juego-damas Specification

## Purpose
TBD - created by archiving change juego-damas. Update Purpose after archive.

## Requirements

### Requirement: Tablero y piezas de las Damas
Las Damas MUST jugarse entre 2 jugadores, uno con piezas blancas y otro con negras, solo sobre las casillas oscuras del tablero, en una de cuatro variantes:
- **españolas** (por defecto): 8 × 8, con 12 piezas cada uno en las tres primeras filas de su lado;
- **internacionales:** 10 × 10, con 20 piezas cada uno en las cuatro primeras filas de su lado;
- **brasileñas:** 8 × 8, con 12 piezas cada uno en las tres primeras filas de su lado;
- **rusas:** 8 × 8, con 12 piezas cada uno en las tres primeras filas de su lado.

Todas las piezas empiezan siendo peones. MUST empezar las blancas. Quién lleva las blancas MUST depender de la opción elegida: el primer asiento, el segundo o al azar con la semilla.

#### Scenario: Posición inicial española
- **WHEN** empieza una partida de damas españolas
- **THEN** cada jugador tiene 12 peones en las casillas oscuras de sus tres primeras filas y le toca a las blancas

#### Scenario: Posición inicial internacional
- **WHEN** empieza una partida de damas internacionales
- **THEN** el tablero es de 10 × 10 y cada jugador tiene 20 peones

#### Scenario: Posición inicial brasileña y rusa
- **WHEN** empieza una partida de damas brasileñas o rusas
- **THEN** el tablero es de 8 × 8, cada jugador tiene 12 peones en las casillas oscuras de sus tres primeras filas y le toca a las blancas

### Requirement: Mover en las Damas
Si no hay ninguna captura posible, el jugador MUST mover una pieza suya en diagonal a una casilla libre:
- un peón, a una de las dos casillas vecinas hacia delante;
- una dama, a cualquier distancia en cualquiera de las cuatro diagonales, mientras las casillas del camino estén libres.

#### Scenario: Mover un peón
- **WHEN** las blancas empiezan una partida española
- **THEN** sus jugadas son mover uno de los peones de su tercera fila a una casilla vecina hacia delante

#### Scenario: Dama voladora
- **WHEN** una dama tiene libre toda una diagonal
- **THEN** puede moverse a cualquier casilla de esa diagonal

### Requirement: Capturas en las Damas
Capturar MUST ser obligatorio: si alguna pieza puede capturar, solo valen las jugadas que capturan. Un peón captura saltando una pieza rival vecina en diagonal hasta la casilla libre de detrás: en las españolas solo hacia delante y en las internacionales, las brasileñas y las rusas también hacia atrás. Una dama captura una pieza rival a cualquier distancia en la diagonal, con el camino libre hasta ella, y cae en cualquier casilla libre de detrás. Tras cada salto, si la pieza puede seguir capturando, MUST seguir en la misma jugada; si la dama puede caer en varias casillas tras un salto y desde alguna puede seguir capturando, MUST caer en una de esas. Una pieza no se puede saltar dos veces, y las capturadas se retiran al terminar la jugada.

#### Scenario: Captura obligatoria
- **WHEN** un jugador tiene una captura posible
- **THEN** no puede hacer ninguna jugada que no capture

#### Scenario: Captura en cadena
- **WHEN** tras saltar una pieza, el peón puede saltar otra
- **THEN** la jugada sigue con el segundo salto y se llevan las dos

#### Scenario: Ley de la mayoría
- **WHEN** en las españolas, las internacionales o las brasileñas una pieza puede capturar una pieza y otra puede capturar dos
- **THEN** solo es legal la captura de dos

#### Scenario: Peón brasileño que captura hacia atrás
- **WHEN** en las brasileñas un peón tiene una pieza rival vecina detrás, con la casilla de detrás libre
- **THEN** puede capturarla

#### Scenario: La dama cae donde sigue capturando
- **WHEN** tras un salto la dama puede caer en dos casillas libres y solo desde una de ellas puede saltar otra pieza
- **THEN** solo es legal caer en esa casilla y seguir capturando

### Requirement: Coronación en las Damas
Un peón que termina su jugada en la última fila del lado contrario MUST convertirse en dama. En las españolas, las internacionales y las brasileñas, un peón que llega a la última fila en mitad de una captura y sigue saltando no corona. En las rusas, un peón que llega a la última fila en mitad de una captura MUST coronar en el acto y, si puede seguir capturando como dama, MUST seguir en la misma jugada como dama.

#### Scenario: Coronar
- **WHEN** un peón blanco llega a la última fila y termina allí su jugada
- **THEN** pasa a ser una dama blanca

#### Scenario: Paso por la última fila en las brasileñas
- **WHEN** en las brasileñas un peón llega a la última fila saltando y desde allí sigue capturando hacia atrás
- **THEN** la jugada sigue como peón y, si no termina en la última fila, el peón no corona

#### Scenario: Coronación en mitad de la captura en las rusas
- **WHEN** en las rusas un peón llega a la última fila saltando y, como dama, puede saltar otra pieza lejos en la diagonal
- **THEN** la jugada sigue como dama, se lleva esa pieza y la pieza termina siendo dama aunque acabe fuera de la última fila

### Requirement: Fin y tablas en las Damas
Pierde el jugador al que le toca y no tiene piezas o no tiene ninguna jugada. La partida MUST terminar en tablas si se hacen 50 jugadas seguidas, contando las de los dos, sin ninguna captura ni movimiento de peón. Los puntos de cada jugador MUST ser sus piezas en el tablero.

#### Scenario: Sin piezas
- **WHEN** un jugador captura la última pieza del rival
- **THEN** la partida termina y gana él

#### Scenario: Tablas
- **WHEN** se hacen 50 jugadas seguidas solo con damas y sin capturas
- **THEN** la partida termina en tablas

### Requirement: Vista de las Damas
La vista MUST ser la misma para los dos jugadores y para un espectador. MUST incluir:
- el tablero, con el dueño y el tipo (peón o dama) de cada pieza;
- qué asiento lleva las blancas;
- a quién le toca;
- la última jugada con su recorrido y las piezas capturadas;
- las jugadas seguidas sin capturas ni movimientos de peón;
- el recuento de piezas.

#### Scenario: Última jugada
- **WHEN** un jugador acaba de capturar dos piezas
- **THEN** la vista muestra el recorrido de la jugada y las dos casillas de las piezas capturadas

### Requirement: Elegir la captura en las Damas
De todas las capturas posibles, el jugador MUST elegir:
- en las españolas, una de las que más piezas se llevan y, a igualdad de piezas, una de las que más damas se llevan;
- en las internacionales y las brasileñas, una de las que más piezas se llevan, sin preferencia por las damas;
- en las rusas, cualquiera de ellas, aunque se lleve menos piezas que otra.

#### Scenario: Mayoría en las brasileñas
- **WHEN** en las brasileñas una pieza puede capturar un peón y otra puede capturar dos peones
- **THEN** solo es legal la captura de dos

#### Scenario: Captura libre en las rusas
- **WHEN** en las rusas una pieza puede capturar una pieza y otra puede capturar dos
- **THEN** las dos capturas son legales
