## ADDED Requirements

### Requirement: IA del Tren mexicano nivel básico
La IA básica del Tren mexicano MUST elegir entre sus jugadas con estas preferencias:
- soltar las fichas de más puntos;
- poner un doble cuando tiene con qué cubrirlo;
- poner en los trenes abiertos de los demás o en el mexicano antes que en el suyo, para guardarse las fichas que siguen su tren, salvo si su tren está abierto, que entonces lo cierra.

MUST robar solo cuando no puede poner, y pasar cuando tampoco puede robar.

#### Scenario: Suelta la pesada
- **WHEN** la IA puede poner en su tren el 9-8 o el 9-1, y nada más las distingue
- **THEN** pone el 9-8

#### Scenario: Cierra su tren abierto
- **WHEN** el tren de la IA está abierto y puede poner una ficha en él o en el mexicano
- **THEN** pone en su tren

#### Scenario: Tren mexicano contra el azar
- **WHEN** la IA básica juega 200 partidas cortas a 2 contra la IA aleatoria
- **THEN** gana claramente más de las que le corresponderían
