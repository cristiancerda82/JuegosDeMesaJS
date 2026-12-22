## ADDED Requirements

### Requirement: Salida del Nackgammon
El Backgammon MUST tener la opción «salida»: `clasica` (por defecto) o `nackgammon`. Una partida o una sala sin la opción MUST jugarse con la salida clásica. Con el Nackgammon, cada jugador MUST empezar, en su propia numeración, con 2 fichas en el punto 24, 2 en el 23, 4 en el 13, 3 en el 8 y 4 en el 6, sin fichas en la barra ni fuera. Todas las demás reglas MUST ser las del Backgammon, y cada partida del match MUST empezar con la salida elegida.

#### Scenario: Sin la opción
- **WHEN** se crea una partida de Backgammon sin la opción «salida»
- **THEN** las fichas están en la posición inicial clásica

#### Scenario: Posición del Nackgammon
- **WHEN** empieza una partida de Nackgammon
- **THEN** cada jugador tiene 2 fichas en su punto 24, 2 en el 23, 4 en el 13, 3 en el 8 y 4 en el 6, en total 15

#### Scenario: Siguiente partida del match
- **WHEN** en un match de Nackgammon termina una partida y empieza la siguiente
- **THEN** la nueva partida empieza con la salida del Nackgammon

## MODIFIED Requirements

### Requirement: Tablero y salida del Backgammon
El Backgammon MUST jugarse entre 2 jugadores con 15 fichas cada uno sobre 24 puntos. Cada jugador mueve en sentido contrario al otro, desde el punto 24 hacia el 1 según su propia numeración; los puntos 1 a 6 son su casa. Con la salida clásica, la posición inicial MUST ser 2 fichas en el punto 24, 5 en el 13, 3 en el 8 y 5 en el 6 de cada jugador; con la del Nackgammon, la de su requisito.

Al empezar cada partida, cada jugador MUST tirar un dado: empieza quien saca más y juega como su primera tirada esos dos dados. Si sacan lo mismo, se vuelve a tirar. Los dados MUST salir del azar de la partida.

#### Scenario: Posición inicial
- **WHEN** empieza una partida de Backgammon
- **THEN** cada jugador tiene 2 fichas en su punto 24, 5 en el 13, 3 en el 8 y 5 en el 6, sin fichas en la barra ni fuera

#### Scenario: Salida
- **WHEN** en la salida un jugador saca un 5 y el otro un 3
- **THEN** empieza el que sacó el 5 y mueve con un 5 y un 3

### Requirement: Vista del Backgammon
Toda la información del Backgammon está a la vista salvo los dados que aún no se han tirado, que la vista MUST no enseñar. La vista MUST ser la misma para los dos jugadores y para un espectador, e incluir:
- la salida de la partida;
- las fichas de cada jugador en cada punto, en la barra y fuera;
- los dados tirados y a quién le toca;
- el valor y el dueño del cubo, y si hay un doble pendiente;
- la última jugada con sus movimientos y las fichas comidas;
- el marcador del match y si es la partida Crawford;
- el resultado de las partidas ya terminadas.

#### Scenario: Dados por tirar
- **WHEN** a un jugador le toca tirar
- **THEN** la vista no deja saber qué dados va a sacar

#### Scenario: Salida en la vista
- **WHEN** un jugador o un espectador mira una partida de Nackgammon
- **THEN** su vista dice que la salida es la del Nackgammon
