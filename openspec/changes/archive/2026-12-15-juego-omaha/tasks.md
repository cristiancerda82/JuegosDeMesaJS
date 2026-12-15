## 1. Omaha: reglas (engine)

- [x] 1.1 Generalizar `holdem.ts` con `juegoDeComunes` y sus reglas, sin cambiar el Texas Hold'em (sus tests pasan igual)
- [x] 1.2 `mejorManoOmaha` en `holdem-manos.ts` y `omaha.ts`:
  - configuración (jugadores, límite);
  - las 4 cartas;
  - el límite del bote;
  - `resultado` y `finAnticipado`.
- [x] 1.3 Tests de todos los escenarios de `specs/juego-omaha`, la suite genérica del contrato y la exportación desde `index.ts`

## 2. IA del Omaha (engine)

- [x] 2.1 `iaOmahaBasica` (preflop de 4 cartas, postflop con dos y tres) y la experta por equity; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.2 Tests de la IA:
  - sube con dobles ases de palos dobles;
  - no cuenta un color que no tiene;
  - nunca pasa del límite;
  - es reproducible y rápida;
  - contra el azar;
  - entre niveles;
  - difícil contra normal (prueba de fuerza, ejecutada sola).

## 3. Cliente: Omaha

- [x] 3.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores, límite);
  - el catálogo en «Envite y apuestas»;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 La mesa:
  - `MesaHoldem.svelte` con 4 cartas y los atajos limitados;
  - `ResumenHoldem.svelte` con las cartas de la jugada resaltadas;
  - la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Omaha?» con sus ejemplos comprobados con el motor (el color que no es y el límite del bote) y «Un poco de historia»;
  - el modo asistido.
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Omaha en su familia;
  - 4 cartas al empezar;
  - el atajo del bote con el límite;
  - el resumen con la jugada resaltada;
  - una partida completa;
  - retomar;
  - 360 × 640 con 6;
  - la guía;
  - la sala en red.
  - Más los E2E del Texas Hold'em, sin cambios.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
