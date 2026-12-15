## ADDED Requirements

### Requirement: 4 en raya en la suite
El menú MUST incluir el 4 en raya en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- a cuántas rondas ganadas se juega (1, 3 o 5);
- quién empieza (el jugador, la IA o al azar).

Como el resto de juegos con IA, MUST poder jugarse en red, donde «quién empieza» se elige entre el asiento 1, el asiento 2 o al azar, porque en la sala cada uno puede cambiar de asiento.

#### Scenario: Empezar una partida de 4 en raya
- **WHEN** el jugador elige el 4 en raya, deja que empiece él y empieza la partida
- **THEN** se abre su mesa con el tablero vacío de 7 × 6 y las siete columnas marcadas

### Requirement: Mesa del 4 en raya
La mesa del 4 en raya MUST mostrar:
- el tablero, con las fichas de cada jugador en su color;
- el nombre y el color de cada jugador, y a quién le toca;
- el marcador de rondas y a cuántas se juega.

El jugador MUST poder soltar su ficha tocando cualquier casilla de una columna con hueco. La ficha MUST caer hasta su sitio. Al terminar una ronda, la mesa MUST resaltar la línea ganadora o anunciar las tablas, y dejar empezar la ronda siguiente con un botón.

La pantalla de fin MUST mostrar el marcador final de rondas y quién gana.

#### Scenario: Soltar una ficha
- **WHEN** le toca al jugador y toca una casilla de la columna 4, que está vacía
- **THEN** su ficha cae hasta la fila de abajo de esa columna y le toca a la IA

#### Scenario: Ronda ganada
- **WHEN** el jugador completa una línea de cuatro
- **THEN** la mesa resalta esas cuatro fichas, suma la ronda en el marcador y ofrece la ronda siguiente o, si era la última, la pantalla de fin

## MODIFIED Requirements

### Requirement: Menú principal compacto
El menú principal MUST tener:
- una cabecera compacta con la búsqueda y los botones de favoritos, últimos jugados y ajustes en una barra, sin botones flotantes sobre las tarjetas;
- «Jugar en red» como un botón destacado de una línea;
- las familias en una cuadrícula compacta que se ve entera en una pantalla de 390 × 844 px.

El dorso, la velocidad, el idioma y el diseño de las cartas MUST estar en una hoja de ajustes. El pie MUST ser una fila compacta con Estadísticas, Cartas, Privacidad y, en la web, Google Play. La lista de juegos de una familia MUST mostrar cada juego como una fila compacta con su abanico, su nombre, su descripción corta, la estrella y «Jugar».

#### Scenario: Menú en el móvil
- **WHEN** se abre el menú en una pantalla de 390 × 844 px
- **THEN** se ven sin desplazarse la búsqueda, «Jugar en red» y las nueve familias, y ningún botón tapa las tarjetas

#### Scenario: Ajustes
- **WHEN** el jugador pulsa ⚙ y cambia el idioma
- **THEN** la hoja de ajustes muestra el dorso, la velocidad, el idioma y el diseño de las cartas, y el cambio se aplica como antes

#### Scenario: Lista de una familia
- **WHEN** el jugador abre los solitarios en una pantalla de 390 × 844 px
- **THEN** ve al menos seis juegos sin desplazarse, cada uno en una fila con «Jugar»
