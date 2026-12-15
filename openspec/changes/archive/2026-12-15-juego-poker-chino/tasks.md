## 1. Póker chino: reglas (engine)

- [x] 1.1 `poker-chino.ts`:
  - configuración (jugadores, manos, naturales) y el reparto;
  - `poner`, `quitar` y `confirmar` sin turnos;
  - `valorFila` y la falta;
  - la comparación por parejas con scoop y faltas;
  - los naturales;
  - las manos, `vistaDe`, `resultado` y `finAnticipado`.
- [x] 1.2 Tests de todos los escenarios de `specs/juego-poker-chino`, la suite genérica del contrato y la exportación desde `index.ts`

## 2. IA del Póker chino (engine)

- [x] 2.1 La tabla de probabilidades por fila, `iaPokerChinoBasica` con su caché de colocaciones y `iaPokerChinoDificil`; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.2 Tests de la IA:
  - nunca hace falta;
  - lo fuerte abajo;
  - el tiempo de la primera decisión;
  - es reproducible;
  - contra el azar;
  - entre niveles;
  - difícil contra normal (prueba de fuerza, ejecutada sola).

## 3. Cliente: Póker chino

- [x] 3.1 Registrarlo:
  - en `juegos.ts` (simultáneo), `IdJuego` y `partida.ts`;
  - sus opciones (jugadores, manos, naturales);
  - el catálogo en «Envite y apuestas»;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 Crear `MesaPokerChino.svelte`:
  - la mano y las tres filas;
  - poner y quitar tocando;
  - confirmar;
  - el aviso de falta y de natural;
  - el estado de cada rival;
  - la comparación de cada mano;
  - la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Póker chino?» con sus ejemplos comprobados con el motor (una falta y un scoop) y «Un poco de historia»;
  - el modo asistido.
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Póker chino en su familia;
  - colocar y quitar una carta;
  - el aviso de falta;
  - confirmar y la comparación de la mano;
  - una partida completa;
  - retomar a medio colocar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
