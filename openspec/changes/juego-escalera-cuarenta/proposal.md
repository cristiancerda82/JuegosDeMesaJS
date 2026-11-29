## Why

El último juego de combinaciones recomendado en la revisión de los libros es la **Escalera a cuarenta**. «Juegos de cartas» la presenta como «una de las muchas versiones del Ramino, quizá la más difundida en Italia» (la Scala 40). Es un rummy de dos barajas francesas con comodines y 13 cartas por jugador:
- para bajar por primera vez («tirar») hay que poner en la mesa combinaciones que sumen al menos 40 puntos;
- mientras no se ha tirado, solo se roba del mazo, salvo que con la carta del descarte se pueda tirar;
- quien ha tirado añade cartas a cualquier combinación de la mesa y cambia los comodines;
- quien cierra se apunta 10 puntos negativos, y los demás suman las cartas que les quedan;
- quien pasa de 101 puntos queda eliminado.

La suite ya tiene casi todo:
- las cartas de dos barajas con sus copias y los comodines del Remigio (`CartaRemigio`, la baraja francesa de 108 de su opción «Diez cartas»);
- la mesa del Remigio, con la selección de cartas, el montón y las combinaciones de cada jugador;
- la eliminación por puntos y el mazo que se rehace.

## What Changes

- Nuevo juego **Escalera a cuarenta** para 2 a 4 jugadores, cada uno por su cuenta, contra la IA y en red.
  - **Baraja y reparto:**
    - dos barajas francesas con 4 comodines (108 cartas);
    - 13 cartas a cada uno, de una en una, y se descubre una para empezar el descarte.
  - **Combinaciones:**
    - grupos de 3 o 4 cartas del mismo número y palos distintos;
    - escaleras de 3 o más cartas seguidas del mismo palo. El As va antes del 2 o después del Rey, sin dar la vuelta.
    - Cada combinación lleva un comodín como mucho, que ocupa el sitio de la carta que falta.
  - **Puntos de las cartas:**
    - el As vale 11, salvo al principio de una escalera (As, 2, 3), donde vale 1;
    - las figuras valen 10, las demás su número, y el comodín, lo que la carta que sustituye.
  - **Turno:** robar del mazo o del descarte, bajar o añadir si se puede, y descartar una carta.
  - **Tirar:**
    - la primera vez, las combinaciones que se bajan en el turno tienen que sumar al menos 40 puntos;
    - mientras no se llega, se pueden retirar;
    - sin haber tirado, solo se puede coger el descarte si con él se llega a tirar, y entonces hay que tirar en ese turno usándolo;
    - la carta que se coge del montón se pone siempre en la mesa en ese turno (regla habitual de la Scala 40), así que solo se coge si se puede poner.
  - **Tras tirar:**
    - añadir cartas a cualquier combinación de la mesa;
    - cambiar un comodín de la mesa por la carta que sustituye, que solo puede hacer quien ha tirado.
  - **Cierre:**
    - siempre se termina el turno descartando, así que para cerrar hay que bajarlo todo menos una carta y descartarla;
    - quien cierra se apunta −10, y los demás suman sus cartas (el comodín en la mano vale 25).
  - **Eliminación:** quien pasa de 101 puntos queda eliminado, y gana el último que queda.
- **IA de la Escalera a cuarenta en los tres niveles:**
  - **Normal:**
    - tira en cuanto puede, con la mejor forma de llegar a 40;
    - después baja y añade todo lo que puede y cambia comodines cuando los puede usar;
    - coge el descarte si le sirve;
    - descarta lo que menos combina.
  - **Fácil:** se equivoca a veces.
  - **Difícil:** simula el robo y el descarte con las manos ajenas reconstruidas.
- El servidor de salas admite la Escalera a cuarenta como un juego más en red.
- **Cliente:**
  - la Escalera a cuarenta en el menú (familia «Combinaciones»), con la opción de jugadores;
  - una mesa con la mano, el mazo, el descarte y las combinaciones de cada uno, y la cuenta de los puntos para tirar con el botón para retirarlas;
  - el resumen de cada mano y el fin de partida;
  - la guía con sus ejemplos comprobados con el motor y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:** volver a entrar tras ser eliminado pagando (el libro lo deja a «los acuerdos de cada casino») y el juego en parejas.

## Capabilities

### New Capabilities
- `juego-escalera-cuarenta`: reglas de la Escalera a cuarenta:
  - baraja y reparto;
  - combinaciones y puntos;
  - turno y robo;
  - tirar con 40;
  - añadir y cambiar comodines;
  - cierre, puntos y eliminación;
  - vista del jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica de la Escalera a cuarenta.
- `niveles-ia`: la Escalera a cuarenta entra en la lista de juegos con tres niveles, con su reconstrucción.
- `mesa-cliente`: el menú incluye la Escalera a cuarenta con su mesa y su fin de partida.
- `menu-juegos`: la Escalera a cuarenta entra en la familia «Combinaciones».

## Impact

- `packages/engine`:
  - **Nuevos:**
    - `juegos/escalera-cuarenta.ts` y `juegos/escalera-cuarenta-combinaciones.ts`;
    - `ia/escalera-cuarenta-basica.ts` e `ia/reconstruir/escalera-cuarenta.ts`;
    - sus tests y la suite genérica del contrato.
  - **Se reutilizan del Remigio** las cartas con copia, la baraja de 108 y los comodines, sin cambiarlos.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en las pruebas de reconstrucción.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `MesaEscaleraCuarenta.svelte`; el resumen de la mano es el del Remigio.
  - **Cambian:** el registro de juegos y las opciones, el catálogo y el modo asistido, los textos, la guía con sus ejemplos, la pantalla de fin y los E2E.
- No hay dependencias nuevas.
- Las reglas son las de «Juegos de cartas». Donde el libro no dice nada (el valor del comodín en la mano, cuántos comodines por combinación), se sigue lo habitual en la Scala 40.
