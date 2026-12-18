## Context

El Dominó (`engine/src/juegos/domino.ts`) tiene hoy fijas varias cosas:
- las 28 fichas en `FICHAS_DOMINO` y 7 por jugador en `FICHAS_MANO_DOMINO`;
- un solo modo de robo: `accionesLegales` ofrece «robar» mientras queda pozo, y el turno no cambia al robar;
- el cierre cuando no hay pozo y nadie puede poner.

Lo usan, además del propio juego:
- la IA básica (`ia/domino-basica.ts`), que solo mira la vista;
- la reconstrucción (`ia/reconstruir/domino.ts`), que saca las fichas ocultas de `FICHAS_DOMINO`;
- la sesión (`DEF_DOMINO`), las opciones con `dominoModo` y la mesa `MesaDomino.svelte`;
- `FichaDomino.svelte`, que dibuja los puntos con `PUNTOS` de `tablero/puntos.ts`, hoy solo del 0 al 6;
- en red, `JUEGOS_EN_RED.domino`, que valida la config con `crear`.

## Goals / Non-Goals

**Goals:**
- Doble 9 de 2 a 6 jugadores, tres modos de robo y la capicúa, como opciones combinables.
- Sin las opciones, el Dominó de siempre, con las partidas guardadas y las salas de antes.

**Non-Goals:**
- El spinner (la cruz del primer doble).
- Equipos con 5 o 6 jugadores.
- El tren mexicano y los juegos de puntos de cinco, que van en changes propios.

## Decisions

1. **La config se amplía con campos opcionales.** Son `fichas?: 6 | 9`, `robo?: 'hastaPoder' | 'una' | 'sinRobo'` y `capicua?: boolean`. Unas funciones `fichasDe(config)`, `roboDe(config)` y `capicuaDe(config)` dan el valor por defecto cuando falta, igual que en las opciones de otros juegos. Así una partida guardada o una sala antigua, sin esos campos, sigue siendo el doble 6 de siempre. `CONFIG_DOMINO_POR_DEFECTO` no los incluye, para que la config por defecto y su serialización no cambien.
2. **El juego de fichas se genera.** `fichasDomino(max)` sustituye a la lista fija y `FICHAS_DOMINO` se queda como `fichasDomino(6)`, que usan el Barbu y otros. El número de fichas por mano sale de `fichasPorMano(config)`: 7 con doble 6, 10 con doble 9 y 9 con doble 9 a 6. `crear` rechaza más de 4 jugadores con doble 6, más de 6 con doble 9 y las parejas sin 4 jugadores.
3. **«Robar una» con un campo nuevo, `robada`.** El estado gana `robada: FichaDomino | null`, que falta en los estados guardados y se lee como `null`.
   - Al robar, si la ficha casa, `robada` la guarda, el turno sigue y las jugadas legales son solo las puestas de esa ficha.
   - Si no casa, el turno pasa y se apuntan los extremos en `noTiene`.
   - La vista incluye `robada` solo para su dueño.

   La alternativa, una fase aparte, obligaría a tocar la mesa y la IA más de lo necesario: con las jugadas legales ya restringidas, la IA y la mesa funcionan sin saber el modo.
4. **«Sin robar» deja el pozo quieto.** `accionesLegales` ofrece «pasar» aunque haya pozo, y el cierre se comprueba con `nadiePuedeSeguir(e)`: nadie puede poner y, o no se puede robar en este modo, o no queda pozo. Esto sustituye a la condición `pozo.length === 0 && !alguienPuede`.
5. **Lo apuntado se olvida al robar.** En cualquier modo, robar borra lo apuntado de quien roba, porque la ficha nueva puede tener esos números. Hoy no pasa porque en «hasta poder» nadie roba después de pasar. Con «robar una» sí puede pasar, y la reconstrucción no debe dar por hecho algo falso.
6. **Capicúa.** En `transicion`, antes de poner la última ficha, se guarda si casaba con los dos extremos y estos eran distintos. `cerrarMano` recibe ese dato, multiplica por 2 los puntos y apunta `capicua: true` en el resultado de la mano. El campo es opcional en `ResultadoManoDomino`, para los resultados ya guardados.
7. **La salida.** La primera mano sigue saliendo con el doble más alto, que con doble 9 puede ser el 9-9. No hace falta cambiar `primeraSalida`, porque ya busca el mayor doble repartido.
8. **IA.** La básica no cambia. Con «robar una», la única jugada tras robar una ficha que casa es ponerla, y lo demás ya depende solo de la vista.
   - La parte de parejas usa `config.parejas`, que con 5 y 6 jugadores es `false`.
   - La difícil reconstruye a partir de `fichasDomino(fichasDe(config))` y copia `robada` de la vista.
   - Los tests prueban partidas completas con todas las combinaciones y la fuerza contra el azar con doble 9.
9. **Cliente.**
   - **Opciones:** `dominoModo` se sustituye por las fichas y los jugadores (2, 3, 4 en parejas, 4 sin parejas, y con doble 9 también 5 y 6). El robo solo se muestra si hay pozo, es decir, si las fichas por jugador por los jugadores no las agotan, y la capicúa es un interruptor.
   - **Puntos de las fichas:** `PUNTOS` gana el 7 (el 6 más el centro), el 8 (tres columnas sin el centro) y el 9 (tres por tres), dibujados en el cuadrado de 100.
   - **Mesa:** la cabecera de rivales ya se reparte con `n`; se comprueba a 360 px con cinco rivales.
   - **Resumen:** muestra «Capicúa» cuando el resultado lo dice.
10. **Red.** No cambia el código del servidor: `crear` valida la config. El servidor de Railway tiene que actualizarse antes de publicar el cliente. Un servidor antiguo ignoraría los campos nuevos y jugaría el Dominó de antes.

## Risks / Trade-offs

- [La capicúa con los extremos iguales tiene varias versiones en las casas] → Se usa la más extendida, que exige que los dos extremos sean distintos, y lo explica la guía.
- [Con doble 9 a 2, la línea puede pasar de 30 fichas] → La línea ya se dobla en filas. Se comprueba con un E2E que la mesa no desborda a 360 px.
- [6 jugadores con un pozo de 1 ficha: el libro de Huéscar pone esa ficha de salida] → Se deja en el pozo: es más simple y no cambia el inicio de la mano.
