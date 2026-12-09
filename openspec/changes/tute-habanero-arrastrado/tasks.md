## 1. Motor

- [x] 1.1 `modalidad` en `ConfigTute` (normalizada a `'clasico'`, error con habanero y 3 o 4 jugadores) y en la config por defecto
- [x] 1.2 Habanero: triunfo a triunfo con baceta, sin tute y el capote (`capote` en estado y vista, `cantarCapote`, cierre al fallar o al hacerlo, `capote` en `ResultadoManoTute`)
- [x] 1.3 Tute de 3: el cambio del pinte en la primera baza y las cuarenta antes que las veinte
- [x] 1.4 Tests de los escenarios de `specs/juego-tute` y la suite genérica del contrato con el habanero

## 2. IA

- [x] 2.1 `cartaDeCapote` (búsqueda exacta con las obligaciones) y su uso en la IA básica y en el filtro de la difícil; romper el capote del rival
- [x] 2.2 El cambio del pinte de la IA básica; la reconstrucción con `capote`
- [x] 2.3 Tests de la IA: capote seguro y dudoso, romper el capote, partidas entre IAs y contra el azar con el habanero y con 3, y la fuerza del difícil en el habanero

## 3. Cliente

- [x] 3.1 Las opciones: modalidad con 2, «Tute arrastrado» y el cambio del pinte con 3, el sobrefallo como contrafallo (local y sala en red), con textos en es, en y pt
- [x] 3.2 La mesa: el botón y el aviso del capote, el botón de cambiar el pinte; el resumen con el capote; el asistente
- [x] 3.3 La guía del Tute con el habanero y el arrastrado, y el ejemplo de capote comprobado con el motor

## 4. Verificación

- [x] 4.1 E2E: un habanero hasta cantar capote, el cambio del pinte con 3 y las opciones a 360 px
- [ ] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
