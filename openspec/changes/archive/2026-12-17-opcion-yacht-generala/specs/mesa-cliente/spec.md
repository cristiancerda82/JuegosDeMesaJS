## MODIFIED Requirements

### Requirement: Generala en la suite
El menú MUST incluir la Generala en la familia «Dados», y el buscador MUST encontrarla también por «Yacht». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- los jugadores (de 2 a 4);
- las reglas: Generala (por defecto) o Yacht;
- con las reglas de la Generala, si la generala servida gana la partida; con las del Yacht esta opción no se muestra.

Como el resto de juegos con IA, MUST poder jugarse en red, también con el Yacht.

#### Scenario: Empezar una partida de Generala
- **WHEN** el jugador elige la Generala y empieza con las opciones por defecto
- **THEN** se abre su mesa con los cinco dados sin tirar, el botón de tirar y la hoja vacía de los dos jugadores

#### Scenario: Elegir el Yacht
- **WHEN** el jugador elige las reglas del Yacht en las opciones de la Generala
- **THEN** deja de verse la opción de la generala servida y, al empezar, la hoja tiene las 12 casillas del Yacht

#### Scenario: Buscar el Yacht
- **WHEN** el jugador escribe «yacht» en el buscador
- **THEN** aparece la Generala

### Requirement: Mesa de la Generala
La mesa de la Generala MUST mostrar:
- los cinco dados, con los guardados marcados;
- el botón de tirar, con las tiradas que quedan en el turno;
- la hoja de puntos de todos los jugadores, con las casillas de sus reglas (once con la Generala, doce con el Yacht) y el total;
- a quién le toca y lo último que apuntó cada rival;
- con el Yacht, su nombre junto al de la partida.

Cuando le toca, el jugador MUST poder tocar un dado tirado para guardarlo o soltarlo, tirar los demás y, tras cualquier tirada, apuntar en una casilla libre de su columna. Cada casilla libre MUST mostrar los puntos que daría con los dados de ahora, también cuando son 0, que es tachar.

La pantalla de fin MUST mostrar los puntos de cada jugador y quién gana, o que la ganó una generala servida.

#### Scenario: Guardar y volver a tirar
- **WHEN** el jugador ha tirado, toca dos dados y pulsa «Tirar»
- **THEN** esos dos dados conservan su valor y los otros tres cambian

#### Scenario: Apuntar
- **WHEN** el jugador toca la casilla «Full» de su columna y los dados forman un full
- **THEN** se apuntan 30 puntos (35 si fue en la primera tirada) y le toca al siguiente

#### Scenario: Apuntar en el Yacht
- **WHEN** con el Yacht los dados son 3, 3, 3, 5 y 5 y el jugador toca la casilla «Full» de su columna
- **THEN** la casilla mostraba 19 y se apuntan 19 puntos
