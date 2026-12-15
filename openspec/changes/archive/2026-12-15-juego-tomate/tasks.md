## 1. Tomate: reglas (engine)

- [x] 1.1 `tomate.ts`:
  - configuración (jugadores, manos, baceta) y el reparto con la muestra;
  - tomar la muestra y el descarte;
  - jugar o pasar;
  - la baceta en sus dos formas;
  - las 3 bazas con las obligaciones del Julepe;
  - el cobro y el tomate;
  - eliminados, fin, `vistaDe`, `resultado` y `finAnticipado`.
- [x] 1.2 Tests de todos los escenarios de `specs/juego-tomate`, la suite genérica del contrato y la exportación desde `index.ts`

## 2. IA del Tomate (engine)

- [x] 2.1 `iaTomateBasica`, `reconstruirTomate` y `SIMULABLE_TOMATE`; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.2 Tests de la IA:
  - juega con un triunfo alto;
  - toma la baceta para la mesa;
  - la reconstrucción es coherente con la vista;
  - es reproducible y rápida;
  - contra el azar;
  - entre niveles;
  - difícil contra normal (prueba de fuerza, ejecutada sola).

## 3. Cliente: Tomate

- [x] 3.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores, manos, baceta);
  - el catálogo en «Bazas con contrato o subasta»;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 Crear `MesaTomate.svelte`:
  - la mano, la muestra y el plato;
  - tomar la muestra y descartarse;
  - jugar o pasar;
  - la baceta;
  - las bazas;
  - el resumen de cada mano con los tomates;
  - la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Tomate?» con sus ejemplos comprobados con el motor (el cobro y una baza) y «Un poco de historia»;
  - el modo asistido.
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Tomate en su familia;
  - jugar o pasar;
  - tomar la muestra;
  - la baceta;
  - jugar las bazas y el resumen de la mano;
  - una partida completa;
  - retomar;
  - 360 × 640 con 6;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
