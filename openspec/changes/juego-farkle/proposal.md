## Why

El Farkle es el juego de dados de «arriesgar o plantarse»: se tiran seis dados, se apartan los que puntúan y se decide si seguir tirando los demás, con el riesgo de perder todo el turno. Sigue al Dudo en la tanda de dados. La fuente del proyecto es la *Enciclopedia de los juegos de mesa 2000* (pp. 138–140), que deja abiertas varias cosas. El usuario decidió:
- la puntuación del libro (1, 5, tríos, tres unos y la escalera), sin la ampliada moderna;
- quedarse con los puntos del farkle del anterior, como opción desactivada por defecto;
- la entrada de 500 y la penalización de 1.000 por tres farkles seguidos, siempre, como el libro;
- el nombre «Farkle», con «Diez mil» y «Zilch» en el buscador;
- partida a 10.000 (o a 5.000 como opción), de 2 a 6 jugadores.

## What Changes

- **Juego nuevo, el Farkle**, con seis dados, de 2 a 6 jugadores (3 por defecto), cada uno por su cuenta:
  - **El turno:** se tiran los dados; si ninguno puntúa es un farkle y el turno termina sin puntos. Si no, se apartan al menos unos dados que puntúen y se sigue tirando los demás o se planta y se apuntan los puntos del turno. Si se apartan los seis, se vuelven a tirar los seis.
  - **La puntuación:** cada 1 vale 100 y cada 5, 50; tres iguales valen el número × 100, y tres unos, 1.000; la escalera 1-2-3-4-5-6, 1.000. Con cuatro, cinco o seis iguales se cuenta un trío y los sueltos que puntúen. Los dados apartados tienen que puntuar todos, y solo cuentan las jugadas de una misma tirada.
  - **La entrada:** hasta que alguien hace un turno de 500 o más, no apunta nada: no puede plantarse con menos.
  - **Tres farkles seguidos** quitan 1.000 puntos, sin bajar de 0.
  - **Quedarse con los puntos (opción):** si alguien hace farkle con puntos en el turno, el siguiente se los queda si su primera tirada no es farkle.
  - **El fin:** gana el primero que llega a la meta, 10.000 (por defecto) o 5.000.
- **IA de tres niveles:**
  - la básica aparta todo lo que puntúa y se planta según los puntos del turno y los dados que le quedan;
  - la difícil simula el resto del turno con dados al azar para elegir qué apartar y cuándo plantarse.
- **Red:** como el resto de juegos con IA.
- **Cliente:**
  - el Farkle en la familia «Dados», con su miniatura;
  - sus opciones: jugadores, meta y quedarse con los puntos;
  - su mesa: los seis dados, tocar para apartar, lo que vale lo elegido, los puntos del turno, tirar y plantarse, el marcador, los avisos de farkle, de la penalización y de los puntos que se pueden quedar;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-farkle`: las reglas del Farkle (dados, turno, puntuación, entrada, farkles, quedarse con los puntos, fin y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade el Farkle a la familia «Dados».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade el Farkle, y se añade su nivel difícil.
- `ia-jugadores`: se añade la IA básica del Farkle.
- `mesa-cliente`: se añaden el Farkle en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/farkle.ts`, nuevo;
  - `ia/farkle-basica.ts` y su simulación para la difícil, nuevos;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaFarkle.svelte`, nueva, que usa `Dado.svelte` tal como está;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - los números de juegos en los tests y en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas del Farkle.
- **Orden:** los deltas MODIFIED de `menu-juegos` y `niveles-ia` parten de los del change `juego-dudo`, que tiene que archivarse antes que este.
