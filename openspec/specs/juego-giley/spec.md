# juego-giley Specification

## Purpose
TBD - created by archiving change juego-giley. Update Purpose after archive.

## Requirements

### Requirement: Baraja y puntos del Giley
El Giley MUST jugarse con una baraja española de 28 cartas, barajada en cada mano: As, Rey, Caballo, Sota, Siete, Tres y Dos de cada palo. Cada carta MUST valer:
- el As, 11 puntos;
- Rey, Caballo, Sota, Tres y Dos, 10 puntos;
- el Siete, 7 puntos.

Los **puntos de una mano** MUST ser la mayor suma de las cartas de un mismo palo. Con cuatro cartas del mismo palo, la mano es un **giley**.

#### Scenario: Un giley de 41
- **WHEN** un jugador tiene el As, el Rey, el Tres y el Dos de oros
- **THEN** sus puntos son 41 y su mano es un giley

#### Scenario: Tres del mismo palo
- **WHEN** un jugador tiene el As, la Sota y el Siete de copas y el Rey de bastos
- **THEN** sus puntos son 28

#### Scenario: Cuatro palos distintos
- **WHEN** un jugador tiene el Siete de oros, el Dos de copas, el Rey de espadas y el As de bastos
- **THEN** sus puntos son 11

### Requirement: Torneo y postura del Giley
El Giley MUST jugarse de 2 a 5 jugadores (4 por defecto), cada uno por su cuenta, con 100 fichas cada uno. En cada mano:
- **quien da:** empieza en el asiento 0 y pasa en cada mano al siguiente jugador que sigue en la partida;
- **la mano:** es el siguiente a quien da que sigue en la partida;
- **la postura:** quien da MUST poner en el bote, antes de repartir, una postura de 2 fichas que sube cada 10 manos (2, 4, 6, 10, 20, 30, 50, 100 y 200, y luego se queda fija). Si no tiene bastantes fichas, pone las que tiene y va con todo.

#### Scenario: Empezar el Giley
- **WHEN** empieza una partida de 4 jugadores
- **THEN** el asiento 0 da y ha puesto 2 fichas en el bote, cada jugador tiene 2 cartas y le toca hablar al asiento 1

#### Scenario: La postura sube
- **WHEN** empieza la mano 11
- **THEN** quien da pone una postura de 4 fichas

### Requirement: Envites del Giley
Cada mano MUST tener hasta tres rondas de envites, con las cartas repartidas de una en una:
1. **primer envite:** con 2 cartas cada uno;
2. **segundo envite:** cuando los que siguen han recibido 2 cartas más;
3. **envite final:** después del descarte.

En cada ronda MUST hablar primero la mano, o el siguiente a ella que sigue en la mano y no va con todo. Cada jugador, en su turno, MUST poder:
- **pasar**, si nadie ha envidado en la ronda;
- **envidar** o **reenvidar**, hasta una cantidad total en la ronda: el primer envite es como mínimo la postura, y cada reenvite sube al menos lo que subió el anterior;
- **aceptar**, igualando el envite más alto;
- **no querer**, y deja la mano.

Nadie MUST poder poner más fichas de las que tiene; quien las pone todas va con todo y sigue en la mano sin hablar más. Un reenvite con todo más corto que el mínimo no reabre los envites. La ronda MUST terminar cuando todos los que siguen han hablado y han igualado el envite más alto o van con todo.
- **Si pasan todos**, siguen todos en la mano.
- **Si todos menos uno no quieren**, ese jugador MUST llevarse el bote sin enseñar sus cartas, y la mano termina.
- **Si no quedan al menos dos jugadores que puedan envidar**, la mano sigue sin más envites hasta enseñar las cartas.

#### Scenario: Pasan todos
- **WHEN** en el primer envite todos los jugadores pasan
- **THEN** siguen todos en la mano y cada uno recibe 2 cartas más

#### Scenario: Nadie acepta
- **WHEN** en el primer envite el asiento 1 envida 4 y los demás no quieren
- **THEN** el asiento 1 se lleva el bote sin enseñar sus cartas y empieza la mano siguiente

#### Scenario: Reenvidar
- **WHEN** el asiento 1 envida 4 y el asiento 2 reenvida
- **THEN** el reenvite del asiento 2 es al menos de 8 en total

#### Scenario: Solo siguen los que aceptan
- **WHEN** el asiento 1 envida, el asiento 2 acepta y los asientos 3 y 0 no quieren
- **THEN** solo los asientos 1 y 2 reciben 2 cartas más

### Requirement: Descarte del Giley
Tras el segundo envite, cada jugador que sigue en la mano (también quien va con todo) MUST descartarse, por turno y empezando por la mano, de 0 a 4 cartas, y recibir del mazo otras tantas. Si el mazo no tiene bastantes, MUST barajarse con los descartes de los jugadores anteriores. Todos MUST ver cuántas cartas cambió cada uno, pero no cuáles.

#### Scenario: Cambiar dos
- **WHEN** un jugador se descarta de 2 cartas
- **THEN** sigue teniendo 4 y los demás ven que cambió 2

#### Scenario: Cambiar las cuatro
- **WHEN** un jugador se descarta de sus 4 cartas
- **THEN** recibe 4 cartas nuevas del mazo

### Requirement: Quién gana el bote del Giley
Tras el envite final, los que siguen en la mano MUST enseñar sus cartas, también si todos pasaron. Los botes MUST repartirse como en el Póker de cinco cartas:
- un bote principal y botes secundarios según lo que puso cada uno;
- cada bote se lo lleva, de quienes participan en él, quien tiene más puntos;
- si hay empate a puntos, se lo lleva el que esté más cerca de la mano, contando desde ella.

#### Scenario: Gana el giley
- **WHEN** en el reparto final uno tiene un giley de 37 y otro 31 puntos con tres del mismo palo
- **THEN** se lleva el bote el del giley

#### Scenario: Empate a puntos
- **WHEN** quien da es el asiento 0 y los asientos 2 y 3 enseñan 40 puntos cada uno
- **THEN** se lleva el bote el asiento 2, que está más cerca de la mano

#### Scenario: Bote secundario
- **WHEN** A va con todo con 20, B y C ponen 50 cada uno, y A tiene más puntos y B los segundos
- **THEN** A se lleva el bote principal y B el secundario

### Requirement: Eliminación y fin del Giley
Al terminar cada mano, quien tiene 0 fichas MUST quedar eliminado y no recibe cartas en las siguientes. La partida MUST terminar cuando solo un jugador tiene fichas, que gana. El resultado de cada mano MUST quedar a la vista de todos:
- las manos enseñadas con sus puntos;
- quién se lleva cada bote y cuánto;
- las fichas de cada uno.

#### Scenario: Ganar el torneo
- **WHEN** en una partida de 2 jugadores uno gana todas las fichas del otro
- **THEN** la partida termina y ese jugador gana

### Requirement: Vista del jugador del Giley
La vista de cada jugador MUST mostrar:
- sus cartas y sus puntos;
- de cada jugador:
  - sus fichas y lo que ha puesto en la ronda;
  - si ha dejado la mano, si va con todo y si está eliminado;
  - cuántas cartas tiene y cuántas cambió;
- quién da, la postura, el número de mano, la fase, los botes y a quién le toca;
- las manos enseñadas en las manos anteriores.

MUST NOT mostrar:
- las cartas de los demás hasta que se enseñan;
- qué cartas descartó cada uno;
- el orden del mazo.

#### Scenario: Cartas ajenas ocultas
- **WHEN** se pide la vista de un jugador tras el descarte
- **THEN** ve sus cuatro cartas y cuántas cambió cada uno, pero no las cartas de los demás ni las que descartaron
