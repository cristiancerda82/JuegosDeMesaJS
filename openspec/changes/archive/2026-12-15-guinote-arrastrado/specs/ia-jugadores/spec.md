## ADDED Requirements

### Requirement: IA del Guiñote arrastrado
Los tres niveles de la IA del Guiñote MUST jugar el arrastrado de 3, 4 y 5 jugadores.
- **Básica:** juega con el criterio de la IA del Tute arrastrado, con el orden y los tantos del Guiñote. Canta siempre que puede, y canta el tute si lo tiene. Con 3, cambia el pinte por el 7 salvo que el 7 sea su único triunfo y el pinte no sea el As.
- **Difícil:** simula la mano sobre cartas reconstruidas, con el pinte o la carta del que reparte a la vista y los palos en los que cada rival ha fallado.

Con 3, 4 y 5 jugadores, la IA MUST cumplir las garantías de siempre, y la difícil MUST ganar a la normal.

#### Scenario: Cantar con la Sota
- **WHEN** la IA acaba de ganar una baza y tiene el Rey y la Sota de un palo sin cantar
- **THEN** canta

#### Scenario: Partidas de 5
- **WHEN** se juegan partidas del arrastrado de 5 entre IAs con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega el arrastrado de 3 contra dos normales
- **THEN** gana claramente más partidas de las que le tocarían
