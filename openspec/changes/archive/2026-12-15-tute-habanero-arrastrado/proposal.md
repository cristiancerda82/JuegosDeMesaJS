## Why

El libro de Heraclio Fournier llama al Tute habanero «la modalidad preferida para dos jugadores» y explica para tres el Tute arrastrado o indómito; Huéscar también lo recoge. El Tute de la suite ya tiene casi todo lo que necesitan los dos:
- **Con 2 jugadores**, las 8 cartas con robo, la muestra, el cambio del 7 y los cantes son ya los del habanero. Le faltan su obligación de echar triunfo a triunfo mientras hay baceta, que el tute de reyes o caballos no valga y, sobre todo, el **capote**: cantar al acabarse el mazo que se ganarán las ocho bazas que quedan, y ganar la mano si se consigue o perderla si no.
- **Con 3 jugadores**, las 13 cartas y el pinte son ya los del arrastrado. Le faltan el cambio del pinte por el 7 antes de empezar y la obligación de cantar las cuarenta antes que las veinte. El contrafallo ya es la opción de sobrefallo libre.

Es la primera variante de la tanda. El Tute cabrón (el que pierde es quien queda en medio, sin triunfo hasta el primer cante) y el Guiñote arrastrado (de 3 a 5, cada uno por su cuenta) cambian mucho más el juego y van en sus propios changes.

## What Changes

- **Modalidad del Tute de 2: clásica (por defecto) o habanero.** En el habanero:
  - **Con baceta**, si sale triunfo hay que echar triunfo si se tiene, sin obligación de montar. Con cualquier otra salida se puede echar cualquier carta, como ahora.
  - **Sin baceta**, las obligaciones de siempre: asistir, montar y fallar.
  - **El tute de reyes o caballos no vale:** no se puede cantar.
  - **Capote:** al acabarse el mazo (con la muestra), en la primera de las ocho bazas que quedan, cada jugador puede cantar capote en su turno, antes de echar su carta. Si quien lo canta gana las ocho bazas, gana la mano sean cuales sean los puntos; en cuanto el rival gana una, la mano termina y la gana el rival.
  - El resto, como el Tute clásico de la suite: los cantes de 20 y 40, el cambio del 7, los 10 de últimas, gana la mano quien suma más puntos y la partida a una mano o al mejor de 3 o 5.
- **El Tute de 3 pasa a ser el Tute arrastrado:**
  - **Cambio del pinte:** durante la primera baza, quien tiene el 7 de triunfo (el 2 si el pinte es un 7 o menor) puede cambiarlo por el pinte en su turno, antes de echar su carta. El 7 queda en la mesa como pinte. La opción del cambio del 7 lo permite o lo quita.
  - **Las cuarenta antes que las veinte:** quien puede cantar las cuarenta no puede cantar las veinte antes que ellas.
  - **El contrafallo** es la opción de sobrefallo libre que ya existe; con 3 jugadores la opción lo explica con ese nombre.
- **Las partidas guardadas y las salas sin la modalidad** siguen siendo del Tute clásico, y las de 3 solo ganan el cambio del pinte y el orden de los cantes.
- **IA:**
  - **Normal en el habanero:** al acabarse el mazo conoce la mano del rival (son las cartas que faltan por salir), así que canta capote solo si una búsqueda exacta asegura las ocho bazas. Si el rival canta capote, gana una baza en cuanto puede.
  - **Normal en el arrastrado:** cambia el pinte salvo que el 7 sea su único triunfo y el pinte no sea el As, como aconseja el libro.
  - **Difícil:** la misma regla del capote, y simula el resto con las reglas de la modalidad.
- **Cliente:**
  - la opción de modalidad (clásica o habanero) con 2 jugadores, en local y al crear una sala en red;
  - con 3, la opción de jugadores dice «Tute arrastrado» y la del cambio se llama «Cambio del pinte», solo con sí o no;
  - en la mesa, el botón «Capote», el aviso de quién lo cantó y, con 3, el botón de cambiar el pinte;
  - en el resumen de la mano, el capote hecho o fallido;
  - la guía del Tute con el habanero, el capote y el arrastrado, y un ejemplo de capote comprobado con el motor;
  - textos en español, inglés y portugués.

## Capabilities

### New Capabilities
Ninguna.

### Modified Capabilities
- `juego-tute`: la modalidad habanero con el capote, y el cambio del pinte y el orden de los cantes con 3 jugadores.
- `ia-jugadores`: la IA básica del Tute con el capote y el cambio del pinte.
- `mesa-cliente`: la opción de modalidad, el capote y el cambio del pinte en la mesa, y la guía.

## Impact

- `packages/engine`:
  - `juegos/tute.ts`: `modalidad` en la config, las obligaciones con baceta, el capote, el cambio del pinte y el orden de los cantes;
  - `ia/tute-basica.ts` (capote seguro y cambio del pinte) e `ia/reconstruir/tute.ts` (el estado del capote);
  - los tests.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - `MesaTute.svelte` y su resumen;
  - las opciones del Tute;
  - los textos, la guía y su ejemplo;
  - el asistente;
  - el E2E.
