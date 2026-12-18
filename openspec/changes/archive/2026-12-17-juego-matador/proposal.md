## Why

El Matador (también llamado «todo sietes») es el dominó más conocido de los que no se juegan casando números iguales: una ficha se pone si su número y el del extremo suman 7. Tiene además las «matadoras», que se ponen en cualquier extremo y son lo único que abre un extremo en blanco. Es el siguiente juego de la tanda de dominó, después de las opciones y las puntuaciones del Dominó, y la *Enciclopedia de los juegos de mesa 2000* da sus reglas y la variante de doble 9.

Las reglas son distintas en lo que se pone, en cómo se roba y en cómo se puntúa el cierre. Por eso va como juego aparte en la familia «Tablero», no como otra opción del Dominó.

## What Changes

- **Juego nuevo, el Matador**, de doble 6, cada uno por su cuenta, de 2 a 4 jugadores:
  - 7 fichas a cada uno con 2 jugadores y 5 con 3 o 4; el resto, al pozo;
  - en la primera mano sale el doble más alto; en las siguientes, quien ganó la anterior;
  - una ficha se pone en un extremo si su número que toca y el del extremo suman 7; los dobles van en línea;
  - las matadoras (6-1, 5-2, 4-3 y el doble blanco) se ponen en cualquier extremo, atravesadas, y quien la pone elige qué número queda abierto;
  - se puede robar del pozo aunque se pueda poner; quien no puede poner roba hasta poder; las dos últimas fichas del pozo no se roban, y entonces pasa;
  - la mano termina con dominó (el ganador suma los puntos de todos los demás) o con cierre (gana quien tiene menos puntos y suma la diferencia con cada uno);
  - partida a 50, 100 o 200 puntos.
- **Opción de doble 9:** se suma 10, las matadoras son 5-5, 6-4, 7-3, 8-2, 9-1 y el doble blanco, de 2 a 6 jugadores con 7 fichas cada uno, y por defecto a 200.
- **IA de tres niveles:**
  - la básica suelta las fichas pesadas, guarda las matadoras para cuando hacen falta y cierra extremos al rival siguiente;
  - la difícil simula con una reconstrucción que respeta lo que se sabe de los pases.
- **Red:** como el resto de juegos con IA.
- **Cliente:**
  - el Matador en la familia «Tablero», con su miniatura;
  - sus opciones: fichas, jugadores y puntos;
  - su mesa, con la línea del Dominó, las matadoras atravesadas y la elección del número que queda abierto;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-matador`: las reglas del Matador (fichas, reparto, salida, poner sumando 7 o 10, matadoras, robo, dominó, cierre, puntos, partida y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade el Matador a la familia «Tablero».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade el Matador, y se añade la reconstrucción del Matador.
- `ia-jugadores`: se añade la IA básica del Matador.
- `mesa-cliente`: se añaden el Matador en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/matador.ts`, nuevo, que reutiliza de `juegos/domino.ts` las fichas, sus puntos y la línea;
  - `ia/matador-basica.ts` y `ia/reconstruir/matador.ts`, nuevos;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaMatador.svelte`, nueva. La línea de `MesaDomino.svelte` pasa a un componente común que usan las dos mesas;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - el número de juegos en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas de Matador.
