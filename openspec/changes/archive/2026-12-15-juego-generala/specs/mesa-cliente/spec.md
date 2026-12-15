## ADDED Requirements

### Requirement: Generala en la suite
El menú MUST incluir la Generala en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los jugadores (de 2 a 4);
- si la generala servida gana la partida.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Generala
- **WHEN** el jugador elige la Generala y empieza con las opciones por defecto
- **THEN** se abre su mesa con los cinco dados sin tirar, el botón de tirar y la hoja vacía de los dos jugadores

### Requirement: Mesa de la Generala
La mesa de la Generala MUST mostrar:
- los cinco dados, con los guardados marcados;
- el botón de tirar, con las tiradas que quedan en el turno;
- la hoja de puntos de todos los jugadores, con las once casillas y el total;
- a quién le toca y lo último que apuntó cada rival.

Cuando le toca, el jugador MUST poder tocar un dado tirado para guardarlo o soltarlo, tirar los demás y, tras cualquier tirada, apuntar en una casilla libre de su columna. Cada casilla libre MUST mostrar los puntos que daría con los dados de ahora, también cuando son 0, que es tachar.

La pantalla de fin MUST mostrar los puntos de cada jugador y quién gana, o que la ganó una generala servida.

#### Scenario: Guardar y volver a tirar
- **WHEN** el jugador ha tirado, toca dos dados y pulsa «Tirar»
- **THEN** esos dos dados conservan su valor y los otros tres cambian

#### Scenario: Apuntar
- **WHEN** el jugador toca la casilla «Full» de su columna y los dados forman un full
- **THEN** se apuntan 30 puntos (35 si fue en la primera tirada) y le toca al siguiente

## MODIFIED Requirements

### Requirement: Menú principal compacto
El menú principal MUST tener:
- una cabecera compacta con la búsqueda y los botones de favoritos, últimos jugados y ajustes en una barra, sin botones flotantes sobre las tarjetas;
- «Jugar en red» como un botón destacado de una línea;
- las familias en una cuadrícula compacta que se ve entera en una pantalla de 390 × 844 px.

El dorso, la velocidad, el idioma y el diseño de las cartas MUST estar en una hoja de ajustes. El pie MUST ser una fila compacta con Estadísticas, Cartas, Privacidad y, en la web, Google Play. La lista de juegos de una familia MUST mostrar cada juego como una fila compacta con su abanico, su nombre, su descripción corta, la estrella y «Jugar».

#### Scenario: Menú en el móvil
- **WHEN** se abre el menú en una pantalla de 390 × 844 px
- **THEN** se ven sin desplazarse la búsqueda, «Jugar en red» y las diez familias, y ningún botón tapa las tarjetas

#### Scenario: Ajustes
- **WHEN** el jugador pulsa ⚙ y cambia el idioma
- **THEN** la hoja de ajustes muestra el dorso, la velocidad, el idioma y el diseño de las cartas, y el cambio se aplica como antes

#### Scenario: Lista de una familia
- **WHEN** el jugador abre los solitarios en una pantalla de 390 × 844 px
- **THEN** ve al menos seis juegos sin desplazarse, cada uno en una fila con «Jugar»
