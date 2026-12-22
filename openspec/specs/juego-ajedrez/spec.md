# juego-ajedrez Specification

## Purpose
TBD - created by archiving change juego-ajedrez. Update Purpose after archive.

## Requirements

### Requirement: Tablero y piezas del Ajedrez
El Ajedrez MUST jugarse entre 2 jugadores en un tablero de 8 × 8, uno con piezas blancas y otro con negras. Cada uno MUST tener un rey, una dama, dos torres, dos alfiles, dos caballos y ocho peones en la posición inicial de la variante: la clásica, o la de la partida en el 960. MUST empezar las blancas. Quién lleva las blancas MUST depender de la opción elegida: el primer asiento, el segundo o al azar con la semilla.

#### Scenario: Posición inicial
- **WHEN** empieza una partida de Ajedrez
- **THEN** cada jugador tiene sus 16 piezas en su posición inicial, le toca a las blancas y tienen 20 jugadas posibles

### Requirement: Movimientos del Ajedrez
Cada pieza MUST moverse según su regla:
- **El rey:** una casilla en cualquier dirección.
- **La dama:** cualquier número de casillas en línea recta o en diagonal.
- **La torre:** en línea recta.
- **El alfil:** en diagonal.
- **El caballo:** en «L», saltando por encima de las piezas.
- **El peón:**
  - avanza una casilla, o dos desde su casilla inicial, si están libres;
  - captura en diagonal hacia delante.

Salvo el caballo, ninguna pieza puede saltar por encima de otra. Una pieza captura a una del rival ocupando su casilla y no puede ocupar la de una propia.

#### Scenario: Pieza bloqueada
- **WHEN** un alfil tiene una pieza propia en su diagonal
- **THEN** no puede llegar a las casillas que hay detrás de ella

#### Scenario: Peón que avanza dos
- **WHEN** un peón está en su casilla inicial con las dos de delante libres
- **THEN** puede avanzar una o dos casillas

### Requirement: Enroque, captura al paso y promoción
**Enroque:** el rey y una torre que no se han movido nunca MUST poder enrocar. Tras el enroque corto, el rey MUST quedar en la columna g y la torre en la f; tras el largo, el rey en la c y la torre en la d. Esto vale también en el 960, sea cual sea la columna de la que salen. Las condiciones son tres:
- todas las casillas por las que pasan el rey y la torre, y en las que caen, están libres, salvo las que ocupan ellos dos;
- el rey no está en jaque;
- el rey no pasa ni cae en una casilla atacada.

En el clásico, el rey va dos casillas hacia la torre y la torre salta al otro lado del rey. En el 960 el enroque MUST jugarse como el rey que va a la casilla de su torre, porque el rey puede moverse una sola casilla o ninguna.

**Captura al paso:** justo después de que un peón rival avance dos casillas y quede al lado de un peón propio, ese peón MUST poder capturarlo como si hubiera avanzado una sola, pero solo en la jugada siguiente.

**Promoción:** un peón que llega a la última fila MUST convertirse, a elección de quien lo mueve, en dama, torre, alfil o caballo.

#### Scenario: Enroque corto
- **WHEN** las blancas no han movido el rey ni la torre de h1, f1 y g1 están libres y no están atacadas
- **THEN** pueden enrocar: el rey va a g1 y la torre a f1

#### Scenario: Sin enroque en jaque
- **WHEN** el rey está en jaque
- **THEN** no puede enrocar

#### Scenario: Captura al paso
- **WHEN** un peón blanco está en e5 y un peón negro avanza de d7 a d5
- **THEN** en la jugada siguiente el peón de e5 puede capturar en d6 y el peón de d5 desaparece

#### Scenario: Promoción
- **WHEN** un peón blanco avanza a la octava fila
- **THEN** hay una jugada para promocionar a cada una de las cuatro piezas

#### Scenario: Enroque del 960 con el rey en su casilla
- **WHEN** en el 960 el rey blanco está en g1 y la torre en h1, sin moverse los dos, y f1 está libre y no está atacada
- **THEN** pueden enrocar en corto: el rey se queda en g1, la torre va a f1 y la notación es O-O

#### Scenario: Enroque largo del 960 con el rey cerca
- **WHEN** en el 960 el rey blanco está en b1 y la torre en a1, sin moverse los dos, c1 y d1 están libres y b1 y c1 no están atacadas
- **THEN** pueden enrocar en largo: el rey va a c1, la torre a d1 y la notación es O-O-O

#### Scenario: Casilla ocupada en el 960
- **WHEN** en el 960 el rey blanco está en f1 y la torre en h1, y hay un caballo propio en g1
- **THEN** no pueden enrocar en corto

### Requirement: Jaque y jugadas legales del Ajedrez
Un rey está en jaque cuando una pieza rival lo ataca. Un jugador MUST no poder hacer ninguna jugada que deje su propio rey en jaque, así que estando en jaque solo valen las jugadas que lo quitan.

#### Scenario: Pieza clavada
- **WHEN** un caballo propio está entre el rey y una torre rival en la misma columna
- **THEN** el caballo no puede moverse

#### Scenario: Salir del jaque
- **WHEN** un jugador está en jaque
- **THEN** todas sus jugadas legales dejan a su rey fuera de jaque

### Requirement: Fin de la partida de Ajedrez
La partida MUST terminar:
- con la victoria de quien da **jaque mate**: el rival está en jaque y no tiene jugadas legales;
- en **tablas por rey ahogado**: el jugador al que le toca no está en jaque y no tiene jugadas legales;
- en **tablas por triple repetición**: la misma posición (mismas piezas en las mismas casillas, mismo turno y mismos derechos de enroque y de captura al paso) se da por tercera vez;
- en **tablas por la regla de los 50 movimientos**: se hacen 50 movimientos de cada jugador seguidos sin ninguna captura ni movimiento de peón;
- en **tablas por material insuficiente**: con el material que queda ninguno puede dar mate, que se da en tres casos:
  - rey contra rey;
  - rey y alfil o rey y caballo contra rey;
  - reyes y alfiles todos en casillas del mismo color.

#### Scenario: Jaque mate
- **WHEN** las blancas juegan 1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6 4. Dxf7
- **THEN** la partida termina con la victoria de las blancas por jaque mate

#### Scenario: Rey ahogado
- **WHEN** al jugador que mueve no le queda ninguna jugada legal y no está en jaque
- **THEN** la partida termina en tablas

#### Scenario: Triple repetición
- **WHEN** los dos jugadores mueven los caballos adelante y atrás hasta repetir tres veces la misma posición
- **THEN** la partida termina en tablas

#### Scenario: Material insuficiente
- **WHEN** una captura deja solo los dos reyes y un caballo
- **THEN** la partida termina en tablas

### Requirement: Rendirse, ofrecer tablas y reloj en el Ajedrez
- **Rendirse:** en su turno, el jugador MUST poder rendirse, y gana el rival.
- **Ofrecer tablas:** en su turno, antes de mover, el jugador MUST poder ofrecer tablas. El rival MUST elegir entre aceptarlas, y la partida termina en tablas, o rechazarlas, y le vuelve a tocar al que las ofreció, que no puede volver a ofrecerlas hasta su siguiente turno.
- **Reloj:** con la opción del reloj (5, 10 o 15 minutos por jugador), el jugador al que se le acaba el tiempo cuando le toca actuar (en su turno, o al contestar unas tablas ofrecidas) MUST perder, salvo que el rival no tenga material con el que pudiera dar mate, y entonces son tablas. El tiempo lo mide la sesión local contra la IA y el servidor en red: el motor solo recibe que se ha agotado.

#### Scenario: Rendirse
- **WHEN** le toca a las negras y se rinden
- **THEN** la partida termina con la victoria de las blancas

#### Scenario: Tablas rechazadas
- **WHEN** un jugador ofrece tablas y el rival las rechaza
- **THEN** le vuelve a tocar al que las ofreció, que tiene que mover

#### Scenario: Sin tiempo
- **WHEN** se le acaba el tiempo a las blancas y las negras tienen una torre
- **THEN** la partida termina con la victoria de las negras

#### Scenario: Sin tiempo al contestar unas tablas
- **WHEN** las blancas ofrecen tablas y a las negras se les acaba el tiempo sin contestar
- **THEN** la partida termina con la victoria de las blancas si tienen material para dar mate

### Requirement: Notación del Ajedrez
Cada jugada MUST poder escribirse en notación algebraica abreviada:
- la letra de la pieza (sin letra para el peón), con las letras de cada idioma;
- la columna o la fila de salida cuando hace falta para distinguirla de otra igual;
- «x» si captura;
- la casilla de llegada;
- «=» y la pieza en una promoción;
- O-O u O-O-O en el enroque;
- «+» si da jaque y «#» si da mate.

#### Scenario: Notación de una partida
- **WHEN** se juega el mate del pastor
- **THEN** la notación en español es «1. e4 e5 2. Ac4 Cc6 3. Dh5 Cf6 4. Dxf7#» y en inglés «1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7#»

#### Scenario: Desambiguar
- **WHEN** los dos caballos blancos pueden ir a la misma casilla desde columnas distintas
- **THEN** la notación lleva la columna de salida, como en «Cbd2»

### Requirement: Vista del Ajedrez
La vista MUST ser la misma para los dos jugadores y para un espectador, e incluir:
- el tablero;
- la variante y, en el 960, el número de la posición inicial;
- qué asiento lleva las blancas y a quién le toca;
- los derechos de enroque y la casilla de captura al paso;
- si el rey del que mueve está en jaque;
- la lista de jugadas con su notación;
- la última jugada;
- las piezas capturadas;
- si hay una oferta de tablas pendiente;
- el motivo del fin de la partida.

#### Scenario: Jaque en la vista
- **WHEN** un jugador da jaque
- **THEN** la vista dice que el rey del rival está en jaque y la última jugada lleva «+» en la notación

#### Scenario: Número en la vista
- **WHEN** un jugador o un espectador mira una partida 960
- **THEN** su vista tiene el número de la posición inicial

### Requirement: Variante 960 del Ajedrez
El Ajedrez MUST tener la opción «variante»: `clasico` (por defecto) o `960`. Una partida o una sala sin la opción MUST jugarse con la posición inicial clásica.

Con el 960, la posición inicial MUST ser una de las 960 posiciones de partida, elegida con el azar de la partida:
- las piezas de atrás de las blancas (rey, dama, dos torres, dos alfiles y dos caballos) en la primera fila, con los alfiles en casillas de distinto color y el rey entre las dos torres;
- las de las negras en espejo en la octava fila;
- los peones en la segunda y la séptima fila.

Cada posición MUST tener su número, del 0 al 959, con la numeración habitual: la posición clásica es la 518. La misma semilla MUST dar la misma posición.

#### Scenario: Sin la opción
- **WHEN** se crea una partida de Ajedrez sin la opción «variante»
- **THEN** las piezas están en la posición inicial clásica

#### Scenario: Posición válida
- **WHEN** se crea una partida 960 con cualquier semilla
- **THEN** los alfiles de cada bando están en casillas de distinto color, el rey está entre las dos torres y las negras tienen las mismas piezas que las blancas en la misma columna

#### Scenario: Número de la posición
- **WHEN** se crea una partida 960
- **THEN** la partida dice el número de su posición, entre 0 y 959, y la posición 518 es la clásica

#### Scenario: Partidas distintas
- **WHEN** se crean partidas 960 con semillas distintas
- **THEN** salen posiciones iniciales distintas
