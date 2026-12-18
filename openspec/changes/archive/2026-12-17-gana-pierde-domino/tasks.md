## 1. Gana-pierde: reglas (engine)

- [x] 1.1 `juegos/domino.ts`:
  - `'ganaPierde'` en `PuntuacionDomino`, `PUNTUACIONES_DOMINO`, `PUNTOS_PARTIDA_DOMINO` (50, 100 y 200) y `PUNTOS_DEFECTO_DOMINO` (100);
  - la validación de `crear`: ni doble 9, ni parejas, ni menos de 3 jugadores;
  - 7 fichas en `fichasPorMano`;
  - `puntuaDuranteMano(puntuacion)` y su uso en `cerrarMano`;
  - el ganador de la mano con `ganadorGanaPierde`, con los dos motivos.
- [x] 1.2 Tests:
  - todos los escenarios de `specs/juego-domino`;
  - el Gana-pierde en la suite genérica del contrato, a 3 y a 4;
  - una propiedad con fast-check: el ganador de cada mano es el que tenía más puntos, y suma lo de los demás.

## 2. IA del Gana-pierde (engine)

- [x] 2.1 `ia/domino-basica.ts`: el signo de la ficha al revés en el Gana-pierde; test «Se guarda la pesada».
- [x] 2.2 `ia/reconstruir/domino.ts`: la valoración del Gana-pierde.
- [x] 2.3 Tests de la IA:
  - contra el azar a 3;
  - partidas entre niveles a 3 y a 4, con cada modo de robo;
  - la reconstrucción con el Gana-pierde;
  - la tabla de niveles (`FUERZA=1`) con el Gana-pierde a 3.

## 3. Cliente

- [x] 3.1 `pantallas/Opciones.svelte`: el valor de la puntuación y lo que cambia al elegirlo (fichas, jugadores, capicúa y puntos).
- [x] 3.2 `mesas/MesaDomino.svelte`: el resumen de la mano del Gana-pierde, y `puntuaDuranteMano` para el «+N» y los puntos de la mano.
- [x] 3.3 El catálogo («Gana-pierde» y «Dominó a perder»), la razón y el consejo del modo asistido y la guía con su ejemplo comprobado y su test.
- [x] 3.4 Textos en español, inglés y portugués.

## 4. Verificación

- [x] 4.1 E2E en `domino.spec.ts`:
  - elegir el Gana-pierde y lo que cambia en las opciones;
  - una mano completa con su resumen;
  - la guía.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Dominó y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
