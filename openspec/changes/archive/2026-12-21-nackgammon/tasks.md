## 1. Motor del Nackgammon

- [x] 1.1 `juegos/backgammon.ts`:
  - `salida` en `ConfigBackgammon`, con `salidaBackgammon` y su validación en `crear`;
  - `posicionInicialBackgammon(salida)`, usada en `crear` y en `nuevaPartida`.
- [x] 1.2 Tests:
  - los escenarios nuevos y modificados de `specs/juego-backgammon`;
  - la suite del contrato también con `salida: 'nackgammon'`;
  - las dos salidas suman 15 fichas por jugador y son simétricas;
  - con la misma semilla y sin la opción, la partida es la de antes;
  - una propiedad con fast-check: en un match de Nackgammon, cada partida empieza con su salida.

## 2. IA

- [x] 2.1 Tests de la IA:
  - contra el azar en el Nackgammon;
  - la entrada «Nackgammon» en la tabla de niveles;
  - difícil contra normal con `FUERZA=1`, sola.

## 3. Cliente

- [x] 3.1 Opciones: «Salida» con Clásica y Nackgammon, también en red; «Nackgammon» en el buscador del catálogo.
- [x] 3.2 `MesaBackgammon.svelte`: el nombre «Nackgammon» cuando se juega con esa salida.
- [x] 3.3 Textos en español, inglés y portugués:
  - la opción y el nombre en la mesa;
  - la sección «El Nackgammon» de la guía con su ejemplo comprobado de las dos salidas.

## 4. Verificación

- [x] 4.1 E2E en `backgammon.spec.ts`:
  - elegir el Nackgammon: el nombre y las fichas en el 24 y en el 23;
  - buscar «nackgammon»;
  - la guía;
  - una sala en red con el Nackgammon.
- [x] 4.2 Ejecutar:
  - todos los tests: motor, servidor y cliente;
  - los E2E del Backgammon, del menú y de los otros juegos de tablero;
  - la comprobación de tipos, svelte-check, el lint y el formato, sin cortar la salida de prettier;
  - `openspec validate --strict`.
