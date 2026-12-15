## 1. Motor

- [x] 1.1 `reglas` y `jugadores` en la config (normalizados, error con 4 y las reglas de Núñez), la baraja y el reparto con 4
- [x] 1.2 `perdedoresCabron`, los motivos y las bazas en el resultado de la mano, las dos parejas en una baza y el fin con desempate
- [x] 1.3 Tests de los escenarios de `specs/juego-tute-gana-pierde` y la suite genérica del contrato con el cabrón de 3 y de 4

## 2. IA

- [x] 2.1 La IA básica con las reglas del cabrón (asegurar una baza, no pasar de 100, umbral con 4); la reconstrucción y la valoración con las reglas y los jugadores de la partida
- [x] 2.2 Tests de la IA, partidas entre IAs y contra el azar con el cabrón de 3 y de 4, y la fuerza del difícil con el cabrón de 4 (ejecutada sola)

## 3. Cliente

- [x] 3.1 Las opciones de reglas y jugadores (local y sala en red), con textos en es, en y pt
- [x] 3.2 La mesa con 4, el resumen con las bazas y los motivos, y la descripción del menú con «Tute cabrón»
- [x] 3.3 La guía con la variante del cabrón y su ejemplo comprobado con el motor

## 4. Verificación

- [x] 4.1 E2E: una partida del cabrón de 4, el motivo en el resumen, la búsqueda de «cabrón» y las opciones a 360 px
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
