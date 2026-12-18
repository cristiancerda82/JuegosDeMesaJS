## Context

- **El Dominó y el Matador ya resuelven parte de lo que necesita el Tren mexicano** (`engine/src/juegos/domino.ts` y `matador.ts`):
  - las fichas `"a-b"`, sus puntos (`numerosFicha`, `puntosFicha`, `puntosMano`) y su generación (`generarFichas`, hoy interna, hasta el 9);
  - el pozo y el robo ficha a ficha;
  - lo que se sabe por los pases;
  - el resumen de cada mano y la IA difícil por simulación con reconstrucción.
- **En el cliente**, `FichaDomino.svelte` dibuja los puntos con `tablero/puntos.ts`, que llega hasta el 9 (el 7, el 8 y el 9 sobre una rejilla de 3 × 3).
- **Lo que cambia en el Tren mexicano:**
  - no hay una línea con dos extremos, sino hasta nueve trenes (uno por jugador y el mexicano), cada uno con su extremo;
  - la estación central, que cambia en cada mano;
  - los trenes abiertos;
  - los dobles por cubrir, que obligan a todos;
  - la puntuación por lo que le queda a cada uno, en la que gana quien suma menos;
  - las 13 o 7 manos.

Ver proposal.md para el porqué y los specs para las reglas.

## Goals / Non-Goals

**Goals:**
- El Tren mexicano de doble 12, de 2 a 8 jugadores, con partida de 13 o 7 manos y los dobles por cubrir.
- Tres niveles de IA, con una difícil que use lo que se sabe de los pases y que decida rápido también a 8.
- La red, y una mesa que se lea en 360 × 640 incluso con 8 jugadores.

**Non-Goals:**
- El doble 9 y otros juegos de fichas (decisión del usuario).
- Las variantes de la primera vuelta:
  - poner varias fichas seguidas en el propio tren;
  - el 0-0 que vale 50;
  - los dobles que obligan a cubrir varios a la vez;
  - el tren mexicano que solo se abre tras haber empezado el propio.
- Las parejas.
- Cantar «¡una ficha!» o los marcadores físicos: la mesa enseña cuántas fichas tiene cada uno y qué trenes están abiertos.

## Decisions

1. **Un módulo nuevo, `juegos/tren-mexicano.ts`.**
   - Reutiliza de `domino.ts`: `FichaDomino`, `numerosFicha`, `puntosFicha`, `esDoble`, `puntosMano` y `generarFichas`, que se exporta y llega hasta el 12. `JuegoFichasDomino` del Dominó y del Matador no cambia.
   - Tiene su propia config:

     ```ts
     interface ConfigTrenMexicano {
       jugadores: 2 | 3 | 4 | 5 | 6 | 7 | 8;
       manos?: 13 | 7; // sin el campo, 13
     }
     ```

   - `CONFIG_TREN_MEXICANO_POR_DEFECTO` es `{ jugadores: 4 }`.
   - Por qué un módulo aparte y no una opción del Dominó: el estado (varios trenes, doble pendiente, trenes abiertos) y el fin de partida por número de manos no tienen nada en común con la línea de dos extremos.
2. **El estado de la mano.**

   ```ts
   interface Tren { fichas: FichaDomino[]; extremo: number; abierto: boolean }
   interface EstadoTrenMexicano {
     config; azar; mano: number;          // índice de la mano, de 0 a 12
     estacion: number;                     // 12 − mano
     manos: FichaDomino[][]; pozo: FichaDomino[];
     trenes: Tren[];                       // uno por asiento
     mexicano: Tren;                       // `abierto` siempre a true
     dobleAbierto: { tren: number | 'mexicano'; numero: number } | null;
     repetir: boolean;                     // quien puso un doble vuelve a jugar
     haRobado: boolean;                    // en este turno ya robó
     pasesSeguidos: number;
     turno; salida; noTiene: number[][]; marcador: number[];
     resultadosManos; ultimaAccion;
   }
   ```

   - El extremo de un tren vacío es la estación.
   - Las fichas de cada tren se guardan en orden, con su orientación como `EnLinea` (`izq` junto al tren, `der` hacia fuera), para que el cliente las pinte sin calcular.
3. **Acciones.**

   ```ts
   type AccionTrenMexicano =
     | { tipo: 'poner'; ficha: FichaDomino; tren: number | 'mexicano' }
     | { tipo: 'robar' }
     | { tipo: 'pasar' };
   ```

   - **Dónde se puede poner:** en su tren, en el mexicano y en los trenes ajenos con `abierto`, si la ficha tiene el número del extremo.
   - **Con `dobleAbierto`:** solo en ese tren, con una ficha del número del doble.
   - **Sin puestas:** `robar` si no ha robado en este turno y el pozo tiene fichas; si no, `pasar`.
   - **Tras robar:** solo las puestas, o `pasar`. Quien roba ya no puede volver a robar en el mismo turno.
   - **Poner:**
     - si la ficha es un doble y no era su última, `repetir = true`, `dobleAbierto` apunta a ese tren y el turno no pasa;
     - si cubre el `dobleAbierto`, lo borra;
     - si pone en su tren, lo cierra.
   - **Pasar:**
     - abre su tren;
     - apunta en `noTiene` los extremos de los sitios donde podía poner;
     - el turno pasa al siguiente;
     - `pasesSeguidos` crece (poner lo deja en 0).
   - Por qué así y no un turno de varias acciones: cada acción es atómica, como en el resto de juegos, y la IA, la red y el asistente no cambian.
4. **Fin de la mano y de la partida.**
   - **La mano termina:**
     - en cuanto alguien se queda sin fichas, aunque la última sea un doble;
     - o si el pozo está vacío y `pasesSeguidos` llega a `jugadores`.
   - **Al terminar la mano:**
     - cada uno suma `puntosMano` de lo que le queda;
     - se apunta `{ quien, motivo, puntos[], manos, marcadorTras }`;
     - empieza la mano `mano + 1` con la salida en `(salida + 1) % jugadores`.
   - **La partida:**
     - `terminada(e)` es que `resultadosManos.length === manos`;
     - `resultado` da como ganadores a los de menos puntos;
     - `finAnticipado` usa el marcador de las manos terminadas, con `anticipado(..., 'menos', jugadores)`.
   - **`crear` rechaza** menos de 2 o más de 8 jugadores y unas manos que no son 13 o 7.
5. **IA básica (`ia/tren-mexicano-basica.ts`).** Puntúa cada `poner` con estos pesos:

   | Concepto | Valor |
   |---|---|
   | Puntos de la ficha | +1 por punto |
   | Es un doble y le queda con qué cubrirlo | +10 |
   | Es un doble y no puede cubrirlo | −10 |
   | En su tren, si está abierto | +12 |
   | En el mexicano o en un tren ajeno abierto, si el suyo está cerrado | +3 |
   | Deja en su tren un extremo con el que le quedan fichas | +2 cada una |

   - **Desempate:** entre las mejores decide su azar.
   - **Sin poner:** roba o pasa.
6. **IA difícil.**
   - `SIMULABLE_TREN_MEXICANO` reconstruye repartiendo las fichas ocultas (todas menos la mano propia, los trenes y la estación) entre los rivales y el pozo:
     - empieza por los más restringidos;
     - evita sus números de `noTiene`.
   - Si en 20 intentos no sale un reparto así, reparte sin restricciones.
   - **`valorar`:**
     - con la mano terminada, la media de los puntos sumados por los demás menos los propios;
     - sin terminar, lo mismo con los puntos en mano;
     - más `bonoPartida`.
   - **Presupuesto:** con 8 jugadores y 15 fichas, las reconstrucciones y el presupuesto bajan a la mitad que en el Matador, y se comprueba en un test que decide en menos de 500 ms.
7. **Los puntos del 10 al 12.**
   - `tablero/puntos.ts` gana el 10, el 11 y el 12 sobre una rejilla de 3 columnas × 4 filas, como en las fichas de doble 12 de verdad.
   - `FichaDomino.svelte` no cambia: ya lee `PUNTOS[n]`.
8. **Cliente: `MesaTrenMexicano.svelte`.**
   - **Arriba:** la estación, el doble central dibujado.
   - **Los trenes:** una fila por tren:
     - el nombre («Tu tren», «Tren mexicano» o el del rival);
     - cuántas fichas tiene;
     - un distintivo de abierto;
     - sus últimas fichas, las que quepan en el ancho, con «…» delante si hay más;
     - el extremo, destacado.
     - Con 8 jugadores son 9 filas de una ficha de alto (unos 34 px cada una), que caben en 360 × 640 sin desplazarse a lo ancho.
     - Se descartó pintar los trenes enteros: con 91 fichas no caben, y para jugar solo importa el extremo.
   - **El doble por cubrir:** su tren se marca y el aviso dice «Hay que cubrir el 7-7».
   - **Jugar:**
     - tocar una ficha con una sola puesta la pone;
     - con varias, sale una fila de botones con cada tren posible;
     - los botones llevan `data-jugada` para el modo asistido.
   - **«Robar» y «Pasar»:** cuando son legales.
   - **La mano:** en dos filas si no cabe, con fichas más pequeñas que en el Dominó.
   - **El resumen de la mano:** los puntos de cada uno y el marcador. Como en el Matador, la mesa no deja jugar la mano siguiente hasta cerrarlo.
   - **Opciones:** jugadores (`tren-2` … `tren-8`) y partida (`tren-manos-13` o `7`).
   - **Registro:**
     - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte` (marcador de menos a más);
     - el catálogo en `tablero` tras el Matador, con la miniatura (`tipo: 'domino'` con unas fichas que siguen un número), y la búsqueda por «Mexican Train»;
     - el consejo y la regla del asistente en `temas.ts`.
   - **Guía:**
     - en `ayuda/ejemplos/tablero.ts`, ejemplos comprobados con el motor: «dónde se puede poner» (estación 12, trenes con extremos 5, 9 y el mexicano) y «el doble por cubrir»;
     - «Un poco de historia», prudente.
9. **Red.** El Tren mexicano se añade a `red.ts`, y las salas de 8 asientos ya existen. El servidor de Railway tiene que llevar este motor.

## Risks / Trade-offs

- [Partidas largas: 13 manos de hasta 15 fichas por jugador] → La partida corta de 7, las pausas cortas y retomar la partida. Los tests del motor y de la IA usan la corta.
- [La IA difícil a 8 jugadores puede pasarse de los 500 ms] → Presupuesto reducido y un test de tiempo con 8 jugadores.
- [Un doble sin cubrir puede bloquear a todos] → Se rompe porque cada uno roba y pasa. El cierre por pases seguidos con el pozo vacío asegura que la mano termina.
- [9 trenes en un móvil] → Solo las últimas fichas de cada tren, una fila por tren y la mano más pequeña. Un E2E en 360 × 640 con 8 jugadores lo comprueba.
- [Las reglas varían mucho de una casa a otra] → Se eligen las más habituales y la guía las cuenta. Las variantes quedan como posibles opciones futuras.
- [Los MODIFIED de `menu-juegos` y `niveles-ia` parten del change `juego-matador`] → Archivar `juego-matador` antes que este.
