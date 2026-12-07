## 1. Continental: reglas (engine)

- [x] 1.1 `continental-combinaciones.ts`: tríos, escaleras (con y sin vuelta por el As), comodines, bajadas del contrato, colocar y cambiar comodines
- [x] 1.2 `continental.ts`: configuración, reparto por contrato, fases (robar, contra, jugar), bajarse, colocar, cambiar, descartar, cerrar, puntuar, rehacer el mazo, opción Carioca, `vistaDe`, `resultado` y `finAnticipado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-continental` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Continental (engine)

- [x] 2.1 Planificador del contrato, robar, comprar de contra, bajarse, colocar y descartar; niveles con `niveles(base, SIMULABLE)` y la reconstrucción de manos; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.2 Tests de la IA:
  - se baja con el contrato;
  - no compra lo que no le sirve;
  - es reproducible y rápida;
  - contra el azar;
  - entre niveles;
  - difícil contra normal.

## 3. Cliente: Continental

- [x] 3.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores y reglas);
  - el catálogo;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 Crear `MesaContinental.svelte`:
  - contrato;
  - robar;
  - comprar de contra;
  - bajarse;
  - colocar y cambiar comodines;
  - descartar;
  - resumen de cada mano;
  - pantalla de fin con la tabla de las manos.
- [x] 3.3 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega al Continental?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Continental en «Combinaciones»;
  - robar y descartar;
  - bajarse;
  - comprar de contra;
  - una partida completa a 2;
  - la opción Carioca;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
