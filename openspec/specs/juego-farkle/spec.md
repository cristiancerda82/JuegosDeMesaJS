# juego-farkle Specification

## Purpose

Las reglas del Farkle: seis dados de 2 a 6 jugadores, en los que de cada tirada se apartan los dados que puntúan y se sigue tirando o se planta, con el farkle que pierde el turno, la entrada de 500, la penalización de tres farkles y una partida a una meta.

## Requirements

### Requirement: Dados y jugadores del Farkle
El Farkle MUST jugarse con seis dados de seis caras, entre 2 y 6 jugadores (3 por defecto), cada uno por su cuenta. Los dados MUST salir del azar de la partida, así que la misma semilla con las mismas jugadas da los mismos dados. La partida MUST validar al crearse el número de jugadores, la meta (5.000 o 10.000) y la opción de quedarse con los puntos.

#### Scenario: Siete jugadores
- **WHEN** se crea una partida de Farkle con 7 jugadores
- **THEN** la creación falla con un error

#### Scenario: Misma semilla, mismos dados
- **WHEN** se juegan dos partidas con la misma semilla y las mismas jugadas
- **THEN** salen los mismos dados

### Requirement: El turno del Farkle
Se juega por turnos en el orden de los asientos, empezando por el primero. Al empezar su turno, la única jugada del jugador MUST ser tirar los seis dados. Tras cada tirada con dados que puntúan, MUST apartar al menos uno de ellos y, a la vez, seguir tirando los que quedan o plantarse. Si aparta todos los dados, MUST volver a tirar los seis.

#### Scenario: Primera tirada
- **WHEN** empieza el turno de un jugador
- **THEN** su única jugada es tirar los seis dados

#### Scenario: Seguir tirando
- **WHEN** el jugador saca 1, 3, 4, 6, 6, 2 y aparta el 1 para seguir
- **THEN** suma 100 al turno y tira los otros cinco dados

#### Scenario: Seis dados de nuevo
- **WHEN** el jugador aparta los últimos dados que le quedaban y sigue
- **THEN** vuelve a tirar los seis dados, con los puntos del turno guardados

### Requirement: Puntuación del Farkle
Cada 1 apartado MUST valer 100 y cada 5, 50. Tres dados iguales de una tirada MUST valer el número × 100, y tres unos, 1.000. La escalera 1-2-3-4-5-6 en una tirada MUST valer 1.000. Con cuatro, cinco o seis iguales MUST contar un solo trío y los demás como sueltos. Todos los dados apartados MUST puntuar, y las jugadas no se forman con dados de tiradas distintas.

#### Scenario: Un trío y un cinco
- **WHEN** el jugador aparta 2, 2, 2 y 5 de la misma tirada
- **THEN** suman 250

#### Scenario: Cuatro unos
- **WHEN** el jugador aparta cuatro unos de la misma tirada
- **THEN** suman 1.100

#### Scenario: Un dado que no puntúa
- **WHEN** el jugador intenta apartar un 5 y un 3
- **THEN** no es una jugada legal

### Requirement: Farkle
Si una tirada no tiene ningún dado que puntúe, MUST ser un farkle: el turno termina y se pierden sus puntos. Tres farkles seguidos de un mismo jugador MUST quitarle 1.000 puntos, sin bajar de 0, y la cuenta vuelve a empezar.

#### Scenario: Farkle
- **WHEN** el jugador lleva 750 puntos en el turno y saca 3 y 4 con dos dados
- **THEN** el turno termina, no apunta nada y le toca al siguiente

#### Scenario: Tres farkles seguidos
- **WHEN** un jugador con 2.500 puntos hace su tercer farkle seguido
- **THEN** se queda con 1.500

### Requirement: Entrada en el Farkle
Mientras un jugador no ha apuntado nunca, MUST NOT plantarse con menos de 500 puntos en el turno.

#### Scenario: Sin entrar
- **WHEN** un jugador que aún no ha apuntado lleva 350 puntos en el turno contando lo que aparta
- **THEN** solo puede seguir tirando

### Requirement: Quedarse con los puntos en el Farkle
Con la opción de quedarse con los puntos (desactivada por defecto), si un jugador hace farkle con puntos en el turno, el siguiente MUST quedárselos si su primera tirada no es farkle: se suman a los de su turno. Si su primera tirada es farkle, se pierden.

#### Scenario: Se los queda
- **WHEN** el anterior hizo farkle con 600 puntos y la primera tirada del siguiente puntúa
- **THEN** el siguiente empieza su turno con 600 puntos más lo que aparta

### Requirement: Fin de la partida del Farkle
La partida MUST terminar en cuanto un jugador, al plantarse, llega a la meta: 10.000 (por defecto) o 5.000. Gana él.

#### Scenario: Llega a la meta
- **WHEN** un jugador con 9.600 se planta con 450 en el turno
- **THEN** la partida termina y la gana él

### Requirement: Vista del Farkle
En el Farkle no hay nada oculto salvo el azar. La vista de cada asiento MUST incluir los dados de la tirada, los apartados en el turno, los puntos del turno, los puntos que se pueden quedar, el marcador, quién ha entrado y los farkles seguidos de cada uno.

#### Scenario: Lo que ve cada uno
- **WHEN** un rival tira
- **THEN** todos ven sus dados y los puntos de su turno
