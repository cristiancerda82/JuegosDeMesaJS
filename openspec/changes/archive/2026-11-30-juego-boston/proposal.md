## Why

El último juego de bazas con contrato recomendado en la revisión de los libros es el **Boston**. Lo recogen los dos libros: «Juegos de cartas» (el «Boston de Nantes») y Núñez Elvira, que lo atribuyen a los bostonianos sitiados en la Guerra de la Independencia. Es un whist de cuatro jugadores sin parejas fijas:
- antes de jugar, cada uno puede pedir hacer 5 bazas solo («Pido»), asociarse con quien pidió para hacer 8 entre los dos («Sostengo») o comprometerse a hacer 8 él solo («Independencia»);
- la Jota de diamantes, «el boston», es la carta más fuerte, por encima incluso del As de triunfo;
- se juega con fichas: un plato que se lleva quien cumple y que dobla quien no cumple.

La suite ya tiene el Whist (13 cartas a cada uno, triunfo con la última carta del repartidor), la mesa de bazas para 4 y la carta que cambia de palo del Euchre.

## What Changes

- Nuevo juego **Boston** para 4 jugadores, cada uno por su cuenta (con socio ocasional), contra la IA y en red.
  - **Baraja y reparto:** la francesa de 52 cartas, 13 a cada uno. La última, la del que reparte, se descubre y marca el triunfo, y se la queda el que reparte.
  - **El boston:** la Jota de diamantes (o la de corazones, si el triunfo es diamantes) cuenta como triunfo y es la carta más alta.
  - **Hablar:** desde la izquierda del que reparte, cada uno habla una vez:
    - **Paso.**
    - **Pido:** 5 bazas él solo.
    - **Sostengo:** se asocia con quien pidió, y entre los dos tienen que hacer 8.
    - **Independencia:** 8 bazas él solo; anula lo anterior y nadie más puede declarar.
  - **Si todos pasan:** el mismo repartidor vuelve a repartir.
  - **Bazas:** sale el de la izquierda del que reparte; hay que seguir el palo si se puede y, si no, se echa cualquier carta, sin obligación de fallar. Gana el triunfo más alto o, sin triunfos, la carta más alta del palo de salida.
  - **Fichas:**
    - **El plato:** con 20 fichas (8 del que reparte y 4 de cada uno de los demás); se lo lleva quien cumple.
    - **Pido:** cada baza de más la paga cada uno de los demás con 1 ficha. Quien no cumple dobla el plato y paga 1 ficha a cada uno por baza que le falte.
    - **Sostengo:** lo mismo, entre los dos.
    - **Independencia:** se cobran o se pagan 10 fichas de cada uno.
    - **Capote:** quien hace las 13 bazas cobra 16 fichas de cada uno.
  - **Partida:** un número de manos jugadas (4, 8 o 12); gana quien acaba con más fichas.
- **IA del Boston en los tres niveles:**
  - **Normal:** cuenta las bazas que espera hacer con el boston, los triunfos altos, sus triunfos de sobra y los Ases y Reyes acompañados, y con esa cuenta pide, sostiene, declara independencia o pasa. Después juega como la del Whist, con los de su bando de compañeros.
  - **Fácil:** se equivoca a veces.
  - **Difícil:** simula cada decisión hasta el final de la mano.
- El servidor de salas admite el Boston como un juego más en red.
- **Cliente:**
  - el Boston en el menú (familia «Bazas con contrato o subasta»), con la opción de manos;
  - una mesa de bazas con el triunfo, el boston, el plato, las fichas de cada uno, lo que ha dicho cada uno y los botones para hablar;
  - el resumen de cada mano con el contrato, las bazas y lo que cobra o paga cada uno;
  - el fin de partida con las fichas;
  - la guía con sus ejemplos comprobados con el motor y su historia;
  - el consejo del modo asistido.
- **Fuera de alcance:** las variantes de Núñez sin obligación de seguir el palo, los honores y las «remuneraciones de bazas» de otros Boston, y una segunda vuelta de declaraciones.

## Capabilities

### New Capabilities
- `juego-boston`: reglas del Boston:
  - baraja, reparto y triunfo;
  - el boston;
  - hablar: paso, pido, sostengo e independencia;
  - bazas y obligaciones;
  - fichas y plato;
  - fin de la partida;
  - vista del jugador.

### Modified Capabilities
- `ia-jugadores`: se agrega la IA básica del Boston.
- `niveles-ia`: el Boston entra en la lista de juegos con tres niveles, con su reconstrucción.
- `mesa-cliente`: el menú incluye el Boston con su mesa y su fin de partida.
- `menu-juegos`: el Boston entra en la familia «Bazas con contrato o subasta».

## Impact

- `packages/engine`:
  - **Nuevos:** `juegos/boston.ts`, `ia/boston-basica.ts` e `ia/reconstruir/boston.ts`, con sus tests y la suite genérica del contrato.
  - **Registro:** en `IAS`, en `red.ts`, en la tabla de niveles y en las pruebas de reconstrucción.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - **Nuevos:** `MesaBoston.svelte` y `ResumenBoston.svelte`.
  - **Cambian:** el registro de juegos y las opciones, el catálogo y el modo asistido, los textos y la guía con sus ejemplos, la pantalla de fin y los E2E.
- No hay dependencias nuevas.
- Las reglas son las del Boston de Nantes de «Juegos de cartas»; donde no concreta (cómo se reparte el plato entre dos socios, qué pasa con el plato al final), se dice en el diseño.
