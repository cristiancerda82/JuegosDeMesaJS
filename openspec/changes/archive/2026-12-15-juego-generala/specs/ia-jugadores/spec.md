## ADDED Requirements

### Requirement: IA de la Generala nivel básico
La IA básica de la Generala MUST:
- tras la tercera tirada, o si ya tiene una jugada mayor (escalera, full, póker o generala) con su casilla libre, apuntar;
- si no, guardar los dados del número que más se repite (a igualdad, el más alto con su casilla libre) o los de una escalera casi hecha si la escalera está libre, y volver a tirar;
- al apuntar, elegir la casilla en la que los puntos superan más lo que esa casilla suele valer, y si tiene que tachar, tachar la que menos se pierde.

#### Scenario: Apunta la generala
- **WHEN** la IA saca cinco iguales con su generala libre
- **THEN** apunta en la generala

#### Scenario: Guarda los repetidos
- **WHEN** la IA saca 5, 5, 5, 2 y 1 en la primera tirada sin jugada mayor
- **THEN** guarda los tres cincos y vuelve a tirar

#### Scenario: Contra el azar
- **WHEN** la IA básica juega 200 partidas contra la IA aleatoria
- **THEN** gana casi todas
