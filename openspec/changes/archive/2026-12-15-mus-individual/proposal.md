## Why

Fournier recoge que el Mus «puede jugarse individualmente entre dos o más jugadores», aunque lo habitual sea de 4 en parejas. La suite solo tiene el Mus de 4 en parejas: no se puede echar un Mus de 2 ni de 3 sin buscar cuatro jugadores. Es la siguiente variante de la tanda.

## What Changes

- **Opción de jugadores en el Mus:** 4 en parejas (como ahora, por defecto), o 2 o 3 cada uno por su cuenta.
- **Lo que no cambia sin parejas:**
  - la baraja, las 4 cartas, el mus y los descartes;
  - los cuatro lances con las mismas jugadas;
  - los envites de 2 y 5, el órdago, el conteo, y los juegos a 30 o 40 al mejor de 1, 3 o 5.
  - La mano es el siguiente al que reparte, gana los empates, y el reparto pasa al siguiente en cada mano.
- **Cada uno por su cuenta:**
  - Las piedras y los juegos son de cada jugador. Cobra sus jugadas de Pares y Juego quien gana el lance, solo por su mano.
  - Un lance no se apuesta si solo un jugador tiene la jugada; ese jugador cobra sus jugadas en el conteo.
- **Envites con 3:**
  - **Contestar:** ante un envite contestan, por orden, los demás que juegan el lance. Cada uno puede querer, no querer, subir o echar un órdago.
  - **No querer:** quien no quiere se retira del lance y ya no puede cobrar su apuesta.
  - **Subir:** una subida abre un envite nuevo, que contestan los que siguen en el lance.
  - **Nadie lo quiere:** el que envidó cobra lo aceptado antes (o 1 piedra).
  - **Alguien lo quiere:** la apuesta la cobra en el conteo el mejor del lance entre los que siguen en él.
  - **Órdago querido:** se comparan solo las manos de quien lo echó y de quienes lo quisieron; el mejor gana el juego.
  - Con 2 jugadores todo esto es lo mismo que en parejas, con un solo rival.
- **Partida:** gana el primero que gana 1 juego, 2 o 3, según la opción.
- **Compatibilidad:** las partidas guardadas y las salas sin la opción son del Mus de 4 en parejas.
- **IA:**
  - Los niveles, como en parejas: la fácil con errores, y la normal y la difícil con la básica, que decide por la fuerza de su mano.
  - Sin parejas, la básica pide más mano para envidar y querer cuantos más rivales siguen en el lance.
- **Cliente:**
  - **Opciones:** jugadores 2, 3 o 4 en parejas, en local y en red.
  - **Mesa:** con 1 o 2 rivales, las piedras y los juegos de cada uno.
  - **Resumen y fin:** el resumen de la mano con una columna por jugador, y la clasificación en la pantalla de fin.
  - **Guía:** la variante, con un ejemplo comprobado con el motor.
  - **Textos:** en español, inglés y portugués.

## Capabilities

### New Capabilities
Ninguna.

### Modified Capabilities
- `juego-mus`: el Mus de 2 o 3 jugadores cada uno por su cuenta.
- `ia-jugadores`: las IAs del Mus sin parejas.
- `mesa-cliente`: las opciones, la mesa, el conteo, el fin y la guía del Mus sin parejas.

## Impact

- `packages/engine`:
  - `juegos/mus.ts`: la opción `jugadores` y los bandos (pareja o jugador);
  - las piedras y los juegos pasan a una lista por bando;
  - los envites con varios rivales y los que se retiran del lance;
  - la IA básica, con los rivales que siguen en el lance, y la reconstrucción del Mus con los bandos;
  - los tests y las entradas de la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`: `MesaMus`, `ConteoMus`, el fin, las opciones, los textos, la guía y el E2E.
