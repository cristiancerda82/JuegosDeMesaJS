## 1. 4 en raya: reglas (engine)

- [x] 1.1 Definir `ConfigCuatroEnRaya`, `EstadoCuatroEnRaya`, `AccionCuatroEnRaya` y `VistaCuatroEnRaya`, con quién empieza (también al azar con la semilla) y la alternancia entre rondas
- [x] 1.2 Implementar soltar una ficha, la línea de cuatro en las cuatro direcciones, las tablas, la ronda siguiente con la terminada guardada, el marcador, `finAnticipado`, `vistaDe` y `resultado`
- [x] 1.3 Tests de todos los escenarios de `specs/juego-cuatro-en-raya` y la suite genérica del contrato; exportar desde `index.ts`

## 2. Búsqueda alfa-beta e IA del 4 en raya (engine)

- [x] 2.1 Implementar `ia/alfa-beta.ts`: la interfaz `Busqueda`, negamax con poda, profundización iterativa, tope de nodos, victorias por profundidad y desempate con el generador
- [x] 2.2 Tests de la búsqueda sobre un juego de juguete (Nim): encuentra la jugada ganadora, respeta el tope de nodos y es reproducible
- [x] 2.3 Implementar `iaCuatroEnRayaBasica` (profundidad 4, valoración por ventanas y centro, orden del centro hacia fuera) y el difícil (profundidad 8 con tope); registrar los tres niveles en `IAS` sin `simulable`
- [x] 2.4 Tests de la IA:
  - gana en el acto y bloquea;
  - empieza por el centro;
  - es reproducible;
  - tiempo (menos de 150 ms en Node);
  - partidas entre todos los niveles;
  - contra el azar;
  - normal contra fácil;
  - difícil contra normal.
- [x] 2.5 Añadir el 4 en raya a `red.ts`

## 3. Base de tablero (client)

- [x] 3.1 Crear `tablero/Ficha.svelte` (dibujada con CSS, con color y estados) y `tablero/Tablero.svelte`:
  - rejilla de botones con nombre accesible;
  - jugables con `data-jugada`;
  - última jugada y ganadoras;
  - *roving tabindex* con flechas, Intro y Espacio;
  - tamaño con `--vw` y `--vh` dentro de las zonas seguras;
  - animación con la velocidad de las jugadas y la animación reducida.
- [x] 3.2 Pruebas del `Tablero` en los E2E (el cliente no tiene entorno DOM para tests de componente): marca solo con turno, jugar tocando cualquier casilla de una columna, teclado y nombres accesibles
- [x] 3.3 Catálogo:
  - `Muestra` (cartas o tablero) y `entradaTablero`;
  - `barajas` vacío;
  - familia `tablero` con su color y su nombre;
  - `MiniaturaTablero` en `TarjetaJuego` y `TarjetaFamilia`;
  - el filtro deja fuera los juegos sin baraja salvo con «Todas»;
  - actualizar `catalogo.test.ts`.
- [x] 3.4 Crear `ayuda/EjemploTablero.svelte` y `ayuda/ejemplos/tablero.ts`, con su test que comprueba cada ejemplo con el motor

## 4. Cliente: 4 en raya

- [x] 4.1 Registrarlo:
  - en `juegos.ts`, `IdJuego` y `partida.ts`;
  - sus opciones (rondas y quién empieza; en red, el asiento 1, el 2 o al azar);
  - el catálogo, en la familia «Tablero»;
  - el consejo del modo asistido, subiendo el número de juegos con IA.
- [x] 4.2 Crear `MesaCuatroEnRaya.svelte`:
  - el tablero de 7 × 6, con la casilla de cualquier fila jugando su columna;
  - los jugadores con su color y el turno;
  - el marcador de rondas;
  - el fin de ronda con la línea resaltada o las tablas, y «Siguiente ronda»;
  - la pantalla de fin.
- [x] 4.3 Textos en español, inglés y portugués: interfaz, opciones, guía «¿Cómo se juega al 4 en raya?» con sus ejemplos de tablero y «Un poco de historia», y asistido; que pase `completitud.test.ts`
- [x] 4.4 Subir el número de juegos en `docs/ficha-play.md` (es, en y pt)

## 5. Verificación

- [x] 5.1 E2E:
  - la familia «Tablero» y el filtro por baraja;
  - soltar una ficha y ver la respuesta de la IA;
  - ganar una ronda con la línea resaltada y la siguiente ronda;
  - una partida completa a 3;
  - jugar con el teclado;
  - el asistido resalta la columna sugerida;
  - retomar la partida;
  - 360 × 640 de pie y de lado;
  - la guía con sus ejemplos;
  - la sala en red con dos jugadores.
- [x] 5.2 Ejecutar todos los tests (motor, servidor, cliente y E2E), la comprobación de tipos, svelte-check, el lint, el formato y `openspec validate --strict`
