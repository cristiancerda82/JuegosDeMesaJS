## 1. Motor

- [x] 1.1 `juegos/mus.ts`: la opción `jugadores` (2, 3 o 4, por defecto 4) con su validación, `bandoDe` y `bandos`, y las piedras, los juegos y el conteo por bando
- [x] 1.2 Los envites sin parejas: contestan todos los que siguen en el lance, `retirados` y `quisieron`, las subidas abiertas a todos, el cierre querido o no querido y el órdago entre los que lo quisieron; en parejas, el camino de siempre
- [x] 1.3 El resultado, el fin anticipado y la vista por bandos, con los retirados
- [x] 1.4 Tests de los escenarios de `specs/juego-mus` con 2 y 3, y la suite genérica del contrato con 2 y 3; los tests del Mus de 4, sin cambios

## 2. IA

- [x] 2.1 La básica pide más fuerza por cada rival de más que sigue en el lance, sin cambiar las parejas; `SIMULABLE_MUS` con los bandos
- [x] 2.2 Tests de la IA (más prudencia con dos rivales, partidas de 2 y 3, la normal gana a la fácil) y las entradas del Mus de 2 y de 3 en la tabla de niveles

## 3. Cliente

- [x] 3.1 Las opciones de jugadores (local y sala en red), con textos en es, en y pt
- [x] 3.2 `MesaMus.svelte` con 1 o 2 rivales, el marcador por jugador, los lances con nombres y la marca de retirado; `ConteoMus.svelte` con una columna por bando; la clasificación en la pantalla de fin
- [x] 3.3 La descripción del menú, la guía con el Mus de 2 o de 3 y su ejemplo comprobado con el motor, la búsqueda y el asistido

## 4. Verificación

- [x] 4.1 E2E: una partida de Mus de 3 contra la IA hasta el final, el conteo con tres columnas, la guía, la mesa a 360 px, y el Mus de 4 de siempre
- [x] 4.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, el lint, el formato y `openspec validate --strict`
