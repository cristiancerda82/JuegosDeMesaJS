# juego-eleusis Specification

## Purpose
TBD - created by archiving change juego-eleusis. Update Purpose after archive.

## Requirements

### Requirement: Catálogo de reglas del Eleusis
Cada ronda del Eleusis MUST tener una regla secreta del catálogo, elegida con el azar de la partida. La regla decide si una carta puede seguir a la **anterior**, que es la última carta correcta de la fila. Una carta es roja si es de corazones o diamantes, y negra si es de picas o tréboles. Las cartas valen su número: el As 1, la J 11, la Q 12 y la K 13.

**Reglas sencillas:**

| Regla | Una carta es correcta si… |
|---|---|
| `alternarColor` | es de distinto color que la anterior |
| `mismoColor` | es del mismo color que la anterior |
| `mismoPalo` | es del mismo palo que la anterior |
| `paloONumero` | es del mismo palo o del mismo número que la anterior |
| `alternarParidad` | su número es par si el de la anterior es impar, y al revés |
| `mismaParidad` | su número es par si el de la anterior es par, e impar si es impar |
| `alternarAltoBajo` | es alta (del 8 a la K) si la anterior es baja (del As al 7), y al revés |
| `siguientePalo` | es del palo que sigue al de la anterior en el orden picas, corazones, diamantes, tréboles (y tras tréboles, picas) |

**Reglas difíciles:**

| Regla | Una carta es correcta si… |
|---|---|
| `cerca` | su número se lleva de 1 a 3 con el de la anterior, dando la vuelta (tras la K va el As) |
| `subir` | su número está de 1 a 6 por encima del de la anterior, dando la vuelta |
| `colorDiceParidad` | es par si la anterior es roja, e impar si es negra |
| `paridadDiceColor` | es roja si la anterior es par, y negra si es impar |
| `colorDicePalo` | tras una negra, es roja; tras una roja, es del mismo palo |
| `mismoColorOtroNumero` | es del mismo color que la anterior y de distinto número |
| `alternarPrimo` | su número es primo (2, 3, 5, 7, 11 o 13) si el de la anterior no lo es, y al revés |
| `otroPaloMismaParidad` | es de distinto palo que la anterior y de la misma paridad |

Con la opción «sencillas» solo se usan las ocho primeras; con «todas», las dieciséis.

#### Scenario: Alternar color
- **WHEN** la regla es `alternarColor`, la anterior es el 5 de picas y se juega el 9 de corazones
- **THEN** la carta es correcta

#### Scenario: Subir dando la vuelta
- **WHEN** la regla es `subir`, la anterior es la Q y se juega un 3
- **THEN** la carta es correcta, porque el 3 está 4 por encima de la Q dando la vuelta

#### Scenario: Siempre hay cartas correctas
- **WHEN** se comprueba cada regla del catálogo con cada carta anterior posible
- **THEN** cumplen la regla al menos 12 de las 52 cartas distintas

### Requirement: Reparto del Eleusis
El Eleusis MUST jugarse con dos barajas francesas de 52 cartas, de 2 a 6 jugadores, cada uno por su cuenta. Al empezar cada ronda:
- se elige la regla;
- cada jugador recibe 12 cartas;
- se pone una carta boca arriba, que empieza la fila;
- el resto queda como mazo boca abajo.

Empieza el jugador siguiente al que empezó la ronda anterior, y en la primera ronda, el asiento 0.

#### Scenario: Empezar una ronda
- **WHEN** empieza una partida de Eleusis a 3
- **THEN** cada jugador tiene 12 cartas, la fila tiene una carta y el mazo tiene 67

### Requirement: Jugar una carta en el Eleusis
En su turno, el jugador MUST poder jugar cualquier carta de su mano.
- **Si cumple la regla** con la anterior, se pone al final de la fila y pasa a ser la anterior.
- **Si no la cumple,** queda debajo de la anterior, entre sus rechazadas, a la vista de todos, y el jugador roba 2 cartas del mazo (las que queden, si hay menos).

Después le toca al siguiente.

#### Scenario: Carta correcta
- **WHEN** la regla es `mismoColor`, la anterior es el 4 de corazones y un jugador juega el J de diamantes
- **THEN** el J va a la fila y el jugador tiene una carta menos

#### Scenario: Carta rechazada
- **WHEN** la regla es `mismoColor`, la anterior es el 4 de corazones y un jugador juega el 2 de picas
- **THEN** el 2 de picas queda debajo del 4 de corazones y el jugador tiene una carta más

### Requirement: «No tengo jugada» en el Eleusis
En su turno, el jugador MUST poder decir que ninguna carta de su mano cumple la regla, en lugar de jugar. Su mano se enseña a todos.
- **Si tiene razón:** devuelve su mano debajo del mazo y roba 4 cartas menos de las que tenía. Si tenía 4 o menos, se queda sin cartas.
- **Si se equivoca:** la primera carta de su mano que cumple la regla va a la fila y el jugador roba 3 cartas.

#### Scenario: Tiene razón
- **WHEN** un jugador con 9 cartas, ninguna correcta, dice «No tengo jugada»
- **THEN** se queda con 5 cartas nuevas

#### Scenario: Se equivoca
- **WHEN** un jugador con 9 cartas, una de ellas correcta, dice «No tengo jugada»
- **THEN** esa carta va a la fila y el jugador tiene 11 cartas

### Requirement: Adivinar la regla del Eleusis
En su turno, el jugador MUST poder adivinar la regla, en lugar de jugar, eligiendo una del catálogo de la partida.
- **Si acierta,** la ronda termina.
- **Si falla,** roba 3 cartas y la regla que dijo queda descartada a la vista de todos.

#### Scenario: Acierta
- **WHEN** la regla es `mismoPalo` y un jugador adivina `mismoPalo`
- **THEN** la ronda termina y ese jugador se apunta 0

#### Scenario: Falla
- **WHEN** la regla es `mismoPalo` y un jugador adivina `alternarColor`
- **THEN** roba 3 cartas, `alternarColor` queda descartada y le toca al siguiente

### Requirement: Fin de ronda y puntos del Eleusis
La ronda MUST terminar cuando:
- un jugador se queda sin cartas;
- un jugador adivina la regla;
- o, al acabar un turno, el mazo está vacío.

Al terminar, la regla se desvela. Cada jugador se apunta las cartas que le quedan en la mano; quien se quedó sin cartas o adivinó la regla se apunta 0.

La partida MUST tener tantas rondas como jugadores, cada una con una regla nueva, y gana quien tiene menos puntos al final. Con empate a puntos, ganan todos los empatados.

#### Scenario: Se queda sin cartas
- **WHEN** un jugador juega su última carta y es correcta
- **THEN** la ronda termina, él se apunta 0 y los demás las cartas de su mano

#### Scenario: Fin de la partida
- **WHEN** termina la tercera ronda de una partida a 3
- **THEN** la partida acaba y gana quien tiene menos puntos

### Requirement: Vista del Eleusis
La vista de cada asiento MUST mostrar:
- la fila, con las cartas rechazadas debajo de cada carta;
- su mano;
- cuántas cartas tienen los demás y cuántas quedan en el mazo;
- las reglas descartadas al adivinar;
- de quién es el turno;
- los puntos y el resultado de cada ronda, con su regla;
- la última acción, con la carta jugada o la mano enseñada.

La vista MUST NOT incluir la regla de la ronda en juego hasta que termina.

#### Scenario: La regla no se ve
- **WHEN** se pide la vista de cualquier asiento durante una ronda
- **THEN** no contiene la regla de esa ronda
