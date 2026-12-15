# juego-molino Specification

## Purpose
TBD - created by archiving change juego-molino. Update Purpose after archive.

## Requirements

### Requirement: Tablero y fichas del Molino
El Molino MUST jugarse entre 2 jugadores, con 9 fichas cada uno, en un tablero de 24 puntos: tres cuadrados concéntricos de 8 puntos cada uno (las esquinas y los puntos medios de los lados), con los puntos medios de cada lado unidos a los del cuadrado vecino. Dos puntos son vecinos si una línea del tablero los une sin pasar por otro punto. Hay 16 líneas de tres puntos en las que se puede formar un molino: las 12 de los lados de los cuadrados y las 4 que unen sus puntos medios. Quién empieza MUST depender de la opción elegida: el primer asiento, el segundo o al azar con la semilla.

#### Scenario: Tablero vacío
- **WHEN** empieza una partida
- **THEN** los 24 puntos están libres, cada jugador tiene 9 fichas por poner y le toca a quien indica la opción

### Requirement: Poner, mover y volar en el Molino
Mientras a un jugador le queden fichas por poner, en su turno MUST poner una en cualquier punto libre. Cuando los dos han puesto sus 9 fichas, en su turno MUST mover una ficha suya a un punto vecino libre. Con la opción de volar activada (por defecto), un jugador al que le quedan exactamente 3 fichas MAY moverlas a cualquier punto libre.

#### Scenario: Poner
- **WHEN** a un jugador le quedan fichas por poner
- **THEN** sus jugadas son poner una ficha en cada punto libre

#### Scenario: Mover a un vecino
- **WHEN** ya se han puesto todas las fichas y el jugador tiene una ficha con un vecino libre
- **THEN** puede moverla a ese vecino, pero no a un punto que no sea vecino

#### Scenario: Volar con tres fichas
- **WHEN** a un jugador le quedan 3 fichas y la opción de volar está activada
- **THEN** puede mover cualquiera de ellas a cualquier punto libre

### Requirement: Molino y quitar en el Molino
Cuando una ficha puesta o movida forma tres fichas del mismo jugador en una de las 16 líneas (un molino), ese jugador MUST quitar a continuación una ficha del rival, en una jugada aparte que no pasa el turno. La ficha quitada MUST NOT estar en un molino, salvo que todas las fichas del rival lo estén. Una ficha quitada sale de la partida. Formar dos molinos con una sola jugada solo permite quitar una ficha.

#### Scenario: Quitar tras un molino
- **WHEN** un jugador forma un molino
- **THEN** su siguiente jugada es quitar una ficha del rival que no esté en un molino, y después le toca al rival

#### Scenario: Todas en molino
- **WHEN** todas las fichas del rival están en molinos
- **THEN** el jugador puede quitar cualquiera de ellas

### Requirement: Fin y tablas del Molino
Una vez puestas todas las fichas, un jugador MUST perder cuando se queda con 2 fichas, o cuando le toca y no puede mover ninguna. Si pasan 50 jugadas de mover (contando las de los dos) sin que nadie forme un molino, la partida MUST terminar en tablas. Los puntos de cada jugador MUST ser sus fichas en el tablero.

#### Scenario: Dos fichas
- **WHEN** a un jugador le quitan una ficha y se queda con 2
- **THEN** la partida termina y gana el rival

#### Scenario: Bloqueado
- **WHEN** le toca a un jugador y ninguna de sus fichas tiene un vecino libre, y no puede volar
- **THEN** la partida termina y gana el rival

### Requirement: Vista del Molino
La vista MUST ser la misma para los dos jugadores y para un espectador. MUST incluir:
- el dueño de cada punto;
- las fichas por poner y las quitadas de cada uno;
- a quién le toca;
- si tiene que quitar;
- la última jugada;
- las jugadas seguidas sin molino.

#### Scenario: Vista tras un molino
- **WHEN** un jugador acaba de formar un molino
- **THEN** la vista dice que le toca quitar a él y muestra la última jugada
