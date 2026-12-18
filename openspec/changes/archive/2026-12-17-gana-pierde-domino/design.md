## Context

El Dominó (`engine/src/juegos/domino.ts`), tras `puntuacion-domino`, funciona así:
- `PuntuacionDomino` es `'clasica' | 'cinco' | 'tresCinco' | 'bergen'`, se lee con `puntuacionDe(config)` y tiene sus puntos en `PUNTOS_PARTIDA_DOMINO` y `PUNTOS_DEFECTO_DOMINO`;
- `fichasPorMano(config)` da las fichas por jugador según la puntuación;
- `cerrarMano` calcula `puntosBando`, elige el ganador (quien dominó, o `ganadorCierre`) y suma los puntos con la clásica o con `puntosFinMano`;
- la mano siguiente la sale el ganador; sin ganador, el siguiente al que salió;
- la IA básica (`ia/domino-basica.ts`) valora cada puesta con `valorPuestaDomino`, que empieza por los puntos de la ficha y el bono del doble;
- la IA difícil (`ia/reconstruir/domino.ts`) valora la simulación con `r.puntos` de la mano terminada o, sin terminar, con la diferencia de puntos en mano.

La fuente de las reglas es la *Enciclopedia de los juegos de mesa 2000* (Niké Arts), «El gana-pierde»: 3 o 4 jugadores, doble 6, 7 fichas a cada uno, obligación de poner si se tiene ficha, y gana quien se queda con las fichas de más puntos, que se lleva lo de los demás. Ver proposal.md para el porqué.

## Goals / Non-Goals

**Goals:**
- El Gana-pierde como quinto valor de la puntuación, con las reglas de poner, robar y pasar del Dominó y los modos de robo de siempre.
- Las partidas y salas de antes, sin cambios.

**Non-Goals:**
- Parejas, 2 jugadores o doble 9 en el Gana-pierde: la fuente no los da y el usuario eligió 3 o 4.
- Apuestas o porras: la app juega a puntos.
- Que quien domina pierda puntos: simplemente no gana.

## Decisions

1. **Un valor más, `'ganaPierde'`.** Entra en `PuntuacionDomino` y en `PUNTUACIONES_DOMINO`, al final, con `PUNTOS_PARTIDA_DOMINO.ganaPierde = [50, 100, 200]` y `PUNTOS_DEFECTO_DOMINO.ganaPierde = 100`.
2. **Validación en `crear`.** Con `'ganaPierde'`, además de lo de siempre, rechaza:
   - doble 9;
   - parejas;
   - menos de 3 jugadores;
   - la capicúa, que ya se rechaza fuera de la clásica.
3. **Reparto.** `fichasPorMano` da 7 en el Gana-pierde, como en la clásica: el `switch` lo agrupa con `'clasica'`.
4. **Sin puntos durante la mano.** `puntosJugadaDomino('ganaPierde', …)` devuelve 0, como la clásica. `cerrarMano` no apunta `tantos` en el resultado, como en la clásica: la condición pasa de `puntuacion !== 'clasica'` a una función `puntuaDuranteMano(puntuacion)`, verdadera solo en Siempre cinco, Treses y cincos y Bergen. La misma función la usan el cliente (el «+N» y la fila «Durante la mano») y la IA.
5. **El ganador de la mano.** En `cerrarMano`, con el Gana-pierde y con los dos motivos, gana el bando con más puntos en la mano (`ganadorGanaPierde(puntosBando)`): si los que tienen más empatan, nadie. Los puntos son la suma de lo que les queda a los demás, sin redondeo. Como no hay parejas, el bando es el asiento.
6. **La salida.** No cambia: la primera mano con el doble más alto (`primeraSalidaDomino(manos, false)`) y las siguientes, el ganador. En el cierre de la clásica sale «el del bando ganador con menos puntos», que sin parejas es el propio ganador, así que el código sirve tal cual.
7. **La partida.** `terminada`, `resultado` y `finAnticipado` no cambian: gana quien más puntos tiene cuando alguien llega a los de la partida.
8. **IA básica.** En `valorPuestaDomino`, con el Gana-pierde, todo cambia de signo:
   - la parte de la ficha, `−(puntosFicha + bono del doble)`: suelta las ligeras y se guarda los dobles y las pesadas;
   - `CONTROL`: quedarse sin respuesta para el extremo que deja es bueno, porque así pasa y guarda sus puntos;
   - `AHOGA`: dejar al siguiente sin poner le ayuda a guardar los suyos.

   Con solo el signo de la ficha ganaba 83 de 200 a 3 contra el azar (le tocan unas 67); con los tres, pasa de 90.
9. **IA difícil.** En `valorar`, con el Gana-pierde:
   - con la mano terminada, `r.puntos` si gana, `−r.puntos` si gana otro y 0 sin ganador, como en la clásica;
   - sin terminar, la diferencia de puntos en mano con el signo al revés: lo propio menos la media de los demás.

   La reconstrucción no cambia. Se añade la configuración a las pruebas de reconstrucción y a la tabla de niveles.
10. **Cliente.**
    - **Opciones:** el valor `domino-puntuacion-ganaPierde` en la Elección «Puntuación». El `$effect` que mira el cambio de puntuación, al entrar en Gana-pierde, pone doble 6, quita la capicúa, pone los 100 puntos y, si los jugadores eran 2 o 4 en parejas, deja 4 cada uno por su cuenta. Con Gana-pierde, la Elección de fichas no se muestra y la de jugadores solo ofrece `domino-3` y `domino-4i`.
    - **Mesa:** el resumen usa textos propios: «Gana X con el peor juego: N puntos» y, con empate, «Empate con el peor juego: nadie suma». El motivo (dominó o cierre) se dice aparte, como ahora.
    - **Catálogo:** los nombres de búsqueda «Gana-pierde» y «Dominó a perder».
    - **Asistente:** una razón y un consejo propios cuando la puntuación es Gana-pierde, porque los del Dominó dicen lo contrario («te quitas puntos»).
    - **Guía:** una sección «El Gana-pierde» en la del Dominó, con un ejemplo de tabla comprobado con el motor (las manos al terminar y quién gana).
11. **Red.** El servidor no cambia, porque `crear` valida la config. Un servidor antiguo rechazaría la puntuación nueva, así que el de Railway se actualiza antes que el cliente.

## Risks / Trade-offs

- [La enciclopedia dice a la vez «objetivo: cantar ¡dominó!» y «gana quien obtiene el peor juego»] → Se sigue la regla del reparto de puntos, que es la explícita: gana quien se queda con más puntos. La guía lo cuenta así.
- [Con 4 jugadores no hay pozo y la mano puede ser corta] → Es el juego de la fuente; los modos de robo se ofrecen solo con 3.
- [Los textos del asistente y de la IA del Dominó suponen que soltar puntos es bueno] → Razón y consejo propios del Gana-pierde, y un test de la IA básica que se guarda la pesada.
- [Las specs parten de las de `puntuacion-domino`, sin archivar] → Archivar `puntuacion-domino` antes que este change.
