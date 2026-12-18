## ADDED Requirements

### Requirement: IA del Dudo nivel básico
La IA básica del Dudo MUST estimar cuántos dados hay de cada número sumando los suyos (con los ases, cuando son comodín) y la media de los ocultos: un tercio de ellos con comodín y un sexto para los ases o en la ronda palafico. MUST dudar cuando la apuesta pasa de esa estimación y, si no, MUST hacer la apuesta legal más baja del número del que más espera. Al abrir, MUST apostar su mejor número con una cantidad que no pase de la estimación. No calza nunca.

#### Scenario: Duda de una apuesta exagerada
- **WHEN** a 4 jugadores con 20 dados la apuesta es doce cincos y la IA no tiene ni cincos ni ases
- **THEN** duda

#### Scenario: Sube con su mejor número
- **WHEN** la IA tiene tres seises y un as, y la apuesta es cuatro doses en 20 dados
- **THEN** apuesta cuatro seises

#### Scenario: Dudo contra el azar
- **WHEN** la IA básica juega 200 partidas a 2 contra la IA aleatoria
- **THEN** gana claramente más de la mitad
