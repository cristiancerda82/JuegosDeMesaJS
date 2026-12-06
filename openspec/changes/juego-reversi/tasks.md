## 1. Reversi: reglas (engine)

- [x] 1.1 Definir `ConfigReversi`, `EstadoReversi`, `AccionReversi` y `VistaReversi`, el tablero inicial y `volteadas`
- [x] 1.2 Implementar poner y voltear, pasar, el fin con el recuento, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-reversi` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Reversi (engine)

- [x] 2.1 Implementar `iaReversiBasica` y la difícil con `mejorJugada`, la tabla de pesos, la movilidad y el orden de jugadas; registrar los tres niveles en `IAS` y en la tabla de niveles
- [x] 2.2 Tests de la IA:
  - toma la esquina;
  - pasa cuando debe;
  - es reproducible y rápida;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.3 Añadir el Reversi a `red.ts`

## 3. Cliente: Reversi

- [x] 3.1 `Tablero` con el estilo `cuadros` y `colores`, y `Ficha` con el giro al cambiar de color; miniatura del Reversi en el catálogo
- [x] 3.2 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.3 Crear `MesaReversi.svelte`:
  - el tablero con las jugables;
  - el recuento;
  - pasar;
  - los avisos;
  - la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega al Reversi?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.5 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Reversi en la familia «Tablero»;
  - poner y voltear;
  - una partida completa;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
