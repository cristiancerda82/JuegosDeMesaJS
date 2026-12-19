## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Tablero y piezas del Ajedrez
El Ajedrez MUST jugarse entre 2 jugadores en un tablero de 8 × 8, uno con piezas blancas y otro con negras. Cada uno MUST tener un rey, una dama, dos torres, dos alfiles, dos caballos y ocho peones en la posición inicial de la variante: la clásica, o la de la partida en el 960. MUST empezar las blancas. Quién lleva las blancas MUST depender de la opción elegida: el primer asiento, el segundo o al azar con la semilla.

#### Scenario: Posición inicial
- **WHEN** empieza una partida de Ajedrez
- **THEN** cada jugador tiene sus 16 piezas en su posición inicial, le toca a las blancas y tienen 20 jugadas posibles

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
