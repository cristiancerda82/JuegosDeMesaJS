## Context

El Ajedrez (`juegos/ajedrez.ts`) tiene una posición inicial fija (`POSICION_INICIAL`) y el enroque está escrito para ella:
- `pseudolegales` mira el rey en e1/e8 y las torres en a y h;
- `hacer` reconoce el enroque porque el rey se mueve dos casillas, y salta la torre de `desde ± 3/4`;
- `enroquesTras` quita los derechos según las casillas 0, 4, 7, 56, 60 y 63.

La IA (`ia/ajedrez-basica.ts`) tiene su propio tablero de búsqueda en arrays tipados con su propia generación del enroque, su `hacer`/`deshacer` y su huella Zobrist, que usa los derechos de enroque como un índice de 0 a 15. La mesa (`MesaAjedrez.svelte`) juega `{ tipo: 'mover', desde, hasta }` al tocar una pieza y una casilla de destino.

En el 960 solo cambian la posición inicial y el enroque. Lo demás, captura al paso, promoción, jaque, tablas, reloj y notación, no cambia.

## Goals / Non-Goals

**Goals:**
- El 960 como opción del Ajedrez, con la posición al azar con la semilla, su número y el enroque generalizado.
- Que las partidas guardadas, las salas y la IA del clásico no cambien: la misma semilla y las mismas acciones dan la misma partida que antes.
- Un único motor y una única IA para las dos variantes.

**Non-Goals:**
- Elegir la posición por número en las opciones; el usuario prefirió siempre al azar.
- Notación FEN del 960 (Shredder-FEN o X-FEN): `posicionFen` sigue sirviendo para los tests del clásico, y los del 960 se escriben con su número.
- Otras variantes de ajedrez.

## Decisions

### 1. Una opción `variante` en `ConfigAjedrez`
`variante?: 'clasico' | '960'`, con `varianteAjedrez(config)` que da `'clasico'` si falta, como `reglas` en la Generala. `crear` rechaza otro valor. Con el 960, `crear` saca el número de la posición del azar de la partida (`g.enteroHasta(960)`) **después** de sortear las blancas. Así, en el clásico, el azar consumido es el mismo que antes y las partidas guardadas no cambian.

### 2. La posición a partir de su número
`posicion960(n)` da las 8 piezas de atrás con la numeración habitual (la de Scharnagl):
1. `n % 4` coloca el alfil de casilla clara en b, d, f o h;
2. `(n / 4) % 4` coloca el alfil de casilla oscura en a, c, e o g;
3. `(n / 16) % 6` coloca la dama en la libre que toca;
4. `n / 96`, de 0 a 9, coloca los dos caballos en dos de las cinco libres, según la tabla de las 10 parejas;
5. en las tres que quedan van torre, rey y torre, en ese orden.

Con esta numeración la 518 es la clásica: un test lo comprueba, junto con que las 960 son distintas y válidas.

El número va en el estado como `inicio: number | null` (`null` en el clásico) y pasa a la vista con todo lo demás.

### 3. Columnas de las torres en el estado y en la posición
`EstadoAjedrez` y `PosicionAjedrez` llevan `torres: readonly [number, number]`, las columnas de la torre del enroque largo y del corto (las mismas para los dos colores), y `columnaRey: number`. En el clásico son `[0, 7]` y `4`. `posicionDe` las copia del estado y `posicionFen` pone las clásicas.

`enroquesTras(enroques, casilla, torres, columnaRey)` quita:
- los dos derechos de un color cuando se toca la casilla inicial de su rey;
- uno cuando se toca la de una de sus torres.

En el clásico da lo mismo que antes. Los derechos siguen siendo los cuatro bits, así que la clave de la posición y la huella Zobrist de la IA no cambian.

*Alternativa descartada:* guardar los derechos como las columnas de las torres que quedan (como X-FEN). Cambia la clave de posición y la huella, y obliga a tocar la repetición sin necesidad, porque las columnas son fijas en toda la partida.

### 4. Cómo se codifica el enroque
- **Clásico:** igual que ahora, el rey va dos casillas (e1→g1 o e1→c1). Así las acciones de las partidas y salas que ya existen siguen valiendo.
- **960:** el rey «captura» su torre (`desde` = rey, `hasta` = casilla de la torre). Es la forma habitual en los programas, porque en el 960 el rey puede quedarse donde está (rey en g1, torre en h1) o moverse una sola casilla, igual que en una jugada normal (rey en f1, torre en h1). Ir a la casilla final no distinguiría esos casos.

`hacer` reconoce el enroque así:
- si `hasta` tiene una torre propia, es un enroque del 960;
- si no, si el rey se mueve dos casillas, es el del clásico.

En los dos casos el rey acaba en la columna g o c y la torre en la f o la d, y primero se quitan los dos del tablero, porque pueden cruzarse. `notacionBase` escribe O-O u O-O-O en los dos casos.

La generación es una para las dos variantes. Hay un enroque si:
- el derecho sigue y la torre está en su columna;
- están libres todas las casillas entre la columna del rey y su destino, y entre la de la torre y la suya, salvo las del rey y la torre;
- no está atacada ninguna casilla desde la columna del rey hasta su destino, ambas incluidas.

En el clásico, esa regla da exactamente las mismas jugadas que ahora; un test con fast-check lo compara con partidas al azar.

### 5. La IA
`ia/ajedrez-basica.ts` recibe `torres` y `columnaRey` en su tablero, con la misma generación, `hacer` y `deshacer` de la decisión 4. La valoración no cambia. Las tablas de posición premian el rey enrocado en g/c, y eso sigue valiendo en el 960 porque el rey acaba allí. La IA difícil busca más hondo con la misma búsqueda.

La fuerza se comprueba con una entrada «Ajedrez 960» en `tabla-niveles` y una prueba de fuerza de 200 partidas en el 960. Un test compara las jugadas de la búsqueda con `legalesAjedrez` en posiciones 960 al azar, enroques incluidos.

### 6. La mesa
- `MesaAjedrez` traduce las acciones del motor a toques:
  - en el 960, un enroque del motor (rey → torre) se marca en la casilla final del rey (g o c) y también en la torre;
  - si el rey ya está en esa casilla, solo en la torre.
- Si la casilla tocada es a la vez la final de un enroque y la de una jugada normal del rey, la mesa abre una elección «Enrocar / Mover el rey», como la de la promoción.
- La cabecera dice «Ajedrez 960 · n.º N».
- Las opciones tienen un grupo de radios `ajedrez-variante-clasico|960`.
- El buscador lleva «960» y «aleatorio» en los alias del Ajedrez. No se usan nombres de marca.
- La revancha crea la partida con una semilla nueva, como en todos los juegos, así que sale otra posición.

## Risks / Trade-offs

- **[Romper el clásico al generalizar el enroque]:** se mitiga así:
  - el clásico conserva su codificación;
  - un test con fast-check compara las jugadas legales de partidas clásicas al azar con las de antes, a partir de una copia de la generación antigua en el test;
  - los tests del Ajedrez y de su IA siguen pasando sin cambios.
- **[La IA y el motor no coinciden en los enroques del 960]:** el test de la decisión 5 compara las dos generaciones en muchas posiciones.
- **[Enroques raros del 960]:** por ejemplo, el rey que no se mueve o la torre que salta por encima de la casilla del rey. Hay escenarios para cada caso en los tests del motor, y en el E2E uno con la elección.
- **[Salas con clientes viejos]:** un cliente sin el 960 no sabe dibujar el número ni enrocar con rey → torre. Por eso el servidor de Railway debe actualizarse antes que el cliente, como siempre.
