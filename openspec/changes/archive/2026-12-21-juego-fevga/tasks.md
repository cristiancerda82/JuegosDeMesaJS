## 1. Fevga: reglas (engine)

- [x] 1.1 `juegos/fevga.ts`:
  - `ConfigFevga` (puntos del match 1, 3, 5 o 7), `AccionFevga`, `EstadoFevga` y `VistaFevga`;
  - la validación de `crear`;
  - la posición relativa `RelativaFevga` y `girarFevga`.
- [x] 1.2 Las jugadas:
  - mover y sacar fichas;
  - los puntos con fichas del rival cerrados;
  - la regla de la primera ficha y la de las barreras;
  - `turnosFevga` con la regla de los dados.
- [x] 1.3 La partida y el match:
  - la tirada de salida y los dados;
  - la victoria simple y la doble;
  - el match, `nuevaPartida`, `resultado`, `finAnticipado` y `vistaDe`.
- [x] 1.4 Tests:
  - todos los escenarios de `specs/juego-fevga`;
  - la suite genérica del contrato;
  - propiedades con fast-check: siempre 15 fichas por jugador, nunca fichas de los dos en un punto, nunca una barrera prohibida, la regla de la primera ficha, y que el atajo de los dobles da las mismas posiciones que todos los órdenes;
  - exportarlo desde `index.ts`.

## 2. IA del Fevga (engine)

- [x] 2.1 `ia/fevga-basica.ts`:
  - `valorarFevga` y la básica;
  - el test de «Cierra el camino del rival».
- [x] 2.2 La difícil, con simulación y los números medidos:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles y a la prueba de fuerza.
- [x] 2.3 Tests de la IA:
  - contra el azar en 200 partidas;
  - el tiempo de la difícil con dobles;
  - difícil contra normal en 200 partidas (`FUERZA=1`, a solas).
- [x] 2.4 Añadir el Fevga a `red.ts`.

## 3. Cliente: Fevga

- [x] 3.1 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: nivel, modo asistido y puntos del match;
  - el catálogo en «Tablero», con su miniatura y «Tavli» y «Φεύγα» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts`, `e2e/menu.spec.ts` y `docs/ficha-play.md`.
- [x] 3.2 `mesas/MesaFevga.svelte`:
  - el tablero, los dados y el marcador;
  - tirar, mover, deshacer y enviar;
  - el aviso sin jugadas y el resaltado del rival;
  - el resumen de cada partida y la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Fevga?», con sus ejemplos comprobados con el motor (la primera ficha y una barrera prohibida) y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `fevga.spec.ts`:
  - en la familia «Tablero» y por «Fevga» y «Tavli» en la búsqueda;
  - la posición inicial;
  - mover y deshacer, con solo la primera ficha marcada al principio;
  - el fin de una partida y «Siguiente partida»;
  - un match completo a 1 punto;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Fevga, del Plakoto, del Backgammon y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate`.
