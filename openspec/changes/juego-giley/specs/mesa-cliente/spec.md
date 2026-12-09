## ADDED Requirements

### Requirement: Giley en la suite
El menú MUST incluir el Giley en la familia «Envite y apuestas». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 5, 4 por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Giley
- **WHEN** el jugador elige el Giley con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 2 cartas, las fichas de cada jugador y la postura en el bote

### Requirement: Mesa del Giley
La mesa del Giley MUST mostrar:
- las cartas del jugador y sus puntos;
- de cada rival, sus fichas, lo que ha puesto en la ronda, cuántas cartas tiene y cuántas cambió, y si ha dejado la mano o va con todo;
- quién da, la postura, el número de mano, la ronda de envites y los botes.

**Las acciones de su turno:** el jugador MUST poder:
- pasar, envidar o reenvidar eligiendo la cantidad, aceptar y no querer, con los botones de la mesa del Póker de cinco cartas;
- en el descarte, tocar las cartas que cambia y confirmar, o quedarse con todas.

**Lo que hacen los rivales:** la mesa MUST resaltar lo que hace cada rival: sus envites, si acepta o no quiere y cuántas cartas cambia.

**Al acabar cada mano:** la mesa MUST enseñar las cartas de los que siguen con sus puntos y quién se lleva cada bote hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar el orden en que quedó cada jugador.

#### Scenario: Descartarse en la mesa
- **WHEN** en el descarte el jugador toca dos cartas y confirma
- **THEN** la mesa muestra dos cartas nuevas en su lugar y sus nuevos puntos

#### Scenario: Envidar en la mesa
- **WHEN** en su turno el jugador envida la postura
- **THEN** la mesa muestra su envite y el bote crece en esa cantidad
