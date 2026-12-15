# juego-cuatro-en-raya Specification

## Purpose
TBD - created by archiving change base-tablero. Update Purpose after archive.

## Requirements

### Requirement: Tablero y turnos del 4 en raya
El 4 en raya MUST jugarse entre 2 jugadores sobre un tablero vertical de 7 columnas y 6 filas, vacío al empezar cada ronda. Cada jugador MUST tener fichas de un color. Los jugadores MUST jugar por turnos, una ficha cada vez. Quién empieza la primera ronda MUST depender de la opción elegida (el primer asiento, el segundo o al azar con la semilla), y en cada ronda siguiente MUST empezar quien no empezó la anterior.

#### Scenario: Ronda nueva
- **WHEN** empieza una partida
- **THEN** el tablero tiene 42 casillas vacías y le toca a quien indica la opción de quién empieza

#### Scenario: Se alterna quién empieza
- **WHEN** termina la primera ronda, que empezó el primer asiento
- **THEN** la segunda ronda la empieza el segundo asiento

### Requirement: Soltar una ficha en el 4 en raya
En su turno, el jugador MUST elegir una columna que tenga al menos una casilla libre, y su ficha MUST quedar en la casilla libre más baja de esa columna. Una columna llena MUST NOT poder elegirse. Las acciones legales MUST ser exactamente las columnas con hueco.

#### Scenario: La ficha cae
- **WHEN** la columna central tiene dos fichas y el jugador la elige
- **THEN** su ficha queda en la tercera fila de esa columna

#### Scenario: Columna llena
- **WHEN** una columna tiene sus 6 casillas ocupadas
- **THEN** no está entre las acciones legales

### Requirement: Línea de cuatro y tablas en el 4 en raya
La ronda MUST terminar en cuanto un jugador tiene cuatro fichas suyas seguidas en horizontal, en vertical o en cualquiera de las dos diagonales; ese jugador gana la ronda, y las casillas de la línea MUST quedar indicadas en la vista. Si se llena el tablero sin ninguna línea, la ronda MUST terminar en tablas.

#### Scenario: Línea en diagonal
- **WHEN** un jugador completa cuatro fichas suyas en diagonal
- **THEN** gana la ronda y la vista indica esas cuatro casillas

#### Scenario: Tablero lleno
- **WHEN** se ocupa la última casilla sin que nadie tenga cuatro en línea
- **THEN** la ronda termina en tablas y nadie suma

### Requirement: Rondas y fin de la partida del 4 en raya
La partida MUST jugarse a 1, 3 o 5 rondas ganadas, según la opción elegida (1 por defecto). Gana la partida el primero que llega a ese número de rondas ganadas; las tablas no suman. Tras cada ronda que no termina la partida, MUST empezar una ronda nueva con el tablero vacío, y la ronda terminada MUST quedar guardada con su tablero final, su ganador y su línea, para que la mesa pueda enseñarla. En las partidas a 3 o 5 rondas, la partida MUST poder terminarse antes por acuerdo, con el marcador de las rondas ya terminadas; a una sola ronda no hay marcador y no se ofrece.

#### Scenario: Partida a 3
- **WHEN** en una partida a 3 rondas un jugador gana su tercera ronda
- **THEN** la partida termina y ese jugador gana

#### Scenario: Las tablas no suman
- **WHEN** en una partida a 3 rondas una ronda termina en tablas
- **THEN** el marcador no cambia y empieza una ronda nueva

### Requirement: Vista del 4 en raya
La vista MUST ser la misma para los dos jugadores y para un espectador, porque no hay nada oculto. MUST incluir:
- el tablero con el dueño de cada casilla;
- a quién le toca;
- la última ficha jugada;
- las rondas terminadas, con su tablero final, su ganador y su línea ganadora;
- el marcador de rondas, el número de rondas para ganar, quién empezó la ronda y, al terminar la partida, quién la ganó.

#### Scenario: Vista del espectador
- **WHEN** un espectador pide la vista en mitad de una ronda
- **THEN** ve el mismo tablero, el turno y el marcador que los jugadores
