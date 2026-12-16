## 1. Motor

- [x] 1.1 `juegos/domino.ts`, la config:
  - `puntuacion` opcional y `puntuacionDe`;
  - `PUNTOS_PARTIDA_DOMINO`, `PUNTOS_DEFECTO_DOMINO` y `puntosPartida: number`;
  - `fichasPorMano` según la puntuación;
  - en `crear`, la validación de la puntuación, de los puntos de la partida y de la capicúa solo con la clásica.
- [x] 1.2 Puntos durante la mano:
  - `valorExtremos` y `puntosJugada` de cada puntuación;
  - `tantos` en el estado y en la vista;
  - `puntos` en la última jugada;
  - suma al marcador al poner.
- [x] 1.3 El final de la mano y la partida:
  - `puntosFinMano` con el redondeo a 5 y el cierre de Bergen por dobles;
  - `tantos` en el resultado de la mano;
  - `terminada` con el marcador de la última mano terminada;
  - la salida de Bergen con el doble más bajo.
- [x] 1.4 Tests del motor:
  - los escenarios de la spec de cada puntuación;
  - el reparto de Siempre cinco y Bergen;
  - pasar los puntos de la partida en mitad de la mano;
  - los rechazos de `crear`;
  - partidas sin la opción iguales que antes;
  - propiedades con fast-check: la suma del marcador es la de las jugadas más la de los finales, y las partidas aleatorias terminan con todas las puntuaciones.

## 2. IA

- [x] 2.1 `domino-basica.ts`: el peso de los puntos de la jugada; test de «Hace los puntos»
- [x] 2.2 `reconstruir/domino.ts`:
  - `tantos` en la reconstrucción;
  - la valoración por el marcador fuera de la clásica;
  - test de la misma vista con cada puntuación.
- [x] 2.3 Tests de la IA:
  - la básica contra el azar a 2 con cada puntuación;
  - partidas completas con todas las combinaciones;
  - la difícil contra la normal en Siempre cinco.

## 3. Cliente

- [x] 3.1 `pantallas/Opciones.svelte`:
  - la puntuación;
  - los puntos de la partida de cada puntuación;
  - el robo por defecto al cambiar de puntuación;
  - la capicúa solo con la clásica;
  - el pozo según la puntuación.
- [x] 3.2 `mesas/MesaDomino.svelte`: el «+N» de cada jugada y los puntos durante la mano en el resumen
- [x] 3.3 El catálogo (Siempre cinco, Muggins, Treses y cincos y Bergen), la guía con «Las puntuaciones», y los textos es, en y pt de opciones, mesa y guía

## 4. E2E y verificación

- [x] 4.1 `domino.spec.ts`:
  - elegir Bergen y ver los puntos, el robo y la capicúa;
  - una partida guardada de Siempre cinco con una jugada de 10 y el «+10»;
  - el resumen con los puntos de la mano;
  - una sala en red con Treses y cincos.
- [x] 4.2 Ejecutar:
  - los tests del motor (dominó, IA, niveles, red), del servidor y del cliente;
  - svelte-check, el lint y el formato;
  - los E2E afectados;
  - `openspec validate --strict`.
