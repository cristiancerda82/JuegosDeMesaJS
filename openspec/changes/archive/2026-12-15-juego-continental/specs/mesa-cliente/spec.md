## ADDED Requirements

### Requirement: Continental en la suite
El menú MUST incluir el Continental en la familia «Combinaciones». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 4 por defecto);
- las reglas, Continental o Carioca;
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Continental
- **WHEN** el jugador elige el Continental con las opciones por defecto y empieza
- **THEN** se abre su mesa con sus 7 cartas, el contrato «dos tríos» a la vista, el pozo y el mazo

### Requirement: Mesa del Continental
La mesa del Continental MUST mostrar:
- la mano del jugador;
- el número de cartas de cada rival;
- el contrato y el número de la mano;
- las combinaciones bajadas de cada jugador;
- el pozo, el mazo y las compras de contra que le quedan a cada uno;
- el marcador.

**Las acciones de su turno:** el jugador MUST poder robar del mazo o del pozo, bajarse eligiendo las cartas de cada combinación del contrato, colocar cartas en las combinaciones de la mesa, cambiar comodines y descartar.

**Comprar de contra:** cuando puede, MUST ver la carta y elegir entre comprarla, con la carta de castigo, o dejarla.

**Al acabar cada mano:** la mesa MUST enseñar lo que se apunta cada uno hasta que el jugador siga.

**La pantalla de fin:** MUST mostrar la tabla con los puntos de cada mano y el ganador.

#### Scenario: Bajarse en la mesa
- **WHEN** el jugador tiene el contrato, elige las cartas de cada combinación y pulsa «Bajarse»
- **THEN** las combinaciones pasan a la mesa a su nombre

#### Scenario: Comprar de contra en la mesa
- **WHEN** el jugador al que le toca deja el descarte y el jugador puede comprarlo
- **THEN** la mesa le ofrece comprarlo o dejarlo, y al comprarlo recibe las dos cartas
