## 1. Cerdo: reglas (engine)

- [x] 1.1 `juegos/cerdo.ts`:
  - `ConfigCerdo` (jugadores de 2 a 6, meta 50 o 100, uno o dos dados), `AccionCerdo`, `EstadoCerdo` y `VistaCerdo`;
  - la validación de `crear`.
- [x] 1.2 El turno:
  - tirar y plantarse;
  - el 1, y con dos dados un 1 y los dos unos;
  - la llegada a la meta, la última ronda y el desempate por llegada;
  - `resultado`, `finAnticipado` y `vistaDe`.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-cerdo`, con uno y con dos dados;
  - la suite genérica del contrato;
  - propiedades con fast-check: ningún marcador baja de 0, plantarse solo tras tirar y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Cerdo (engine)

- [x] 2.1 `ia/cerdo-basica.ts`: los umbrales de 20 y 15, la meta y la última ronda; tests de los escenarios de `specs/ia-jugadores`.
- [x] 2.2 `ia/cerdo-dificil.ts`, con la estrategia del ritmo y sus umbrales medidos:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles (a 2 y a 6 con dos dados, a 50), fuera de la prueba de fuerza de 200.
- [x] 2.3 Tests de la IA:
  - contra el azar a 2;
  - partidas entre niveles;
  - «Cierra la carrera» y «Se planta si llega a la meta» de la difícil;
  - difícil contra normal en 1.000 partidas (`FUERZA=1`).
- [x] 2.4 Añadir el Cerdo a `red.ts`.

## 3. Cliente: Cerdo

- [x] 3.1 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: jugadores, meta y dos dados;
  - el catálogo en «Dados», con su miniatura y «Pig», «Chancho» y «Porco» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts` y `docs/ficha-play.md`.
- [x] 3.2 `mesas/MesaCerdo.svelte`:
  - los dados de la última tirada y los puntos del turno;
  - «Tirar» y «Plantarse (+P)», este activo solo tras tirar;
  - el marcador con quién ha llegado;
  - los avisos del 1, de los dos unos y de la última ronda, y la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Cerdo?», con sus ejemplos comprobados (un turno con un 1 y el final con la última ronda) y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `cerdo.spec.ts`:
  - en la familia «Dados»;
  - tirar y plantarse;
  - plantarse desactivado antes de tirar;
  - el aviso del 1;
  - dos dados;
  - la última ronda y el fin;
  - retomar;
  - 360 × 640 a 6 con dos dados;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Cerdo, del Farkle, del Dudo, del Póquer de dados, de la Generala y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato, sin cortar la salida de prettier;
  - `openspec validate --strict`.
