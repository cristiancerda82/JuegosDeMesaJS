## 1. Molino: reglas (engine)

- [x] 1.1 Definir `ConfigMolino`, `EstadoMolino`, `AccionMolino` y `VistaMolino`, los vecinos y las líneas
- [x] 1.2 Implementar poner, mover, volar, molino y quitar, el fin, las tablas, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-molino` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Molino (engine)

- [x] 2.1 Implementar `iaMolinoBasica` y la difícil con `mejorJugada`, la valoración y el orden de jugadas; registrar los tres niveles en `IAS` y en la tabla de niveles
- [x] 2.2 Tests de la IA:
  - cierra el molino;
  - es reproducible y rápida;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.3 Añadir el Molino a `red.ts`

## 3. Cliente: Molino

- [x] 3.1 Crear `tablero/TableroMolino.svelte` y la miniatura del Molino en el catálogo
- [x] 3.2 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (quién empieza y volar);
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.3 Crear `MesaMolino.svelte`:
  - poner;
  - mover en dos toques;
  - quitar;
  - las fichas por poner y las quitadas;
  - la fase;
  - los avisos;
  - la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega al Molino?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.5 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Molino en la familia «Tablero»;
  - poner;
  - formar un molino y quitar;
  - mover;
  - una partida completa;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
