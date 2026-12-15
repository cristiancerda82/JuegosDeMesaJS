## 1. Eleusis: reglas (engine)

- [x] 1.1 `eleusis-reglas.ts`: el catálogo de 16 reglas, las sencillas y el test de cobertura (al menos 12 de 52 cartas correctas tras cualquier carta)
- [x] 1.2 `eleusis.ts`:
  - configuración (jugadores, reglas);
  - reparto y elección de la regla;
  - jugar con acierto y con castigo;
  - «No tengo jugada» con razón y sin ella;
  - adivinar con acierto y con fallo;
  - fin de ronda y puntos;
  - rondas con reglas nuevas;
  - `vistaDe` sin la regla, `resultado` y `finAnticipado`.
- [x] 1.3 Tests de todos los escenarios de `specs/juego-eleusis`, la suite genérica del contrato, el test de que la regla no sale en la vista, y la exportación desde `index.ts`

## 2. IA del Eleusis (engine)

- [x] 2.1 `reglasPosibles` e `iaEleusisBasica` (jugar la carta más segura, «No tengo jugada», adivinar con una sola posible); la difícil que adivina antes; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.2 Tests de la IA:
  - adivina con una sola regla posible;
  - juega la carta más segura;
  - es reproducible y rápida;
  - contra el azar;
  - entre niveles;
  - difícil contra normal (prueba de fuerza, ejecutada sola).

## 3. Cliente: Eleusis

- [x] 3.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores, reglas);
  - el catálogo en «Descarte»;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 Crear `MesaEleusis.svelte`:
  - la fila con las rechazadas;
  - la mano;
  - jugar;
  - «No tengo jugada»;
  - la lista para adivinar;
  - los avisos de los rivales;
  - el resumen de cada ronda con la regla;
  - la pantalla de fin con la tabla de rondas.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - el nombre de cada regla;
  - la guía «¿Cómo se juega al Eleusis?» con sus ejemplos comprobados con el motor (una fila con rechazadas y las reglas posibles) y «Un poco de historia»;
  - el modo asistido.
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Eleusis en «Descarte»;
  - jugar una carta correcta y una rechazada;
  - «No tengo jugada»;
  - adivinar la regla y el resumen de la ronda;
  - una partida completa a 2;
  - las reglas difíciles;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
