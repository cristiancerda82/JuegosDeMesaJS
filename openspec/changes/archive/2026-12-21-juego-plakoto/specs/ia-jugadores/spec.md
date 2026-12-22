## ADDED Requirements

### Requirement: IA del Plakoto nivel básico
La IA básica del Plakoto MUST elegir, de todas las formas legales de jugar sus dados, la que deja la posición mejor valorada. La valoración MUST tener en cuenta:
- la carrera (los puntos que le faltan a cada uno para sacar todas sus fichas);
- las fichas atrapadas de cada uno;
- las fichas solas que el rival puede atrapar;
- los puntos hechos y los bloqueos;
- la madre de cada uno al alcance del rival.

#### Scenario: Atrapa la madre
- **WHEN** la IA puede atrapar la madre del rival con sus dados
- **THEN** la atrapa y gana la partida

#### Scenario: Atrapa cuando conviene
- **WHEN** la IA puede atrapar una ficha rival lejos de la casa del rival dejando sus fichas a salvo
- **THEN** la atrapa

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas
