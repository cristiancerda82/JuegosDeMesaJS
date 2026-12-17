## 1. Póquer de dados: reglas (engine)

- [x] 1.1 `juegos/poquer-dados.ts`:
  - `ConfigPoquerDados` (jugadores de 2 a 6, rondas 2, 3 o 5, ases comodín), `AccionPoquerDados`, `EstadoPoquerDados` y `VistaPoquerDados`;
  - `valorJugadaPoquer` y `compararJugadasPoquer`, con los ases comodín;
  - la validación de `crear`.
- [x] 1.2 La ronda:
  - tirar guardando dados (también los guardados antes) y plantarse;
  - el límite de tiradas que pone quien abre y el fin del turno al llegar a él;
  - el cierre de la vuelta, los desempates de una tirada, la ronda ganada, quien abre la siguiente y `resultadosRondas`;
  - `terminada`, `resultado`, `finAnticipado` y `vistaDe`.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-poquer-dados`, con y sin comodín;
  - la suite genérica del contrato;
  - propiedades con fast-check: `compararJugadasPoquer` es un orden total, el comodín nunca empeora la jugada y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Póquer de dados (engine)

- [x] 2.1 `ia/poquer-dados-basica.ts`: qué guardar y cuándo plantarse; tests de «Guarda el trío» y «Se planta si ya gana».
- [x] 2.2 `ia/reconstruir/poquer-dados.ts` con `SIMULABLE_POQUER_DADOS`:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles (a 2 y a 6, con y sin comodín) y a las pruebas de reconstrucción.
- [x] 2.3 Tests de la IA:
  - contra el azar a 2;
  - partidas entre niveles;
  - «Se planta si ya gana seguro» de la difícil;
  - difícil contra normal (`FUERZA=1`).
- [x] 2.4 Añadir el Póquer de dados a `red.ts`.

## 3. Cliente: Póquer de dados

- [x] 3.1 `tablero/Dado.svelte` con `figuras`, y la miniatura de dados con figuras, sin cambiar cómo se ve la Generala.
- [x] 3.2 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: jugadores, rondas y ases comodín;
  - el catálogo en «Dados», con su miniatura y «Dados de póquer» y «Poker dice» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts`, `e2e/menu.spec.ts` y `docs/ficha-play.md`.
- [x] 3.3 `mesas/MesaPoquerDados.svelte`:
  - los dados con figuras, tocar para guardar, tirar y plantarse;
  - las tiradas que quedan, quién abre y la jugada que forman los dados;
  - la jugada de cada uno en la ronda con la mejor marcada, las rondas ganadas y los avisos;
  - el aviso del desempate;
  - el resumen de la ronda, sin dejar jugar la siguiente hasta cerrarlo, y la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Póquer de dados?», con sus ejemplos comprobados (las jugadas y los desempates) y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `poquer-dados.spec.ts`:
  - en la familia «Dados»;
  - guardar y tirar;
  - plantarse y el límite de tiradas de los demás;
  - una ronda completa con su resumen;
  - un desempate;
  - retomar;
  - 360 × 640 a 6 jugadores;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Póquer de dados, de la Generala y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
