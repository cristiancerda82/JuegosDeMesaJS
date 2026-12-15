## ADDED Requirements

### Requirement: IA del Tute habanero y arrastrado
**En el habanero:**
- Al agotarse el mazo, la IA del Tute (normal y difícil) MUST cantar capote solo cuando, con la mano del rival deducida de las cartas que faltan por salir, una búsqueda exacta con las obligaciones asegura que gana las ocho bazas.
- Si el rival ha cantado capote, la IA MUST ganar una baza en cuanto tenga una carta que la gane.

**En el Tute de 3:** la IA normal MUST cambiar el pinte cuando puede, salvo que la carta de cambio sea su único triunfo y el pinte no sea el As.

En las dos modalidades, la IA MUST cumplir las garantías de siempre y ganar a jugadores al azar claramente más partidas de las que le corresponderían si todos fueran iguales.

#### Scenario: Capote seguro
- **WHEN** en el habanero se acaba el mazo, es el turno de la IA para salir y sus ocho cartas ganan todas las bazas contra cualquier juego legal del rival
- **THEN** la IA canta capote

#### Scenario: Sin capote dudoso
- **WHEN** en el habanero se acaba el mazo y el rival puede ganar alguna baza con un juego legal
- **THEN** la IA no canta capote

#### Scenario: Romper el capote
- **WHEN** el rival ha cantado capote y la IA puede ganar la baza en curso
- **THEN** la IA echa una carta que gana la baza

#### Scenario: Partidas del habanero
- **WHEN** se juegan partidas de Tute habanero entre IAs con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal
