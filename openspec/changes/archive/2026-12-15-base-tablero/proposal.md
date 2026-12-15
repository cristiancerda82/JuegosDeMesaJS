## Why

La revisión de los libros nuevos (Huéscar, *Juegos de mesa*, y el Larousse de 500 juegos) abre una vía que la suite aún no tiene: los juegos de tablero y de dados (Dominó, Generala, Othello, Molino, Damas, Backgammon y Ajedrez). El motor ya sirve tal cual, porque su contrato de acciones legales, transición y vista no depende de las cartas; pero el cliente y la IA están hechos solo para naipes. Este change pone la base común y la prueba con el juego de tablero más sencillo, el **4 en raya**, para que cada juego siguiente sea un change pequeño.

## What Changes

- **Base de tablero en el cliente:**
  - **`Tablero`:** una rejilla de casillas con coordenadas. Pinta las fichas, marca las jugadas legales y la última jugada, se juega tocando y cabe a lo ancho en el móvil, de pie y de lado.
  - **`Ficha`:** fichas redondas dibujadas con CSS, con color y estado (normal, última jugada, ganadora).
  - **Ejemplos de la guía:** un ejemplo visual de tablero, comprobado con el motor como los de las cartas.
- **Base de IA para juegos con toda la información a la vista:**
  - una búsqueda minimax con poda alfa-beta genérica en el motor, con profundidad y un tope de nodos para que decida en menos de 500 ms;
  - los niveles fácil, normal y difícil salen de la profundidad y de los errores del nivel fácil.
- **Menú:**
  - una familia nueva, **«Tablero»**;
  - el catálogo admite juegos sin baraja, con una miniatura dibujada en lugar del abanico de cartas;
  - los juegos sin baraja solo aparecen con el filtro «Todas».
- **Nuevo juego, 4 en raya,** para 2 jugadores, contra la IA y en red:
  - **Tablero:** 7 columnas y 6 filas. Cada jugador suelta por turnos una ficha en una columna con hueco, y la ficha cae a la casilla libre más baja.
  - **Fin:** gana quien alinea cuatro fichas suyas en horizontal, vertical o diagonal. Si se llena el tablero sin línea, la ronda es tablas.
  - **Opciones:**
    - partida a 1, 3 o 5 rondas ganadas;
    - quién empieza la primera ronda (el jugador, la IA o al azar); en las siguientes, se alterna;
    - el nivel de la IA y el modo asistido, como en el resto de juegos.
  - **Mesa:** el tablero con las fichas cayendo, las columnas jugables marcadas, la línea ganadora resaltada, el marcador de rondas y a quién le toca.
  - **Guía y ayudas:** la guía con sus ejemplos y su historia, el consejo del modo asistido y la sugerencia de jugada.
  - **Red:** el servidor de salas lo admite como un juego más.
- **Fuera de alcance:**
  - los demás juegos de tablero y de dados (un change cada uno);
  - un `Dado` y la IA con azar (expectiminimax), que llegarán con la Generala y el Backgammon;
  - arrastrar fichas, que hará falta en las Damas y el Ajedrez; aquí basta con tocar;
  - un Web Worker para la IA, que solo hará falta si la del Ajedrez difícil no cabe en el tiempo.

## Capabilities

### New Capabilities
- `juego-cuatro-en-raya`: reglas del 4 en raya:
  - tablero y turnos;
  - soltar una ficha;
  - línea de cuatro y tablas;
  - rondas y marcador;
  - vista del jugador.
- `base-tablero`: piezas comunes de los juegos de tablero:
  - el tablero y las fichas del cliente, con su interacción táctil;
  - la búsqueda alfa-beta de la IA y cómo se sacan de ella los tres niveles;
  - los ejemplos de tablero de la guía.

### Modified Capabilities
- `menu-juegos`: la familia «Tablero» con el 4 en raya; el filtro por baraja deja fuera los juegos sin baraja salvo con «Todas»; la miniatura de los juegos sin cartas.
- `ia-jugadores`: se agrega la IA básica del 4 en raya.
- `niveles-ia`: el 4 en raya entra en la lista de juegos con tres niveles. No tiene cartas ocultas que reconstruir: su nivel difícil busca más hondo en vez de simular.
- `mesa-cliente`: el menú incluye el 4 en raya con su mesa y su fin de partida.

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/cuatro-en-raya.ts`, `ia/alfa-beta.ts` e `ia/cuatro-en-raya-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts` y en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `tablero/Tablero.svelte`, `tablero/Ficha.svelte`, `ayuda/EjemploTablero.svelte` y `mesas/MesaCuatroEnRaya.svelte`.
  - **Cambian:**
    - el catálogo: una familia nueva, juegos sin baraja y su miniatura;
    - `TarjetaJuego` y `TarjetaFamilia`;
    - el filtro por baraja;
    - el registro de juegos y el modo asistido;
    - los textos en español, inglés y portugués, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play, con el número de juegos.
- No hay dependencias nuevas.
- Nombre: «4 en raya» (en inglés, *Four in a Row*; en portugués, *Quatro em Linha*). Se evita «Connect Four», que es una marca registrada.
