## 1. Crapette: reglas (engine)

- [x] 1.1 Definir `ConfigCrapette`, `EstadoCrapette`, `AccionCrapette`, `VistaCrapette`, las cartas con su dueño y el reparto
- [x] 1.2 Implementar las jugadas (bases, casillas, cargar al rival), volver y dejar en el pozo, el orden de las jugadas, el límite de movimientos, el bloqueo, el fin, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-crapette` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Crapette (engine)

- [x] 2.1 Implementar `iaCrapetteBasica` con el orden de jugadas
- [x] 2.2 Implementar la reconstrucción y `SIMULABLE_CRAPETTE`; registrar los tres niveles en `IAS`, en la tabla de niveles y en las pruebas de reconstrucción
- [x] 2.3 Tests de la IA, reproducibilidad, tiempo, partidas entre IAs, contra el azar y la prueba de fuerza
- [x] 2.4 Añadir el Crapette a `red.ts`

## 3. Cliente: Crapette

- [x] 3.1 Registrarlo en `juegos.ts`, en `IdJuego` y en `partida.ts`; textos en español
- [x] 3.2 Añadirlo al catálogo (familia «Descarte», 13 juegos) y su consejo al modo asistido (83 juegos con IA)
- [x] 3.3 Crear `MesaCrapette.svelte` con las crapettes, los mazos, los pozos, las bases y las casillas, para jugar tocando el origen y el destino, y la pantalla de fin
- [x] 3.4 Guía «¿Cómo se juega al Crapette?» con sus ejemplos comprobados y su historia

## 4. Verificación

- [x] 4.1 E2E: mover de la crapette a una casilla, volver y dejar en el pozo, cargar al rival, una partida completa, retomar, 360 px, la guía y la sala en red
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
