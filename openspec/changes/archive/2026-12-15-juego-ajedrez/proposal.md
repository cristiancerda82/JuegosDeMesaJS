## Why

El Ajedrez cierra la vía de juegos de tablero. Es el juego de tablero más conocido del mundo y el que más se busca en una tienda de aplicaciones, así que pesa mucho para la ficha de Play en los tres idiomas. Se apoya en todo lo anterior: el `Tablero` de casillas claras y oscuras de las Damas, la búsqueda alfa-beta de base-tablero y la familia «Tablero».

## What Changes

- Nuevo juego **Ajedrez** para 2 jugadores, contra la IA y en red, con las reglas completas de la FIDE:
  - los movimientos de las seis piezas;
  - el enroque, corto y largo, con sus condiciones;
  - la captura al paso;
  - la promoción a dama, torre, alfil o caballo, a elección del jugador;
  - el jaque: no se puede dejar el propio rey en jaque.
- **Fin de la partida:**
  - **Gana:** el jaque mate.
  - **Tablas automáticas:** rey ahogado, triple repetición de la posición, 50 movimientos de cada jugador sin capturas ni movimientos de peón, y material insuficiente para dar mate.
- **Opciones:**
  - quién lleva las blancas (el jugador, la IA o al azar; en red, el asiento);
  - el nivel de la IA y el modo asistido;
  - **reloj opcional**, contra la IA: sin reloj (por defecto) o 5, 10 o 15 minutos por jugador. Quien se queda sin tiempo pierde, salvo que el rival no tenga material para dar mate (tablas).
- **Durante la partida:**
  - **Rendirse:** en su turno, el jugador puede abandonar.
  - **Ofrecer tablas:** antes de mover. El rival (la IA o el otro jugador) acepta o rechaza.
  - **Deshacer contra la IA:** se puede deshacer la última jugada propia y la respuesta de la IA, tantas veces como se quiera. Es una ayuda de la sesión local: no existe en red.
- **Notación:** la partida se apunta en notación algebraica con las letras de cada idioma:
  - en español, R D T A C;
  - en inglés, K Q R B N;
  - en portugués, R D T B C.

  La lista de jugadas se ve en la mesa y en la pantalla de fin.
- **IA del Ajedrez:**
  - **Búsqueda:** una alfa-beta propia, con una búsqueda de capturas al final para no dejar piezas colgadas.
  - **Valoración:** el material, la posición de cada pieza, la seguridad del rey y los peones.
  - **Tablas:** acepta tablas cuando va claramente peor.
  - **Niveles:** más hondo en el difícil, y con errores en el fácil.
- El servidor de salas admite el Ajedrez como un juego más en red.
- **Cliente:**
  - piezas de ajedrez dibujadas por la app (diseño propio, sin imágenes de otros juegos), sobre el `Tablero` con `estilo="ajedrez"`;
  - **Mesa:**
    - se toca la pieza y después su destino, y se elige la pieza al promocionar;
    - la última jugada y el jaque, resaltados;
    - las piezas capturadas y la diferencia de material;
    - la lista de jugadas;
    - los relojes;
    - los botones de deshacer, ofrecer tablas y rendirse;
  - el Ajedrez en la familia «Tablero», con su miniatura;
  - la guía con ejemplos comprobados con el motor y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - el reloj en red, porque necesita que el servidor mida el tiempo;
  - el incremento por jugada;
  - otras variantes (Chess960, ajedrez a ciegas);
  - las aperturas con nombre y el análisis de la partida;
  - importar y exportar PGN.

## Capabilities

### New Capabilities
- `juego-ajedrez`: reglas del Ajedrez:
  - tablero y piezas;
  - movimientos;
  - enroque, captura al paso y promoción;
  - jaque y jugadas legales;
  - fin y tablas;
  - rendirse, ofrecer tablas y reloj;
  - notación;
  - vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Ajedrez.
- `niveles-ia`: el Ajedrez entra en los juegos con tres niveles por búsqueda.
- `mesa-cliente`: el menú incluye el Ajedrez con su mesa, el reloj, el deshacer contra la IA y su fin de partida.
- `menu-juegos`: el Ajedrez entra en la familia «Tablero».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/ajedrez.ts` e `ia/ajedrez-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Búsqueda:** la IA del Ajedrez tiene una búsqueda alfa-beta propia, que hace y deshace las jugadas en el sitio; la genérica de base-tablero no cambia.
  - **Registro:** en `IAS`, en `red.ts` y en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `tablero/PiezaAjedrez.svelte` y `mesas/MesaAjedrez.svelte`.
  - **Cambian:**
    - `Tablero` (un contenido propio por casilla);
    - las miniaturas y el catálogo;
    - la sesión local (deshacer y reloj, para los juegos que los piden) y su guardado;
    - el registro y las opciones;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-backgammon`.
