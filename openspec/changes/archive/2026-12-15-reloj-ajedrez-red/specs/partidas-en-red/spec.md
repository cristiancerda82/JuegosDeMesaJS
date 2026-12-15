## ADDED Requirements

### Requirement: Reloj medido por el servidor
En los juegos que declaran un reloj (hoy, el Ajedrez), si la configuración de la sala lo lleva, el servidor MUST medir el tiempo de cada asiento:
- al empezar la partida, y en cada revancha, cada asiento MUST tener el tiempo completo que da la configuración;
- MUST correr solo el reloj del asiento que tiene que actuar, sea un jugador, la IA de un asiento libre o la IA que releva a un desconectado; al aplicarse una jugada, el tiempo gastado se descuenta y pasa a correr el del asiento que actúa después;
- el reloj MUST seguir corriendo durante las pausas pedidas por los paneles y mientras el jugador está desconectado;
- cuando el reloj de un asiento llega a cero y la acción de tiempo agotado es legal para él, el servidor MUST jugarla por ese asiento, y la partida termina como dicten las reglas del juego;
- al terminar la partida, los relojes MUST pararse.

Cada mensaje de partida MUST llevar el tiempo que le queda a cada asiento en el momento de enviarlo y qué asiento corre. Los clientes MUST NOT poder jugar la acción de tiempo agotado: el servidor no la incluye en sus jugadas legales y la rechaza como jugada no permitida.

#### Scenario: Se acaba el tiempo en red
- **WHEN** en una sala de Ajedrez con 5 minutos le toca mover a un jugador y pasan 5 minutos sin que mueva
- **THEN** el servidor juega por él el tiempo agotado y los dos reciben el fin de la partida, con la victoria del rival si este tiene material para dar mate

#### Scenario: El tiempo gastado se descuenta
- **WHEN** en una sala con 10 minutos las blancas tardan 20 segundos en mover
- **THEN** el mensaje siguiente dice que a las blancas les quedan 9:40, que a las negras les quedan 10:00 y que corre el reloj de las negras

#### Scenario: Un cliente no puede agotar su tiempo
- **WHEN** un cliente envía la acción de tiempo agotado con tiempo en su reloj
- **THEN** el servidor la rechaza con el error de jugada no permitida y la partida sigue igual

#### Scenario: Una jugada que llega con el tiempo agotado
- **WHEN** la jugada de un jugador llega al servidor después de que su reloj haya llegado a cero
- **THEN** el servidor aplica el tiempo agotado en lugar de la jugada, sin mensaje de error, y los dos reciben el fin de la partida

#### Scenario: Revancha con reloj
- **WHEN** termina una partida con reloj y el anfitrión pide la revancha
- **THEN** la partida nueva empieza con el tiempo completo para cada asiento
