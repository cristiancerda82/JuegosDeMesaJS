## MODIFIED Requirements

### Requirement: Damas en la suite
El menú MUST incluir las Damas en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA;
- el modo asistido;
- la variante (españolas, internacionales, brasileñas o rusas);
- quién lleva las blancas (el jugador, la IA o al azar; en red, el asiento 1, el 2 o al azar).

Como el resto de juegos con IA, MUST poder jugarse en red. El buscador del menú MUST encontrar las Damas también por «brasileñas», «rusas» y «shashki».

#### Scenario: Empezar una partida de Damas
- **WHEN** el jugador elige las Damas con las opciones por defecto y empieza
- **THEN** se abre su mesa con el tablero de 8 × 8, las 12 piezas de cada uno y, si lleva las blancas, sus piezas que pueden mover marcadas

#### Scenario: Empezar una partida de damas rusas
- **WHEN** el jugador elige las Damas, la variante rusa y empieza
- **THEN** se abre su mesa con el tablero de 8 × 8, las 12 piezas de cada uno y el nombre «Damas rusas»

#### Scenario: Buscar las damas rusas
- **WHEN** el jugador escribe «shashki» en el buscador del menú
- **THEN** aparecen las Damas

### Requirement: Mesa de las Damas
La mesa de las Damas MUST mostrar:
- el tablero de casillas claras y oscuras, desde el lado del jugador;
- las piezas, con una corona en las damas;
- las piezas que pueden jugar, solo cuando le toca;
- el recuento de piezas de cada uno;
- el nombre de la variante cuando no son las españolas («Damas internacionales», «Damas brasileñas» o «Damas rusas»).

El jugador MUST tocar una pieza suya que pueda jugar y después una de las casillas de destino marcadas; una jugada con varios saltos MUST hacerse con un toque en su casilla final. Si varias jugadas de esa pieza terminan en esa casilla con distinto recorrido, la mesa MUST preguntar cuál, con un botón por recorrido que diga sus casillas y cuántas piezas se lleva. La última jugada MUST verse resaltada con su recorrido. Un aviso MUST decir cuándo hay que capturar y cuántas piezas se llevó el rival.

La pantalla de fin MUST mostrar las piezas de cada uno y quién gana, o las tablas.

#### Scenario: Mover una pieza
- **WHEN** le toca al jugador, toca un peón marcado y después una casilla de destino marcada
- **THEN** el peón pasa a esa casilla y le toca al rival

#### Scenario: Captura en cadena en la mesa
- **WHEN** el jugador tiene una captura de dos piezas, toca la pieza y después la casilla final
- **THEN** la pieza salta las dos y las capturadas desaparecen

#### Scenario: Dos recorridos a la misma casilla
- **WHEN** el jugador toca una pieza y una casilla final a la que llegan dos capturas con distinto recorrido
- **THEN** la mesa le pregunta por cuál de los dos recorridos, y al elegir uno se juega esa captura
