## MODIFIED Requirements

### Requirement: Mesa de la Canasta
La mesa de la Canasta MUST mostrar:
- los demás jugadores, con cuántas cartas tienen;
- las combinaciones de cada pareja, agrupadas por valor, con cuántas cartas tienen, y las canastas marcadas como limpias o sucias;
- los treses rojos de cada pareja;
- el pozo, con la carta de arriba, cuántas cartas tiene y si está congelado o tapado; el mazo, con cuántas cartas quedan;
- el marcador y, mientras su pareja no ha bajado, el mínimo de la primera bajada y lo que lleva bajado en el turno;
- abajo, la mano propia ordenada por valor.

En su turno, el jugador MUST poder:
- robar del mazo o, si puede, llevarse el pozo, marcando antes las cartas de la mano que van con la carta de arriba;
- marcar cartas de su mano y bajarlas como combinación nueva, o añadirlas a una combinación de su pareja tocándola;
- deshacer lo bajado en el turno mientras no llega al mínimo;
- descartar una carta marcada.

Los botones MUST activarse solo cuando las cartas marcadas forman una jugada legal. La mesa MUST caber en 360 × 640 sin scroll horizontal.

#### Scenario: Bajar desde la mesa
- **WHEN** la pareja del jugador ya ha bajado y él marca tres jotas y pulsa «Bajar»
- **THEN** aparece una combinación de jotas de su pareja y las tres jotas salen de su mano

#### Scenario: Llevarse el pozo desde la mesa
- **WHEN** arriba del pozo hay un 6, el jugador marca dos seises de su mano y pulsa «Tomar el pozo»
- **THEN** su pareja tiene una combinación de seises y las demás cartas del pozo pasan a su mano

### Requirement: Mesa del Sheepshead
La mesa del Sheepshead MUST mostrar:
- la mano del jugador y las de los cuatro rivales boca abajo;
- el blind;
- quién ha pasado, el picker y, cuando se descubre, el compañero (o que el picker juega solo);
- si es leaster;
- la baza en curso, las bazas y los puntos de cartas de cada uno;
- el marcador de la partida y la mano en curso de las 10.

Cuando le toca, el jugador MUST tener:
- al tomar, los botones «Tomar» y «Pasar»;
- como picker, para enterrar: tocar cada carta que entierra.

Al acabar cada mano, la mesa MUST mostrar un resumen con:
- el picker, su compañero y los puntos de su bando, o el ganador del leaster;
- lo que anota cada uno y el marcador.

#### Scenario: Coger y enterrar
- **WHEN** el jugador toca «Tomar» y luego dos cartas
- **THEN** le quedan 6 cartas y empieza la primera baza

#### Scenario: Resumen de la mano
- **WHEN** acaba una mano
- **THEN** el resumen muestra el resultado y lo que anota cada uno

#### Scenario: Fin de la partida
- **WHEN** acaba la décima mano
- **THEN** sale la pantalla de fin con el ganador y el marcador de cada uno

### Requirement: Mesa del Rams
La mesa del Rams MUST mostrar:
- la mano del jugador, ordenada por palos, y las de los rivales boca abajo;
- junto a cada jugador, sus fichas y lo que ha dicho en la mano, o que se ha retirado sin fichas;
- el pinte en la mesa y, cuando el que reparte se lo queda, a la vista en su mano;
- el triunfo, el número de la mano y las fichas del jugador;
- la baza en curso y a quién le toca.

Cuando le toca hablar, la mesa MUST ofrecer al jugador jugar, pasar y, si puede, tomar la niña. Cuando reparte y le toca descartar, MUST dejarle elegir la carta que deja. Al terminar cada mano, MUST mostrar un resumen con las bazas y las fichas de cada jugador, quién queda ramsé y quién se retira.

La pantalla de fin MUST mostrar el orden en que los jugadores se quedaron sin fichas y quién pierde.

#### Scenario: Hablar desde la mesa
- **WHEN** al jugador le toca hablar
- **THEN** la mesa le ofrece «¡Rams!», «Paso» y, si nadie la ha tomado y no reparte, «Tomar la niña»

#### Scenario: Resumen de la mano
- **WHEN** termina una mano
- **THEN** sale el resumen con las bazas y las fichas de cada jugador
