## 1. Garrafina: reglas (engine)

- [x] 1.1 `juegos/garrafina.ts`:
  - `ConfigGarrafina`, `AccionGarrafina`, `EstadoGarrafina` y `VistaGarrafina`;
  - el reparto, el montón a 3 y la validación de `crear`;
  - la salida: el 6-6 (o el doble más alto a 3) en la primera mano, la que rota y salta a quien no tiene dobles, y el nuevo reparto si a 3 nadie tiene un doble.
- [x] 1.2 La mano:
  - poner en el propio brazo (obligatorio) o en el brazo libre del vecino de la izquierda (voluntario);
  - pasar, que deja el brazo libre para siempre, con `noTiene`;
  - el trueque: tras salir (`fase: 'cambiar'`) y en el primer turno de cada uno, uno por mano;
  - el fin por dominó o con la cruz cerrada, el ganador, los puntos (dobles si quien cambió no gana) y la mano siguiente;
  - `terminada`, `resultado`, `finAnticipado` y `vistaDe`, con el montón visible para quien cambió.
- [x] 1.3 Tests:
  - todos los escenarios de `specs/juego-garrafina`, a 3 y a 4, con y sin el trueque;
  - la suite genérica del contrato;
  - propiedades con fast-check: las fichas se conservan y las partidas aleatorias terminan;
  - exportarlo desde `index.ts`.

## 2. IA de la Garrafina (engine)

- [x] 2.1 `ia/garrafina-basica.ts` con sus pesos, la salida y el trueque; tests de «Suelta la pesada» y «Cambia si no puede empezar su brazo».
- [x] 2.2 `ia/reconstruir/garrafina.ts` y `SIMULABLE_GARRAFINA`:
  - registrar los tres niveles en `IAS`;
  - añadirla a la tabla de niveles (a 3 y a 4) y a las pruebas de reconstrucción.
- [x] 2.3 Tests de la IA:
  - contra el azar a 3;
  - partidas entre niveles a 3 (con y sin el trueque) y a 4;
  - la reconstrucción respeta los pases y el montón conocido, y da la misma vista;
  - normal contra fácil y difícil contra normal (`FUERZA=1`).
- [x] 2.4 Añadir la Garrafina a `red.ts`.

## 3. Cliente: Garrafina

- [x] 3.1 La fila de fichas de `MesaTrenMexicano.svelte` a `tablero/FilaFichas.svelte`, sin cambiar cómo se ve el Tren mexicano.
- [x] 3.2 Registrarla:
  - `IdJuego`, `juegos.ts`, `partida.ts`, `PantallaPartida.svelte` y `Fin.svelte`;
  - sus opciones: jugadores 3 o 4, el trueque solo con 3 y los puntos;
  - el catálogo en «Tablero», con su miniatura en cruz y «Dominó en cruz» en la búsqueda;
  - el consejo del modo asistido y su regla en `temas.ts`;
  - los números de juegos en `contexto.test.ts`, `catalogo.test.ts`, `e2e/menu.spec.ts` y `docs/ficha-play.md`.
- [x] 3.3 `mesas/MesaGarrafina.svelte`:
  - el doble central;
  - una fila por brazo con sus últimas fichas, el extremo y si está libre, con el del vecino marcado;
  - la mano con las fichas jugables y los botones de cada brazo posible;
  - pasar, cambiar y quedarse;
  - los rivales, el montón, el marcador y los avisos;
  - el resumen de la mano, sin dejar jugar la siguiente hasta cerrarlo, y la pantalla de fin.
- [x] 3.4 Textos en español, inglés y portugués:
  - interfaz y opciones;
  - la guía «¿Cómo se juega a la Garrafina?», con sus ejemplos comprobados y «Un poco de historia»;
  - el modo asistido.

## 4. Verificación

- [x] 4.1 E2E `garrafina.spec.ts`:
  - en la familia «Tablero»;
  - salir con el 6-6;
  - elegir entre el propio brazo y el del vecino;
  - pasar, que deja el brazo libre;
  - el trueque a 3, y que no aparece a 4;
  - una mano completa con su resumen;
  - retomar;
  - 360 × 640;
  - la guía;
  - la sala en red.
- [x] 4.2 Ejecutar:
  - todos los tests (motor, servidor y cliente);
  - los E2E de la Garrafina, del Tren mexicano y del menú;
  - la comprobación de tipos, svelte-check, el lint y el formato;
  - `openspec validate --strict`.
