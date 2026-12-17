## ADDED Requirements

### Requirement: Farkle en la suite
El menú MUST incluir el Farkle en la familia «Dados». Antes de empezar, sus opciones MUST permitir elegir:
- el nivel de la IA y el modo asistido;
- los jugadores, de 2 a 6;
- la meta: 5.000 o 10.000;
- quedarse con los puntos del farkle del anterior.

El buscador MUST encontrarlo también por «Diez mil» y «Zilch». Como el resto de juegos con IA, MUST poder jugarse en red.

#### Scenario: Empezar una partida de Farkle
- **WHEN** el jugador elige el Farkle y empieza con las opciones por defecto
- **THEN** se abre su mesa con 3 jugadores, a 10.000, y le toca tirar

### Requirement: Mesa del Farkle
La mesa MUST mostrar:
- los seis dados de la tirada, con los elegidos para apartar marcados, y los apartados en el turno;
- los puntos del turno y lo que vale lo elegido;
- el marcador de cada uno, quién aún no ha entrado y sus farkles seguidos;
- a quién le toca y lo que hace cada rival, con los avisos de farkle, de la penalización y de los puntos que se pueden quedar.

Debe caber en 360 × 640.

#### Scenario: La mesa en el móvil
- **WHEN** se juega a 6 en una pantalla de 360 × 640
- **THEN** los dados, los botones y el marcador de los seis caben sin desplazar la página a lo ancho

### Requirement: Jugadas en la mesa del Farkle
Tocar un dado tras una tirada MUST elegirlo o soltarlo para apartar. Un botón MUST apartar lo elegido y tirar los demás, diciendo cuántos dados tirará, y otro MUST apartarlo y plantarse con los puntos que se apuntarían; cada uno MUST estar activo solo si lo elegido es legal.

#### Scenario: Apartar y tirar
- **WHEN** el jugador elige un 1 y pulsa «Tirar 5 dados»
- **THEN** el 1 pasa a los apartados, el turno suma 100 y se tiran los otros cinco

#### Scenario: Elección que no puntúa
- **WHEN** el jugador elige un dado que no puntúa
- **THEN** los botones de tirar y plantarse están desactivados
