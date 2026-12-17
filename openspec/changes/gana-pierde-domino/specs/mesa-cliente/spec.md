## ADDED Requirements

### Requirement: Opciones del Gana-pierde
La elección «Puntuación» de las opciones del Dominó MUST incluir «Gana-pierde». Con él elegido:
- las fichas MUST quedar en doble 6, sin ofrecer el doble 9;
- los jugadores MUST ofrecerse solo de 3 o 4, cada uno por su cuenta; si estaban 2 o 4 en parejas, MUST quedar 4 cada uno por su cuenta;
- la capicúa no se muestra;
- los puntos de la partida MUST ser 50, 100 o 200, con 100 al elegirlo;
- el modo de robo MUST mostrarse con 3 jugadores, que tienen pozo.

#### Scenario: Elegir Gana-pierde
- **WHEN** en las opciones del Dominó, con 4 en parejas, el jugador elige la puntuación Gana-pierde
- **THEN** quedan 4 jugadores cada uno por su cuenta, no se ofrecen 2 jugadores, ni parejas, ni doble 9, ni capicúa, y los puntos pasan a 100

### Requirement: Mesa, guía y búsqueda del Gana-pierde
En la mesa, el resumen de cada mano MUST decir quién gana con el peor juego, o que nadie suma si hubo empate, con las fichas que le quedaban a cada uno. El modo asistido MUST dar su consejo para el Gana-pierde. El buscador MUST encontrar el Dominó también por «Gana-pierde» y «Dominó a perder». La guía del Dominó MUST explicar el Gana-pierde con un ejemplo comprobado con el motor.

#### Scenario: Resumen del Gana-pierde
- **WHEN** termina una mano de Gana-pierde con un dominó
- **THEN** el resumen dice que gana quien se queda con más puntos, no quien dominó, y muestra lo que suma
