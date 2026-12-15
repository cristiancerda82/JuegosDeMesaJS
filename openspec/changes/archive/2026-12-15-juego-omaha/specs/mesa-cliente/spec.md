## ADDED Requirements

### Requirement: Omaha en la suite
El menú MUST incluir el Omaha en la familia «Envite y apuestas». Antes de empezar, sus opciones MUST permitir elegir:
- el número de jugadores (de 2 a 6, 4 por defecto);
- las apuestas con límite del bote o sin límite (con límite del bote por defecto);
- el nivel de la IA;
- el modo asistido.

Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Omaha
- **WHEN** el jugador elige el Omaha con las opciones por defecto y empieza
- **THEN** se abre la mesa con sus 4 cartas, las ciegas y las fichas de cada jugador

### Requirement: Mesa del Omaha
La mesa del Omaha MUST ser la del Texas Hold'em con estos cambios:
- las 4 cartas propias del jugador y las cartas tapadas de cada rival;
- la cantidad para subir y sus atajos («Mín.», «½ bote», «Bote» y todas las fichas) limitados por el límite del bote cuando se juega con él;
- en el resumen de cada mano y en la pantalla de fin, la jugada de cada mano enseñada con las dos cartas propias y las tres comunes que usa resaltadas.

#### Scenario: El atajo del bote
- **WHEN** con el límite del bote el jugador pulsa «Bote»
- **THEN** la cantidad para subir es la máxima que permite el límite

#### Scenario: Las cartas de la jugada
- **WHEN** en el showdown un rival gana con dos propias y tres comunes
- **THEN** el resumen enseña sus cuatro cartas y resalta las dos que usa
