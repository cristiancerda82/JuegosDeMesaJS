## Why

El Tamalou, que en España también se conoce como Cabo, es un juego de memoria con cartas boca abajo muy popular entre los jóvenes, de reglas cortas y rondas rápidas. Huéscar lo trae completo y es el siguiente juego de la tanda. No se parece a nada de lo que ya tiene la app: aquí no se forman combinaciones ni se ganan bazas, sino que hay que recordar qué cartas tienes y dónde las tienes.

Se usa el nombre popular «Tamalou» porque «Cabo» es también el nombre registrado de un juego comercial. Se hace igual que con el Reversi.

## What Changes

- Nuevo juego **Tamalou**, de 2 a 6 jugadores cada uno por su cuenta (4 por defecto), contra la IA y en red.
- **Las cartas:**
  - una baraja francesa de 52 cartas;
  - cada carta vale su número: el As 1, la J 11, la Q 12 y la K 13.
- **El reparto:**
  - cada jugador recibe 4 cartas boca abajo en fila, que no puede reordenar;
  - al empezar, cada uno mira en secreto solo las 2 del centro;
  - una carta boca arriba abre el pozo y el resto forma el mazo.
- **El turno:** el jugador elige una de estas opciones:
  - **Robar del mazo.** Mira la carta y después:
    - la cambia por una de su fila (la de la fila va boca arriba al pozo y la robada ocupa su sitio boca abajo);
    - o la descarta.
  - **Tomar la carta del pozo.** La cambia por una de su fila y queda boca arriba, a la vista de todos.
  - **Cantar «¡Tamalou!»** cuando cree que tiene menos puntos que nadie. Los demás juegan un último turno y se destapan las cartas.
- **Los poderes:** una carta robada del mazo y descartada directamente da su poder, que se puede usar o no:
  - el 7 y el 8 dejan **mirar** una carta propia;
  - el 9 y el 10, **espiar** una carta de un rival;
  - la J y la Q, **cambiar** una carta propia por una de un rival sin mirarlas.
- **Igualar:** tras cada descarte, por orden, cada jugador puede tirar al pozo cartas de su fila del mismo número que la de arriba.
  - Si acierta, la carta sale de su fila.
  - Si falla, la carta queda boca arriba y roba una carta de castigo, que añade a su fila sin mirarla.
- **La ronda termina** cuando se ha cantado «¡Tamalou!» y todos han jugado su último turno, o cuando se acaba el mazo.
- **Puntuación de la ronda:** cada uno suma lo que valen sus cartas.
  - Si se cantó y quien cantó tiene menos que todos, se apunta 0 y los demás su suma.
  - Si alguien empata con quien cantó (y nadie tiene menos), los empatados y quien cantó se apuntan 0.
  - Si alguien tiene menos que quien cantó, los que tienen menos se apuntan 0, quien cantó su suma más 10 de castigo y los demás su suma.
  - Si se acabó el mazo sin cantar, todos se apuntan su suma.
- **La partida:** se juegan tantas rondas como jugadores, cambiando de repartidor, y gana quien tiene menos puntos.
- **Opciones:**
  - el número de jugadores;
  - igualar descartes (activado por defecto);
  - recordar las cartas vistas, que deja a la vista las cartas que el jugador ya conoce (desactivado por defecto: el juego es de memoria);
  - el nivel de la IA;
  - el modo asistido.
- **IA del Tamalou:**
  - recuerda lo que ha visto y estima lo que vale lo que no ha visto con las cartas que quedan por salir;
  - cambia su carta más alta por otra más baja;
  - usa los poderes para conocer sus cartas, espiar a quien va mejor y quitarse cartas altas;
  - iguala solo con cartas que conoce;
  - canta cuando su suma estimada es baja y menor que la que calcula a los demás;
  - la fácil se equivoca a veces;
  - la difícil simula el resto de la ronda con las cartas que no ve reconstruidas, como en los demás juegos de cartas.
- El servidor de salas admite el Tamalou como un juego más en red.
- **Cliente:**
  - una mesa con la fila de cada jugador, el pozo, el mazo y la carta robada;
  - mirar, espiar y cambiar tocando las cartas;
  - la ventana para igualar tras cada descarte;
  - el aviso de lo que hace cada rival (qué carta mira o cambia);
  - el resumen de cada ronda y la pantalla de fin;
  - el Tamalou en la familia «Descarte»;
  - la guía con ejemplos comprobados y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - la disposición en cuadrado de 2 × 2;
  - igualar con las cartas de otro jugador;
  - igualar en tiempo real (aquí se hace por orden, tras cada descarte);
  - proteger las cartas de quien canta.

## Capabilities

### New Capabilities
- `juego-tamalou`: reglas del Tamalou:
  - cartas y reparto;
  - el turno (robar, tomar del pozo, cantar);
  - los poderes;
  - igualar;
  - fin de ronda y puntuación;
  - la partida;
  - la vista con lo que sabe cada jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Tamalou.
- `niveles-ia`: el Tamalou entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Tamalou con su mesa y su fin de partida.
- `menu-juegos`: el Tamalou entra en la familia «Descarte».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/tamalou.ts`, `ia/tamalou-basica.ts` e `ia/reconstruir/tamalou.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado (tiene marcador de rondas).
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaTamalou.svelte`.
  - **Cambian:**
    - el registro, las opciones y el catálogo;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-continental`.
