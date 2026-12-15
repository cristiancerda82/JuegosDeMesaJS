## Why

Hoy el Dominó solo se juega de una manera: doble 6, 7 fichas por jugador, robar hasta poder colocar, y de 2 a 4 jugadores. En España y en Latinoamérica se juega con otras reglas de la casa. La más conocida es el dominó cubano de doble 9, de hasta 6 jugadores. También cambia cómo se roba del pozo, y en muchos sitios la capicúa vale doble. Es la primera parte de la tanda de dominó y dados que eligió el usuario.

## What Changes

- **Fichas: doble 6 o doble 9.**
  - Con doble 9 (el «dominó cubano») se juega con 55 fichas, del blanco al nueve doble, y de 2 a 6 jugadores.
  - Cada jugador recibe 10 fichas, salvo con 6, que recibe 9. El pozo queda en 35, 25, 15, 5 o 1 fichas.
  - Con 4 jugadores hay parejas, como con el doble 6. Con 5 y 6, cada uno juega por su cuenta.
  - La línea tiene dos extremos, como siempre; no hay spinner.
- **Modo de robo.** Tres valores:
  - robar hasta poder colocar: es el de ahora y el valor por defecto;
  - robar una ficha: si casa, se pone; si no, se pasa el turno;
  - sin robar: el pozo se queda apartado y quien no puede poner, pasa.
- **Capicúa.** Opción desactivada por defecto. Si se gana la mano con una ficha que casa en los dos extremos y estos son distintos, los puntos de la mano valen el doble. Vale con cualquier juego de fichas.
- **El cierre de la mano.** La mano termina con cierre cuando nadie puede poner y nadie puede robar. Esto incluye el caso «sin robar» con fichas en el pozo.
- **Compatibilidad:** sin opciones nuevas, el Dominó es el de antes. Las partidas guardadas y las salas que no traen las opciones siguen igual.
- **IA:**
  - la básica sirve para todas las opciones;
  - la difícil reconstruye con el juego de fichas de la partida;
  - con «robar una», si la ficha robada casa, la pone.
- **Cliente:**
  - las opciones: fichas, jugadores (hasta 6 con doble 9), modo de robo (solo si hay pozo) y capicúa;
  - las fichas de 7, 8 y 9 puntos;
  - la mesa con hasta 5 rivales;
  - el aviso de capicúa en el resumen de la mano;
  - la búsqueda por «cubano» y «capicúa»;
  - la guía con las opciones nuevas;
  - textos en español, inglés y portugués.
- **Red:** las opciones también se pueden usar en las salas. El servidor de Railway debe actualizarse antes que el cliente.

## Capabilities

### New Capabilities

### Modified Capabilities

- `juego-domino`: las fichas y el reparto según el juego de fichas, los jugadores de 2 a 6 con doble 9, los tres modos de robo, el cierre y la capicúa.
- `ia-jugadores`: la IA básica del Dominó con «robar una» y con el doble 9.
- `niveles-ia`: la reconstrucción del Dominó con el juego de fichas de la partida.
- `mesa-cliente`: las opciones del Dominó, la mesa con hasta 6 jugadores y la capicúa en el resumen.

## Impact

- **Motor:**
  - `engine/src/juegos/domino.ts`: la config gana `fichas`, `robo` y `capicua`, y el estado gana `robada`;
  - `engine/src/ia/domino-basica.ts` y `engine/src/ia/reconstruir/domino.ts`;
  - tests de los tres.
- **Cliente:**
  - `pantallas/Opciones.svelte` y `mesas/MesaDomino.svelte`;
  - `tablero/puntos.ts`, con los puntos del 7, el 8 y el 9;
  - la guía y el ejemplo del dominó;
  - el catálogo y los textos es, en y pt;
  - los E2E `domino.spec.ts` y `red.spec.ts`.
- **Servidor:** no cambia el código: el motor valida la config.
