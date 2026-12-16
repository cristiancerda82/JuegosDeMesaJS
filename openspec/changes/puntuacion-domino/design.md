## Context

El Dominó (`engine/src/juegos/domino.ts`), tras `opciones-domino`, funciona así:
- los campos opcionales de la config (`fichas`, `robo` y `capicua`) se leen con `fichasDe`, `roboDe` y `capicuaDe`;
- solo se puntúa en `cerrarMano`, al acabar la mano;
- la partida termina cuando `terminada(e)` ve un marcador que llega a `puntosPartida`, que tiene el tipo `50 | 100 | 200`;
- `fichasPorMano(config)` da las fichas por jugador y lo usan las opciones para saber si hay pozo;
- `primeraSalida` busca el doble más alto;
- la IA difícil (`reconstruir/domino.ts`) valora una simulación con los puntos de la mano terminada o, si no terminó, con los puntos que quedan en las manos.

Ver proposal.md para el porqué.

## Goals / Non-Goals

**Goals:**
- Siempre cinco, Treses y cincos y Bergen como valores de una opción de puntuación, combinables con el doble 9, los modos de robo, las parejas y la red.
- Sin la opción, el Dominó de siempre, con las partidas guardadas y las salas de antes.

**Non-Goals:**
- El spinner (los cuatro extremos del primer doble) y los dobles cruzados que abren ramas: la línea sigue teniendo dos extremos.
- El canto de «¡muggins!» para robar los puntos que otro no apuntó: la app apunta sola.
- Que las dos últimas fichas del pozo no se roben.
- Siempre tres, que se podría añadir después como otro valor.
- Matador, que va en su propio change.

## Decisions

1. **Un campo opcional, `puntuacion`.** Admite `'clasica' | 'cinco' | 'tresCinco' | 'bergen'` y se lee con `puntuacionDe(config)`, que sin el campo da `'clasica'`. `CONFIG_DOMINO_POR_DEFECTO` no lo incluye.
2. **Puntos de la partida por puntuación.** `PUNTOS_PARTIDA_DOMINO: Record<PuntuacionDomino, readonly number[]>` y `PUNTOS_DEFECTO_DOMINO`:
   - clásica: 50, 100 y 200 (100 por defecto);
   - Siempre cinco: 100, 150 y 200 (100);
   - Treses y cincos: 31, 61 y 121 (61);
   - Bergen: 10, 15 y 21 (15).

   `puntosPartida` pasa a ser `number` y `crear` comprueba que esté en la lista de su puntuación. `PUNTOS_DOMINO` se queda como la lista de la clásica, por los que ya la importan.
3. **Valor de los extremos.** `valorExtremos(linea)` devuelve la suma de los dos extremos:
   - cada extremo vale su número, o el doble si la ficha de ese extremo es un doble;
   - con una sola ficha en la línea cuenta la ficha entera, de modo que el doble 5 suelto vale 10 y el 2-3 vale 5.

   `puntosJugada(puntuacion, lineaAntes, lineaDespues)` aplica la regla de cada puntuación:
   - **Siempre cinco:** la suma, si es múltiplo de 5 y mayor que 0.
   - **Treses y cincos:** suma/3 si es múltiplo de 3, más suma/5 si es múltiplo de 5, con la suma mayor que 0.
   - **Bergen:** con una sola ficha en la línea, 2 si es un doble. Con más fichas, si los extremos son iguales, 3 si la ficha de algún extremo es un doble y 2 si no.
   - **Clásica:** 0.
4. **Los puntos van al marcador al momento.** En `transicion`, al poner, el bando de quien pone suma los puntos en `marcador`. También se suman en un campo nuevo del estado, `tantos`, con los puntos de cada bando en la mano en curso. `AccionDominoHecha` gana un campo opcional, `puntos`, que solo aparece cuando la jugada hizo puntos. Los campos nuevos faltan en los estados guardados y se leen como ceros. `nuevaMano` pone `tantos` a cero.
5. **La partida se decide al acabar la mano.** Si el marcador llegase a los puntos de la partida en mitad de una mano, `terminada(e)` cortaría la partida a medias. Por eso pasa a mirar `resultadosManos.at(-1)?.marcadorTras`. Para la clásica es lo mismo, porque allí solo se suma al cerrar la mano. `cerrarMano` decide igual que hasta ahora: si algún bando llega, la partida termina. `resultado` sigue dando como ganadores a los bandos con el marcador más alto. La salida en Bergen con el doble puntúa, y en la primera jugada de la partida no puede llegarse a los puntos de la partida, que son 10 como mínimo.
6. **El final de la mano por puntuación.** `cerrarMano` calcula los puntos con `puntosFinMano(puntuacion, puntosBando, dobles, motivo, ganador)`:
   - **Clásica:** como ahora, con la capicúa.
   - **Siempre cinco:**
     - con dominó, la suma de `redondear5(p)` de cada rival;
     - con cierre, gana el bando con menos puntos (si empatan, nadie) y suma `redondear5(Σ(p_rival − p_ganador))`;
     - `redondear5(x) = Math.round(x / 5) * 5`, y como `x` es entero no hay medios.
   - **Treses y cincos:** lo mismo dividido entre 5.
   - **Bergen:**
     - con dominó, 1;
     - con cierre, gana el bando con menos dobles y, si empatan, el de menos puntos; si siguen empatados, nadie; quien gana suma 1.
     - En parejas, los dobles y los puntos de un bando son los de sus dos jugadores.

   `ResultadoManoDomino` gana `tantos?: readonly number[]`, con lo hecho durante la mano, solo cuando la puntuación no es la clásica. `puntos` sigue siendo lo del final, y `marcadorTras` ya incluye todo.
7. **Reparto.** `fichasPorMano(config)` recibe también `puntuacion`:
   - con doble 9, lo de siempre;
   - con doble 6, 7 en la clásica;
   - en Siempre cinco y en Treses y cincos, 7 a 2 y 5 a 3 o 4;
   - en Bergen, 6.
8. **Salida de Bergen.** `primeraSalida(manos, masBajo)`, con `masBajo` en Bergen, busca el doble más bajo y, sin dobles, la ficha de menos puntos y número menor. La ficha de salida puntúa como cualquier jugada (punto 3).
9. **Validación.** `crear` rechaza:
   - una puntuación desconocida;
   - unos puntos que no son de su lista;
   - la capicúa con una puntuación que no es la clásica.

   Las parejas se permiten con cualquier puntuación: los puntos son por bando.
10. **IA básica.** `valorPuestaDomino` suma `PUNTUA * puntosJugada(...)`.
    - El peso es 4 en Siempre cinco, porque allí los puntos ya son grandes, y 10 en Treses y cincos y en Bergen, donde los puntos son pequeños.
    - Basta para que hacer puntos gane a soltar una ficha pesada. Un doble 6 vale 12 + 6.
    - No intenta evitar dejar puntos al rival: la IA básica es sencilla.
11. **IA difícil.**
    - `reconstruirDomino` copia `tantos` de la vista.
    - `valorar`, si la puntuación no es la clásica, usa el marcador: lo que gana su bando entre `inicio` y `final` menos lo que gana el rival que más gana.
    - Si la mano no terminó, suma una estimación del final con las manos que quedan, a la escala de la puntuación: la diferencia de puntos en Siempre cinco, entre 5 en Treses y cincos, y nada en Bergen.
    - Con la clásica no cambia nada.
12. **Cliente.**
    - **Opciones:** una Elección «Puntuación» con cuatro valores (`domino-puntuacion-*`). Un `$effect` que mira el cambio de puntuación pone los puntos por defecto y el robo (`una` en Bergen, `hastaPoder` en las demás). La capicúa se muestra solo con la clásica y los puntos salen de `PUNTOS_PARTIDA_DOMINO`.
    - **Mesa:** si `ultimaAccion.puntos` existe, un globo «+N» (`data-testid="puntos-jugada"`) junto al jugador que la hizo. El marcador ya sale de la vista.
    - **Resumen:** si el resultado trae `tantos`, una fila «Durante la mano» por bando antes de los puntos del final.
    - **Catálogo:** los nombres de búsqueda.
    - **Guía:** una sección «Las puntuaciones».
13. **Red.** No cambia el código del servidor: `crear` valida la config. Un servidor antiguo, sin este cambio, rechazaría los puntos 61, 15 u otros nuevos. Por eso el servidor de Railway se actualiza antes que el cliente.

## Risks / Trade-offs

- [En los pubs, Treses y cincos se gana al llegar a 61 en mitad de la mano] → Aquí se decide al terminar la mano, como en el resto de la app. La guía lo dice.
- [Hay casas que en Treses y cincos dan un punto por dominar en vez de contar las fichas] → Se cuenta 1 punto por cada 5 que quedan, redondeado, porque es lo que eligió el usuario (el redondeo del libro) a la escala de la puntuación.
- [Sin spinner, los dobles no abren ramas y salen menos puntos que en el juego cruzado] → Es el Dominó en línea de la app. Un doble en un extremo sigue contando sus dos números.
- [Cambiar `puntosPartida` a `number` afecta a los tipos del cliente] → Las opciones y la sesión usan la lista de la puntuación, y svelte-check lo comprueba.
