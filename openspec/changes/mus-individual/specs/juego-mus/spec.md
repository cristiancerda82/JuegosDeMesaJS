## ADDED Requirements

### Requirement: Mus sin parejas
La configuración del Mus MUST admitir 2 o 3 jugadores, cada uno por su cuenta, además de los 4 en parejas. Sin la opción, el Mus MUST jugarse de 4 en parejas como hasta ahora. Crear una partida con otro número de jugadores MUST dar un error.

Sin parejas, cada jugador es su propio bando:
- **Mesa y reparto:** se reparten 4 cartas a cada uno. La mano es el siguiente al que reparte, habla primero en todas las rondas y gana los empates, y el reparto pasa al siguiente en cada mano.
- **Lo que no cambia:** el mus y los descartes (piden mus todos los jugadores), las jugadas de cada lance y la declaración de Pares y Juego.
- **Lances sin apuesta:** si nadie tiene la jugada, el lance no se juega; si solo un jugador la tiene, el lance no se apuesta y ese jugador cobra sus jugadas en el conteo.
- **Piedras y juegos:** son de cada jugador, y el primero que llega a los puntos del juego lo gana.
- **Conteo:** el que gana el lance cobra sus jugadas de Pares o de Juego por su mano sola. Con el lance en paso, el que gana la Grande o la Chica entre todos cobra 1 piedra. Una apuesta querida la cobra el que gana el lance entre los que siguen en él (ver «Envites sin parejas»).
- **Partida:** la gana el primero que gana 1 juego, 2 o 3, según la opción de 1, 3 o 5 juegos.

#### Scenario: Mus de 3
- **WHEN** empieza una partida de Mus con 3 jugadores
- **THEN** cada jugador tiene 4 cartas, reparte el asiento 2 y el asiento 0 es mano

#### Scenario: Solo uno tiene pares
- **WHEN** en un Mus de 3 solo el asiento 1 tiene pares
- **THEN** no hay apuestas de Pares y en el conteo el asiento 1 cobra sus pares

#### Scenario: Ganar la partida de 3
- **WHEN** se juega al mejor de 3 juegos con 3 jugadores y un jugador gana su segundo juego
- **THEN** la partida termina y gana solo ese jugador

#### Scenario: Partidas antiguas
- **WHEN** se crea una partida del Mus sin la opción de jugadores
- **THEN** se juega de 4 en parejas, igual que antes

### Requirement: Envites sin parejas
Sin parejas, ante un envite MUST contestar, por orden desde el que envidó, cada uno de los demás que juegan el lance y siguen en él. Cada uno puede querer, no querer, subir 2 o 5 piedras o echar un órdago.
- **No querer:** quien no quiere MUST retirarse del lance: ya no habla en él ni cobra su apuesta, aunque tenga la mejor jugada.
- **Subir u órdago:** abre un envite nuevo, que MUST contestar por orden cada uno de los que siguen en el lance, incluido el que envidó antes.
- **Nadie lo quiere:** cuando han contestado todos y nadie lo ha querido, el lance MUST cerrarse y el que envidó cobra en el conteo lo aceptado antes de su envite, o 1 piedra si no había nada.
- **Alguien lo quiere:** cuando han contestado todos y al menos uno lo ha querido, la apuesta queda aceptada. En el conteo la cobra el que tiene la mejor jugada del lance entre el que envidó y los que lo quisieron.
- **Órdago querido:** se resuelve en el acto entre el que lo echó y los que lo quisieron. El de mejor jugada gana el juego, sin contar el resto de la mano.

Con 2 jugadores solo contesta el rival, y las apuestas MUST resolverse igual que en parejas.

#### Scenario: Uno quiere y otro no
- **WHEN** en un Mus de 3, a Grande, el asiento 0 envida 2, el asiento 1 lo quiere y el asiento 2 no
- **THEN** el lance se cierra con 2 piedras aceptadas, que en el conteo cobra el mejor a Grande de los asientos 0 y 1, aunque el asiento 2 tenga mejor Grande

#### Scenario: Nadie quiere
- **WHEN** en un Mus de 3 un jugador envida 2 y los otros dos no lo quieren
- **THEN** el lance se cierra y el que envidó cobra 1 piedra en el conteo

#### Scenario: Subida tras un quiero
- **WHEN** en un Mus de 3 el asiento 0 envida 2, el asiento 1 lo quiere y el asiento 2 sube 5
- **THEN** contestan a la subida el asiento 0 y después el 1; si ninguno la quiere, el asiento 2 cobra 2 piedras en el conteo

#### Scenario: Órdago de 3
- **WHEN** en un Mus de 3 un jugador echa un órdago, uno lo quiere y el otro no
- **THEN** la mano termina, se comparan solo las jugadas de esos dos y el mejor gana el juego

#### Scenario: Mus de 2
- **WHEN** en un Mus de 2 la mano envida 2 a Chica y el rival no lo quiere
- **THEN** el lance se cierra y la mano cobra 1 piedra en el conteo

### Requirement: Vista del Mus sin parejas
Sin parejas, la vista MUST mostrar las piedras y los juegos de cada jugador, quién se ha retirado del lance en curso y, en el resultado de cada mano, lo que cobra cada jugador en cada lance.

#### Scenario: Retirado del lance
- **WHEN** en un Mus de 3 un jugador no quiere un envite que otro sí ha querido
- **THEN** la vista lo muestra retirado del lance hasta que empieza el siguiente
