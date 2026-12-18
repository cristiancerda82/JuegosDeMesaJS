## Context

- **El Dominó ya resuelve casi todo lo que necesita el Matador** (`engine/src/juegos/domino.ts`):
  - las fichas `"a-b"` del doble 6 y del doble 9 y sus puntos;
  - la línea con la orientación de cada ficha (`EnLinea`);
  - el pozo, el robo ficha a ficha y lo que se sabe por los pases (`noTiene`);
  - el resumen de cada mano y la IA difícil por simulación con reconstrucción.
- **En el cliente**, `MesaDomino.svelte` pinta la línea en serpiente con `FichaDomino.svelte`, que ya dibuja hasta el 9.
- **Lo que cambia en el Matador:**
  - qué casa (sumar 7 o 10, no igualar);
  - las matadoras, atravesadas y con el número abierto a elegir;
  - los dobles en línea;
  - el robo voluntario y las dos últimas fichas del pozo;
  - el cierre por diferencias;
  - que se juega siempre cada uno por su cuenta.

Ver proposal.md para el porqué.

## Goals / Non-Goals

**Goals:**
- El Matador de doble 6 (de 2 a 4) y de doble 9 (de 2 a 6), con las reglas del libro, a 50, 100 o 200 puntos.
- Tres niveles de IA, con una difícil que use lo que se sabe de los pases.
- La red, y una mesa que se lea bien en 360 × 640.
- Reutilizar del Dominó las fichas, la línea y su dibujo, sin cambiar cómo se juega ni cómo se ve el Dominó.

**Non-Goals:**
- El dominó ruso en cruz y el triángulo cruzado, las otras variantes del libro.
- Las parejas.
- Más de 6 jugadores con doble 9 (con 5 fichas cada uno).
- Cantar «¡dominó!»: la app lo apunta sola.

## Decisions

1. **Un módulo nuevo, `juegos/matador.ts`.**
   - Reutiliza de `domino.ts`:
     - `FichaDomino` y `EnLinea`;
     - `fichasDomino`, `numerosFicha`, `puntosFicha`, `esDoble` y `puntosMano`;
     - `JuegoFichasDomino`.
   - Tiene su propia config:

     ```ts
     interface ConfigMatador {
       jugadores: 2 | 3 | 4 | 5 | 6;
       puntosPartida: 50 | 100 | 200;
       fichas?: 6 | 9; // sin el campo, doble 6
     }
     ```

   - La suma objetivo es `fichas + 1`: 7 con doble 6 y 10 con doble 9.
   - `esMatadora(f, fichas)` es cierto si la ficha suma el objetivo o es el `0-0`.
   - `CONFIG_MATADOR_POR_DEFECTO` es `{ jugadores: 2, puntosPartida: 100 }`.
2. **La línea marca las fichas atravesadas.**
   - `EnLinea` gana un campo opcional, `cruzada?: true`.
   - Una ficha normal se guarda como se ve: su número que toca junto al extremo y el otro hacia fuera. En el Matador los números que se tocan no son iguales, así que la línea guarda los dos y los extremos siguen siendo el `izq` de la primera y el `der` de la última.
   - Una matadora atravesada se guarda con `cruzada: true` e `izq = der =` el número que queda abierto. Sus dos números se leen de `ficha`.
   - Los dobles del Matador van en línea, sin `cruzada`. El Dominó no usa el campo: allí atraviesa los dobles.
3. **Acciones.**

   ```ts
   type AccionMatador =
     | { tipo: 'poner'; ficha: FichaDomino; lado: 'izq' | 'der'; abierto?: number }
     | { tipo: 'robar' }
     | { tipo: 'pasar' };
   ```

   - **En la línea vacía:** solo vale `lado: 'izq'`, sin `abierto`, y la ficha deja sus dos números como extremos, aunque sea una matadora.
   - **Ficha que no es matadora:** pone en un extremo `n` si tiene el número `objetivo − n`.
     - Un doble tiene ese número dos veces y da una sola acción.
     - Una ficha cuyos dos números ponen en el extremo ya es matadora.
   - **Matadora en una línea con fichas:** da una acción por extremo y por número que queda abierto (`abierto`). El `0-0` solo deja el 0.
   - **Extremos iguales:** como en el Dominó, solo se ofrecen las acciones del lado izquierdo.
4. **Robo y pase.**
   - **Acciones legales:** las puestas, más `robar` si el pozo tiene más de 2 fichas.
   - **Sin puestas:** `robar` si el pozo tiene más de 2 fichas; si no, `pasar`.
   - **Robar:** deja el turno al mismo jugador. Como el pozo baja en cada robo, el robo voluntario no puede alargar la mano sin fin.
   - **Cierre:** tras cada acción, si el pozo tiene 2 fichas o menos y nadie puede poner, la mano se cierra en el acto, como en el Dominó.
5. **Lo que se sabe por los pases.**
   - **Al pasar:** se apunta en `noTiene[a]`, para cada extremo `e` con `objetivo − e` dentro del juego, el número `objetivo − e`. También se pone `sinMatadoras[a] = true`.
   - **Al poner o robar:** se olvida lo apuntado de ese jugador.
   - **Para qué sirve:**
     - la IA básica, para cerrar extremos al siguiente;
     - la reconstrucción, para repartir las fichas ocultas.
6. **Fin de la mano.** `cerrarMano`, como el del Dominó, pero cada asiento es su propio bando.
   - **Con dominó:** el ganador suma `Σ puntosMano` de los demás.
   - **Con cierre:** gana el único con menos puntos y suma `Σ (p_otro − p_ganador)`. Si hay empate en el mínimo, nadie suma.
   - **El resultado:** se apunta en `resultadosManos` con las manos de todos y `marcadorTras`.
   - **Quién sale después:** quien ganó o, sin ganador, el siguiente al que salió.
   - **La salida de la primera mano:** como `primeraSalida` del Dominó, el doble más alto. Se exporta desde `domino.ts` para no duplicarla.
7. **La partida.**
   - `terminada(e)` mira el `marcadorTras` de la última mano terminada.
   - `resultado` da como ganadores a quienes tienen más puntos.
   - `finAnticipado` usa el marcador de las manos terminadas.
   - `crear` rechaza:
     - más de 4 jugadores con doble 6 o más de 6 con doble 9;
     - menos de 2 jugadores;
     - unos puntos que no son 50, 100 o 200;
     - un juego de fichas desconocido.
8. **IA básica (`ia/matador-basica.ts`).** Puntúa cada `poner` con estos pesos:

   | Concepto | Valor |
   |---|---|
   | Puntos de la ficha | +1 por punto |
   | Es una matadora | −12 |
   | Deja un extremo en 0 | +4, o +8 si el siguiente tiene `sinMatadoras` |
   | El siguiente no tiene el número que pone en el extremo nuevo | +8 |
   | Fichas propias que podrían seguir en el extremo nuevo | +2 cada una |

   - **Desempate:** entre las mejores decide su azar.
   - **Sin poner:** roba o pasa. Nunca roba pudiendo poner: la regla lo permite, pero la IA básica es sencilla.
9. **IA difícil.**
   - `SIMULABLE_MATADOR` reconstruye repartiendo las fichas ocultas (todas menos la mano propia y la línea) entre los rivales y el pozo:
     - empieza por los más restringidos;
     - evita sus números de `noTiene` y, con `sinMatadoras`, las matadoras.
   - Si en 20 intentos no sale un reparto así, reparte sin restricciones.
   - **`valorar`:**
     - con la mano terminada, `+puntos` si gana el asiento y `−puntos` si gana otro;
     - sin terminar, la media de los puntos en mano de los demás menos los propios;
     - más `bonoPartida`.
   - Entre sus candidatas también está `robar`, así que la difícil puede robar pudiendo poner si la simulación lo aconseja.
10. **Cliente.**
    - **La línea:** pasa de `MesaDomino.svelte` a `tablero/LineaDomino.svelte`. Recibe la línea, qué fichas van atravesadas y qué extremos se marcan.
      - El Dominó atraviesa sus dobles y el Matador sus matadoras con `cruzada`.
      - Una ficha atravesada se dibuja de pie con sus dos números.
      - La de `MesaDomino` se ve igual que ahora.
    - **`MesaMatador.svelte`:**
      - la mano con las fichas jugables;
      - si una ficha tiene varias acciones, una fila de botones, uno por acción: «◀ Junto al 3, deja el 5»;
      - el botón «Robar» siempre que sea legal, y «Pasar» cuando es lo único;
      - los rivales con sus fichas, el pozo y el marcador por jugador;
      - el aviso de la última jugada;
      - el resumen de la mano, con la diferencia de cada uno en el cierre.
      - Los botones llevan `data-jugada` para el modo asistido.
    - **Opciones:**
      - fichas (`matador-fichas-6`/`9`);
      - jugadores, de 2 a 4, o 5 y 6 con doble 9 (vuelve a 4 al pasar a doble 6);
      - puntos, 50, 100 o 200, que vuelven a 100 o 200 al cambiar de fichas, con un `$effect`, como en el Dominó.
    - **Registro:**
      - `IdJuego`, `juegos.ts` y `partida.ts`;
      - `PantallaPartida.svelte` y `Fin.svelte`, con los puntos de cada jugador;
      - el catálogo, en la familia `tablero` tras el Dominó, con su miniatura (una línea corta que suma 7) y la búsqueda por «Todo sietes»;
      - el consejo del asistente y su regla en `temas.ts`.
    - **Guía:** en `ayuda/ejemplos/tablero.ts`, ejemplos comprobados con el motor: «suma siete», «la matadora» y el cierre con 15, 19 y 22, que da 11.
11. **Red.** El Matador se añade a `red.ts`. El servidor no cambia su código, pero las salas de Matador necesitan un servidor de Railway con este motor.

## Risks / Trade-offs

- [El robo voluntario multiplica las jugadas que explora la IA difícil] → Añade una sola candidata (`robar`), y la normal que simula nunca roba pudiendo poner. Se comprueba que decide en menos de 250 ms en escritorio.
- [Guardar una matadora atravesada con `izq = der` se parece a un doble] → En el Matador lo que decide si va atravesada es `cruzada`, nunca que `izq` y `der` coincidan. Los dobles del Matador van en línea y el Dominó no usa el campo.
- [Pasar la línea a un componente común toca `MesaDomino`] → Sus E2E y capturas tienen que seguir iguales.
- [En el cierre, varios jugadores pueden empatar con el mínimo] → El libro no lo dice. Se hace como en el Dominó: nadie suma, y la guía lo cuenta.
- [Quién sale en las manos siguientes no está en el libro] → Se hace como en el Dominó: el ganador, con la ficha que quiera.
