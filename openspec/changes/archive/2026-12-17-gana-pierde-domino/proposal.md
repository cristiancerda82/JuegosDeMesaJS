## Why

El Gana-pierde es el dominó al revés: gana la mano quien se queda con el peor juego, el que tiene más puntos en la mano cuando termina. Usa las mismas fichas, la misma línea y las mismas reglas de poner que el Dominó; solo cambia quién gana la mano. El usuario eligió añadirlo como un valor más de la opción «Puntuación» del Dominó, para 3 o 4 jugadores, como en la *Enciclopedia de los juegos de mesa 2000*. Es la penúltima parte de la tanda de dominó y dados; la Garrafina va en un change propio.

## What Changes

- **«Gana-pierde», un quinto valor de la opción «Puntuación» del Dominó:**
  - solo con doble 6, de 3 o 4 jugadores y cada uno por su cuenta, con 7 fichas a cada uno: con 3 quedan 7 en el pozo y con 4, ninguna;
  - se pone con las reglas de siempre; quien tiene ficha que case está obligado a ponerla;
  - la mano termina igual que en el Dominó, con dominó o con cierre;
  - gana la mano quien tiene más puntos en la mano al terminar, y suma los puntos que les quedan a los demás. Quien domina se queda sin puntos, así que no gana nunca. Si dos empatan con lo más, nadie suma;
  - la primera mano sale con el doble más alto, como en la clásica; las siguientes, quien ganó la anterior;
  - partida a 50, 100 o 200 puntos, a 100 por defecto. Gana quien llega antes.
- **La partida rechaza** el Gana-pierde con 2 jugadores, con parejas, con doble 9 o con capicúa.
- **Compatibilidad:** las partidas guardadas y las salas de antes no cambian.
- **IA:**
  - la básica suelta las fichas ligeras y se guarda las pesadas;
  - la difícil valora la simulación al revés: quedarse con más puntos que los demás.
- **Cliente:**
  - «Gana-pierde» en la elección «Puntuación»; al elegirlo, solo se ofrecen 3 o 4 jugadores, cada uno por su cuenta, con doble 6 y sin capicúa;
  - el resumen de la mano dice quién gana con el peor juego;
  - el consejo del modo asistido para el Gana-pierde;
  - la búsqueda por «Gana-pierde» y «Dominó a perder»;
  - la guía, con un ejemplo comprobado;
  - textos en español, inglés y portugués.
- **Red:** la opción se puede usar en las salas. El servidor de Railway debe actualizarse antes que el cliente.

## Capabilities

### New Capabilities

### Modified Capabilities

- `juego-domino`: la puntuación Gana-pierde, sus jugadores y su reparto, quién gana la mano y los puntos de la partida.
- `ia-jugadores`: la IA básica del Dominó en el Gana-pierde.
- `niveles-ia`: la valoración de la IA difícil del Dominó en el Gana-pierde.
- `mesa-cliente`: las opciones del Dominó con el Gana-pierde y su resumen de la mano.

## Impact

- **Motor:**
  - `engine/src/juegos/domino.ts`: el valor `'ganaPierde'` de `PuntuacionDomino`, su validación, sus puntos de partida y el ganador de la mano;
  - `engine/src/ia/domino-basica.ts` y `engine/src/ia/reconstruir/domino.ts`;
  - los tests de los tres.
- **Cliente:**
  - `pantallas/Opciones.svelte` y `mesas/MesaDomino.svelte`;
  - la guía, el catálogo, el modo asistido y los textos es, en y pt;
  - el E2E `domino.spec.ts`.
- **Servidor:** no cambia el código, porque el motor valida la config.
- **Dependencia:** las specs parten de las de `puntuacion-domino`, que hay que archivar antes que este change.
