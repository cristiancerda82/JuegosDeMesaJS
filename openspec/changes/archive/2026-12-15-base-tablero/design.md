## Context

- **El motor** ya es genérico. `Juego<Config, Estado, Accion, Vista>` no sabe nada de cartas, y el azar con semilla (`baraja/azar.ts`) sirve igual para sortear quién empieza o, más adelante, para tirar dados. El servidor de salas tampoco: basta con añadir el juego a `red.ts` (`JUEGOS_EN_RED`).
- **La IA por niveles** (`ia/ias.ts`) ya admite juegos sin `simulable`: el Burro declara a mano `facil`, `normal` y `dificil`. La simulación del nivel difícil (`porSimulacion`) reparte al azar las cartas ocultas; en un tablero no hay nada oculto, así que no aporta nada.
- **El cliente** sí está hecho para naipes:
  - `menu/catalogo.ts` exige `barajas` y tres `IdCarta` para el abanico;
  - `TarjetaJuego` y `TarjetaFamilia` pintan `Carta`;
  - el filtro por baraja supone que todo juego tiene alguna;
  - los ejemplos de la guía (`ayuda/Ejemplo*.svelte`) son de cartas.
- **Lo que se aprovecha sin cambios:**
  - cada juego tiene su `Mesa*.svelte`;
  - el modo asistido resalta cualquier elemento con `data-jugada`;
  - la velocidad de las jugadas y `prefers-reduced-motion` ya están en `estilos.css`;
  - las zonas seguras (`--zona-*`) y las variables del móvil (`--vw`, `--vh`).
- **La garantía de tiempo de la IA** (`ia-jugadores`) es de 500 ms por decisión, en el móvil incluido.

## Goals / Non-Goals

**Goals:**
- Que añadir un juego de tablero sea como añadir uno de cartas: motor, IA básica, mesa, catálogo, guía y textos, sin tocar el menú ni la IA común.
- Una búsqueda alfa-beta reutilizable por el Othello, el Molino, las Damas y el Ajedrez, sabiendo que cada uno pondrá su propia valoración y su generador de jugadas.
- El 4 en raya completo: local, en red, con guía y asistido.

**Non-Goals:**
- Dados, expectiminimax y fichas ocultas (Dominó); llegarán con sus juegos.
- Arrastrar fichas.
- Un Web Worker.
- Tableros que no sean rejillas (el del Molino o el del Backgammon). El `Tablero` de este change es una rejilla; los otros tendrán su propio componente cuando toque, reutilizando `Ficha`.

## Decisions

### 1. El catálogo admite una «muestra» que no son cartas

`EntradaCatalogo` cambia `cartas` por `muestra`:

```ts
type Muestra =
  | { tipo: 'cartas'; cartas: readonly [IdCarta, IdCarta, IdCarta] }
  | { tipo: 'tablero'; juego: IdJuegoTablero };
```

- `barajas` puede ser `[]`.
- `entrada(...)` sigue igual para los juegos de cartas, que construye `{ tipo: 'cartas' }`, así que las 96 entradas actuales no cambian. Una función nueva, `entradaTablero(familia, desc, juego)`, crea las de tablero.
- `TarjetaJuego` y `TarjetaFamilia` eligen entre el abanico de `Carta` y una `MiniaturaTablero`: un SVG pequeño con una posición fija y bonita de cada juego.
- **Filtro:** con «Española» o «Francesa», un juego pasa si su lista de barajas incluye la elegida. Con la lista vacía no pasa nunca, así que los juegos sin baraja solo salen con «Todas», sin ningún caso especial.
- **Alternativa descartada:** un cuarto valor «Tablero» en el filtro. Mezcla dos ejes (baraja y tipo de juego), y la familia ya cumple esa función.

### 2. La familia «Tablero», con su color

`IdFamilia` gana `'tablero'`, con su color de acento en `TarjetaFamilia` y su nombre en los tres idiomas. Va **la última**, detrás de «Envite y apuestas», para no mover lo que los jugadores ya conocen. Cuando lleguen los dados, se decidirá si van en una familia «Dados» o en «Tablero».

### 3. `Tablero.svelte`: una rejilla genérica y sin reglas

Es un componente sin conocimiento del juego. Recibe:

- `filas` y `columnas`;
- `casillas`: lo que hay en cada una, como lista de `{ fila, columna, ficha?: { color, estado } }`;
- `jugables`: un conjunto de claves de casilla, más un `accionDe(casilla)` que devuelve la acción del motor, para ponerla en `data-jugada` y que el asistido la encuentre;
- `jugar(accion)`;
- `ultima` y `ganadoras`;
- `orientacion`, opcional, para que el Ajedrez pueda girar el tablero más adelante.

Cómo se pinta y se usa:

- **Rejilla:** se pinta con CSS grid. Cada casilla es un `<button>` (accesible y con foco), y las fichas son `Ficha.svelte`, un disco dibujado con degradados de CSS (sin imágenes ni identificadores de SVG que repetir en cada casilla).
- **Tamaño:** el lado de la casilla se calcula con `min()` sobre `--vw` y `--vh` y el espacio que dejan los marcadores, igual que las mesas de cartas en el móvil. Así cabe en 360 × 640 px, de pie y de lado.
- **Teclado:**
  - las flechas mueven el foco con *roving tabindex*, así que solo una casilla está en el orden de tabulación;
  - Intro o Espacio juegan;
  - en el 4 en raya, cualquier casilla de una columna jugable cuenta como jugable de esa columna.
- **Animación:** la ficha nueva entra con una transición de `transform` desde fuera del tablero, por arriba en el 4 en raya. Su duración sale de la velocidad de las jugadas, y con `prefers-reduced-motion` es 0.
- **Alternativa descartada:** un `<canvas>`. Hay que dibujar a mano la accesibilidad, el foco y el resaltado del asistido, y el DOM con SVG ya rinde bien con 64 casillas.

### 4. `alfaBeta()` genérico en el motor

`ia/alfa-beta.ts` expone esta búsqueda:

```ts
interface Busqueda<E, A> {
  jugadas(estado: E): readonly A[];   // ordenadas: mejor primero ayuda a podar
  aplicar(estado: E, jugada: A): E;
  terminal(estado: E): number | null; // valor exacto para quien juega, o null
  valorar(estado: E): number;         // heurística para quien juega (negamax)
}
function mejorJugada<E, A>(b: Busqueda<E, A>, estado: E, opciones: {
  profundidad: number; maxNodos: number; desempate: Generador;
}): A;
```

- **Algoritmo:** es negamax con poda alfa-beta y profundización iterativa: busca a profundidad 1, 2, 3… hasta la pedida o hasta agotar `maxNodos`, y devuelve la mejor jugada de la última profundidad terminada. El tope es de **nodos**, no de tiempo, para que la decisión sea reproducible con la misma semilla: el reloj variaría según el dispositivo y rompería la garantía de `ia-jugadores`.
- **Victorias:** una victoria vale `GANAR − profundidad`, así que prefiere ganar antes y perder más tarde.
- **Desempate:** entre jugadas con el mismo valor decide el generador del agente, para que las partidas contra la IA no sean siempre iguales.
- **Estado:** cada juego da a la búsqueda su propia posición. El 4 en raya usa arrays tipados (`Int8Array` de casillas y alturas) que se copian en cada jugada y comprueba la línea solo alrededor de la ficha nueva: con el estado del motor la difícil tardaba unos 90 ms por decisión, y así tarda unos 25.
- **Raíz:** las jugadas de la raíz se buscan con la ventana abierta desde «la mejor hasta ahora menos uno». Como los valores son enteros, las que empatan con la mejor salen exactas para el desempate y las demás se podan.
- **Alternativa descartada:** MCTS. Necesita muchas partidas aleatorias para ser fuerte en los juegos tácticos, y con alfa-beta es más fácil garantizar el tiempo y la reproducibilidad.

### 5. Los niveles del 4 en raya

En `IAS`, el 4 en raya declara sus niveles a mano, como el Burro:

| Nivel | Cómo decide |
|---|---|
| Normal (`iaCuatroEnRayaBasica`) | `mejorJugada` a profundidad 4 |
| Difícil | Profundidad 8 con tope de nodos |
| Fácil | `conErrores(normal, ERRORES_FACIL)` |

Los tres comparten la valoración:

- por cada ventana de 4 casillas en línea, +1, +5 o +50 según tenga 1, 2 o 3 fichas propias y ninguna del rival, y lo mismo en negativo para el rival;
- +3 por cada ficha propia en la columna central.

Las jugadas se ordenan del centro hacia fuera (3, 2, 4, 1, 5, 0, 6), lo que mejora mucho la poda.

Sin `simulable`, el 4 en raya no entra en la tabla de reconstrucciones de los tests; la delta de `niveles-ia` lo deja fuera de esa exigencia.

### 6. Reglas del 4 en raya en el motor

```ts
interface ConfigCuatroEnRaya { rondasParaGanar: 1 | 3 | 5; empieza: 0 | 1 | 'azar'; }
interface AccionCuatroEnRaya { tipo: 'soltar'; columna: number }
```

- **Tablero:** el estado guarda `tablero: (0 | 1 | null)[]` de 42 casillas, indexado `fila * 7 + columna` con la fila 0 abajo. Además lleva el turno, la última casilla, el marcador, quién empezó la ronda y las rondas terminadas.
- **Entre rondas:** como en los juegos de cartas con resumen de mano, el motor empieza solo la ronda siguiente y guarda la terminada en `rondas` (tablero final, ganador, línea y marcador). La mesa detecta la ronda nueva, se pausa (`sesion.pausar()`) y enseña el tablero final con la línea resaltada hasta que el jugador pulsa «Siguiente ronda». Así no hace falta una acción que en red tendrían que dar los dos.
- **«Empieza: azar»:** se resuelve en `crear` con la semilla.
- **`finAnticipado`:** da el marcador de las rondas terminadas; a una sola ronda devuelve `null`.
- **Vista:** como no hay nada oculto, `vistaDe` devuelve lo mismo a todos los asientos y al espectador, salvo el `asiento` de quien mira.

### 7. Opciones y textos

- **Opciones:** se reutiliza `Eleccion.svelte` para las rondas y para quién empieza, con los valores «Yo», «La IA» y «Al azar». En red, «Yo» y «La IA» pasan a «El asiento 1» y «El asiento 2», porque en la sala de espera cada uno puede cambiar de asiento.
- **Textos:** todos van a los diccionarios en los tres idiomas:
  - la interfaz;
  - la guía, con sus ejemplos de tablero y «Un poco de historia», prudente: el juego se popularizó en los años setenta y hay versiones anteriores de alinear fichas;
  - el consejo del asistido: juega por el centro, crea dos amenazas a la vez y fíjate en qué casilla queda debajo de la que necesita el rival.

### 8. Ejemplos de tablero en la guía

- **`EjemploTablero.svelte`:** reutiliza `Tablero` en modo miniatura y solo lectura.
- **Datos:** los ejemplos van en `ayuda/ejemplos/tablero.ts` con una posición (la lista de columnas jugadas), la jugada marcada y lo que se espera: «gana», «bloquea» o «crea dos amenazas».
- **Test:** juega esas columnas con el motor y comprueba que el resultado coincide, como `ejemplos.test.ts` hace con las cartas.

## Risks / Trade-offs

- **Cambiar `cartas` por `muestra` toca las 96 entradas del catálogo.**
  - Mitigación: `entrada(...)` mantiene su firma, así que las entradas no cambian y solo cambian sus dos lectores. Lo comprueban los tests del catálogo y los E2E del menú.
- **La alfa-beta sobre el estado inmutable puede quedarse corta en juegos grandes.**
  - Mitigación: la interfaz `Busqueda` deja a cada juego elegir su representación. El tope de nodos garantiza los 500 ms aunque la búsqueda sea poco profunda.
- **El tope de nodos depende del juego y del dispositivo.**
  - Mitigación: se mide en el test de tiempo de la IA, que ya existe y corre en Node; el móvil es más lento, así que se deja margen (objetivo: menos de 150 ms en Node).
- **El 4 en raya está resuelto: quien empieza gana si juega perfecto.**
  - La IA difícil a profundidad 8 no es perfecta, y está bien así: es un rival fuerte sin ser imbatible. Lo dice la historia de la guía.
- **Nombre:** «Connect Four» es marca de Hasbro. Usamos «4 en raya», *Four in a Row* y *Quatro em Linha*, y no imitamos su tablero azul: el nuestro es de madera, como la mesa.
