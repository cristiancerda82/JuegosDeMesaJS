## Context

- **El Dominó, el Matador y el Tren mexicano ya resuelven casi todo lo que necesita la Garrafina** (`engine/src/juegos/domino.ts`, `matador.ts` y `tren-mexicano.ts`):
  - las fichas `"a-b"`, sus puntos (`numerosFicha`, `puntosFicha`, `puntosMano`, `esDoble`) y su generación (`generarFichas`);
  - la orientación de las fichas puestas (`EnLinea`);
  - lo que se sabe por los pases (`noTiene`);
  - el resumen de cada mano, el marcador a puntos y la IA difícil por simulación con reconstrucción.
- **El Tren mexicano ya pinta varias filas de fichas**, una por tren, con sus últimas fichas y el extremo destacado. Los brazos de la Garrafina se parecen mucho a esos trenes.
- **Lo que cambia en la Garrafina:**
  - un brazo por jugador, sin tren común, y solo el brazo del vecino de la izquierda se puede usar, si está libre;
  - poner en el propio brazo es obligatorio y en el del vecino, voluntario;
  - un brazo libre ya no se cierra;
  - la salida con un doble, que rota;
  - el montón a 3, que no se roba, y el trueque;
  - la partida a puntos, como el Dominó: quien gana la mano suma lo de los demás.
- **Fuente:** la *Enciclopedia de los juegos de mesa 2000* (pp. 211–212). El usuario decidió las reglas que el libro deja abiertas (ver proposal.md).

## Goals / Non-Goals

**Goals:**
- La Garrafina de doble 6, de 3 o 4 jugadores, a 50, 100 o 200, con el trueque como opción a 3.
- Tres niveles de IA, con una difícil que use lo que se sabe de los pases y del montón.
- La red, y una mesa que se lea en 360 × 640.

**Non-Goals:**
- Las apuestas de la «Garrafina a tres bandas»: el trueque se queda, y su precio pasa a ser que la mano vale el doble.
- Robar del montón.
- Las parejas y el doble 9.
- Dibujar la cruz como una cruz: con brazos largos no cabe en un móvil, así que cada brazo es una fila (decisión 8).

## Decisions

1. **Un módulo nuevo, `juegos/garrafina.ts`.**
   - Reutiliza de `domino.ts` las fichas, sus puntos, `generarFichas` y `EnLinea`.
   - Tiene su propia config:

     ```ts
     interface ConfigGarrafina {
       jugadores: 3 | 4;
       puntosPartida: 50 | 100 | 200;
       trueque?: boolean; // solo con 3; sin el campo, false
     }
     ```

   - `CONFIG_GARRAFINA_POR_DEFECTO` es `{ jugadores: 4, puntosPartida: 100 }`.
   - `crear` rechaza otros jugadores u otros puntos, y el trueque con 4.
   - Por qué un módulo aparte y no una opción del Dominó: los brazos, el brazo libre del vecino, la salida y el trueque no tienen nada en común con la línea de dos extremos.
2. **El estado de la mano.**

   ```ts
   interface Brazo { fichas: EnLinea[]; libre: boolean }
   interface EstadoGarrafina {
     config; azar;
     centro: FichaDomino | null;          // el doble de la salida; null antes de salir
     manos: FichaDomino[][]; monton: FichaDomino[];
     brazos: Brazo[];                      // uno por asiento
     turno; salida;                        // salida: quien sale (o debe salir) en esta mano
     fase: 'salir' | 'cambiar' | 'jugar';  // 'cambiar': quien salió decide el trueque
     cambio: number | null;                // quien cambió en esta mano
     yaJugo: boolean[];                    // para el trueque en el primer turno de cada uno
     pasesSeguidos: number;
     noTiene: number[][]; marcador: number[];
     resultadosManos; ultimaAccion;
   }
   ```

   - El extremo de un brazo vacío es el número del doble central; el de uno con fichas, el `der` de su última ficha.
   - El vecino de la izquierda de `a` es `(a + jugadores − 1) % jugadores`, el que juega antes que él (en la Garrafina se juega hacia la derecha).
3. **Acciones.**

   ```ts
   type AccionGarrafina =
     | { tipo: 'salir'; ficha: FichaDomino }            // un doble
     | { tipo: 'poner'; ficha: FichaDomino; brazo: number } // el propio o el del vecino
     | { tipo: 'cambiar' }
     | { tipo: 'quedarse' }
     | { tipo: 'pasar' };
   ```

   - **`fase: 'salir'`:**
     - en la primera mano, solo el 6-6, o el doble más alto en las manos a 3;
     - en las siguientes, cualquier doble suyo;
     - al crear o empezar una mano, la salida se busca a partir del asiento que toca; si a 3 nadie tiene un doble, se vuelve a repartir con el azar de la partida.
   - **Tras salir:** con el trueque, el montón y nadie que haya cambiado, `fase: 'cambiar'` y le sigue tocando (sus acciones son `cambiar` y `quedarse`); si no, `fase: 'jugar'` y le toca al siguiente.
   - **`fase: 'jugar'`:**
     - puestas en su brazo si casan con su extremo, y en el brazo del vecino si está libre y casan;
     - `pasar` solo si no hay puestas en su brazo;
     - `cambiar`, con el trueque, si nadie cambió y es su primer turno de la mano (`!yaJugo[a]`); después de cambiar sigue su turno.
   - **Poner:** la ficha se orienta hacia fuera; `pasesSeguidos = 0`; si se queda sin fichas, la mano termina.
   - **Pasar:**
     - su brazo queda `libre` para siempre en la mano;
     - apunta en `noTiene` el extremo de su brazo (el del vecino no, porque poner ahí es voluntario);
     - `pasesSeguidos` crece y, si llega a `jugadores`, la mano termina con la cruz cerrada.
   - **Cambiar:** su mano y el montón se intercambian, `cambio = a` y su `noTiene` se vacía.
   - Por qué `salir` aparte de `poner`: la salida no va a ningún brazo, y así la IA y el asistente la ven como una jugada distinta.
4. **Fin de la mano y de la partida.**
   - **Ganador:** con dominó, quien puso su última ficha; con la cruz cerrada, el de menos puntos en la mano, o nadie si empatan los de menos.
   - **Puntos:** la suma de `puntosMano` de los demás jugadores, por 2 si `cambio !== null` y `cambio !== ganador`. Sin ganador, nadie suma.
   - **Se apunta** `{ ganador, motivo, quien, puntos, cambio, manos, marcadorTras }`.
   - **La mano siguiente:** si nadie ha llegado a `puntosPartida`, se reparte y la salida pasa a `(salida + 1) % jugadores`, saltando a quien no tenga dobles.
   - **La partida:** `terminada(e)` mira el `marcadorTras` de la última mano; `resultado` da como ganadores a los de más puntos; `finAnticipado` usa el marcador con `anticipado(..., 'mas', jugadores)`, como el Dominó.
5. **La vista.**
   - Como la del Tren mexicano: su mano, cuántas tiene cada uno, `centro`, los brazos, `fase`, `turno`, `cambio`, `noTiene`, el marcador y las manos terminadas.
   - `monton` es un número para todos salvo para quien cambió, que ve sus fichas (`montonConocido`).
6. **IA básica (`ia/garrafina-basica.ts`).** Puntúa cada `poner` con estos pesos:

   | Concepto | Valor |
   |---|---|
   | Puntos de la ficha | +1 por punto |
   | Es un doble | +4 |
   | Deja en su brazo un extremo con el que le quedan fichas | +3 cada una |
   | En el brazo del vecino, guardándose las del suyo | +2 |

   - **Salir:** con el doble de más puntos.
   - **Trueque:** `cambiar` si su brazo está vacío y no tiene ninguna ficha con el número del centro; si no, `quedarse` (y en su turno no cambia).
   - **Sin puestas:** pasa. Con solo puestas en el brazo del vecino, pone (nunca pasa a propósito).
   - **Desempate:** entre las mejores decide su azar.
7. **IA difícil.**
   - `SIMULABLE_GARRAFINA` reconstruye repartiendo las fichas ocultas (las de los demás y, salvo `montonConocido`, el montón) entre los rivales y el montón:
     - empieza por los más restringidos;
     - evita sus números de `noTiene`.
   - Si en 20 intentos no sale un reparto así, reparte sin restricciones.
   - **`valorar`:** como el Dominó: con la mano terminada, lo que suma cada uno; sin terminar, la diferencia de puntos en mano con la media de los rivales; más `bonoPartida`.
   - **Presupuesto:** el del Matador, con 7 fichas por jugador.
8. **Cliente: `MesaGarrafina.svelte`.**
   - **Arriba:** el doble central dibujado, o «Aún no ha salido nadie».
   - **Los brazos:** una fila por jugador, como los trenes del Tren mexicano:
     - el nombre («Tu brazo» o «Brazo de Rival 1»);
     - un distintivo de «libre»;
     - sus últimas fichas, las que quepan, con «…» delante si hay más;
     - el extremo, destacado;
     - el brazo del vecino de la izquierda se marca cuando está libre.
   - Se reutiliza de `MesaTrenMexicano.svelte` la fila de un tren, que pasa a `tablero/FilaFichas.svelte`; el Tren mexicano se ve igual.
   - **Jugar:**
     - tocar una ficha con una sola puesta la pone;
     - con dos (su brazo y el del vecino), salen los botones «Tu brazo» y el del vecino;
     - los botones llevan `data-jugada` para el modo asistido.
   - **Botones:** «Pasar» cuando es legal; «Cambiar por el montón» y, en la fase de cambiar, «Quedarme».
   - **El resumen de la mano:** quién la ganó y cómo, el doble si hubo trueque, las fichas de cada uno, los puntos y el marcador. La mesa no deja jugar la mano siguiente hasta cerrarlo.
   - **Opciones:** jugadores (`garrafina-3`, `garrafina-4`), el trueque (`garrafina-trueque`, solo con 3) y los puntos (`garrafina-puntos-50/100/200`).
   - **Registro:**
     - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte` (marcador de más a menos);
     - el catálogo en `tablero` tras el Tren mexicano, con la miniatura (`tipo: 'domino'` con unas fichas en cruz) y la búsqueda por «Dominó en cruz»;
     - el consejo y la regla del asistente en `temas.ts`.
   - **Guía:**
     - en `ayuda/ejemplos/tablero.ts`, ejemplos comprobados con el motor: «dónde se puede poner» (tu brazo y el del vecino libre) y «la cruz cerrada»;
     - «Un poco de historia», prudente: la fuente solo la describe como un juego de dominó español.
9. **Red.** La Garrafina se añade a `red.ts`. Las salas de 4 ya existen. El servidor de Railway tiene que llevar este motor.

## Risks / Trade-offs

- [Las reglas de la fuente son escasas y el OCR es malo] → Las dudas las decidió el usuario, las demás van en este diseño, y la guía cuenta las reglas tal como se juegan en la app.
- [El paso voluntario podría alargar la mano] → La cruz se cierra cuando todos pasan seguidos, aunque alguno pudiera poner en el brazo del vecino, así que la mano siempre termina.
- [A 3, que nadie tenga un doble] → Es muy raro (los 7 dobles en el montón). Se reparte de nuevo con el azar de la partida, que sigue siendo reproducible.
- [El trueque cambia lo que sabe cada uno] → La vista de quien cambió incluye el montón, y la reconstrucción lo respeta; se prueba que la vista reconstruida es idéntica.
- [Los MODIFIED de `menu-juegos` y `niveles-ia` parten del change `juego-tren-mexicano`] → Archivar `juego-tren-mexicano` antes que este.
