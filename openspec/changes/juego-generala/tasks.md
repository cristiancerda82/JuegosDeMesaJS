## 1. Generala: reglas (engine)

- [x] 1.1 Definir `ConfigGenerala`, `CategoriaGenerala`, `EstadoGenerala`, `AccionGenerala` y `VistaGenerala`, y `puntosGenerala`
- [x] 1.2 Implementar tirar y guardar, apuntar y tachar, las servidas, la generala servida, la doble generala, el fin, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-generala` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA de la Generala (engine)

- [x] 2.1 Implementar `iaGeneralaBasica` con su tabla de valores medios
- [x] 2.2 Implementar la reconstrucción y `SIMULABLE_GENERALA` con sus candidatas; registrar los tres niveles en `IAS` y en la tabla de niveles
- [x] 2.3 Tests de la IA:
  - apunta la generala y guarda los repetidos;
  - es reproducible y rápida;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.4 Añadir la Generala a `red.ts`

## 3. Cliente: Generala

- [x] 3.1 Crear `tablero/Dado.svelte`, la familia «Dados» con su color y la miniatura de dados en el catálogo
- [x] 3.2 Registrarla:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores y generala servida);
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.3 Crear `MesaGenerala.svelte`:
  - los dados para guardar;
  - tirar;
  - la hoja con los puntos posibles;
  - los avisos;
  - la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega a la Generala?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.5 Subir el número de juegos en `docs/ficha-play.md` y el número de familias en los E2E del menú

## 4. Verificación

- [x] 4.1 E2E:
  - la familia «Dados»;
  - tirar, guardar y volver a tirar;
  - apuntar y tachar;
  - una partida completa;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
