# juego-fevga Specification

## Purpose

TBD - created by archiving change juego-fevga. Update Purpose after archive.

## Requirements

### Requirement: Tablero del Fevga
El Fevga MUST jugarse entre 2 jugadores con 15 fichas cada uno sobre los 24 puntos del tablero del Backgammon. Los dos jugadores mueven en el mismo sentido alrededor del tablero, desde el punto 24 hacia el 1 según su propia numeración; los puntos 1 a 6 son su casa. El punto 24 de cada jugador MUST ser el punto 12 del otro. Al empezar cada partida, cada jugador MUST tener sus 15 fichas en su punto 24.

#### Scenario: Posición inicial
- **WHEN** empieza una partida de Fevga
- **THEN** cada jugador tiene sus 15 fichas en su punto 24, que es el punto 12 del rival, y no hay fichas fuera

### Requirement: Salida del Fevga
Al empezar cada partida, cada jugador MUST tirar un dado: empieza quien saca más y juega como su primera tirada esos dos dados. Si sacan lo mismo, se vuelve a tirar. Los dados MUST salir del azar de la partida.

#### Scenario: Salida
- **WHEN** en la salida un jugador saca un 5 y el otro un 3
- **THEN** empieza el que sacó el 5 y mueve con un 5 y un 3

### Requirement: Mover en el Fevga
En su turno, salvo en la salida, el jugador MUST tirar dos dados y, por cada dado, mover una ficha tantos puntos como marca; con dobles, cuatro veces. Nunca se come: una ficha MUST no poder caer en un punto donde haya alguna ficha del rival, aunque sea una sola. MUST usar tantos dados como pueda y, si solo puede usar uno, el mayor; si no puede usar ninguno, pierde el turno. El turno entero MUST ser una sola acción, y dos formas de jugar los dados que dejan la misma posición cuentan como una.

#### Scenario: Punto con una ficha del rival
- **WHEN** el destino de una ficha tiene una sola ficha del rival
- **THEN** la ficha no puede caer allí

#### Scenario: Usar el dado mayor
- **WHEN** un jugador solo puede usar uno de sus dos dados y puede usar cualquiera de los dos
- **THEN** tiene que usar el mayor

#### Scenario: Sin jugada
- **WHEN** ninguna ficha del jugador puede moverse con sus dados
- **THEN** pierde el turno y le toca al rival

### Requirement: La primera ficha del Fevga
Mientras ninguna ficha del jugador haya llegado al cuadrante de salida del rival (sus puntos 12 a 7) o más allá, el jugador MUST no poder sacar una segunda ficha de su punto 24: solo puede mover la que ya salió. Con dobles, en cuanto esa ficha llega a su punto 12 o más abajo, las demás pueden salir en el mismo turno. Un dado que solo podría usarse sacando otra ficha del punto 24 antes de tiempo no se puede usar.

#### Scenario: La segunda ficha espera
- **WHEN** el jugador tiene una sola ficha fuera de su punto 24, en su punto 18, y saca 4 y 2
- **THEN** solo puede mover esa ficha, y ninguna otra sale del punto 24

#### Scenario: Ya puede salir otra
- **WHEN** la primera ficha del jugador está en su punto 11
- **THEN** puede sacar más fichas de su punto 24

### Requirement: Barreras en el Fevga
Un jugador MUST no poder hacer un movimiento tras el cual tenga fichas en 6 puntos seguidos del camino del rival si ninguna ficha del rival está delante de esa barrera, es decir, más avanzada que ella en su camino. Los puntos seguidos se cuentan en la numeración del rival, así que el punto 1 y el 24 de quien mueve son vecinos en ese camino. Con alguna ficha del rival delante de la barrera, la barrera MUST estar permitida.

#### Scenario: Barrera prohibida
- **WHEN** un jugador tiene fichas en 5 puntos seguidos del camino del rival, todas las fichas del rival están detrás de ellos y puede ocupar el sexto
- **THEN** ese movimiento no es legal

#### Scenario: Barrera con una ficha del rival delante
- **WHEN** en la misma situación una ficha del rival ya ha pasado esos puntos
- **THEN** el jugador puede ocupar el sexto punto y hacer la barrera

### Requirement: Sacar fichas en el Fevga
Cuando todas las fichas que le quedan en el tablero están en su casa, el jugador MUST poder sacarlas: con un dado d saca una ficha del punto d; si no tiene fichas en ese punto ni en los más altos, saca una del punto más alto que tenga.

#### Scenario: Sacar con el dado exacto
- **WHEN** todas las fichas del jugador están en casa y saca un 4 con fichas en su punto 4
- **THEN** puede sacar una ficha del punto 4

#### Scenario: Una ficha fuera de casa
- **WHEN** un jugador tiene 14 fichas en casa y una en su punto 9
- **THEN** no puede sacar fichas hasta que esa ficha llegue a casa

### Requirement: Valor de la partida del Fevga
Gana la partida quien saca antes sus 15 fichas. La partida MUST valer:
- 1 si el perdedor ha sacado alguna ficha;
- 2 si el perdedor no ha sacado ninguna.

No hay cubo de doblar.

#### Scenario: Ganar sin que el rival saque
- **WHEN** un jugador saca su última ficha y el rival no ha sacado ninguna
- **THEN** la partida vale 2

### Requirement: Match del Fevga
La partida completa MUST ser un match a 1, 3, 5 o 7 puntos (5 por defecto): se juegan partidas hasta que alguien llega a los puntos del match. Cada partida empieza con todas las fichas en el punto 24 de cada uno y con la tirada de salida. No hay partida Crawford. Los puntos de cada jugador MUST ser los ganados en el match.

#### Scenario: Ganar el match
- **WHEN** en un match a 3 un jugador con 2 puntos gana una partida
- **THEN** llega a 3 o más y gana el match

### Requirement: Vista del Fevga
Toda la información del Fevga está a la vista salvo los dados que aún no se han tirado, que la vista MUST no enseñar. La vista MUST ser la misma para los dos jugadores y para un espectador, e incluir las fichas de cada punto, las de fuera, los dados tirados, a quién le toca, la última jugada, el marcador del match y el resultado de las partidas terminadas.

#### Scenario: Dados por tirar
- **WHEN** a un jugador le toca tirar
- **THEN** la vista no deja saber qué dados va a sacar
