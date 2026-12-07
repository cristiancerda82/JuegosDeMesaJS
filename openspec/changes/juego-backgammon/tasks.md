## 1. Backgammon: reglas (engine)

- [x] 1.1 Definir `ConfigBackgammon`, `EstadoBackgammon`, `AccionBackgammon` y `VistaBackgammon`, la posición inicial y la salida con el azar
- [x] 1.2 Implementar la generación de turnos (barra, bloqueos, comer, sacar, uso obligatorio de los dados, duplicados), el cubo, el valor de la partida, el match con la regla Crawford, `vistaDe`, `resultado` y `finAnticipado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-backgammon` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Backgammon (engine)

- [x] 2.1 Implementar la posición de búsqueda, la valoración, la normal, la difícil (media sobre las tiradas del rival) y las decisiones del cubo; registrar los tres niveles en `IAS`, en la tabla de niveles y en el fin anticipado
- [x] 2.2 Tests de la IA:
  - come cuando conviene;
  - rechaza un doble perdido;
  - es reproducible y rápida, también con dobles;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.3 Añadir el Backgammon a `red.ts`

## 3. Cliente: Backgammon

- [x] 3.1 `TableroBackgammon.svelte` con los puntos, la barra, la salida, los dados y el cubo; miniatura del Backgammon en el catálogo
- [x] 3.2 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (puntos del match y cubo);
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.3 Crear `MesaBackgammon.svelte`:
  - tirar, doblar, aceptar y rechazar;
  - mover dado a dado y deshacer;
  - los movimientos del rival;
  - los avisos;
  - el resumen de cada partida;
  - la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega al Backgammon?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.5 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Backgammon en la familia «Tablero»;
  - mover y deshacer;
  - doblar;
  - un match completo a 1;
  - retomar;
  - 360 × 640 de pie y de lado;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
