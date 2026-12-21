## 1. Plakoto: reglas (engine)

- [x] 1.1 `juegos/plakoto.ts`:
  - `ConfigPlakoto` (puntos del match 1, 3, 5 o 7), `AccionPlakoto`, `EstadoPlakoto` y `VistaPlakoto`;
  - la validación de `crear`;
  - la posición relativa `RelativaPlakoto` y `girarPlakoto`.
- [x] 1.2 Las jugadas:
  - mover, atrapar y soltar;
  - los puntos bloqueados;
  - sacar fichas, también con atrapadas en casa;
  - `turnosPlakoto` con la regla de los dados y la madre que termina la jugada.
- [x] 1.3 La partida y el match:
  - la tirada de salida y los dados;
  - la victoria simple, la doble y la de la madre;
  - el match, `nuevaPartida`, `resultado`, `finAnticipado` y `vistaDe`, con la última jugada y lo que atrapó o soltó.
- [x] 1.4 Tests:
  - todos los escenarios de `specs/juego-plakoto`;
  - la suite genérica del contrato;
  - propiedades con fast-check: siempre 15 fichas por jugador, como mucho una atrapada por punto, ninguna atrapada se mueve y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Plakoto (engine)

- [x] 2.1 `ia/plakoto-basica.ts`:
  - `valorarPlakoto` y la básica;
  - tests de «Atrapa la madre» y «Atrapa cuando conviene».
- [x] 2.2 La difícil, con simulación y los números medidos para no pasar de 500 ms:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles y a la prueba de fuerza.
- [x] 2.3 Tests de la IA:
  - contra el azar en 200 partidas;
  - partidas entre niveles;
  - el tiempo de la difícil con dobles;
  - difícil contra normal en 200 partidas (`FUERZA=1`).
- [x] 2.4 Añadir el Plakoto a `red.ts`.

## 3. Cliente: Plakoto

- [x] 3.1 `tablero/TableroBackgammon.svelte`: la barra opcional y las props `atrapadas` y `madres`, sin cambiar el Backgammon.
- [x] 3.2 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: nivel, modo asistido y puntos del match;
  - el catálogo en «Tablero», con su miniatura y «Tavli» y «Πλακωτό» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts` y `docs/ficha-play.md`.
- [x] 3.3 `mesas/MesaPlakoto.svelte`:
  - el tablero con las atrapadas y las madres, los dados y el marcador;
  - tirar, mover, deshacer y enviar;
  - el aviso sin jugadas, el resaltado y el aviso de atrapar o soltar del rival;
  - el resumen de cada partida y la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Plakoto?», con sus ejemplos comprobados (atrapar y soltar, y la madre) y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `plakoto.spec.ts`:
  - en la familia «Tablero» y por «Tavli» en la búsqueda;
  - la posición inicial;
  - mover y deshacer;
  - una ficha atrapada que no se puede elegir;
  - el fin de una partida y «Siguiente partida»;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Plakoto, del Backgammon y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato, sin cortar la salida de prettier;
  - `openspec validate --strict`.
