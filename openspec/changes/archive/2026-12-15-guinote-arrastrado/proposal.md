## Why

El libro de Fournier recoge el **Guiñote arrastrado**, de 3, 4 o 5 jugadores, cada uno por su cuenta. Se juega con las reglas del Tute arrastrado, pero con los valores del Guiñote y los cantes con el Rey y la Sota en lugar del Caballo. La suite tiene el Guiñote de 2 y de 4 en parejas, y el Tute arrastrado de 3. Falta poder jugar al Guiñote entre 3 y 5 sin parejas, que es la última variante del Tute y el Guiñote de esta tanda.

## What Changes

- **Opción de modalidad en el Guiñote:** clásico (de 2 o de 4 en parejas, como ahora, por defecto) o **arrastrado** (de 3, 4 o 5, cada uno por su cuenta).
- **Reglas del arrastrado:**
  - **Baraja y valores:** la de 40, con el orden y los tantos del Guiñote: As 11, Tres 10, Rey 4, Sota 3 y Caballo 2, y la Sota por encima del Caballo.
  - **Reparto, sin mazo:**
    - con 3, 13 cartas a cada uno, y la que sobra queda boca arriba como pinte: marca el triunfo y no se juega;
    - con 4, 10 a cada uno; con 5, 8 a cada uno. La última carta, del que reparte, se enseña y marca el triunfo, y es suya.
  - **Cambio del pinte (solo con 3):** durante la primera baza, quien tiene el 7 de triunfo puede cambiarlo por el pinte (el 2 si el pinte es un 7 o menor), como en el Tute arrastrado.
  - **Obligaciones desde la primera baza:**
    - asistir y montar;
    - sin el palo, fallar;
    - pisar el fallo de otro si se puede.
    - Con la opción del contrafallo, quien no puede pisar el fallo de otro echa la carta que quiera. Está desactivada por defecto, como en el Tute arrastrado.
  - **Cantes con el Rey y la Sota:**
    - quien gana una baza puede cantar una pareja que tenga en la mano: las cuarenta en el palo de triunfo y las veinte en los demás;
    - un cante por baza ganada, y las cuarenta antes que las veinte;
    - el tute (los cuatro Reyes o las cuatro Sotas) cierra la mano y gana la partida.
  - **Mano y partida:**
    - quien gana la última baza suma 10 de últimas, y cada uno suma los tantos de sus bazas y sus cantes;
    - los tantos se acumulan de mano en mano, como en el Guiñote, hasta la meta (101 por defecto, o las otras metas de las opciones);
    - gana quien la alcanza con más tantos; con empate en lo más alto se juega otra mano.
- **Lo que no cambia:** el Guiñote clásico de 2 y de 4 en parejas, sus opciones y las partidas guardadas. Las salas y partidas sin la modalidad son del clásico.
- **IA:**
  - **Básica:** con el estilo de la del Tute arrastrado de 3, con los valores del Guiñote y la Sota en los cantes, para 3, 4 y 5 jugadores. Cambia el pinte con el mismo criterio que en el Tute.
  - **Difícil:** simula sobre cartas reconstruidas, con el pinte o la carta enseñada del que reparte a la vista y los fallos vistos.
- **Cliente:**
  - en las opciones del Guiñote, «Modalidad: clásico / arrastrado» y, con el arrastrado, los jugadores (3, 4 o 5) y el contrafallo, en local y en red;
  - la mesa con 2 a 4 rivales, el pinte o la carta de triunfo del que reparte, el botón de cambiar el pinte, los cantes y el tute;
  - el resumen de cada mano con los tantos de cada uno, y la clasificación en la pantalla de fin;
  - la descripción del menú con el arrastrado;
  - la guía con el arrastrado y un ejemplo comprobado con el motor;
  - textos en español, inglés y portugués.

## Capabilities

### New Capabilities
Ninguna.

### Modified Capabilities
- `juego-guinote`: la modalidad arrastrada, de 3 a 5 jugadores.
- `ia-jugadores`: la IA del Guiñote arrastrado.
- `mesa-cliente`: las opciones, la mesa, el resumen y la guía del arrastrado.

## Impact

- `packages/engine`:
  - un motor del arrastrado para 3 a 5 jugadores, parametrizado con los valores de las cartas y la figura del cante;
  - `juegos/guinote.ts`: delega en ese motor cuando la modalidad es el arrastrado;
  - la IA y la reconstrucción del arrastrado;
  - los tests, y una entrada en la tabla de niveles.
- `packages/server`: ningún cambio de código.
- `packages/client`: la mesa y el resumen del arrastrado, las opciones, el fin, los textos, la guía y el E2E.
