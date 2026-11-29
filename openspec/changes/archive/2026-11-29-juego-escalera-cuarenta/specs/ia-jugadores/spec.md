## ADDED Requirements

### Requirement: IA de la Escalera a cuarenta nivel básico
La Escalera a cuarenta MUST ofrecer una IA básica con las mismas garantías que el resto de IAs:
- decide solo con la vista de su asiento;
- juega siempre una acción legal;
- es reproducible con su semilla;
- responde en menos de 500 ms.

Este nivel MUST jugar de forma razonable:
- **Robar:** sin haber tirado, coge la carta del montón si con ella puede tirar; tras tirar, la coge si forma una combinación con su mano o se puede añadir a la mesa. Si no, roba del mazo.
- **Tirar:** tira en cuanto puede, bajando una a una las combinaciones de la forma de llegar a 40 que más puntos baja.
- **Tras tirar:** cambia un comodín de la mesa cuando con él forma una combinación nueva, baja las combinaciones que puede y añade sus cartas naturales a la mesa.
- **Descartar:** descarta la carta que menos combina con su mano y, entre las que combinan igual, la que más vale. No descarta comodines mientras tenga otra opción.

Este nivel MUST ganar a jugadores que eligen acciones legales al azar en claramente más partidas de las que le tocarían.

#### Scenario: Tira en cuanto puede
- **WHEN** la IA no ha tirado y su mano tiene combinaciones que suman 40 o más
- **THEN** empieza a bajarlas en ese turno

#### Scenario: Coge el descarte para tirar
- **WHEN** la IA no ha tirado y con la carta de arriba del montón puede tirar
- **THEN** coge esa carta

#### Scenario: No descarta comodines
- **WHEN** la IA tiene que descartar y tiene un comodín y cartas sueltas
- **THEN** descarta una carta suelta

#### Scenario: Partidas completas de Escalera a cuarenta
- **WHEN** se juegan partidas de Escalera a cuarenta entre IAs con semillas distintas, de 2 a 4 jugadores
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: Contra el azar en la Escalera a cuarenta
- **WHEN** la IA básica juega muchas partidas contra jugadores que eligen acciones legales al azar
- **THEN** gana claramente más partidas de las que le tocarían
