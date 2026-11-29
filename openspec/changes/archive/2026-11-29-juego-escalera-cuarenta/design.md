## Context

«Juegos de cartas» (p. 111) describe la Escalera a cuarenta así:
- **Baraja y reparto:**
  - dos barajas de 54 cartas (francesas con comodines), de 2 a 4 jugadores;
  - 13 cartas a cada uno, de una en una, y una descubierta junto al mazo («la baceta»).
- **Combinaciones:**
  - al menos tres cartas del mismo valor y distinto palo, o tres seguidas del mismo palo, las «escaleras»;
  - el As va antes del 2 o después del Rey, y la escalera «no es circular y se bloquea».
- **Turno:**
  - cada jugador tiene siempre 13 cartas: roba y se deshace de las que no le sirven;
  - solo roba del mazo, salvo que el descarte del anterior le permita «tirar», es decir, poner en la mesa cartas que sumen al menos 40.
- **Puntos de las cartas:** As 11, figuras 10 y las demás su valor. El As de una escalera As, 2, 3 vale 1, y en Dama, Rey, As o en un trío de Ases, 11.
- **Comodines:** solo quien ha abierto puede sustituir un comodín por la carta correspondiente.
- **Tras tirar:** se roba del mazo o del descarte y se añaden cartas a las combinaciones de la mesa, también a las de los demás.
- **Cierre y fin:**
  - quien cierra se deshace de una carta y se apunta 10 puntos negativos; los demás cuentan el valor de las cartas que no han tirado;
  - quien supera los 101 puntos abandona el juego. Volver a entrar depende de los acuerdos de cada casino.

La suite ya tiene:
- las cartas del Remigio, `CartaRemigio`: la carta de la baraja y su copia, como `picas-7#1`. También tiene `cartasRemigio(true)` (las dos francesas con 4 comodines, 108 cartas), `claveRemigio`, `esComodinRemigio`, `numeroRemigio` y `baseRemigio`;
- la mesa del Remigio, con la selección de cartas, el mazo, el montón y las combinaciones de cada jugador;
- la eliminación por puntos y el mazo que se rehace con el montón.

## Goals / Non-Goals

**Goals:**
- La Escalera a cuarenta del libro para 2 a 4, con la IA de los tres niveles, en red y con su mesa.

**Non-Goals:**
- Volver a entrar tras ser eliminado: el libro lo deja a cada casino, con precio y límites variables.
- El juego en parejas.
- Cambiar el Remigio: sus combinaciones se bajan de 3 en 3 con la baraja española, y aquí hace falta bajar combinaciones enteras, con el As en las dos puntas.

## Decisions

### 1. Combinaciones (`juegos/escalera-cuarenta-combinaciones.ts`)
- **Cartas:** las del Remigio (`CartaRemigio`) con `cartasRemigio(true)`.
- **Grupo:** 3 o 4 cartas del mismo número y de palos distintos.
- **Escalera:**
  - del mismo palo, en puestos del 1 al 14: el 1 es el As bajo, del 2 al 13 su número y el 14 el As alto;
  - no da la vuelta: no hay nada después del 14 ni antes del 1.
- **Comodines:**
  - un comodín como mucho por combinación, en el sitio de una carta que falta;
  - el libro no lo dice, pero es lo habitual en la Scala 40, y deja las bajadas en una lista corta.
- **Puntos de una combinación:**
  - grupo: el número por cartas, con el As a 11 y las figuras a 10;
  - escalera: cada puesto, con el 1 a 1, el 14 a 11 y del 11 al 13 a 10;
  - el comodín vale lo que el puesto que ocupa.
- **Bajadas:** `bajadasEscalera(mano)` da todas las combinaciones enteras que se pueden bajar con la mano:
  - grupos de 3 o 4;
  - escaleras de 3 o más, con el comodín en un hueco, en una punta o en el sitio de una carta que se guarda para otra combinación.

  Se generan por clase de carta (las dos copias son iguales), como en el Remigio.
- **La mejor bajada:** `mejorBajadaEscalera(mano, guardar)` busca de forma exacta, con memoria, las combinaciones disjuntas que más puntos suman, dejando al menos `guardar` cartas en la mano. La usan el motor (para saber si se puede coger el descarte), la IA y el cliente.
- **Añadir:**
  - a un grupo de 3, una carta natural del número y de un palo que falte, o un comodín si el grupo no lo tiene;
  - a una escalera, la carta de la punta de abajo o de arriba, o un comodín si no lo tiene.
- **Cambiar:** una carta natural de la mano ocupa el sitio del comodín de una combinación, y el comodín vuelve a la mano:
  - en una escalera, la carta de su puesto;
  - en un grupo, el número con un palo que falte.

### 2. Estado y acciones (`juegos/escalera-cuarenta.ts`)
- **Config:** `{ jugadores: 2 | 3 | 4 }`; por defecto, 2.
- **Reparto:**
  - empieza repartiendo el último asiento, así sale el 0;
  - el que reparte pasa al siguiente que sigue en la partida;
  - 13 cartas a cada uno y una al montón.
- **Fases y acciones:**
  - `robar`: `robarMazo`, o `robarMonton`:
    - quien no ha tirado solo puede coger el montón si la mejor bajada que usa esa carta suma al menos 40 y le deja una carta para descartar;
    - quien ha tirado, si puede poner la carta en la mesa (en una bajada, añadida o cambiando un comodín).
  - **La carta del montón (`obligada`):** hay que ponerla en la mesa antes que ninguna otra, y mientras esté en la mano no se puede descartar. Va la primera de la mano, para que las jugadas la usen a ella y no a su copia.
    - El libro no lo dice, pero es la regla habitual de la Scala 40, y su ejemplo de apertura usa la carta cogida.
    - Sin ella, la mano podía no acabar: dos jugadores se pasaban del montón cartas que no podían bajar y el mazo no menguaba. Con ella, cada robo del montón pone una carta más en la mesa, así que llega un momento en que se roba del mazo, y el mazo rehecho tiene límite.
  - `bajar`:
    - `bajar` con una combinación entera de la lista de bajadas, siempre que quede al menos una carta en la mano;
    - `anadir` y `cambiar`, solo para quien ha tirado;
    - `retirar`, que devuelve a la mano las combinaciones bajadas en el turno sin llegar a 40;
    - `descartar`.
- **Tirar:**
  - las combinaciones que baja en el turno quien no ha tirado quedan provisionales (`provisionales`);
  - en cuanto suman 40 o más, ha tirado (`tirado`) y dejan de serlo;
  - con provisionales por debajo de 40, o con la carta del montón sin poner, no puede descartar.

  Así no hace falta una acción con todas las combinaciones de golpe, que no se podría enumerar, y el jugador puede bajarlas de una en una y retirarlas si no llega.
- **Cierre:**
  - se cierra al descartar la última carta;
  - quien cierra suma −10 y cada uno de los demás que siguen en la partida, sus cartas: el As 11, las figuras 10, las demás su número y el comodín 25 (el libro no le da valor; 25 es lo habitual).
- **Eliminación:** quien pasa de 101 queda eliminado. La partida termina cuando solo queda uno, que gana. Quien cierra resta, así que siempre queda alguien.
- **Mazo agotado:** se rehace con el montón menos su carta de arriba. A la tercera vez la mano se anula sin puntos, como en el Remigio, para que una mano sin cierre no dure siempre.
- **Vista:**
  - la mano propia, cuántas cartas tienen los demás y cuántas quedan en el mazo;
  - el montón entero (las cartas descartadas se han visto);
  - las combinaciones de la mesa con su dueño, quién ha tirado, las provisionales y la carta cogida del montón;
  - los puntos, los eliminados, los resultados de las manos y lo último que hizo cada uno.

### 3. IAs
- **Normal (`ia/escalera-cuarenta-basica.ts`):**
  - **Robar:**
    - sin haber tirado, coge el montón si puede, porque eso significa que con él tira;
    - tras tirar, lo coge si puede y su carta forma una combinación con la mano o se puede añadir a la mesa;
    - si no, roba del mazo.
  - **Tirar:**
    - si lo provisional más su mejor bajada (dejando una carta) llega a 40, baja la combinación de esa bajada que más puntos vale;
    - si no llega y tiene provisionales, las retira (no debería pasar, porque la mejor bajada no cambia al bajar una de sus combinaciones).
  - **Tras tirar:**
    - cambia un comodín si con él forma una combinación nueva;
    - baja su mejor bajada, combinación a combinación;
    - añade cartas naturales a la mesa (los comodines no se añaden: así no hay vueltas de cambiar y añadir el mismo comodín);
    - descarta la carta que menos combina y más vale, nunca un comodín si tiene otra.
- **Difícil (`ia/reconstruir/escalera-cuarenta.ts`):**
  - **Reconstrucción:** el montón y la mesa son públicos; las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño.
    - La carta que el del turno cogió del montón y aún no ha puesto sigue en su mano, la primera.
    - Como se sabe que puede ponerla (y, sin haber tirado, tirar con ella), se reparte hasta 60 veces hasta conseguirlo.
    - Si no se consigue, el motor deja que esa carta no obligue cuando no hay forma de ponerla. En una partida real no pasa nunca, pero así un estado reconstruido nunca se queda sin acciones.
  - **Simulación:** como en el Remigio, simula solo el robo y los mejores descartes de la normal; baja y añade como ella.
  - **Valoración:** los puntos de la mano de cada uno (o los del resultado si se cierra), frente a la media de los rivales, más `bonoPartida`.
- **Mediciones** (partidas de 2):

  | Duelo | Partidas ganadas |
  |---|---|
  | Azar contra el azar | 101 de 200 |
  | Normal contra el azar | 200 de 200 |
  | Normal contra la normal | 113 de 200 |
  | Difícil contra la normal | 118 de 200, con 267 ms como máximo por decisión |

  La difícil usa 24 simulaciones por decisión (8 reconstrucciones) con un horizonte de 10 jugadas: con 12 llegaba a 389 ms, demasiado cerca del límite de 500.

### 4. Cliente
- **`MesaEscaleraCuarenta.svelte`:** sobre el modelo de la del Remigio, sin cambiarla:
  - **Mano:** ordenada por palos o por números, con selección de cartas.
  - **Centro:** el mazo y el montón, que se marcan cuando se puede robar de ellos, y el panel con el montón entero.
  - **Mesa:** las combinaciones de cada jugador; las provisionales se marcan.
  - **Botones:**
    - «Bajar» la selección, eligiendo la forma si hay varias (el comodín abajo o arriba);
    - «Descartar»;
    - «Retirar» lo provisional;
    - «Limpiar».
  - **Combinaciones de la mesa:** tocar una con cartas elegidas las añade una a una, preguntando la punta si el comodín cabe en las dos; tocar un comodín con su carta lo cambia.
  - **Info:** tus puntos, el límite de 101, la mano y, antes de tirar, «Para tirar: 25 de 40».
- **Resumen:** el del Remigio (`ResumenRemigio.svelte`), que ya enseña quién cerró, las cartas y los puntos que le quedan a cada uno, los totales y los eliminados; la Escalera a cuarenta no tiene remigio.
- **La carta del montón:** se marca en la mano, y el turno dice que hay que ponerla.
- **Fin:** el resumen de la última mano y los totales.
- **Menú:** familia «Combinaciones», con 10 juegos.
- **Guía:**
  - ejemplos comprobados con el motor: el del libro (trío de 5 y trío de Jotas con la Jota del descarte, 45 puntos), una escalera con el As abajo y otra con el As arriba, y la cuenta de una mano;
  - la historia.

## Risks / Trade-offs

- **Un comodín por combinación** → el libro no lo limita. Es la regla habitual, y sin ella las bajadas crecerían mucho; se dice en la guía.
- **Usar la carta del montón** → el libro solo pide «estar en condiciones de tirar»; se obliga a usarla, como en la Scala 40, para que las manos siempre acaben.
- **Partidas largas con 4** → cada mano son 13 cartas y muchos turnos; la eliminación a 101 la acorta, y la IA difícil simula solo unos turnos (horizonte).
