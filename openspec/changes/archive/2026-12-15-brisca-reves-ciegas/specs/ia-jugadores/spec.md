## ADDED Requirements

### Requirement: IA de la Brisca al revés y a ciegas
Los niveles de la IA de la Brisca MUST jugar las dos variantes, y en la Brisca normal MUST decidir igual que hasta ahora.
- **Al revés, básica:** MUST intentar no ganar bazas: al responder, si alguna carta no gana la baza, echa la que no gana con más tantos; si todas ganan, la que menos tantos suma. Al salir, echa la carta con menos probabilidad de ganar. No cambia la muestra.
- **Al revés, difícil:** MUST simular como en la normal, valorando que se lleva menos tantos que los rivales.
- **A ciegas:** todos los niveles MUST echar una carta al azar entre las posiciones legales.

Con las dos variantes, la IA MUST cumplir las garantías de siempre. Al revés, la normal MUST ganar a la fácil y la difícil a la normal.

#### Scenario: Regalar la brisca
- **WHEN** en la Brisca al revés el rival sale con el 3 de oros y la IA tiene el As de oros, la Sota de triunfo y el 4 de espadas
- **THEN** echa el 4 de espadas, la única que no gana la baza

#### Scenario: Ganar con lo mínimo
- **WHEN** en la Brisca al revés todas las cartas de la IA ganan la baza
- **THEN** echa la que menos tantos suma a la baza

#### Scenario: Partidas a ciegas
- **WHEN** se juegan partidas de Brisca a ciegas entre IAs con semillas distintas, con 2, 3 y 4 jugadores
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: Fuerza al revés
- **WHEN** la IA difícil juega la Brisca al revés contra la normal
- **THEN** gana más partidas de las que le tocarían
