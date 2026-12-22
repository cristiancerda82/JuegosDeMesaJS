# juego-plakoto Specification

## Purpose

TBD - created by archiving change juego-plakoto. Update Purpose after archive.

## Requirements

### Requirement: Tablero del Plakoto
El Plakoto MUST jugarse entre 2 jugadores con 15 fichas cada uno sobre los 24 puntos del tablero del Backgammon. Cada jugador mueve en sentido contrario al otro, desde el punto 24 hacia el 1 según su propia numeración; los puntos 1 a 6 son su casa. Al empezar cada partida, cada jugador MUST tener sus 15 fichas en su punto 24. La madre de un jugador MUST ser la última ficha que le queda en su punto 24, mientras está sola allí.

#### Scenario: Posición inicial
- **WHEN** empieza una partida de Plakoto
- **THEN** cada jugador tiene sus 15 fichas en su punto 24, sin fichas atrapadas ni fuera

### Requirement: Salida del Plakoto
Al empezar cada partida, cada jugador MUST tirar un dado: empieza quien saca más y juega como su primera tirada esos dos dados. Si sacan lo mismo, se vuelve a tirar. Los dados MUST salir del azar de la partida.

#### Scenario: Salida
- **WHEN** en la salida un jugador saca un 6 y el otro un 2
- **THEN** empieza el que sacó el 6 y mueve con un 6 y un 2

### Requirement: Mover en el Plakoto
En su turno, salvo en la salida, el jugador MUST tirar dos dados y, por cada dado, mover una ficha libre tantos puntos como marca; con dobles, cuatro veces. MUST usar tantos dados como pueda y, si solo puede usar uno, el mayor; si no puede usar ninguno, pierde el turno. El turno entero MUST ser una sola acción, y dos formas de jugar los dados que dejan la misma posición cuentan como una.

#### Scenario: Usar el dado mayor
- **WHEN** un jugador solo puede usar uno de sus dos dados y puede usar cualquiera de los dos
- **THEN** tiene que usar el mayor

#### Scenario: Sin jugada
- **WHEN** ninguna ficha libre del jugador puede moverse con sus dados
- **THEN** pierde el turno y le toca al rival

### Requirement: Atrapar en el Plakoto
Nunca se come. Una ficha MUST no poder caer en un punto con dos o más fichas del rival, ni en un punto que el rival tiene atrapando. Si cae en un punto con una sola ficha rival, la MUST atrapar: la ficha del rival se queda debajo y no puede moverse, y el punto es del que atrapa. Quien atrapa MUST poder seguir poniendo fichas suyas en ese punto. Cuando la última ficha del que atrapa se va del punto, la ficha atrapada MUST quedar libre. En cada punto MUST haber como mucho una ficha atrapada.

#### Scenario: Atrapar una ficha
- **WHEN** una ficha cae en un punto donde el rival tiene una sola ficha
- **THEN** la ficha del rival queda atrapada debajo y no puede moverse

#### Scenario: Soltar una ficha
- **WHEN** la única ficha que atrapa a una ficha rival se va de ese punto
- **THEN** la ficha del rival queda libre y puede moverse en su turno

#### Scenario: Punto bloqueado
- **WHEN** el rival tiene dos o más fichas en el punto de destino, o tiene una ficha atrapando allí
- **THEN** la ficha no puede caer en ese punto

### Requirement: Sacar fichas en el Plakoto
Cuando todas sus fichas están en su casa, también las atrapadas, el jugador MUST poder sacar sus fichas libres: con un dado d saca una ficha del punto d; si no tiene fichas libres en ese punto ni fichas en los más altos, saca una libre del punto más alto que tenga. Una ficha atrapada fuera de su casa MUST impedir sacar.

#### Scenario: Sacar con el dado exacto
- **WHEN** todas las fichas del jugador están en casa y saca un 4 con fichas libres en su punto 4
- **THEN** puede sacar una ficha del punto 4

#### Scenario: Atrapada fuera de casa
- **WHEN** un jugador tiene 14 fichas en casa y una atrapada en su punto 10
- **THEN** no puede sacar fichas

### Requirement: Valor de la partida del Plakoto
Gana la partida quien saca antes sus 15 fichas. La partida MUST valer:
- 1 si el perdedor ha sacado alguna ficha;
- 2 si el perdedor no ha sacado ninguna.

Si un jugador atrapa la madre del rival, MUST ganar la partida en el acto y valer 2, sin terminar el turno. Como la partida acaba al atrapar la primera madre, nunca hay dos madres atrapadas a la vez. No hay cubo de doblar.

#### Scenario: Ganar sin que el rival saque
- **WHEN** un jugador saca su última ficha y el rival no ha sacado ninguna
- **THEN** la partida vale 2

#### Scenario: Atrapar la madre
- **WHEN** un jugador cae en el punto 24 del rival, donde solo queda la madre del rival
- **THEN** la madre queda atrapada, la partida termina y el que atrapa gana 2 puntos

#### Scenario: Madre acompañada
- **WHEN** el rival tiene dos o más fichas en su punto 24
- **THEN** no se puede caer allí y la madre no puede atraparse

### Requirement: Match del Plakoto
La partida completa MUST ser un match a 1, 3, 5 o 7 puntos (5 por defecto): se juegan partidas hasta que alguien llega a los puntos del match. Cada partida empieza con todas las fichas en el punto 24 de cada uno y con la tirada de salida. No hay partida Crawford. Los puntos de cada jugador MUST ser los ganados en el match.

#### Scenario: Ganar el match
- **WHEN** en un match a 3 un jugador con 1 punto atrapa la madre del rival
- **THEN** llega a 3 y gana el match

### Requirement: Vista del Plakoto
Toda la información del Plakoto está a la vista salvo los dados que aún no se han tirado, que la vista MUST no enseñar. La vista MUST ser la misma para los dos jugadores y para un espectador, e incluir las fichas de cada punto (también la atrapada), las de fuera, los dados tirados, a quién le toca, la última jugada con lo que atrapó o soltó, el marcador del match y el resultado de las partidas terminadas.

#### Scenario: Dados por tirar
- **WHEN** a un jugador le toca tirar
- **THEN** la vista no deja saber qué dados va a sacar

#### Scenario: Ficha atrapada a la vista
- **WHEN** un jugador tiene una ficha atrapada
- **THEN** la vista de los dos jugadores y del espectador muestra en qué punto está y quién la atrapa
