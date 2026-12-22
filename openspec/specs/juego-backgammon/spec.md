# juego-backgammon Specification

## Purpose
TBD - created by archiving change juego-backgammon. Update Purpose after archive.

## Requirements

### Requirement: Tablero y salida del Backgammon
El Backgammon MUST jugarse entre 2 jugadores con 15 fichas cada uno sobre 24 puntos. Cada jugador mueve en sentido contrario al otro, desde el punto 24 hacia el 1 según su propia numeración; los puntos 1 a 6 son su casa. Con la salida clásica, la posición inicial MUST ser 2 fichas en el punto 24, 5 en el 13, 3 en el 8 y 5 en el 6 de cada jugador; con la del Nackgammon, la de su requisito.

Al empezar cada partida, cada jugador MUST tirar un dado: empieza quien saca más y juega como su primera tirada esos dos dados. Si sacan lo mismo, se vuelve a tirar. Los dados MUST salir del azar de la partida.

#### Scenario: Posición inicial
- **WHEN** empieza una partida de Backgammon
- **THEN** cada jugador tiene 2 fichas en su punto 24, 5 en el 13, 3 en el 8 y 5 en el 6, sin fichas en la barra ni fuera

#### Scenario: Salida
- **WHEN** en la salida un jugador saca un 5 y el otro un 3
- **THEN** empieza el que sacó el 5 y mueve con un 5 y un 3

### Requirement: Mover en el Backgammon
En su turno, salvo en la salida, el jugador MUST tirar dos dados. Por cada dado, MUST mover una ficha tantos puntos como marca el dado; con dobles, MUST jugar el número cuatro veces. Una ficha no puede caer en un punto con dos o más fichas del rival. Si cae en un punto con una sola ficha rival, la MUST comer: esa ficha va a la barra.

El jugador con fichas en la barra MUST entrarlas en la casa del rival (con un dado de valor d, en el punto 25 − d según su numeración) antes de mover cualquier otra. El jugador MUST usar tantos dados como sea posible; si solo puede usar uno de los dos, MUST usar el mayor que pueda. Si no puede usar ningún dado, pierde el turno.

El turno entero (todas las fichas que mueve con sus dados) MUST ser una sola acción, y dos formas de jugar los dados que dejan la misma posición cuentan como una.

#### Scenario: Comer una ficha
- **WHEN** una ficha cae en un punto donde el rival tiene una sola ficha
- **THEN** la ficha del rival pasa a la barra

#### Scenario: Punto bloqueado
- **WHEN** el rival tiene dos o más fichas en el punto de destino
- **THEN** la ficha no puede caer allí

#### Scenario: Entrar desde la barra
- **WHEN** un jugador tiene una ficha en la barra
- **THEN** todas sus jugadas empiezan entrándola en la casa del rival

#### Scenario: Usar el dado mayor
- **WHEN** un jugador solo puede usar uno de sus dos dados y puede usar cualquiera de los dos
- **THEN** tiene que usar el mayor

#### Scenario: Sin jugada
- **WHEN** ninguna ficha del jugador puede moverse con sus dados
- **THEN** pierde el turno y le toca al rival

### Requirement: Sacar fichas en el Backgammon
Cuando todas sus fichas están en su casa, el jugador MUST poder sacarlas: con un dado d saca una ficha del punto d; si no tiene fichas en ese punto ni en los más altos, saca una del punto más alto que tenga. Si le comen una ficha mientras saca, MUST volver a tenerlas todas en casa antes de seguir sacando.

#### Scenario: Sacar con el dado exacto
- **WHEN** todas las fichas del jugador están en casa y saca un 4 con fichas en su punto 4
- **THEN** puede sacar una ficha del punto 4

#### Scenario: Sacar con un dado mayor
- **WHEN** todas las fichas del jugador están en sus puntos 1 a 3 y saca un 6
- **THEN** saca una ficha del punto 3

### Requirement: Valor de la partida y cubo en el Backgammon
Gana la partida quien saca antes sus 15 fichas. La partida MUST valer el valor del cubo multiplicado por:
- 1 si el perdedor ha sacado alguna ficha;
- 2 (gammon) si el perdedor no ha sacado ninguna;
- 3 (backgammon) si el perdedor no ha sacado ninguna y le queda alguna en la barra o en la casa del ganador.

Con la opción del cubo activada (por defecto), el cubo empieza en 1 y en el centro. Antes de tirar, el jugador al que le toca MUST poder doblar si el cubo está en el centro o es suyo, salvo en la partida Crawford o si el valor del cubo ya le basta para ganar el match (doblar no le daría nada). El rival MUST elegir entre aceptar, y entonces el cubo vale el doble y pasa a ser suyo, o rechazar, y entonces pierde la partida por el valor que tenía el cubo antes de doblar.

#### Scenario: Gammon
- **WHEN** un jugador saca su última ficha y el rival no ha sacado ninguna, sin fichas en la barra ni en la casa del ganador
- **THEN** la partida vale 2 por el valor del cubo

#### Scenario: Aceptar el doble
- **WHEN** un jugador dobla con el cubo en el centro y el rival acepta
- **THEN** el cubo vale 2, es del rival y el que dobló tira

#### Scenario: Doblar sin nada que ganar
- **WHEN** en un match a 5 el jugador tiene 4 puntos, fuera de la partida Crawford, y el cubo vale 1
- **THEN** no puede doblar

#### Scenario: Rechazar el doble
- **WHEN** un jugador dobla con el cubo en 2 y el rival rechaza
- **THEN** el que dobló gana la partida y suma 2 puntos

### Requirement: Match del Backgammon
La partida completa MUST ser un match a 1, 3, 5 o 7 puntos (5 por defecto): se juegan partidas hasta que alguien llega a los puntos del match. Cada partida empieza con la salida. MUST aplicarse la regla Crawford: en la partida siguiente a que un jugador se quede a un punto de ganar el match, no se puede doblar; en las siguientes, sí. Los puntos de cada jugador MUST ser los ganados en el match.

#### Scenario: Ganar el match
- **WHEN** en un match a 3 un jugador con 1 punto gana un gammon
- **THEN** llega a 3 y gana el match

#### Scenario: Regla Crawford
- **WHEN** un jugador llega a 4 puntos en un match a 5
- **THEN** en la partida siguiente ninguno puede doblar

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
