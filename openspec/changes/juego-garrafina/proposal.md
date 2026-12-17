## Why

La Garrafina es el dominó en cruz: cada jugador alarga su propio brazo desde un doble central y, cuando no puede seguir, su brazo queda libre para el vecino. Es el último juego de dominó de la tanda, después del Gana-pierde. La única fuente del proyecto es la *Enciclopedia de los juegos de mesa 2000* (pp. 211–212), que deja varias cosas abiertas. El usuario decidió:
- en un brazo ajeno solo se puede poner si es el del vecino de la izquierda y está libre, como en el libro;
- la partida se puntúa como el Dominó: quien gana la mano suma los puntos de los demás, a 50, 100 o 200;
- un brazo libre sigue libre hasta el final de la mano;
- de 3 o 4 jugadores; a 3, con el trueque del libro como opción.

La mesa en cruz, con un brazo por jugador, no es la línea de dos extremos del Dominó. Por eso va como juego aparte en la familia «Tablero», como el Matador y el Tren mexicano.

## What Changes

- **Juego nuevo, la Garrafina**, con las 28 fichas del doble 6, de 3 o 4 jugadores, cada uno por su cuenta:
  - **Reparto:** 7 fichas a cada uno. A 3, las 7 que sobran forman el montón, que no se roba.
  - **La salida:** en la primera mano sale quien tiene el 6-6 (a 3, si está en el montón, el doble más alto que haya en las manos), y lo pone en el centro. En las siguientes, la salida pasa al jugador siguiente, que sale con el doble que quiera; si no tiene, pasa al siguiente.
  - **Los brazos:** cada jugador tiene un brazo que sale del doble central. La primera ficha de un brazo tiene el número del doble, y cada una casa con el extremo de su brazo.
  - **El turno:** en su turno, cada uno tiene que poner en su brazo si puede. Puede poner también en el brazo del vecino de la izquierda (el que juega antes que él) si está libre, y eso es voluntario.
  - **Pasar:** quien no pone pasa, y su brazo queda libre hasta el final de la mano.
  - **El fin de la mano:** termina cuando alguien pone su última ficha (dominó), o cuando nadie puede poner (la cruz está cerrada) y gana quien tiene menos puntos; si empatan, nadie suma. Quien gana suma los puntos de las fichas de los demás.
  - **El trueque (opción, solo a 3):** quien sale puede cambiar su mano por el montón justo después de poner el doble. Si no lo hace, cada uno de los demás puede hacerlo en su primer turno, mientras nadie haya cambiado. Si quien cambió no gana la mano, la mano vale el doble.
- **La partida:** a 50, 100 o 200 puntos (100 por defecto).
- **IA de tres niveles:**
  - la básica suelta las fichas pesadas, se guarda las que siguen su brazo, aprovecha el brazo libre del vecino y cambia la mano cuando no puede empezar su brazo;
  - la difícil simula con una reconstrucción que respeta los pases y lo que sabe del montón.
- **Red:** como el resto de juegos con IA.
- **Cliente:**
  - la Garrafina en la familia «Tablero», con su miniatura en cruz;
  - sus opciones: jugadores, el trueque (a 3) y los puntos de la partida;
  - su mesa: el doble central, un brazo por jugador con sus últimas fichas, su extremo y si está libre, la elección del brazo y los botones del trueque;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-garrafina`: las reglas de la Garrafina (fichas, reparto, salida, brazos, turno, brazos libres, trueque, fin de la mano, puntos, partida y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade la Garrafina a la familia «Tablero».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade la Garrafina, y se añade su reconstrucción.
- `ia-jugadores`: se añade la IA básica de la Garrafina.
- `mesa-cliente`: se añaden la Garrafina en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/garrafina.ts`, nuevo, que reutiliza de `juegos/domino.ts` las fichas, sus puntos y `generarFichas`;
  - `ia/garrafina-basica.ts` y `ia/reconstruir/garrafina.ts`, nuevos;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaGarrafina.svelte`, nueva;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - los números de juegos en los tests y en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas de la Garrafina.
- **Orden:** los deltas MODIFIED de `menu-juegos` y `niveles-ia` parten de los del change `juego-tren-mexicano`, que tiene que archivarse antes que este.
