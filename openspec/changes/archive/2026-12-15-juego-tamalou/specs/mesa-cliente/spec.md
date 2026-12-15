## ADDED Requirements

### Requirement: Tamalou en la suite
El menú MUST incluir el Tamalou en la familia «Descarte». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 4 por defecto);
- igualar descartes (activado por defecto);
- recordar las cartas vistas (desactivado por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Tamalou
- **WHEN** el jugador elige el Tamalou con las opciones por defecto y empieza
- **THEN** se abre su mesa con su fila de 4 cartas boca abajo, las filas de los 3 rivales, el pozo y el mazo, y el jugador ve un momento sus 2 cartas del centro

### Requirement: Mesa del Tamalou
La mesa del Tamalou MUST mostrar:
- la fila de cada jugador, con sus cartas boca abajo, las boca arriba y los puestos vacíos;
- el pozo, el mazo y la carta robada;
- quién cantó «¡Tamalou!»;
- la ronda y el marcador.

**Las acciones de su turno:** el jugador MUST poder:
- robar del mazo;
- tomar del pozo;
- cantar «¡Tamalou!»;
- cambiar la carta robada o la del pozo tocando un puesto de su fila;
- descartar la carta robada;
- usar o no su poder tocando las cartas que mira, espía o cambia.

**Lo que se mira o se espía:** la carta MUST enseñarse un momento y volver a quedar boca abajo. Con la opción de recordar las cartas vistas, las cartas que el jugador conoce MUST seguir a la vista solo para él.

**Igualar:** tras cada descarte, cuando le toca, el jugador MUST poder tocar una carta de su fila para igualar o pasar.

**Lo que hacen los rivales:** la mesa MUST señalar el puesto que cada rival mira, espía o cambia, y la carta que va al pozo.

**Al acabar cada ronda:** la mesa MUST destapar todas las filas y enseñar lo que se apunta cada uno hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar la tabla con los puntos de cada ronda y el ganador.

#### Scenario: Mirar con un 8
- **WHEN** el jugador roba un 8, lo descarta y toca una carta boca abajo de su fila
- **THEN** la ve un momento y vuelve a quedar boca abajo

#### Scenario: Igualar en la mesa
- **WHEN** un rival descarta un 4 y el jugador toca su carta del segundo puesto, que es un 4
- **THEN** esa carta va al pozo y el puesto queda vacío
