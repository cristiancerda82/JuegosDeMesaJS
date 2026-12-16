## 1. Tren mexicano: reglas (engine)

- [x] 1.1 `juegos/tren-mexicano.ts`:
  - `ConfigTrenMexicano`, `AccionTrenMexicano`, `EstadoTrenMexicano` y `VistaTrenMexicano`;
  - el reparto por jugadores, la estación de cada mano y la salida que rota;
  - `generarFichas` exportada desde `domino.ts`, hasta el 12.
- [x] 1.2 La mano:
  - poner en el propio tren, en el mexicano o en un tren ajeno abierto;
  - los dobles por cubrir, con `repetir` y `dobleAbierto`;
  - robar una y pasar, abriendo el tren, con `noTiene`;
  - cerrar el tren al poner en él;
  - el fin por dominó o por pases seguidos con el pozo vacío;
  - los puntos de cada uno, la mano siguiente, `terminada`, `resultado`, `finAnticipado` y `vistaDe`;
  - la validación de `crear`.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-tren-mexicano`, a 2, 4 y 8 jugadores;
  - la suite genérica del contrato;
  - propiedades con fast-check: las fichas se conservan y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Tren mexicano (engine)

- [x] 2.1 `ia/tren-mexicano-basica.ts` con sus pesos; tests de «Suelta la pesada» y «Cierra su tren abierto».
- [x] 2.2 `ia/reconstruir/tren-mexicano.ts` y `SIMULABLE_TREN_MEXICANO`:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles (corta a 2 y a 4) y a las pruebas de reconstrucción.
- [x] 2.3 Tests de la IA:
  - contra el azar a 2;
  - partidas entre niveles de 2 a 8;
  - la reconstrucción respeta los pases y da la misma vista;
  - la difícil decide en menos de 500 ms a 8;
  - normal contra fácil y difícil contra normal (`FUERZA=1`).
- [x] 2.4 Añadir el Tren mexicano a `red.ts`.

## 3. Cliente: Tren mexicano

- [x] 3.1 `tablero/puntos.ts` con el 10, el 11 y el 12 en una rejilla de 3 × 4, y su test.
- [x] 3.2 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: jugadores de 2 a 8 y la partida de 13 o 7 manos;
  - el catálogo en «Tablero», con su miniatura y «Mexican Train» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts`, `e2e/menu.spec.ts` y `docs/ficha-play.md`.
- [x] 3.3 `mesas/MesaTrenMexicano.svelte`:
  - la estación;
  - una fila por tren con sus últimas fichas, el número de fichas, el extremo y si está abierto;
  - el doble por cubrir;
  - la mano con las fichas jugables y los botones de cada tren posible;
  - robar y pasar;
  - los rivales, el pozo, el marcador y los avisos;
  - el resumen de la mano, sin dejar jugar la siguiente hasta cerrarlo, y la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Tren mexicano?», con sus ejemplos comprobados y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `tren-mexicano.spec.ts`:
  - en la familia «Tablero»;
  - poner en el propio tren;
  - elegir entre el propio tren y el mexicano;
  - un doble por cubrir;
  - robar y pasar, que abre el tren;
  - una mano completa con su resumen;
  - retomar;
  - 8 jugadores en 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Tren mexicano, del Matador, del Dominó y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
