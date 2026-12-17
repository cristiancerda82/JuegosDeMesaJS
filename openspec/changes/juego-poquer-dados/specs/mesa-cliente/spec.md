## ADDED Requirements

### Requirement: Póquer de dados en la suite
El menú MUST incluir el Póquer de dados en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- las rondas de la partida: 2, 3 o 5;
- los ases comodín.

El buscador MUST encontrarlo también por «Dados de póquer» y «Poker dice». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Póquer de dados
- **WHEN** el jugador elige el Póquer de dados y empieza con las opciones por defecto
- **THEN** se abre su mesa con 3 jugadores, a 3 rondas, y le toca tirar

### Requirement: Mesa del Póquer de dados
La mesa MUST mostrar:
- los cinco dados con sus figuras (9, 10, J, Q, K y A), con los guardados marcados;
- las tiradas que quedan y quién abrió la ronda;
- la jugada de cada uno en la ronda, con la mejor marcada;
- las rondas ganadas de cada uno, a quién le toca y lo que hace cada rival.

Debe caber en 360 × 640.

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 en una pantalla de 360 × 640
- **THEN** los dados, los botones y la jugada de los seis caben sin desplazar la página a lo ancho

### Requirement: Resumen de la ronda y desempates en la mesa
Al terminar cada ronda MUST salir un resumen con la jugada de cada uno y quién la ganó, sin dejar jugar la siguiente hasta cerrarlo. Durante un desempate, la mesa MUST decir quiénes lo juegan.

#### Scenario: Resumen de la ronda
- **WHEN** termina una ronda de Póquer de dados
- **THEN** sale el resumen con la jugada de cada uno, quién ganó la ronda y las rondas ganadas

### Requirement: Jugadas en la mesa del Póquer de dados
Tocar un dado tras una tirada MUST guardarlo o soltarlo. Un botón MUST tirar los dados no guardados, y otro MUST plantarse; tras la primera tirada de quien no abre, la mesa MUST decir cuántas tiradas le quedan. La jugada que forman los dados MUST verse tras cada tirada.

#### Scenario: Guardar y tirar
- **WHEN** el jugador toca dos dados y pulsa «Tirar»
- **THEN** esos dos conservan su figura y los otros tres cambian de tirada

#### Scenario: Plantarse
- **WHEN** el jugador pulsa «Plantarse»
- **THEN** su jugada queda en la lista de la ronda y le toca al siguiente
