## MODIFIED Requirements

### Requirement: Reconstrucción del Dominó
El Dominó MUST tener su reconstrucción para la IA difícil. A partir de la vista de un asiento y de un azar, las fichas que ese asiento no ve (las manos ajenas y el pozo) MUST repartirse al azar, sacadas del juego de fichas de la partida (doble 6 o doble 9). El reparto MUST respetar cuántas fichas tiene cada uno y cuántas quedan en el pozo.

Siempre que sea posible, a ningún jugador le MUST tocar una ficha con un número que se sabe que no tiene. Cuando alguien pasa, la vista apunta los dos números de los extremos que no pudo cubrir.

La vista del asiento en el estado reconstruido MUST ser idéntica a la de partida, también la ficha robada que tiene que poner y los puntos de la mano en curso.

Con Siempre cinco, Treses y cincos o Bergen, la IA difícil MUST valorar cada simulación por lo que gana su bando en el marcador frente al rival que más gana, contando los puntos hechos durante la mano y los del final. Con la puntuación clásica, la valoración MUST ser la de antes.

#### Scenario: Respeta lo que se sabe
- **WHEN** un rival ha pasado con los extremos en 3 y 5, y se reconstruye la mano desde la vista de otro jugador
- **THEN** en el estado reconstruido ese rival no tiene ninguna ficha con un 3 ni con un 5

#### Scenario: La reconstrucción da la misma vista
- **WHEN** se reconstruye el estado desde la vista de cualquier asiento en mitad de una mano, con doble 6 o doble 9, con cualquier modo de robo y con cualquier puntuación
- **THEN** la vista de ese asiento en el estado reconstruido es igual a la de partida y se puede seguir jugando hasta el final

#### Scenario: Difícil en Siempre cinco
- **WHEN** la IA difícil juega a 2 en Siempre cinco contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde
