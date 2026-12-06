## Why

El Reversi es el tercer juego de tablero de la tanda y el primero en un tablero de 8 × 8 con casillas cuadradas, como el que necesitarán las Damas y el Ajedrez. Reutiliza la búsqueda alfa-beta del 4 en raya, que aquí tiene que valorar posiciones de verdad: las esquinas, los bordes y la movilidad. Se llama «Reversi», el nombre clásico del juego desde el siglo XIX; no se usa «Othello», que es una marca registrada.

## What Changes

- Nuevo juego **Reversi** para 2 jugadores, contra la IA y en red:
  - **Tablero:** 8 × 8. Al empezar, las cuatro fichas centrales van en diagonal: dos negras y dos blancas.
  - **Turno:** empiezan las negras. Cada jugador pone una ficha de su color de forma que encierre, en línea recta (horizontal, vertical o diagonal), una o más fichas del rival entre la nueva y otra suya; todas las encerradas se voltean.
  - **Pasar:** si un jugador no tiene ninguna jugada que voltee, pasa.
  - **Fin:** cuando ninguno de los dos puede jugar. Gana quien tiene más fichas de su color; con las mismas, empate.
  - **Opciones:** quién lleva las negras (el jugador, la IA o al azar), el nivel de la IA y el modo asistido.
- **IA del Reversi** con la búsqueda alfa-beta de `base-tablero`:
  - valora las esquinas, evita las casillas junto a las esquinas libres y premia tener más jugadas que el rival;
  - busca a poca profundidad en el nivel normal y a más en el difícil;
  - en el nivel fácil se equivoca a veces.
- El servidor de salas admite el Reversi como un juego más en red.
- **Cliente:**
  - el `Tablero` gana un estilo de casillas cuadradas sobre tapete verde, con fichas negras y blancas;
  - **Mesa del Reversi:**
    - las casillas jugables marcadas;
    - las fichas que se voltean con una animación;
    - el recuento de fichas de cada uno;
    - el aviso cuando alguien pasa;
  - el Reversi en la familia «Tablero», con su miniatura;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - tableros de otros tamaños;
  - la apertura libre de las cuatro fichas centrales;
  - el reloj.

## Capabilities

### New Capabilities
- `juego-reversi`: reglas del Reversi:
  - tablero inicial;
  - poner y voltear;
  - pasar;
  - fin y recuento;
  - vista.

### Modified Capabilities
- `base-tablero`: el tablero admite casillas cuadradas y fichas negras y blancas, y anima las fichas que cambian de color.
- `ia-jugadores`: se agrega la IA básica del Reversi.
- `niveles-ia`: el Reversi entra en los juegos con tres niveles por búsqueda.
- `mesa-cliente`: el menú incluye el Reversi con su mesa y su fin de partida.
- `menu-juegos`: el Reversi entra en la familia «Tablero».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/reversi.ts` e `ia/reversi-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts` y en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaReversi.svelte`.
  - **Cambian:**
    - `tablero/Tablero.svelte` y `Ficha.svelte`, con el estilo cuadrado y el volteo;
    - las miniaturas y el catálogo;
    - el registro y las opciones;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `base-tablero`, `juego-domino` y `juego-generala`.
