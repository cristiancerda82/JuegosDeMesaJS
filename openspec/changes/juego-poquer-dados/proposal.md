## Why

El Póquer de dados es el juego de cubilete más conocido en España: cinco dados con las figuras del póquer, hasta tres tiradas y gana la mejor jugada. Abre la tanda de dados que sigue al dominó, y la familia «Dados» solo tiene la Generala. La fuente del proyecto es la *Enciclopedia de los juegos de mesa 2000* (pp. 169–171), que deja abiertas varias cosas. El usuario decidió:
- la partida se gana por rondas ganadas (2, 3 o 5), con cualquier número de jugadores de 2 a 6, en lugar del formato del libro (al mejor de 3 a 2, con una final a más);
- quien abre la ronda decide cuántas tiradas tienen los demás, como en el libro;
- con la misma jugada desempata la figura de la jugada, luego la segunda figura y luego los dados sueltos; si todo es igual, una tirada de desempate entre los empatados;
- los ases como comodín, como opción, con el full permitido.

## What Changes

- **Juego nuevo, el Póquer de dados**, con cinco dados cuyas caras son 9, 10, J, Q, K y A, de 2 a 6 jugadores, cada uno por su cuenta:
  - **La ronda:** cada uno, por turnos desde quien abre, tira los cinco dados hasta tres veces; tras cada tirada guarda los que quiere (también puede volver a tirar los que guardó antes) o se planta. Quien abre va rotando de ronda en ronda.
  - **Las tiradas de los demás:** las que usó quien abre son las que tienen como mucho los demás en esa ronda.
  - **Las jugadas**, de menor a mayor: nada, pareja, doble pareja, trío, full, escalera (A-K-Q-J-10 o K-Q-J-10-9), póquer y repóquer.
  - **Los desempates:** con la misma jugada gana la figura más alta de la jugada, luego la segunda figura (en la doble pareja y el full) y luego los dados sueltos, de mayor a menor. Si dos o más siguen empatados en lo más alto, juegan una tirada de desempate entre ellos, de una sola tirada, hasta que uno gane.
  - **Ases comodín (opción):** el as vale por la figura que más le convenga a quien lo tiene; se pueden formar todas las jugadas, también el full y la escalera.
- **La partida:** gana quien gana antes 2, 3 (por defecto) o 5 rondas.
- **IA de tres niveles:**
  - la básica guarda el grupo más alto, se planta cuando ya gana a lo que hay en la mesa y, al abrir, se planta pronto con una jugada fuerte;
  - la difícil simula el resto de la ronda con dados al azar para elegir qué guardar y cuándo plantarse.
- **Red:** como el resto de juegos con IA.
- **Cliente:**
  - el Póquer de dados en la familia «Dados», con su miniatura de dados de póquer;
  - sus opciones: jugadores, rondas y ases comodín;
  - su mesa: los dados con figuras, tocar para guardar, tirar y plantarse, las tiradas que quedan, la jugada de cada uno en la ronda, las rondas ganadas, el resumen de cada ronda y los desempates;
  - la guía con ejemplos comprobados y «Un poco de historia», el consejo del modo asistido y los textos en español, inglés y portugués.

## Capabilities

### New Capabilities
- `juego-poquer-dados`: las reglas del Póquer de dados (dados, ronda, tiradas, jugadas, desempates, ases comodín, partida y vista).

### Modified Capabilities
- `menu-juegos`: «Familias de juegos» añade el Póquer de dados a la familia «Dados».
- `niveles-ia`: «Tres niveles en cada juego contra la máquina» añade el Póquer de dados, y se añade su nivel difícil.
- `ia-jugadores`: se añade la IA básica del Póquer de dados.
- `mesa-cliente`: se añaden el Póquer de dados en la suite y su mesa.

## Impact

- **Motor:**
  - `juegos/poquer-dados.ts`, nuevo;
  - `ia/poquer-dados-basica.ts` y su simulación para la difícil, nuevos;
  - `ia/ias.ts`, `index.ts` y la red, junto con sus tests.
- **Cliente:**
  - `MesaPoquerDados.svelte`, nueva, y `Dado.svelte`, que aprende a dibujar las figuras;
  - el registro del juego: `juegos.ts`, `partida.ts`, las opciones, el catálogo con su miniatura, el asistente y `temas.ts`;
  - los textos y la guía en los tres idiomas;
  - el E2E;
  - los números de juegos en los tests y en `docs/ficha-play.md`.
- **Servidor:** no cambia su código, pero tiene que llevar el motor nuevo para crear salas del Póquer de dados.
- **Orden:** los deltas MODIFIED de `menu-juegos` y `niveles-ia` parten de los del change `juego-garrafina`, que tiene que archivarse antes que este.
