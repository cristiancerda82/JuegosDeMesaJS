## 1. Boston: reglas (engine)

- [x] 1.1 Definir `ConfigBoston`, `EstadoBoston`, `AccionBoston`, `VistaBoston`, el boston (`paloBoston`, `rangoBoston`, `ganadoraBoston`) y el reparto con el triunfo
- [x] 1.2 Implementar el hablar (paso, pido, sostengo, independencia y el nuevo reparto si todos pasan), las bazas, el plato y la liquidación, el fin de la partida, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-boston` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA del Boston (engine)

- [x] 2.1 Implementar `iaBostonBasica` con las bazas esperadas, el hablar y el juego de cartas con su bando
- [x] 2.2 Implementar la reconstrucción y `SIMULABLE_BOSTON`; registrar los tres niveles en `IAS`, en la tabla de niveles y en las pruebas de reconstrucción
- [x] 2.3 Tests de la IA, reproducibilidad, tiempo, partidas entre IAs, contra el azar y la prueba de fuerza
- [x] 2.4 Añadir el Boston a `red.ts`

## 3. Cliente: Boston

- [x] 3.1 Registrarlo en `juegos.ts`, en `IdJuego`, en `partida.ts` y en las opciones (manos); textos en español
- [x] 3.2 Añadirlo al catálogo (familia «Bazas con contrato o subasta», 17 juegos) y su consejo al modo asistido (82 juegos con IA)
- [x] 3.3 Crear `MesaBoston.svelte` con el triunfo, el boston, el plato, el hablar y las bazas, `ResumenBoston.svelte` y la pantalla de fin
- [x] 3.4 Guía «¿Cómo se juega al Boston?» con sus ejemplos comprobados y su historia

## 4. Verificación

- [x] 4.1 E2E: hablar y el resumen de la mano, todos pasan, una partida completa, retomar, 360 px, la guía y la sala en red
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
