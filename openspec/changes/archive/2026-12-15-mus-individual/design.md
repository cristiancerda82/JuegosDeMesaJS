## Context

- **Motor** (`juegos/mus.ts`): es de 4 jugadores fijos en dos parejas.
  - `parejaDe(a) = a % 2` decide quién contesta un envite (los rivales, y si el primero no quiere, su compañero).
  - También decide quién cobra y cuándo un lance no se apuesta (si solo una pareja tiene la jugada).
  - Las piedras y los juegos son pares `[number, number]`, y el conteo suma las jugadas de los dos de la pareja ganadora (`ganador` y `ganador + 2`).
- **IA:** `ia/mus-basica.ts` decide por la fuerza de su mano con umbrales fijos y no mira al compañero. `IAS.mus` usa la básica en normal y en difícil. `SIMULABLE_MUS` existe pero no se usa, y el Mus está fuera de la prueba de fuerza.
- **Cliente:** `MesaMus.svelte` habla de «nosotros» y «ellos», `ConteoMus.svelte` tiene dos columnas y el fin enseña los juegos de las dos parejas.
- **Servidor:** saca los asientos del motor. La sala de espera solo trata como parejas las salas de 4.

## Goals / Non-Goals

**Goals:**
- El Mus de 2 y de 3 cada uno por su cuenta, como opción del Mus, en local y en red.
- Que el Mus de 4 en parejas, sus partidas guardadas y las decisiones de su IA no cambien.

**Non-Goals:**
- El Mus francés de Fournier (otro juego: 5 cartas, sin mus, piedras para quitarse de encima). El usuario eligió el Mus a 2 o 3.
- Una IA difícil por simulación para el Mus.
- Las señas.
- El Mus de 4 o 6 en dos bandos de 2 y 3.

## Decisions

### Generalizar el motor con bandos, sin un motor aparte
Los envites, el conteo y los juegos son los mismos; solo cambia quién es rival y cuántos bandos hay. Se añade:
- `jugadores?: 2 | 3 | 4` a `ConfigMus`. Sin la opción es 4, así que las partidas guardadas siguen igual. `crear` rechaza otro valor.
- `bandoDe(config, asiento)`: con 4, la pareja (`asiento % 2`); con 2 o 3, el propio asiento. `bandos(config)` es 2 con 4 jugadores y el número de jugadores si no. `parejaDe` se queda para el cliente y los tests de parejas.
- Las piedras, los juegos, `piedrasTras`, `juegosTras`, y `apuesta` y `jugadas` del conteo pasan de `[number, number]` a `readonly number[]`, con un valor por bando. Con 4 tienen la misma forma de siempre (longitud 2), y las partidas guardadas se leen igual.
- `EnviteMus.pareja` y `RegistroLanceMus.pareja` guardan el bando, sin renombrarse para no romper las partidas guardadas ni la vista; se documentan como «pareja o jugador».

*Alternativa descartada:* un motor del Mus individual aparte, como en el Guiñote arrastrado. Aquí duplicaría casi todo: los lances, el mus, los descartes, el conteo y la vista.

### Envites con varios rivales: retirarse del lance
En parejas, ante un envite contesta el rival siguiente y, si no lo quiere, su compañero; en cuanto uno quiere, el lance se cierra. Sin parejas no hay compañero que decida por el otro, así que contestan todos:
- **Estado:** se añade `retirados: readonly Asiento[]` (vacío en parejas y al empezar cada lance). `participantes` del lance quita a los retirados.
- **Envite nuevo:** `responde` es la lista de los demás que siguen en el lance, por orden desde el que envida. Al contestar:
  - **no quiero:** retira al jugador y pasa al siguiente de `responde`;
  - **quiero:** anota al jugador en `quisieron` (campo nuevo del envite) y pasa al siguiente;
  - **subir u órdago:** abre un envite nuevo con todos los que siguen en el lance salvo el que sube, incluidos el que envidó y los que habían querido. Lo aceptado hasta entonces queda como `previo`.
- **Al acabar `responde`:** si nadie quiso, el lance se cierra como no querido y cobra el que envidó. Si alguien quiso, se cierra como querido. Si era un órdago, se cuenta la mano en el acto.
- **Quién cobra:** en el conteo, la apuesta querida y el órdago se los lleva el mejor del lance entre los que siguen en él. `ganadorLance` ya recibe la lista de participantes; se le pasa la de los no retirados. Las jugadas de Pares y Juego y la piedra del paso se calculan entre todos los que tienen la jugada, como ahora.
- **En parejas:** el camino de siempre (`quiero` cierra en el acto), para que el Mus de 4 no cambie. Con 2 jugadores, `responde` tiene un solo rival y los dos caminos dan lo mismo; se usa el de bandos.

### Conteo y partida por bandos
- **Conteo:** `contar` recorre los bandos en lugar de `[0, 1]`. La jugada de Pares o Juego suma la mano de cada jugador del bando ganador: los dos de la pareja, o solo él.
- **Fin del juego:** en cuanto un bando llega a los puntos gana el juego y las piedras de todos vuelven a 0.
- **Resultado:** los ganadores son los asientos del bando que llega antes a `juegosParaGanar`, y `puntos` son los juegos de cada asiento.
- **Fin anticipado:** usa los juegos y las piedras por bando.

### IA básica
- **Prudencia con más rivales:** `elegir` resta 0,08 a la fuerza por cada rival que sigue en el lance más allá del primero (sin parejas; en parejas cuenta una sola pareja rival). Así, con 3 jugadores pide más mano para envidar, subir y querer cuando los otros dos siguen en el lance.
- **Lo que no cambia:** el resto de umbrales, el mus y el descarte. En parejas la fuerza no cambia, así que el Mus de 4 decide igual que antes.
- **Simulable:** `SIMULABLE_MUS.valorar` pasa a usar `bandoDe` y la media de los otros bandos, para que siga compilando y sea correcto si algún día se usa.

### Cliente
- **Opciones:** «Jugadores: 2 / 3 / 4 en parejas», con 4 por defecto, en local y en red.
- **`MesaMus`:**
  - con 2 o 3, el marcador da las piedras y los juegos de cada jugador con su nombre («Tú», «Rival 1»…), sin «nosotros» ni «ellos»;
  - los textos de los lances dicen quién cobra por su nombre;
  - un retirado lleva la marca «Se retira» en su asiento.
- **`ConteoMus`:** una columna por bando, empezando por el del jugador.
- **Fin:** la clasificación por juegos de cada jugador.
- **Guía:** una sección «Mus de 2 o de 3» con un ejemplo de envite con 3 en el que se retira uno y cobra el mejor de los que siguen, comprobado con el motor.

## Risks / Trade-offs

- [Cambiar `[number, number]` por `number[]` toca muchas líneas del cliente] → En parejas la longitud sigue siendo 2; los tests de parejas y el E2E del Mus comprueban que no cambia nada.
- [La regla de retirarse con 3 no viene en los libros, que solo dicen que el Mus «puede jugarse individualmente»] → Es la forma natural de llevar el envite entre varios. Se explica en la guía y en las opciones.
- [Con 3, el Mus dura más: hay más manos por juego porque las piedras se reparten entre tres] → Se ofrecen los juegos a 30 y al mejor de 1, como ahora.
- [La IA sin parejas es sencilla] → Como en parejas; se comprueba que la normal gana a la fácil.
