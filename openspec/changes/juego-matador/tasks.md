## 1. Matador: reglas (engine)

- [x] 1.1 `juegos/matador.ts`:
  - `ConfigMatador`, `AccionMatador`, `EstadoMatador` y `VistaMatador`;
  - `esMatadora` y la suma objetivo;
  - el reparto con pozo y la salida, con `primeraSalida` exportada desde `domino.ts`;
  - `cruzada` en `EnLinea`.
- [x] 1.2 La mano:
  - poner sumando el objetivo y las matadoras con su número abierto;
  - robar, aunque se pueda poner, mientras queden más de 2;
  - pasar, con `noTiene` y `sinMatadoras`;
  - dominó, cierre por diferencias, la mano siguiente, `terminada`, `resultado`, `finAnticipado` y `vistaDe`;
  - validación de `crear`.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-matador`, con doble 6 y con doble 9;
  - la suite genérica del contrato;
  - propiedades con fast-check: las fichas se conservan y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Matador (engine)

- [x] 2.1 `ia/matador-basica.ts` con sus pesos; tests de «Guarda la matadora» y «Cierra con un blanco»
- [x] 2.2 `ia/reconstruir/matador.ts` y `SIMULABLE_MATADOR`:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles (a 2, y a 3 con doble 9) y a las pruebas de reconstrucción.
- [x] 2.3 Tests de la IA:
  - contra el azar a 2, con doble 6 y con doble 9;
  - partidas entre niveles con todas las opciones;
  - la reconstrucción respeta los pases y da la misma vista;
  - normal contra fácil y difícil contra normal (`FUERZA=1`).
- [x] 2.4 Añadir el Matador a `red.ts`

## 3. Cliente: Matador

- [x] 3.1 `tablero/LineaDomino.svelte`, sacada de `MesaDomino.svelte`, con las fichas atravesadas; el Dominó se ve igual que antes
- [x] 3.2 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones (fichas, jugadores y puntos, con los valores por defecto al cambiar de fichas);
  - el catálogo en «Tablero», con su miniatura y «Todo sietes» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts` y `docs/ficha-play.md`.
- [x] 3.3 `mesas/MesaMatador.svelte`:
  - la línea;
  - la mano con las fichas jugables;
  - los botones de cada forma de poner (extremo y número abierto);
  - robar y pasar;
  - los rivales, el pozo, el marcador y los avisos;
  - el resumen de la mano y la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Matador?», con sus ejemplos comprobados y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `matador.spec.ts`:
  - en la familia «Tablero»;
  - poner una ficha que suma 7;
  - una matadora con su número abierto;
  - robar pudiendo poner;
  - una mano completa con su resumen;
  - retomar;
  - doble 9 a 6;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Matador, del Dominó y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
