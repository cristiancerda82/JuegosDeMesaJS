## Why

El Póker chino (Pusoy, o Chinese Poker cerrado) es la forma de póker sin apuestas que recoge el libro de Huéscar: cada uno ordena sus 13 cartas en tres manos de póker y se comparan fila por fila. No hay faroles ni fichas que arriesgar, así que encaja en una app de juegos de mesa mejor que el póker de apuestas, y reutiliza el valor de las manos del Texas Hold'em. Es además el primer juego de la suite en el que todos colocan sus cartas a la vez.

## What Changes

- Nuevo juego **Póker chino**, de 2 a 4 jugadores cada uno por su cuenta (4 por defecto), contra la IA y en red, con la baraja francesa de 52 cartas.
- **El reparto:** 13 cartas a cada jugador; con menos de 4 jugadores, las sobrantes no se usan.
- **Colocar las cartas:** todos a la vez, cada uno forma tres filas boca abajo:
  - **arriba**, de 3 cartas;
  - **en medio**, de 5;
  - **abajo**, de 5.
  - La fila de abajo MUST valer al menos tanto como la del medio, y la del medio al menos tanto como la de arriba. Si no, la mano es **falta**.
  - Se coloca carta a carta y se puede quitar una carta colocada mientras no se confirme. Cuando las 13 están colocadas, el jugador confirma.
  - Los demás solo ven si cada rival ya ha confirmado.
- **Las manos:** las del póker. En la fila de arriba solo cuentan la carta alta, la pareja y el trío; las escaleras y los colores no cuentan en 3 cartas.
- **La comparación:** cuando todos han confirmado, se enseñan las filas y cada jugador se compara con cada rival, fila por fila:
  - cada fila ganada vale +1 y cada fila perdida −1; el empate vale 0;
  - quien gana las tres filas a un rival le hace **scoop**: +6 en vez de +3;
  - quien hace falta paga 6 a cada rival que no la hace; entre dos faltas no se paga nada.
- **Los naturales** (opción activada por defecto): si las 13 cartas forman una de estas jugadas, el jugador cobra sus puntos de cada rival sin comparar filas:
  - **dragón:** 13 cartas de valores distintos, del 2 al As (13 puntos);
  - **seis parejas** (6 puntos);
  - **tres escaleras**, una en cada fila (4 puntos);
  - **tres colores**, uno en cada fila (3 puntos).
  - Entre dos naturales cobra el mayor, y si son iguales no se paga nada.
  - El dragón y las seis parejas se reconocen al repartir. Las tres escaleras y los tres colores, al confirmar las filas.
- **La partida:** se juegan 4, 8 o 12 manos (8 por defecto), y gana quien suma más puntos. Los puntos suman cero entre todos.
- **Opciones:**
  - el número de jugadores;
  - el número de manos;
  - los naturales;
  - el nivel de la IA;
  - el modo asistido.
- **IA del Póker chino:**
  - la normal recorre todas las formas de colocar sus 13 cartas sin falta y elige la que más vale según una tabla de lo probable que es ganar cada fila con cada jugada;
  - la difícil prueba sus mejores colocaciones contra manos de los rivales repartidas al azar;
  - la fácil se equivoca a veces.
- El servidor de salas admite el Póker chino como un juego más en red.
- **Cliente:**
  - una mesa con la mano, las tres filas para colocar tocando la carta y la fila, quitar cartas, confirmar y un aviso si las filas hacen falta;
  - lo que ha confirmado cada rival;
  - la comparación de cada mano, con las filas de todos y los puntos de cada pareja de jugadores, hasta seguir;
  - la tabla de puntos en la pantalla de fin;
  - el Póker chino en la familia «Envite y apuestas», con el resto del póker;
  - la guía con ejemplos comprobados con el motor y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:**
  - las regalías (royalties) por jugadas fuertes en cada fila;
  - rendirse pagando 2;
  - el Póker chino descubierto (OFC), el Pineapple y la Fantasy Land.

## Capabilities

### New Capabilities
- `juego-poker-chino`: reglas del Póker chino:
  - el reparto;
  - colocar y confirmar las filas;
  - el valor de cada fila y la falta;
  - la comparación y los puntos;
  - los naturales;
  - el fin de la partida;
  - la vista.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Póker chino.
- `niveles-ia`: el Póker chino entra en los juegos con tres niveles.
- `mesa-cliente`: el menú incluye el Póker chino con su mesa y su fin de partida.
- `menu-juegos`: el Póker chino entra en la familia «Envite y apuestas».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/poker-chino.ts` e `ia/poker-chino-basica.ts`, con sus tests y la suite genérica del contrato.
  - **Reutiliza:** `valorMano5` y las categorías de `holdem-manos.ts`.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en el fin anticipado.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevo:** `mesas/MesaPokerChino.svelte`.
  - **Cambian:**
    - el registro (como juego simultáneo, igual que el Burro), las opciones y el catálogo;
    - los textos en tres idiomas, la guía y sus ejemplos;
    - la pantalla de fin, los E2E y la ficha de Play.
- No hay dependencias nuevas.
- Se archiva después de `juego-tomate`.
