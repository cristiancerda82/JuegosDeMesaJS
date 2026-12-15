## Why

El Tute cabrón de Huéscar es, en lo esencial, el Tute gana-pierde que la suite ya tiene, tomado de Núñez Elvira. En los dos:
- se juega sin triunfo hasta que el Rey y el Caballo de un palo caen en la misma baza;
- las cuarenta fijan el triunfo y los siguientes cantes valen veinte;
- pierde la mano quien queda en medio.

Huéscar añade la partida de 4 con la baraja de 40, dos casos en los que se pierde la mano aunque no se esté en medio (no hacer ninguna baza y pasar de 100) y otro criterio para los empates. El usuario ha elegido hacerlo como variante del Tute gana-pierde, no como juego aparte: así no hay dos juegos casi iguales en el menú.

## What Changes

- **Opción de reglas en el Tute gana-pierde:** gana-pierde (de Núñez, por defecto) o **cabrón** (de Huéscar).
- **Con las reglas del cabrón:**
  - **Jugadores:** 3 (por defecto) o 4. Con 4 se usa la baraja de 40 y cada uno recibe 10 cartas; con 3, sin los doses, 12 cartas, como ahora.
  - **Quién pierde la mano:**
    1. quien no ha hecho ninguna baza (todos los que estén así);
    2. si no hay ninguno, quien pasa de 100 tantos;
    3. si tampoco, quien queda estrictamente en medio (ni el máximo ni el mínimo); con 4 pueden ser dos;
    4. si nadie queda en medio por los empates, pierden los empatados. Con 3 jugadores, por ejemplo con 15, 15 y 100, pierden los dos de 15; con los tres empatados pierden los tres.
  - **Fin de la partida:** al llegar alguien al límite de penalizaciones (3 o 6, como ahora). Si varios empatan con menos, se juega otra mano hasta que haya un único ganador.
  - **Dos parejas en la misma baza** (solo es posible con 4): se cantan las dos. La primera que se completó vale 40 si aún no hay triunfo y fija el triunfo; la otra vale 20.
- **Lo que no cambia:** el orden y los tantos de las cartas, las obligaciones, los cantes automáticos, el triunfo del primer cante y el límite. Las partidas guardadas y las salas sin la opción siguen con las reglas de Núñez y 3 jugadores.
- **IA:**
  - **Normal:** con las reglas del cabrón, si va a por el mínimo y aún no tiene ninguna baza, gana una barata en cuanto puede. Si va a por el máximo, entrega la baza cuando ganarla la haría pasar de 100. Con 4 jugadores rebaja el umbral de mano fuerte a lo que toca a cada uno.
  - **Difícil:** la misma simulación, con la reconstrucción de la baraja y los jugadores de la partida, y la valoración con quién pierde según las reglas.
- **Cliente:**
  - en las opciones del Tute gana-pierde, «Reglas: gana-pierde (Núñez) / cabrón (Huéscar)» y, con el cabrón, los jugadores (3 o 4), en local y en red;
  - la mesa y el resumen de la mano con 4 jugadores;
  - el motivo de cada penalización en el resumen: sin bazas, más de 100 o en medio;
  - la guía del Tute gana-pierde con la variante del cabrón y un ejemplo de quién pierde comprobado con el motor;
  - en la ficha del menú, «también conocido como Tute cabrón» para que se encuentre al buscarlo.

## Capabilities

### New Capabilities
Ninguna.

### Modified Capabilities
- `juego-tute-gana-pierde`: las reglas del cabrón (4 jugadores, sin bazas, más de 100, empates y desempate de la partida).
- `ia-jugadores`: la IA básica con las reglas del cabrón.
- `mesa-cliente`: la opción de reglas y jugadores, la mesa con 4, los motivos y la guía.

## Impact

- `packages/engine`:
  - `juegos/tute-gana-pierde.ts`: `reglas` y `jugadores` en la config, la baraja y el reparto con 4, `perdedoresCabron`, las dos parejas, el fin con desempate y los motivos en el resultado de la mano;
  - `ia/tute-gana-pierde-basica.ts` e `ia/reconstruir/tute-gana-pierde.ts`;
  - los tests.
- `packages/server`: ningún cambio de código.
- `packages/client`:
  - `MesaTuteGanaPierde.svelte` y su resumen;
  - las opciones;
  - los textos y la guía;
  - el E2E.
