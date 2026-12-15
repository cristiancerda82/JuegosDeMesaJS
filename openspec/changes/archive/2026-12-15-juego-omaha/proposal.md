## Why

El Omaha es, tras el Texas Hold'em, el póker de cartas comunes más jugado, y el libro de Huéscar lo recoge con sus tres estructuras de apuestas. Reparte 4 cartas propias en vez de 2 y obliga a usar exactamente dos de ellas con tres de la mesa. Las manos son más fuertes, cambian mucho de una calle a otra, y la regla de las «dos y tres» confunde al principio, así que la app puede enseñarla bien. Casi todo lo demás es el Texas Hold'em de la suite, que se reutiliza.

## What Changes

- Nuevo juego **Omaha**, de 2 a 6 jugadores cada uno por su cuenta (4 por defecto), contra la IA y en red, con la baraja francesa.
- **Lo mismo que el Texas Hold'em de la suite:**
  - el torneo de 100 fichas con ciegas que suben cada 10 manos;
  - el botón;
  - las cuatro rondas de apuestas (preflop, flop, turn y river) con las 5 cartas comunes;
  - los botes secundarios, el showdown, la eliminación y el fin.
- **Lo propio del Omaha:**
  - **4 cartas propias** para cada jugador.
  - **La jugada:** la mejor mano de cinco cartas con **exactamente dos** cartas propias y **tres** comunes. Por ejemplo, con cuatro corazones en la mano y uno en la mesa no hay color.
  - **Límite del bote** (por defecto): nadie puede subir más que el bote. La subida máxima es lo que hay en el bote, más las apuestas de la ronda, más lo que el jugador tiene que igualar.
- **Opciones:**
  - el número de jugadores;
  - las apuestas: con límite del bote o sin límite;
  - el nivel de la IA;
  - el modo asistido.
- **IA del Omaha:**
  - la normal valora sus 4 cartas antes del flop (parejas altas, cartas que se conectan y palos dobles) y después juega por su mejor jugada con dos propias y tres comunes;
  - la difícil estima su probabilidad de ganar repartiendo al azar las cartas que no ve, como la del Texas Hold'em, con la regla de las dos y tres;
  - la fácil se equivoca a veces.
- El servidor de salas admite el Omaha como un juego más en red.
- **Cliente:**
  - la mesa del Texas Hold'em con 4 cartas propias;
  - la subida máxima que permite el límite del bote, con el atajo «Bote»;
  - en el showdown, la jugada de cada uno marcando las dos propias y las tres comunes que usa;
  - el Omaha en la familia «Envite y apuestas»;
  - la guía con ejemplos comprobados con el motor (una mano en la que no hay color aunque lo parezca, y el cálculo del límite del bote) y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - el Omaha con límite fijo;
  - el Omaha Hi-Lo (el bote repartido con la jugada más baja);
  - las variantes de 5 y 6 cartas.

## Capabilities

### New Capabilities
- `juego-omaha`: reglas del Omaha:
  - las 4 cartas propias;
  - la jugada con dos propias y tres comunes;
  - el límite del bote;
  - lo que comparte con el Texas Hold'em: torneo, rondas, botes y vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Omaha.
- `niveles-ia`: el Omaha entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Omaha con su mesa y su fin de partida.
- `menu-juegos`: el Omaha entra en la familia «Envite y apuestas».

## Impact

- `packages/engine`:
  - **Cambia:** `juegos/holdem.ts` se generaliza por dentro con unas reglas (cartas propias, cómo se forma la mejor mano y el límite de las subidas) que el Texas Hold'em usa sin cambiar nada de lo que se ve.
  - **Nuevos:**
    - `juegos/omaha.ts`, el Omaha sobre esas reglas;
    - `mejorManoOmaha` en `holdem-manos.ts`;
    - `ia/omaha-basica.ts`.
    - Cada uno con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Cambian:**
    - `MesaHoldem.svelte`, que admite las 4 cartas y el límite del bote, y `ResumenHoldem.svelte`, que marca las cartas usadas;
    - el registro, las opciones y el catálogo;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-poker-chino`.
