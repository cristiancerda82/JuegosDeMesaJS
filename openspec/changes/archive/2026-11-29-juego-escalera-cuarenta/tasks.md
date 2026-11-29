## 1. Escalera a cuarenta: reglas (engine)

- [x] 1.1 Implementar `escalera-cuarenta-combinaciones.ts`: grupos y escaleras con el As en las dos puntas, un comodín por combinación, puntos, bajadas, la mejor bajada, añadir, cambiar y aplicar
- [x] 1.2 Implementar `escalera-cuarenta.ts`: reparto, robo con la condición del descarte, tirar con 40 con las provisionales y `retirar`, añadir y cambiar tras tirar, cierre con −10, eliminación a 101, mazo rehecho, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-escalera-cuarenta` y la suite genérica del contrato; exportar desde `index.ts`

## 2. IA de la Escalera a cuarenta (engine)

- [x] 2.1 Implementar `iaEscaleraCuarentaBasica`: robar, tirar, bajar, añadir, cambiar comodines y descartar
- [x] 2.2 Implementar la reconstrucción y `SIMULABLE_ESCALERA_CUARENTA`; registrar los tres niveles en `IAS`, en la tabla de niveles y en las pruebas de reconstrucción
- [x] 2.3 Tests de la IA, reproducibilidad, tiempo, partidas entre IAs, contra el azar y la prueba de fuerza
- [x] 2.4 Añadir la Escalera a cuarenta a `red.ts`

## 3. Cliente: Escalera a cuarenta

- [x] 3.1 Registrarla en `juegos.ts`, en `IdJuego`, en `partida.ts` y en las opciones (jugadores); textos en español
- [x] 3.2 Añadirla al catálogo (familia «Combinaciones», 10 juegos) y su consejo al modo asistido (81 juegos con IA)
- [x] 3.3 Crear `MesaEscaleraCuarenta.svelte` con la selección, el mazo y el montón, las combinaciones, la cuenta para tirar y retirar; el resumen del Remigio y la pantalla de fin
- [x] 3.4 Guía «¿Cómo se juega a la Escalera a cuarenta?» con sus ejemplos comprobados y su historia

## 4. Verificación

- [x] 4.1 E2E: tirar con 40 y retirar, coger el descarte para tirar, el resumen de la mano, una partida completa, retomar, 360 px con 4, la guía y la sala en red
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
