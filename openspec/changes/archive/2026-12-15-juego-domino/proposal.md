## Why

El Dominó es el segundo juego de la vía de tablero (change `base-tablero`) y el más jugado en España y Latinoamérica después de los naipes. Se parece mucho a un juego de cartas (fichas ocultas en la mano, turnos, parejas), así que aprovecha la IA por simulación y la red tal cual, y obliga a crear lo que faltaba: una ficha de dominó y una línea de fichas que se dobla para caber en la pantalla.

## What Changes

- Nuevo juego **Dominó** de doble seis (28 fichas), contra la IA y en red:
  - **Modalidades:**
    - por defecto, 4 jugadores en parejas (0 y 2 contra 1 y 3);
    - como opción, de 2 a 4 jugadores cada uno por su cuenta.
  - **Reparto:** 7 fichas a cada uno. Las que sobran forman el pozo: 14 con 2 jugadores, 7 con 3 y ninguna con 4.
  - **La salida:**
    - en la primera mano sale quien tiene el doble más alto, y está obligado a jugarlo (con 4 jugadores, el doble seis);
    - si nadie tiene un doble, sale quien tiene la ficha de más puntos, con esa ficha;
    - en las manos siguientes sale quien ganó la mano anterior, con la ficha que quiera;
    - si la mano anterior quedó empatada, sale el siguiente al que salió.
  - **El turno:**
    - se pone una ficha que case con uno de los dos extremos de la línea;
    - quien no puede, roba del pozo (de una en una, hasta poder) y, si no queda pozo, pasa.
  - **Fin de la mano:**
    - **Dominó:** quien se queda sin fichas gana la mano y su bando suma los puntos de las fichas que les quedan a los rivales.
    - **Cierre (tranque):** si nadie puede jugar y no queda pozo, gana el bando con menos puntos en la mano y suma los de los rivales. Si empatan, nadie suma.
  - **Partida:** gana el primer bando que llega a los puntos de la partida: 100 por defecto, o 50 o 200 como opción. Se puede terminar antes con el marcador.
- **IA del Dominó en los tres niveles:**
  - **Normal:**
    - suelta los dobles y las fichas pesadas;
    - conserva variedad de números;
    - juega los números que el rival siguiente no tiene;
    - evita los que no tiene su compañero.
  - **Fácil:** se equivoca a veces.
  - **Difícil:** simula la mano con las fichas ocultas reconstruidas, respetando los números que se sabe que le faltan a cada uno porque pasó.
- El servidor de salas admite el Dominó como un juego más en red.
- **Cliente:**
  - el Dominó en la familia «Tablero», con su miniatura;
  - una ficha de dominó dibujada por la app;
  - **Mesa:**
    - la línea, que se dobla en filas para caber;
    - la mano propia;
    - las fichas que le quedan a cada rival;
    - el pozo, y robar y pasar;
    - si la ficha casa por los dos lados, elegir el extremo;
  - el resumen de cada mano y la pantalla de fin;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - el dominó de doble nueve;
  - las variantes con puntos por múltiplos de cinco (el «dominó all fives» o «muggins»);
  - el «capicúa» con premio extra.

## Capabilities

### New Capabilities
- `juego-domino`: reglas del Dominó:
  - fichas, reparto y pozo;
  - la salida;
  - poner, robar y pasar;
  - dominó y cierre;
  - puntos y partida;
  - vista del jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Dominó.
- `niveles-ia`: el Dominó entra en la lista de juegos con tres niveles, con su reconstrucción de las fichas ocultas.
- `mesa-cliente`: el menú incluye el Dominó con su mesa, el resumen de la mano y su fin de partida.
- `menu-juegos`: el Dominó entra en la familia «Tablero».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/domino.ts`, `ia/domino-basica.ts` e `ia/reconstruir/domino.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en las pruebas de reconstrucción.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `tablero/FichaDomino.svelte` y `mesas/MesaDomino.svelte`.
  - **Cambian:**
    - el registro de juegos y el catálogo, con su miniatura;
    - las opciones y el modo asistido;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Depende de `base-tablero` (familia «Tablero», miniaturas y ejemplos de tablero); se archiva después de él.
