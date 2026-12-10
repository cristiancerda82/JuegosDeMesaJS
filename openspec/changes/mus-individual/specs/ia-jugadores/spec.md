## ADDED Requirements

### Requirement: IA del Mus sin parejas
Los niveles de la IA del Mus MUST jugar el Mus de 2 y de 3 cada uno por su cuenta, igual que en parejas: la fácil con errores, y la normal y la difícil con la IA básica, que no simula.
- **Básica:** decide por la fuerza de su mano en cada lance, como en parejas. Sin parejas, MUST pedir más fuerza para envidar, subir y querer cuantos más rivales sigan en el lance: con dos rivales en el lance, más que con uno.

Con 2 y 3 jugadores, la IA MUST cumplir las garantías de siempre, y la normal MUST ganar más partidas que la fácil.

#### Scenario: Partidas de 3
- **WHEN** se juegan partidas del Mus de 3 entre IAs con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: Más rivales, más prudencia
- **WHEN** la IA tiene la misma mano a Grande ante un envite de 2, una vez con un solo rival en el lance y otra con dos
- **THEN** no lo quiere con dos rivales si con uno lo quiere por poco margen

#### Scenario: La normal gana a la fácil
- **WHEN** la IA normal juega el Mus de 3 contra dos fáciles
- **THEN** gana más partidas de las que le tocarían
