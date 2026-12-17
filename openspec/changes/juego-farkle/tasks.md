## 1. Farkle: reglas (engine)

- [x] 1.1 `juegos/farkle.ts`:
  - `ConfigFarkle` (jugadores de 2 a 6, meta 5.000 o 10.000, quedarse con los puntos), `AccionFarkle`, `EstadoFarkle` y `VistaFarkle`;
  - `puntosFarkle` y `dadosQuePuntuan`;
  - la validación de `crear`.
- [x] 1.2 El turno:
  - tirar, seguir y plantarse apartando dados, y los seis dados de nuevo;
  - el farkle, los farkles seguidos y la penalización de 1.000;
  - la entrada de 500;
  - el bote con la opción;
  - `resultado` al llegar a la meta, `finAnticipado` y `vistaDe`.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-farkle`, con y sin la opción;
  - la suite genérica del contrato;
  - propiedades con fast-check: todo lo apartable puntúa, ningún marcador baja de 0 y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA del Farkle (engine)

- [x] 2.1 `ia/farkle-basica.ts`: qué apartar y cuándo plantarse; tests de «Aparta todo lo que puntúa» y «Se planta con pocos dados».
- [x] 2.2 `ia/reconstruir/farkle.ts` con `SIMULABLE_FARKLE` y sus candidatas:
  - registrar los tres niveles en `IAS`;
  - añadirlo a la tabla de niveles (a 2 y a 6 con la opción, a 5.000) y a las pruebas de reconstrucción.
- [x] 2.3 Tests de la IA:
  - contra el azar a 2;
  - partidas entre niveles;
  - «Se planta si gana la partida» de la difícil;
  - difícil contra normal (`FUERZA=1`).
- [x] 2.4 Añadir el Farkle a `red.ts`.

## 3. Cliente: Farkle

- [x] 3.1 Registrarlo:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: jugadores, meta y quedarse con los puntos;
  - el catálogo en «Dados», con su miniatura y «Diez mil» y «Zilch» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts` y `docs/ficha-play.md`.
- [x] 3.2 `mesas/MesaFarkle.svelte`:
  - los dados de la tirada, tocar para elegir, los apartados del turno;
  - los puntos del turno y de lo elegido;
  - «Tirar N dados» y «Plantarse», activos solo con una elección legal;
  - el marcador con «sin entrar» y los farkles seguidos;
  - los avisos de farkle, penalización y bote, y la pantalla de fin.
- [x] 3.3 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega al Farkle?», con sus ejemplos comprobados (la puntuación y un turno con farkle) y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `farkle.spec.ts`:
  - en la familia «Dados»;
  - apartar y tirar;
  - una elección que no puntúa desactiva los botones;
  - plantarse y apuntar;
  - la entrada de 500;
  - el aviso de farkle;
  - retomar;
  - 360 × 640 a 6 jugadores;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E del Farkle, del Dudo, del Póquer de dados, de la Generala y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato, sin cortar la salida de prettier;
  - `openspec validate --strict`.
