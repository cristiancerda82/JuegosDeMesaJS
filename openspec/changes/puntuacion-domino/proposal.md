## Why

En el Dominó de la app solo se puntúa al final de la mano, con los puntos que les quedan a los rivales. Los juegos de «dominó y cálculo mental», muy jugados en Inglaterra, en los bares de América y en Escandinavia, suman puntos durante la mano según cómo quedan los extremos. Siempre cinco, Treses y cincos y Bergen usan las mismas fichas y la misma línea, y solo cambian la puntuación. El usuario eligió hacerlos como una opción de puntuación del Dominó. Es la segunda parte de la tanda de dominó y dados. Matador cambia la forma de colocar y va en un change propio.

## What Changes

- **Opción «Puntuación» del Dominó**, con cuatro valores:
  - **Clásica:** la de ahora y el valor por defecto.
  - **Siempre cinco** (Muggins): tras cada ficha, si la suma de los extremos es múltiplo de 5, el bando de quien la puso suma esa suma. Un doble en un extremo cuenta sus dos números. Al final de la mano, quien domina se lleva lo que les queda a los rivales, redondeado al múltiplo de 5 más cercano. En el cierre gana la mano más ligera, que se lleva la diferencia, también redondeada. Partida a 100, 150 o 200.
  - **Treses y cincos:** suma 1 punto por cada 3 y 1 por cada 5 que caben en la suma de los extremos cuando es múltiplo: 15 da 8 puntos (5 + 3), 10 da 2, 9 da 3 y 6 da 2. Al final, 1 punto por cada 5 de los que quedan, redondeados igual. Partida a 31, 61 o 121.
  - **Bergen:**
    - Igualar los dos extremos vale 2 puntos con una ficha sencilla y 3 si un extremo es un doble.
    - Salir con un doble vale 2.
    - La mano vale 1 punto para quien domina. En el cierre, el punto es para quien tiene menos dobles y, a igualdad de dobles, menos puntos.
    - La primera mano sale con el doble más bajo.
    - Partida a 10, 15 o 21.
- **Fichas por jugador con doble 6:** en Siempre cinco y en Treses y cincos, 7 con 2 jugadores y 5 con 3 o 4. En Bergen, 6. Con doble 9, las de siempre.
- **La capicúa** queda solo para la puntuación clásica.
- **La partida se decide al acabar la mano:** aunque un bando pase los puntos de la partida en mitad de la mano, la mano se termina, y gana el bando con más puntos.
- **Compatibilidad:** sin la opción, el Dominó es el de antes. Las partidas guardadas y las salas que no traen la opción siguen igual.
- **IA:**
  - la básica valora los puntos que se hacen con cada ficha;
  - la difícil mide lo que gana cada bando en el marcador, también durante la mano.
- **Cliente:**
  - la puntuación en las opciones, con los puntos de la partida que le corresponden. Al elegir Bergen, el robo pasa a «robar una»;
  - en la mesa, los puntos de cada jugada y el marcador al momento;
  - en el resumen de la mano, lo hecho durante la mano y lo del final;
  - la búsqueda por «Siempre cinco», «Muggins», «Treses y cincos» y «Bergen»;
  - la guía;
  - textos en español, inglés y portugués.
- **Red:** la opción se puede usar en las salas. El servidor de Railway debe actualizarse antes que el cliente.

## Capabilities

### New Capabilities

### Modified Capabilities

- `juego-domino`: la opción de puntuación, el reparto según la puntuación, la salida de Bergen, los puntos durante la mano, el final de la mano y el de la partida.
- `ia-jugadores`: la IA básica del Dominó con las puntuaciones nuevas.
- `niveles-ia`: la reconstrucción y la valoración del Dominó con los puntos durante la mano.
- `mesa-cliente`: las opciones del Dominó, los puntos de cada jugada en la mesa y el resumen de la mano.

## Impact

- **Motor:**
  - `engine/src/juegos/domino.ts`: la config gana `puntuacion`, el estado los puntos de la mano en curso y la última jugada los puntos que hizo;
  - `engine/src/ia/domino-basica.ts` y `engine/src/ia/reconstruir/domino.ts`;
  - los tests de los tres.
- **Cliente:**
  - `pantallas/Opciones.svelte` y `mesas/MesaDomino.svelte`;
  - la guía, el catálogo y los textos es, en y pt;
  - el E2E `domino.spec.ts`.
- **Servidor:** no cambia el código, porque el motor valida la config.
