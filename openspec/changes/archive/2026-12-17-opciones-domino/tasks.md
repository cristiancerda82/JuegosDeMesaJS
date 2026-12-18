## 1. Motor

- [x] 1.1 `juegos/domino.ts`:
  - config con `fichas`, `robo` y `capicua` opcionales, y funciones `fichasDe`, `roboDe` y `capicuaDe` con sus valores por defecto;
  - `fichasDomino(max)`, con `FICHAS_DOMINO = fichasDomino(6)`, y `fichasPorMano(config)`;
  - `crear` valida jugadores y fichas;
  - el reparto según las fichas.
- [x] 1.2 Modos de robo:
  - `robada` en el estado y en la vista del dueño;
  - «robar una»: poner la robada si casa, y si no, pasar el turno apuntando los extremos;
  - «sin robar»: pasar con pozo;
  - `nadiePuedeSeguir` para el cierre;
  - olvidar lo apuntado al robar.
- [x] 1.3 Capicúa:
  - se detecta antes de poner la última ficha;
  - en `cerrarMano`, los puntos dobles y `capicua` en el resultado de la mano.
- [x] 1.4 Tests del motor:
  - el reparto con doble 9 de 2 a 6 jugadores;
  - rechazar 5 o más jugadores con doble 6;
  - los tres modos de robo, el cierre sin robar y la capicúa, con y sin extremos iguales;
  - partidas sin las opciones nuevas iguales que antes;
  - propiedades con fast-check: las fichas se conservan y las partidas aleatorias terminan con todas las opciones.

## 2. IA

- [x] 2.1 `reconstruir/domino.ts`: las fichas de la partida y `robada`; test de la misma vista con doble 9 y con cada modo de robo
- [x] 2.2 Tests de la IA básica:
  - pone la robada que casa;
  - partidas completas con todas las combinaciones;
  - contra el azar con doble 9 a 6 y a 2.

## 3. Cliente

- [x] 3.1 `tablero/puntos.ts`: los puntos del 7, el 8 y el 9; test de que cada número tiene tantos puntos como vale
- [x] 3.2 `pantallas/Opciones.svelte`:
  - las fichas (doble 6 o doble 9) y los jugadores según las fichas;
  - el robo solo con pozo y el interruptor de la capicúa;
  - volver a 4 en parejas al pasar a doble 6 con 5 o 6.
- [x] 3.3 `mesas/MesaDomino.svelte`:
  - hasta cinco rivales;
  - la ficha robada como única jugable;
  - «Capicúa» en el resumen de la mano.
- [x] 3.4 La búsqueda por «cubano» y «capicúa», la guía del Dominó con las opciones nuevas, y los textos es, en y pt de opciones, mesa y guía

## 4. E2E y verificación

- [x] 4.1 `domino.spec.ts`:
  - el dominó cubano de 6, con 9 fichas, cinco rivales y pozo de 1;
  - el robo oculto con 4 en parejas y doble 6;
  - una partida con «robar una» y con capicúa hasta el resumen;
  - la mesa sin desbordes a 360 px.
- [x] 4.2 `red.spec.ts`: una sala de Dominó con doble 9 en la que los dos ven el mismo reparto
- [x] 4.3 Ejecutar los tests del motor (dominó, IA, niveles, red), del servidor y del cliente, svelte-check, el lint, el formato, los E2E afectados y `openspec validate --strict`
