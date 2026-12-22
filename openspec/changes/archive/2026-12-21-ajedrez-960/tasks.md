## 1. Motor del 960

- [x] 1.1 `juegos/ajedrez.ts`:
  - la opción y su validación: `variante` en `ConfigAjedrez`, `varianteAjedrez` y la comprobación en `crear`;
  - la posición: `posicion960(n)` con la numeración habitual, e `inicio` en el estado y en la vista;
  - la ubicación de las piezas: `torres` y `columnaRey` en el estado y en `PosicionAjedrez`, con los valores clásicos en `posicionFen`;
  - el enroque generalizado en `pseudolegales`, `hacer`, `enroquesTras` y `notacionBase`, con el del clásico codificado como hasta ahora y el del 960 como rey → torre.
- [x] 1.2 Tests:
  - los escenarios nuevos y modificados de `specs/juego-ajedrez`;
  - `posicion960`: la 518 es la clásica, y las 960 son distintas y válidas (alfiles de distinto color, rey entre las torres);
  - la suite del contrato también con `variante: '960'`;
  - con fast-check:
    - en partidas clásicas al azar, las jugadas legales son las de la generación antigua, copiada en el test;
    - en partidas 960 al azar, los enroques dejan el rey en g o c y la torre en f o d;
  - que una partida sin `variante` sigue igual que antes con la misma semilla.

## 2. IA del 960

- [x] 2.1 `ia/ajedrez-basica.ts`: `torres` y `columnaRey` en su tablero; el enroque generalizado en su generación, en `hacer` y en `deshacer`.
- [x] 2.2 Tests de la IA:
  - «Jugadas del 960»: en posiciones 960 al azar, las jugadas de la búsqueda son las de `legalesAjedrez`;
  - contra el azar en el 960;
  - la entrada «Ajedrez 960» en la tabla de niveles;
  - difícil contra normal en el 960 con `FUERZA=1`, sola;
  - el tiempo de la difícil en posiciones 960.

## 3. Cliente

- [x] 3.1 En las opciones, la «Variante» con Clásico y 960, también en red; «960» y «aleatorio» en el buscador del catálogo.
- [x] 3.2 `MesaAjedrez.svelte`:
  - en el 960, el enroque marcado en la casilla final del rey y en la torre;
  - la elección «Enrocar / Mover el rey» cuando una casilla vale para las dos cosas;
  - «Ajedrez 960 · n.º N» en la cabecera.
- [x] 3.3 Textos en español, inglés y portugués:
  - la opción y la cabecera;
  - la elección del enroque;
  - la sección «El Ajedrez 960» de la guía, con un ejemplo comprobado de enroque;
  - el modo asistido, si explica el enroque.

## 4. Verificación

- [x] 4.1 E2E en `ajedrez.spec.ts`:
  - elegir el 960 y ver el número;
  - enrocar en el 960 desde una posición conocida;
  - la elección entre enrocar y mover el rey;
  - buscar «960»;
  - la guía;
  - una sala en red con el 960.
- [x] 4.2 Ejecutar:
  - todos los tests: motor, servidor y cliente;
  - los E2E del Ajedrez, del menú y de los otros juegos de tablero;
  - la comprobación de tipos, svelte-check, el lint y el formato, sin cortar la salida de prettier;
  - `openspec validate --strict`.
