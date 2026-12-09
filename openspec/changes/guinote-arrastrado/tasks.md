## 1. Motor

- [x] 1.1 `juegos/guinote-arrastrado.ts`: reparto de 3 a 5, pinte y carta del que reparte, cambio del pinte, obligaciones con el contrafallo, cantes con la Sota, tute, mano y partida a la meta con desempate
- [x] 1.2 `juegos/guinote.ts`: `modalidad` y `jugadores` en la config, validación y delegación en el arrastrado; tipos en unión
- [x] 1.3 Tests de los escenarios de `specs/juego-guinote` y la suite genérica del contrato con el arrastrado de 3, 4 y 5; los del clásico, sin cambios

## 2. IA

- [x] 2.1 La básica del arrastrado en un módulo propio, sin cambiar el Tute; la básica del arrastrado y el agente del Guiñote según la modalidad
- [x] 2.2 La reconstrucción y el `SIMULABLE` del arrastrado para la difícil; los tres niveles
- [x] 2.3 Tests de la IA (cantes, cambio del pinte, partidas de 3, 4 y 5, contra el azar) y la fuerza de la difícil con 3 en la tabla de niveles (ejecutada sola)

## 3. Cliente

- [x] 3.1 Las opciones de modalidad, jugadores y contrafallo (local y sala en red), con textos en es, en y pt
- [x] 3.2 `MesaGuinoteArrastrado.svelte` con el pinte, los botones de cambio, cante y tute, los avisos, el resumen de mano, y la pantalla de fin
- [x] 3.3 La descripción del menú, la guía con el arrastrado y su ejemplo comprobado con el motor, y el asistido

## 4. Verificación

- [x] 4.1 E2E: una partida del arrastrado de 5 contra la IA, el cambio del pinte con 3, un cante, la guía y la mesa a 360 px
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
