## ADDED Requirements

### Requirement: Garrafina en la suite
El menú MUST incluir la Garrafina en la familia «Tablero». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, 3 o 4;
- el trueque, solo con 3 jugadores;
- los puntos de la partida: 50, 100 o 200.

El buscador MUST encontrarla también por «Dominó en cruz». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Garrafina
- **WHEN** el jugador elige la Garrafina y empieza con las opciones por defecto
- **THEN** se abre su mesa con 4 jugadores, sus 7 fichas y tres rivales con 7 cada uno

#### Scenario: El trueque solo a 3
- **WHEN** el jugador elige 4 jugadores en las opciones de la Garrafina
- **THEN** la opción del trueque no aparece

### Requirement: Mesa de la Garrafina
La mesa MUST mostrar:
- el doble central;
- un brazo por jugador, cada uno con sus últimas fichas, su extremo y si está libre;
- las fichas del jugador, con las que puede poner marcadas;
- cuántas fichas tiene cada rival, el montón, a quién le toca, lo último que hizo cada rival y el marcador.

Debe caber en 360 × 640. Al terminar cada mano MUST salir un resumen con quién la ganó y cómo, las fichas que le quedaban a cada uno, los puntos y el marcador.

#### Scenario: Resumen de la mano de la Garrafina
- **WHEN** termina una mano de Garrafina
- **THEN** sale el resumen con quién la ganó, si fue por dominó o con la cruz cerrada, las fichas que le quedaban a cada uno, los puntos y el marcador

### Requirement: Jugadas en la mesa de la Garrafina
Tocar una ficha jugable MUST ponerla. Si puede ponerse en su brazo y en el del vecino, la mesa MUST ofrecer los dos: «Tu brazo» y el brazo del vecino. Un botón MUST pasar cuando se puede. Cuando se puede cambiar, la mesa MUST ofrecer «Cambiar por el montón» y, tras la salida, «Quedarme».

#### Scenario: Elegir el brazo
- **WHEN** le toca al jugador y toca una ficha que casa en su brazo y en el brazo libre del vecino
- **THEN** la mesa le ofrece los dos brazos, y al elegir uno la ficha aparece al final de ese brazo

#### Scenario: Pasar con el brazo del vecino
- **WHEN** el jugador no puede poner en su brazo y solo puede poner en el brazo libre del vecino
- **THEN** la mesa marca esa ficha y ofrece también el botón de pasar
