## ADDED Requirements

### Requirement: IA del Crapette nivel básico
El Crapette MUST ofrecer una IA básica con las mismas garantías que el resto de IAs:
- decide solo con la vista de su asiento;
- juega siempre una acción legal;
- es reproducible con su semilla;
- responde en menos de 500 ms.

Este nivel MUST, por este orden:
- subir cartas a las bases;
- jugar la carta de arriba de su crapette: sobre la crapette o el pozo del rival, en una casilla con cartas o, si no, en una casilla vacía;
- colocar la carta vuelta cargando al rival o en una casilla con cartas;
- cargar al rival con cartas de las casillas;
- vaciar una casilla de una sola carta cuando la crapette o la carta vuelta puedan ir al hueco;
- volver cartas del mazo y, si la vuelta no se puede colocar, dejarla en el pozo.

Este nivel MUST ganar a jugadores que eligen acciones legales al azar en la mayoría de las partidas.

#### Scenario: Primero las bases
- **WHEN** la IA puede subir un As a una base
- **THEN** lo sube

#### Scenario: Carga al rival
- **WHEN** la carta de arriba de su crapette puede ir sobre la crapette del rival
- **THEN** la pone allí

#### Scenario: Partidas completas de Crapette
- **WHEN** se juegan partidas de Crapette entre IAs con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: Contra el azar en el Crapette
- **WHEN** la IA básica juega muchas partidas contra jugadores que eligen acciones legales al azar
- **THEN** gana claramente más de la mitad
