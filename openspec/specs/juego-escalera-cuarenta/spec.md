# juego-escalera-cuarenta Specification

## Purpose
TBD - created by archiving change juego-escalera-cuarenta. Update Purpose after archive.

## Requirements

### Requirement: Baraja y reparto de la Escalera a cuarenta
La Escalera a cuarenta MUST jugarse entre 2 y 4 jugadores, cada uno por su cuenta, con dos barajas francesas de 52 cartas y 4 comodines (108 cartas). En cada mano, el que reparte MUST dar 13 cartas a cada jugador que sigue en la partida y descubrir la siguiente para empezar el montón de descartes. Empieza el siguiente al que reparte, y el que reparte MUST pasar en cada mano al siguiente jugador que sigue en la partida.

#### Scenario: Reparto con 3
- **WHEN** empieza una partida de 3
- **THEN** cada jugador tiene 13 cartas, el montón tiene una carta y el mazo las 68 restantes

### Requirement: Combinaciones de la Escalera a cuarenta
Las combinaciones MUST ser de dos clases:
- **Grupos:** 3 o 4 cartas del mismo número y de palos distintos.
- **Escaleras:** 3 o más cartas seguidas del mismo palo. El As MUST poder ir antes del 2 o después del Rey, pero la escalera no MUST dar la vuelta (no puede seguir del Rey al 2 pasando por el As).

Un comodín MUST poder ocupar el sitio de cualquier carta que falte, con un comodín como mucho en cada combinación.

Los puntos de una combinación MUST ser los de sus cartas:
- el As vale 11, salvo al principio de una escalera (As, 2, 3…), donde vale 1;
- las figuras valen 10 y las demás cartas su número;
- el comodín vale lo que la carta cuyo sitio ocupa.

#### Scenario: Escalera con el As arriba
- **WHEN** un jugador baja la Dama, el Rey y el As de picas
- **THEN** es una escalera que vale 31 puntos

#### Scenario: Escalera con el As abajo
- **WHEN** un jugador baja el As, el 2 y el 3 de corazones
- **THEN** es una escalera que vale 6 puntos

#### Scenario: Sin vuelta
- **WHEN** un jugador tiene el Rey, el As y el 2 de tréboles
- **THEN** no puede bajarlos como escalera

#### Scenario: Un solo comodín
- **WHEN** un jugador tiene el 7 de picas y dos comodines
- **THEN** no puede bajarlos como combinación

### Requirement: Turno de la Escalera a cuarenta
En su turno, cada jugador MUST robar una carta, del mazo o la de arriba del montón; después MAY bajar combinaciones y, si ya ha tirado, añadir cartas o cambiar comodines; y MUST terminar el turno descartando una carta. Nadie MUST quedarse sin cartas al bajar o añadir: siempre MUST quedarle una para descartar.

La carta que se coge del montón MUST ponerse en la mesa en ese mismo turno, antes que ninguna otra (en una combinación nueva, añadida a una de la mesa o en el sitio de un comodín), y no se puede descartar mientras no se ponga. Por eso solo MAY cogerse si se puede poner.

Si el mazo se acaba, MUST rehacerse con el montón menos su carta de arriba. Si hiciera falta rehacerlo por tercera vez en la misma mano, la mano MUST anularse sin que nadie sume puntos.

#### Scenario: Usar la carta del montón
- **WHEN** un jugador que ya ha tirado coge del montón el 9 de diamantes para añadirlo a la escalera 6, 7, 8 de diamantes de la mesa
- **THEN** tiene que añadirlo antes de hacer otra cosa, y después puede descartar

#### Scenario: Una carta que no se puede poner
- **WHEN** un jugador que ya ha tirado no puede poner en la mesa la carta de arriba del montón
- **THEN** solo puede robar del mazo

#### Scenario: Siempre queda una carta para descartar
- **WHEN** un jugador que ya ha tirado tiene en la mano tres cartas que forman un grupo
- **THEN** no puede bajarlas, porque no le quedaría ninguna para descartar

### Requirement: Tirar en la Escalera a cuarenta
La primera vez que un jugador baja en una mano («tirar»), las combinaciones que baja en ese turno MUST sumar al menos 40 puntos. Mientras no llega a 40, esas combinaciones son provisionales: MAY retirarlas y volver a tenerlas en la mano, y no MUST poder descartar. En cuanto suman 40 o más, el jugador ha tirado.

Quien no ha tirado MUST robar del mazo, salvo que pueda tirar usando la carta de arriba del montón en una de sus combinaciones (y le quede una carta para descartar). Si la coge, MUST tirar en ese turno con ella.

Solo quien ha tirado MAY añadir cartas a las combinaciones de la mesa o cambiar sus comodines.

#### Scenario: Coger el descarte para tirar
- **WHEN** un jugador que no ha tirado tiene tres 5 de palos distintos y dos Jotas de palos distintos, y en el montón hay una Jota de otro palo
- **THEN** puede coger la Jota y tirar el trío de 5 y el de Jotas, que suman 45

#### Scenario: Sin poder tirar no se coge el descarte
- **WHEN** un jugador que no ha tirado no llega a 40 ni con la carta de arriba del montón, o solo llega sin usarla
- **THEN** solo puede robar del mazo

#### Scenario: No llegar a 40
- **WHEN** un jugador que no ha tirado baja un grupo de tres 4 (12 puntos)
- **THEN** no puede descartar hasta que llegue a 40 o retire el grupo

#### Scenario: Retirar lo provisional
- **WHEN** un jugador retira las combinaciones que había bajado sin llegar a 40
- **THEN** las cartas vuelven a su mano y la mesa queda como al empezar su turno

#### Scenario: Sin tirar no se añade
- **WHEN** un jugador que no ha tirado tiene la carta que alarga una escalera de la mesa
- **THEN** no puede añadirla

### Requirement: Añadir y cambiar comodines en la Escalera a cuarenta
Quien ha tirado MAY añadir cartas a cualquier combinación de la mesa, también a las de los demás: a un grupo de 3, una carta de su número y de un palo que falte; a una escalera, la carta de una de sus puntas. También MAY añadir un comodín a una combinación que no tenga ninguno.

Quien ha tirado MAY cambiar el comodín de una combinación por la carta natural cuyo sitio ocupa (en un grupo, una de su número y de un palo que falte); el comodín MUST pasar a su mano.

#### Scenario: Añadir a una escalera ajena
- **WHEN** un jugador que ha tirado tiene el 9 de diamantes y un rival tiene en la mesa el 6, el 7 y el 8 de diamantes
- **THEN** puede añadir el 9 a esa escalera

#### Scenario: Cambiar un comodín
- **WHEN** en la mesa está la escalera 4, comodín, 6 de corazones y un jugador que ha tirado tiene el 5 de corazones
- **THEN** puede poner el 5 en el sitio del comodín y llevarse el comodín a la mano

#### Scenario: Sin tirar no se cambia
- **WHEN** un jugador que no ha tirado tiene la carta que sustituye un comodín de la mesa
- **THEN** no puede cambiarlo

### Requirement: Cierre y puntos de la Escalera a cuarenta
Un jugador MUST cerrar la mano al descartar su última carta. Quien cierra MUST apuntarse 10 puntos negativos. Cada uno de los demás que siguen en la partida MUST apuntarse lo que valen las cartas que le quedan en la mano: el As 11, las figuras 10, las demás su número y el comodín 25.

Quien pasa de 101 puntos MUST quedar eliminado. La partida MUST terminar cuando solo queda un jugador, que gana.

#### Scenario: Cerrar
- **WHEN** un jugador cierra y al otro le quedan el As de picas, el Rey de copas y el 4 de tréboles
- **THEN** quien cierra suma −10 y el otro, 25

#### Scenario: Eliminación
- **WHEN** un jugador con 95 puntos suma 12 en una mano
- **THEN** queda eliminado con 107

#### Scenario: Fin de la partida
- **WHEN** en una partida de 2 uno de los dos queda eliminado
- **THEN** la partida termina y gana el otro

### Requirement: Vista del jugador de la Escalera a cuarenta
La vista de cada jugador MUST mostrar:
- su mano, cuántas cartas tienen los demás y cuántas quedan en el mazo;
- el montón de descartes entero;
- las combinaciones de la mesa con quién las bajó, quién ha tirado, las combinaciones provisionales y la carta que el jugador del turno ha cogido del montón;
- los puntos de cada jugador, los eliminados, los resultados de las manos anteriores y lo último que hizo cada jugador.

La vista no MUST mostrar las cartas de las manos de los demás ni las del mazo.

#### Scenario: Las manos ajenas no se ven
- **WHEN** un jugador pide su vista
- **THEN** ve su mano, el montón y la mesa, y solo cuántas cartas tienen los demás y el mazo
