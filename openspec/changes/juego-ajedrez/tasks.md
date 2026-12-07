## 1. Ajedrez: reglas (engine)

- [x] 1.1 Definir `ConfigAjedrez`, `EstadoAjedrez`, `AccionAjedrez` y `VistaAjedrez`, y la posición inicial
- [x] 1.2 Implementar la generación de jugadas legales (ataques, clavadas, enroque, al paso, promoción), el jaque, el mate, las tablas (ahogado, triple repetición, 50 movimientos, material insuficiente), rendirse, ofrecer tablas, `sinTiempo`, `vistaDe` y `resultado`
- [x] 1.3 Implementar la notación neutra y `notacionAjedrez` con desambiguación, «+» y «#»
- [x] 1.4 Tests de todos los escenarios de `specs/juego-ajedrez`, un recuento de jugadas (perft) de las posiciones de referencia hasta profundidad 3, y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Ajedrez (engine)

- [x] 2.1 Implementar la búsqueda propia del Ajedrez (hacer y deshacer en el sitio, huellas Zobrist, búsqueda de reposo, profundización iterativa con tope de nodos y raíz ordenada)
- [x] 2.2 Implementar la posición de búsqueda, la valoración, el orden MVV-LVA y la respuesta a las tablas; registrar los tres niveles en `IAS` y en la tabla de niveles
- [x] 2.3 Tests de la IA:
  - no deja piezas colgadas;
  - da mate en una;
  - rechaza tablas ganando;
  - es reproducible y rápida;
  - partidas entre niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.4 Añadir el Ajedrez a `red.ts`

## 3. Cliente: Ajedrez

- [x] 3.1 `PiezaAjedrez.svelte` con las seis piezas; snippet `contenido` en el `Tablero`; miniatura del Ajedrez en el catálogo
- [x] 3.2 Sesión local: deshacer para los juegos que lo declaran, y reloj con su guardado, con tests de la sesión
- [x] 3.3 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (blancas y reloj, este solo contra la IA);
  - el consejo del modo asistido y su regla en `temas.ts`.
- [x] 3.4 Crear `MesaAjedrez.svelte`:
  - elegir pieza y destino;
  - la promoción;
  - el jaque y la última jugada;
  - las capturadas y el material;
  - la lista de jugadas;
  - los relojes;
  - deshacer, ofrecer tablas y rendirse;
  - la pantalla de fin con el motivo y las jugadas.
- [x] 3.5 Textos en español, inglés y portugués: interfaz, opciones, letras de las piezas, guía «¿Cómo se juega al Ajedrez?» con sus ejemplos comprobados y «Un poco de historia», y asistido
- [x] 3.6 Subir el número de juegos en `docs/ficha-play.md`

## 4. Verificación

- [x] 4.1 E2E:
  - el Ajedrez en la familia «Tablero»;
  - mover un peón;
  - la promoción;
  - deshacer contra la IA;
  - rendirse;
  - ofrecer tablas;
  - perder por tiempo;
  - una partida completa;
  - retomar con el reloj;
  - 360 × 640 de pie y de lado;
  - la guía;
  - la sala en red.
- [ ] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E afectados), la comprobación de tipos, svelte-check, el lint, el formato, la prueba de fuerza y `openspec validate --strict`
