## 1. Dudo: reglas (engine)

- [x] 1.1 `juegos/dudo.ts`:
  - `ConfigDudo` (jugadores de 2 a 6, calzar), `AccionDudo`, `EstadoDudo` y `VistaDudo`;
  - `apuestaLegalDudo` y `contarDudo`, con los ases comodín y el palafico;
  - la validación de `crear`.
- [x] 1.2 La ronda:
  - la tirada de todos al empezar cada ronda;
  - apostar, dudar y calzar (con la opción);
  - el dado perdido o recuperado, la eliminación y quién abre la siguiente;
  - la ronda palafico la primera vez que alguien se queda con un dado;
  - `resultadosRondas`, `terminada`, `resultado` con la clasificación por orden de eliminación, `finAnticipado` y `vistaDe` sin los dados ajenos.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-dudo`, con y sin calzar;
  - la suite genérica del contrato;
  - propiedades con fast-check: ninguna vista lleva los dados ajenos de la ronda en curso, `apuestaLegalDudo` nunca deja bajar, el total de dados nunca sube de 5 por jugador y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Dudo (engine)

- [x] 2.1 `ia/dudo-basica.ts` con la básica: la estimación, dudar, abrir y subir; tests de «Duda de una apuesta exagerada» y «Sube con su mejor número».
- [x] 2.2 La difícil en el mismo fichero:
  - la probabilidad con la inferencia de lo apostado;
  - dudar, calzar y subir;
  - el test de «Duda de lo imposible».
- [x] 2.3 Registrar los tres niveles en `IAS` como el Mentiroso y añadirlo a la tabla de niveles (a 2 y a 6, con y sin calzar). Tests:
  - contra el azar a 2;
  - partidas entre niveles;
  - difícil contra normal (`FUERZA=1`).
- [x] 2.4 Añadir el Dudo a `red.ts`.

## 3. Cliente: Dudo

- [x] 3.1 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: jugadores y calzar;
  - el catálogo en «Dados», con su miniatura y «Dados mentirosos» y «Liar's dice» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts`, `e2e/menu.spec.ts` y `docs/ficha-play.md`.
- [x] 3.2 `mesas/MesaDudo.svelte`:
  - los dados propios y el cubilete de cada rival con sus dados y los eliminados;
  - la apuesta en curso, las de la ronda, el total de dados y el aviso del palafico;
  - el selector de cantidad y número con solo apuestas legales, y los botones de apostar, dudar y calzar;
  - el resumen de la ronda con los dados descubiertos y los que cuentan marcados, sin dejar jugar la siguiente hasta cerrarlo, y la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Dudo?», con sus ejemplos comprobados (las subidas, el paso a ases y desde ellos, dudar, calzar y el palafico) y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `dudo.spec.ts`:
  - en la familia «Dados»;
  - apostar con el selector, que no deja apuestas ilegales;
  - dudar y el resumen de la ronda;
  - calzar con la opción;
  - el aviso del palafico;
  - retomar;
  - 360 × 640 a 6 jugadores;
  - la guía;
  - la sala en red, sin ver los dados del rival.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Dudo, del Póquer de dados, de la Generala y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
