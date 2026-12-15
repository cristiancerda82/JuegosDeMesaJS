# juego-reversi Specification

## Purpose
TBD - created by archiving change juego-reversi. Update Purpose after archive.

## Requirements

### Requirement: Tablero inicial del Reversi
El Reversi MUST jugarse entre 2 jugadores en un tablero de 8 × 8: uno con fichas negras y otro con blancas. Al empezar, las cuatro casillas centrales MUST tener dos fichas negras y dos blancas en diagonal (las blancas en d4 y e5, las negras en d5 y e4, contando las columnas de la a a la h y las filas del 1 al 8 desde abajo) y MUST empezar las negras. Quién lleva las negras MUST depender de la opción elegida: el primer asiento, el segundo o al azar con la semilla.

#### Scenario: Posición inicial
- **WHEN** empieza una partida
- **THEN** hay 4 fichas en el centro, 2 de cada color en diagonal, y le toca a las negras con 4 jugadas posibles

### Requirement: Poner y voltear en el Reversi
En su turno, el jugador MUST poner una ficha de su color en una casilla vacía desde la que, en al menos una de las ocho direcciones, haya una o más fichas seguidas del rival y después una suya. Todas las fichas del rival encerradas así, en todas las direcciones, MUST voltearse y pasar a su color. Una casilla que no encierra ninguna ficha MUST NOT ser jugable.

#### Scenario: Primera jugada
- **WHEN** las negras ponen en d3 al empezar
- **THEN** la blanca de d4 se voltea y quedan 4 negras y 1 blanca

#### Scenario: Varias direcciones
- **WHEN** una ficha encierra fichas del rival en dos direcciones a la vez
- **THEN** se voltean las de las dos direcciones

### Requirement: Pasar en el Reversi
Si un jugador no tiene ninguna casilla jugable, su única jugada MUST ser pasar, y el turno pasa al rival. Si ninguno de los dos puede jugar, la partida termina.

#### Scenario: Pasar
- **WHEN** las blancas no tienen ninguna casilla jugable y las negras sí
- **THEN** la única jugada de las blancas es pasar y vuelven a jugar las negras

### Requirement: Fin y recuento del Reversi
La partida MUST terminar cuando ninguno de los dos jugadores puede poner, también con el tablero lleno. Gana quien tiene más fichas de su color en el tablero; con las mismas, es empate. Los puntos de cada jugador MUST ser sus fichas.

#### Scenario: Tablero lleno
- **WHEN** se llena el tablero con 40 fichas negras y 24 blancas
- **THEN** la partida termina y ganan las negras, 40 a 24

### Requirement: Vista del Reversi
La vista MUST ser la misma para los dos jugadores y para un espectador, porque no hay nada oculto. MUST incluir:
- el tablero;
- qué asiento lleva las negras;
- a quién le toca;
- la última jugada, con las fichas que volteó;
- si el último jugador pasó;
- el recuento de fichas.

#### Scenario: Vista del espectador
- **WHEN** un espectador pide la vista en mitad de la partida
- **THEN** ve el mismo tablero, el turno y el recuento que los jugadores
