## 1. Damas: reglas (engine)

- [x] 1.1 Definir `ConfigDamas`, `EstadoDamas`, `AccionDamas` y `VistaDamas`, y las posiciones iniciales de las dos variantes
- [x] 1.2 Implementar los movimientos, las capturas en cadena con la ley de la mayoría (y de la calidad en las españolas), la coronación, el fin, las tablas, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-damas` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA de las Damas (engine)

- [x] 2.1 Implementar `iaDamasBasica` y la difícil con `mejorJugada`, la valoración y el orden de jugadas; registrar los tres niveles en `IAS` y en la tabla de niveles
- [x] 2.2 Tests de la IA:
  - corona cuando puede;
  - captura lo obligatorio;
  - es reproducible y rápida;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.3 Añadir las Damas a `red.ts`

## 3. Cliente: Damas

- [x] 3.1 `Tablero` con `estilo="ajedrez"` y `girado`; `Ficha` con corona; miniatura de las Damas en el catálogo
- [x] 3.2 Registrarlas:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (variante y blancas);
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.3 Crear `MesaDamas.svelte`:
  - elegir pieza y destino;
  - el recorrido de la última jugada;
  - el recuento;
  - los avisos;
  - la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega a las Damas?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.5 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - las Damas en la familia «Tablero»;
  - mover un peón;
  - capturar;
  - una partida completa;
  - las internacionales;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
