## MODIFIED Requirements

### Requirement: Rendirse, ofrecer tablas y reloj en el Ajedrez
- **Rendirse:** en su turno, el jugador MUST poder rendirse, y gana el rival.
- **Ofrecer tablas:** en su turno, antes de mover, el jugador MUST poder ofrecer tablas. El rival MUST elegir entre aceptarlas, y la partida termina en tablas, o rechazarlas, y le vuelve a tocar al que las ofreció, que no puede volver a ofrecerlas hasta su siguiente turno.
- **Reloj:** con la opción del reloj (5, 10 o 15 minutos por jugador), el jugador al que se le acaba el tiempo cuando le toca actuar (en su turno, o al contestar unas tablas ofrecidas) MUST perder, salvo que el rival no tenga material con el que pudiera dar mate, y entonces son tablas. El tiempo lo mide la sesión local contra la IA y el servidor en red: el motor solo recibe que se ha agotado.

#### Scenario: Rendirse
- **WHEN** le toca a las negras y se rinden
- **THEN** la partida termina con la victoria de las blancas

#### Scenario: Tablas rechazadas
- **WHEN** un jugador ofrece tablas y el rival las rechaza
- **THEN** le vuelve a tocar al que las ofreció, que tiene que mover

#### Scenario: Sin tiempo
- **WHEN** se le acaba el tiempo a las blancas y las negras tienen una torre
- **THEN** la partida termina con la victoria de las negras

#### Scenario: Sin tiempo al contestar unas tablas
- **WHEN** las blancas ofrecen tablas y a las negras se les acaba el tiempo sin contestar
- **THEN** la partida termina con la victoria de las blancas si tienen material para dar mate
