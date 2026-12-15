## 1. Giley: reglas (engine)

- [x] 1.1 `giley.ts`:
  - la baraja de 28 cartas, `puntosGiley` y `esGiley`;
  - configuración (jugadores) y el torneo con la postura del dador;
  - las tres rondas de envites, con el reparto de 2 + 2 cartas;
  - el descarte;
  - los botes con el desempate por la posición;
  - eliminación, `vistaDe`, `resultado` y `finAnticipado`.
- [x] 1.2 Tests de todos los escenarios de `specs/juego-giley`, la suite genérica del contrato y la exportación desde `index.ts`

## 2. IA del Giley (engine)

- [x] 2.1 `iaGileyBasica` (los consejos de los libros, el descarte y el envite final por puntos) y la experta por equity; registro en `IAS`, `red.ts`, la tabla de niveles y el fin anticipado
- [x] 2.2 Tests de la IA:
  - envida con dos del mismo palo;
  - se descarta de lo que no es de su palo;
  - es reproducible y rápida;
  - contra el azar;
  - entre niveles;
  - difícil contra normal (prueba de fuerza, ejecutada sola).

## 3. Cliente: Giley

- [x] 3.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (jugadores);
  - el catálogo en «Envite y apuestas»;
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.2 Crear `MesaGiley.svelte`:
  - las cartas propias con sus puntos;
  - las fichas, envites y estado de cada jugador;
  - la postura, los botes y la ronda;
  - los envites;
  - el descarte;
  - lo que hace cada rival;
  - el resumen de cada mano;
  - la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Giley?» con sus ejemplos comprobados con el motor (los puntos de las jugadas y el desempate) y «Un poco de historia»;
  - el modo asistido.
- [x] 3.4 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Giley en «Envite y apuestas»;
  - envidar y que nadie acepte;
  - pasar todos y recibir 2 cartas más;
  - el descarte;
  - el resumen de la mano;
  - una partida completa a 2;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
