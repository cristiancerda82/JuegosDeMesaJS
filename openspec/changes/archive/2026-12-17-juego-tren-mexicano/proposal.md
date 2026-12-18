## Why

El Tren mexicano es el dominó de muchos jugadores más extendido hoy. Se juega con el doble 12, de 2 a 8. Cada jugador tiene su propio tren de fichas, y hay además un tren común, el mexicano. Es el siguiente juego de la tanda de dominó, después del Matador. Los libros de referencia del proyecto no lo traen, así que se siguen las reglas más habituales y las decisiones del usuario:
- la partida clásica de 13 manos, con una opción corta de 7;
- los dobles hay que cubrirlos;
- solo con el doble 12.

La mesa de varios trenes, la estación central, los dobles por cubrir y la puntuación (gana quien suma menos al final) son distintas de las del Dominó. Por eso va como juego aparte en la familia «Tablero».

## What Changes

- **Juego nuevo, el Tren mexicano**, con las 91 fichas del doble 12, cada uno por su cuenta, de 2 a 8 jugadores:
  - **Reparto:** 15 fichas a cada uno con 2 a 4 jugadores, 12 con 5 o 6 y 10 con 7 u 8; el resto, al pozo.
  - **La estación:** cada mano empieza con un doble en el centro. La primera, con el 12-12; la siguiente, con el 11-11; y así hasta el 0-0. Ese doble se aparta antes del reparto.
  - **Los trenes:** cada jugador tiene su tren, que sale de la estación. Además hay un tren mexicano común, que puede empezar cualquiera.
  - **El turno:** en su turno, el jugador pone una ficha que case en su tren, en el tren mexicano o en el tren de otro jugador que esté abierto.
  - **Robar y pasar:** si no puede poner, roba una y, si casa, puede ponerla. Si no, pasa, y su tren queda abierto para los demás hasta que vuelva a poner en él.
  - **Los dobles:** quien pone un doble vuelve a jugar para cubrirlo. Si no puede, el doble queda abierto, y nadie puede poner en otro sitio hasta que alguien lo cubra.
  - **El fin de la mano:** la mano termina cuando alguien pone su última ficha, o cuando nadie puede poner y el pozo está vacío. Cada uno suma los puntos de las fichas que le quedan.
- **La partida:** al terminar las manos gana quien suma menos puntos. Por defecto son 13, del doble 12 al 0-0; en la partida corta, 7, del 12-12 al 6-6.
- **IA de tres niveles:**
  - la básica suelta las fichas pesadas y cubre los dobles. Prefiere su tren y los trenes abiertos de los demás, y aprovecha el tren mexicano;
  - la difícil simula con una reconstrucción que respeta lo que se sabe de los pases.
- **Red:** como el resto de juegos con IA.
- **Cliente:**
  - el Tren mexicano en la familia «Tablero», con su miniatura;
  - sus opciones: los jugadores y la duración de la partida;
  - su mesa:
    - la estación;
    - un tren por jugador y el mexicano, con sus últimas fichas, cuántas tiene y si está abierto;
    - el doble por cubrir;
    - la elección del tren en el que se pone cada ficha;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-tren-mexicano`: las reglas del Tren mexicano (fichas, reparto, estación, trenes, turno, dobles por cubrir, robo, trenes abiertos, fin de la mano, puntos, partida y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade el Tren mexicano a la familia «Tablero».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade el Tren mexicano, y se añade su reconstrucción.
- `ia-jugadores`: se añade la IA básica del Tren mexicano.
- `mesa-cliente`: se añaden el Tren mexicano en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/tren-mexicano.ts`, nuevo, que reutiliza de `juegos/domino.ts` las fichas (`fichasDomino(12)`) y sus puntos;
  - `ia/tren-mexicano-basica.ts` y `ia/reconstruir/tren-mexicano.ts`, nuevos;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaTrenMexicano.svelte`, nueva;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - los números de juegos en los tests y en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas del Tren mexicano. Las salas ya admiten 8 asientos, como en el Cuatro seises.
- **Orden:** los deltas MODIFIED de `menu-juegos` y `niveles-ia` parten de los del change `juego-matador`, que tiene que archivarse antes que este.
