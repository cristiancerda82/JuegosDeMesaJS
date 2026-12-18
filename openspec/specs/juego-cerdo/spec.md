# juego-cerdo Specification

## Purpose

Las reglas del Cerdo: un dado, o dos como opción, de 2 a 6 jugadores, que se tira sumando hasta plantarse o hasta que un 1 pierde el turno, con una última ronda para los demás cuando alguien llega a la meta.

## Requirements

### Requirement: Dados y jugadores del Cerdo
El Cerdo MUST jugarse con un dado de seis caras, o con dos como opción, entre 2 y 6 jugadores (2 por defecto), cada uno por su cuenta. Los dados MUST salir del azar de la partida, así que la misma semilla con las mismas jugadas da los mismos dados. La partida MUST validar al crearse el número de jugadores, la meta (50 o 100) y el número de dados (1 o 2).

#### Scenario: Siete jugadores
- **WHEN** se crea una partida de Cerdo con 7 jugadores
- **THEN** la creación falla con un error

#### Scenario: Misma semilla, mismos dados
- **WHEN** se juegan dos partidas con la misma semilla y las mismas jugadas
- **THEN** salen los mismos dados

### Requirement: El turno del Cerdo
Se juega por turnos en el orden de los asientos, empezando por el primero. Al empezar su turno, la única jugada del jugador MUST ser tirar. Cada tirada sin un 1 MUST sumar lo que sale a los puntos del turno, y después el jugador MUST poder seguir tirando o plantarse; al plantarse, los puntos del turno se suman a su marcador y le toca al siguiente.

#### Scenario: Primera tirada
- **WHEN** empieza el turno de un jugador
- **THEN** su única jugada es tirar

#### Scenario: Sumar y plantarse
- **WHEN** el jugador saca 4 y 6 en dos tiradas y se planta
- **THEN** suma 10 a su marcador y le toca al siguiente

### Requirement: El uno en el Cerdo
Con un dado, si sale un 1 el turno MUST terminar y se pierden sus puntos; el marcador no cambia.

#### Scenario: Sale un 1
- **WHEN** el jugador lleva 15 puntos en el turno y saca un 1
- **THEN** el turno termina, no apunta nada y le toca al siguiente

### Requirement: Dos dados en el Cerdo
Con la opción de dos dados, cada tirada MUST sumar los dos. Si sale un solo 1, el turno MUST terminar y se pierden sus puntos. Si salen dos unos, el turno MUST terminar y el marcador del jugador MUST quedarse en 0.

#### Scenario: Un uno
- **WHEN** con dos dados el jugador lleva 12 puntos en el turno y saca 1 y 5
- **THEN** el turno termina sin apuntar nada y su marcador no cambia

#### Scenario: Dos unos
- **WHEN** con dos dados un jugador con 40 puntos saca dos unos
- **THEN** el turno termina y su marcador queda en 0

### Requirement: Fin de la partida del Cerdo
Cuando un jugador se planta y su marcador llega a la meta, 100 (por defecto) o 50, los jugadores que le siguen hasta el último asiento MUST jugar su turno. Al terminar el turno del último asiento, la partida MUST terminar y ganarla quien tiene más puntos; si empatan, quien llegó antes a la meta.

#### Scenario: Los demás juegan su turno
- **WHEN** a 3 jugadores, el primero se planta con 102 puntos
- **THEN** el segundo y el tercero juegan su turno antes de que termine la partida

#### Scenario: Le pasan en la última ronda
- **WHEN** a 2 jugadores, el primero se planta con 101 y el segundo llega a 108
- **THEN** la partida termina y la gana el segundo

#### Scenario: Empate
- **WHEN** a 2 jugadores, el primero se planta con 104 y el segundo termina con 104
- **THEN** la gana el primero, que llegó antes

#### Scenario: Llega el último asiento
- **WHEN** a 2 jugadores, el segundo se planta con 100 y el primero no había llegado
- **THEN** la partida termina y la gana el segundo

### Requirement: Vista del Cerdo
En el Cerdo no hay nada oculto salvo el azar. La vista de cada asiento MUST incluir los dados de la última tirada, los puntos del turno, el marcador de cada uno, quién ha llegado a la meta y si se juega la última ronda.

#### Scenario: Lo que ve cada uno
- **WHEN** un rival tira
- **THEN** todos ven sus dados y los puntos de su turno
