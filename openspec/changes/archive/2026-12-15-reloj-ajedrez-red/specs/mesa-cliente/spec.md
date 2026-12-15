## MODIFIED Requirements

### Requirement: Ajedrez en la suite
El menú MUST incluir el Ajedrez en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- quién lleva las blancas (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar);
- el reloj: sin reloj, 5, 10 o 15 minutos por jugador, contra la IA y en red.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Ajedrez
- **WHEN** el jugador elige el Ajedrez con las opciones por defecto y empieza
- **THEN** se abre su mesa con las piezas en la posición inicial y, si lleva las blancas, le toca mover

#### Scenario: Crear una sala de Ajedrez con reloj
- **WHEN** el anfitrión elige el Ajedrez en red con 10 minutos y empieza la partida
- **THEN** los dos jugadores ven los dos relojes con 10:00 y corre el del que lleva las blancas

### Requirement: Mesa del Ajedrez
La mesa del Ajedrez MUST mostrar:
- el tablero desde el lado del jugador, con las piezas dibujadas por la app;
- la última jugada y el rey en jaque, resaltados;
- las piezas capturadas por cada uno y la diferencia de material;
- la lista de jugadas en notación algebraica con las letras del idioma;
- con reloj, el tiempo que le queda a cada uno, corriendo el del que mueve. En red, la mesa MUST mostrar el tiempo que envía el servidor, descontando el que pasa desde que llega cada mensaje, y MUST NOT mostrar reloj si el servidor no lo envía.

Para mover, el jugador MUST tocar una pieza suya y después una de las casillas de destino marcadas. Al promocionar, MUST elegir la pieza.

La mesa MUST ofrecer:
- **Rendirse:** en su turno, pidiendo confirmación.
- **Ofrecer tablas:** en su turno, antes de mover.
- **Contra la IA, deshacer:** quita la última jugada del jugador y las respuestas de la IA que vinieron después, y le vuelve a tocar.

Cuando el rival ofrece tablas, el jugador MUST poder aceptarlas o rechazarlas. La pantalla de fin MUST mostrar quién gana o las tablas, el motivo y la lista de jugadas.

#### Scenario: Mover una pieza
- **WHEN** le toca al jugador, toca un peón y después una casilla de destino marcada
- **THEN** el peón pasa a esa casilla, la jugada se apunta en la lista y le toca al rival

#### Scenario: Elegir la promoción
- **WHEN** el jugador lleva un peón a la última fila
- **THEN** la mesa le pregunta en qué pieza lo convierte y juega la promoción elegida

#### Scenario: Deshacer contra la IA
- **WHEN** el jugador ha movido, la IA ha respondido y pulsa «Deshacer»
- **THEN** el tablero vuelve a como estaba antes de su jugada y le toca a él

#### Scenario: Sin tiempo
- **WHEN** juega con reloj y su tiempo llega a cero en su turno
- **THEN** la partida termina y la pantalla de fin dice que ha perdido por tiempo

#### Scenario: Sin tiempo en red
- **WHEN** en una partida en red con reloj el rival no mueve y su tiempo llega a cero
- **THEN** la pantalla de fin le dice al jugador que ha ganado por tiempo
