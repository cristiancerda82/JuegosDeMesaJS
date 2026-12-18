## Why

El Cerdo (Pig) es el juego de dados más sencillo de «arriesgar o plantarse»: se tira un dado las veces que se quiera sumando, y un 1 hace perder lo del turno. Cierra la tanda de dados, después del Yacht. La fuente del proyecto es la *Enciclopedia de los juegos de mesa 2000* (pp. 147–148), con un dado, a 100 y una última ronda para los demás cuando alguien llega. El usuario decidió:
- un dado, como el libro, y dos dados como opción: un 1 pierde los puntos del turno y dos unos pierden además el marcador;
- el final del libro: cuando alguien llega a la meta, los que faltan en la ronda juegan su turno y gana quien tiene más; si empatan, gana quien llegó primero;
- meta de 100 (por defecto) o 50, de 2 a 6 jugadores (2 por defecto).

## What Changes

- **Juego nuevo, el Cerdo**, de 2 a 6 jugadores, cada uno por su cuenta:
  - **El turno:** se tira el dado y se suma lo que sale; tras cada tirada se sigue tirando o se planta y se apuntan los puntos del turno. Un 1 termina el turno sin puntos.
  - **Dos dados (opción):** se suman los dos; un solo 1 termina el turno sin puntos y dos unos dejan además el marcador a 0.
  - **El fin:** cuando un jugador se planta con la meta, 100 (por defecto) o 50, los que le siguen hasta el último asiento juegan su turno. Gana quien tiene más; si empatan, quien llegó antes a la meta.
- **IA de tres niveles:**
  - la básica se planta con 20 en el turno (15 con dos dados), al llegar a la meta o, en la última ronda, al pasar al que va primero;
  - la difícil sigue la estrategia «mantener el ritmo y cerrar la carrera»: arriesga más cuando va por detrás y no se planta cuando un rival está cerca de la meta.
- **Red:** como el resto de juegos con IA.
- **Cliente:**
  - el Cerdo en la familia «Dados», con su miniatura;
  - sus opciones: jugadores, meta y dos dados;
  - su mesa: el dado o los dados, los puntos del turno, los botones de tirar y plantarse, el marcador, los avisos del 1, de los dos unos y de la última ronda, y el fin;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-cerdo`: las reglas del Cerdo (dados, turno, uno, dos dados, fin y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade el Cerdo a la familia «Dados».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade el Cerdo, y se añade su nivel difícil.
- `ia-jugadores`: se añade la IA básica del Cerdo.
- `mesa-cliente`: se añaden el Cerdo en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/cerdo.ts`, nuevo;
  - `ia/cerdo-basica.ts` y `ia/cerdo-dificil.ts`, nuevos;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaCerdo.svelte`, nueva, que usa `Dado.svelte` tal como está;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - los números de juegos en los tests y en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas del Cerdo.
- **Orden:** los deltas MODIFIED de `menu-juegos` y `niveles-ia` parten de los del change `juego-farkle`, que tiene que archivarse antes que este.
