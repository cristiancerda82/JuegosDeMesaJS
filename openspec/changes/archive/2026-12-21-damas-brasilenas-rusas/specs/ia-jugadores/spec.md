## MODIFIED Requirements

### Requirement: IA de las Damas nivel básico
La IA básica de las Damas MUST elegir su jugada buscando unas pocas jugadas por delante, con una valoración que cuenta el material (la dama vale bastante más que el peón), premia el avance de los peones hacia la coronación y el control del centro, y mantiene los peones de la última fila propia mientras puede. Entre las jugadas, MUST probar primero las capturas. MUST jugar las cuatro variantes (españolas, internacionales, brasileñas y rusas) con las reglas de cada una.

#### Scenario: Corona cuando puede
- **WHEN** la IA puede coronar un peón sin perderlo
- **THEN** corona

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas

#### Scenario: Contra el azar en las brasileñas y las rusas
- **WHEN** la IA básica juega 200 partidas de damas brasileñas, y otras 200 de rusas, contra la IA aleatoria
- **THEN** gana casi todas en las dos variantes
