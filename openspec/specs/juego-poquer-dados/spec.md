# juego-poquer-dados Specification

## Purpose

Las reglas del Póquer de dados: cinco dados con 9, 10, J, Q, K y A, de 2 a 6 jugadores, con rondas en las que quien abre fija las tiradas de los demás, las jugadas de menor a mayor y sus desempates, y una partida a rondas ganadas.

## Requirements

### Requirement: Dados y jugadores del Póquer de dados
El Póquer de dados MUST jugarse con 5 dados cuyas caras son, de menor a mayor, 9, 10, J, Q, K y A, entre 2 y 6 jugadores, cada uno por su cuenta. Los dados MUST salir del azar de la partida, así que la misma semilla con las mismas jugadas da los mismos dados. La partida MUST validar al crearse el número de jugadores, las rondas y la opción de los ases comodín.

#### Scenario: Siete jugadores
- **WHEN** se crea una partida de Póquer de dados con 7 jugadores
- **THEN** la creación falla con un error

#### Scenario: Misma semilla, mismos dados
- **WHEN** se juegan dos partidas con la misma semilla y las mismas jugadas
- **THEN** salen los mismos dados

### Requirement: La ronda del Póquer de dados
Cada ronda MUST jugarse por turnos, uno por jugador, empezando por quien abre y siguiendo el orden de los asientos. En la primera ronda abre el primer asiento, y en cada ronda siguiente abre el asiento siguiente al que abrió la anterior. Al empezar su turno, la única jugada del jugador MUST ser tirar los cinco dados.

#### Scenario: Primera tirada
- **WHEN** empieza el turno de un jugador
- **THEN** su única jugada es tirar los cinco dados

#### Scenario: Quien abre rota
- **WHEN** termina la primera ronda, que abrió el asiento 0
- **THEN** la segunda la abre el asiento 1

### Requirement: Tiradas en el Póquer de dados
Tras cada tirada, el jugador MAY plantarse o volver a tirar: elige qué dados guarda y tira los demás, y MAY volver a tirar dados que guardó antes. Quien abre la ronda tiene 3 tiradas como mucho, y las que usa MUST ser las que tienen como mucho los demás en esa ronda. Al llegar a su límite, el turno MUST terminar sin más jugadas, con los dados que tiene.

#### Scenario: Volver a tirar un dado guardado
- **WHEN** el jugador guardó los dados 1 y 2 en la primera tirada y en la segunda guarda solo el 3
- **THEN** los dados 1, 2, 4 y 5 se tiran de nuevo

#### Scenario: Quien abre se planta en la primera
- **WHEN** quien abre se planta tras su primera tirada
- **THEN** los demás tienen una sola tirada en esa ronda, y su turno termina al tirar

#### Scenario: Tres tiradas como mucho
- **WHEN** quien abre ya ha tirado tres veces
- **THEN** su turno termina y le toca al siguiente

### Requirement: Jugadas del Póquer de dados
Las jugadas MUST valer, de menor a mayor:
- **nada:** ninguna de las siguientes;
- **pareja:** dos dados iguales;
- **doble pareja:** dos parejas distintas;
- **trío:** tres dados iguales;
- **full:** un trío y una pareja;
- **escalera:** A-K-Q-J-10 o K-Q-J-10-9;
- **póquer:** cuatro dados iguales;
- **repóquer:** cinco dados iguales.

Cada dado cuenta en una sola jugada, la más alta que forme.

#### Scenario: La escalera gana al full
- **WHEN** un jugador tiene K-Q-J-10-9 y otro tiene un full de ases y reyes
- **THEN** gana la escalera

#### Scenario: Nada
- **WHEN** los dados son A, Q, J, 10 y 9
- **THEN** la jugada es nada

### Requirement: Desempate por figuras en el Póquer de dados
Entre dos jugadas iguales MUST ganar la de figura más alta: la del grupo más grande (la de la escalera, su dado más alto). Si es igual, MUST decidir la segunda figura (la pareja menor en la doble pareja, la pareja en el full) y luego los dados sueltos, de mayor a menor.

#### Scenario: Trío de reyes contra trío de damas
- **WHEN** un jugador tiene un trío de reyes y otro un trío de damas
- **THEN** gana el trío de reyes

#### Scenario: Deciden los dados sueltos
- **WHEN** un jugador tiene pareja de ases con K, Q y 9, y otro pareja de ases con K, J y 10
- **THEN** gana el primero, por la Q

### Requirement: Tirada de desempate en el Póquer de dados
Si al terminar la ronda dos o más jugadores tienen la mejor jugada, iguales en todo, MUST jugar una tirada de desempate entre ellos: cada uno, en el orden de la ronda, tira los cinco dados una sola vez, y gana el mejor. Si vuelven a empatar en lo más alto, los empatados MUST repetir hasta que gane uno.

#### Scenario: Dos empatados
- **WHEN** termina una ronda y dos jugadores tienen pareja de ases con K, Q y 9
- **THEN** solo ellos tiran una vez cada uno y la ronda la gana el mejor de los dos

### Requirement: Ases comodín en el Póquer de dados
Con la opción de ases comodín (desactivada por defecto), cada as MUST valer por la figura que haga mejor la jugada de quien lo tiene, según el orden de las jugadas y los desempates; también puede valer como as. Con comodín se MAY formar cualquier jugada, también el full y la escalera.

#### Scenario: Póquer con un as
- **WHEN** con ases comodín los dados son K, K, K, A y 9
- **THEN** la jugada es póquer de reyes

#### Scenario: Escalera con un as
- **WHEN** con ases comodín los dados son K, Q, A, 10 y 9
- **THEN** la jugada es escalera

### Requirement: Fin de la ronda y de la partida del Póquer de dados
La ronda MUST terminar cuando todos han tirado y, si hace falta, se ha resuelto el desempate; quien la gana suma una ronda ganada. La partida MUST terminar cuando alguien llega a las rondas de la partida: 2, 3 (por defecto) o 5. Gana quien llega.

#### Scenario: Gana la partida
- **WHEN** a 3 rondas, un jugador con 2 rondas ganadas gana otra
- **THEN** la partida termina y la gana él

### Requirement: Vista del Póquer de dados
En el Póquer de dados no hay nada oculto salvo el azar. La vista de cada asiento MUST incluir los dados y las tiradas del turno, las tiradas que quedan, la jugada con la que terminó cada uno en la ronda, si se juega un desempate y entre quiénes, las rondas ganadas y el resultado de cada ronda terminada.

#### Scenario: Lo que ve cada uno
- **WHEN** un jugador ya ha terminado su turno en la ronda
- **THEN** todos ven sus cinco dados y su jugada
