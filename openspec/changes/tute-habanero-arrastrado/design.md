## Context

En el Tute de la suite (`juegos/tute.ts`):
- **Partida de 2:** se reparten 8 cartas con robo y muestra. Mientras hay mazo cualquier carta es legal, y al agotarse rigen las obligaciones (`cartasObligadas`). El cambio del 7 se configura con `cambioSiete`, y el tute de reyes o caballos gana la mano.
- **Partida de 3:** 13 cartas a cada uno y el pinte boca arriba, que no se juega, con obligaciones desde la primera baza. No hay cambio del 7 (`puedeCambiarSiete` exige 2 jugadores).
- **Cantes:** un cante por baza ganada, con `puedeCantar`. Cualquier palo cantable es legal, en cualquier orden.
- **Sobrefallo libre:** `sobrefalloLibre` ya permite echar cualquier carta cuando no se puede superar el fallo. Es el contrafallo del arrastrado.
- **Resultado de la mano:** `ResultadoManoTute` guarda los puntos, el ganador y si se cerró por el tute.

Lo que dicen los libros:
- **Habanero (Fournier):** con baceta solo es obligado asistir a triunfo, sin montar. Sin baceta, asistir, montar y fallar. El tute no vale, y el capote se canta antes y gana el juego si se hacen las ocho bazas; si el contrario hace alguna, gana él.
- **Arrastrado (Fournier y Huéscar):** antes de empezar se puede cambiar el pinte por el 7 (por el 2 si el pinte es carta blanca). Es obligado asistir, montar, fallar y pisar, con el contrafallo cuando no se puede pisar, y cantar las cuarenta antes que las veinte.

## Goals / Non-Goals

**Goals:**
- El habanero como modalidad del Tute de 2 y el arrastrado como el Tute de 3, con la IA de los tres niveles, en red y en la mesa.
- Que las partidas guardadas y las salas sin la opción nueva no cambien, salvo las de 3, que ganan el cambio del pinte y el orden de los cantes.

**Non-Goals:**
- **Del habanero:**
  - dejar tapadas las cartas robadas tras no asistir a triunfo, que en la mesa real sirve para comprobar el renuncio y aquí lo impide el motor;
  - la partida a 101 tantos sumando repartos.
- **Del arrastrado:**
  - la mesa de cuatro con el que da sin jugar;
  - el plato y los cobros en tantos.
- El Tute cabrón y el Guiñote arrastrado, que van en sus propios changes.

## Decisions

### `modalidad` opcional en la config, `'clasico'` si falta
- `ConfigTute` gana `modalidad?: 'clasico' | 'habanero'`.
- `crear` la normaliza a `'clasico'` si falta, y da error si no es una de las dos o si se pide `'habanero'` con 3 o 4 jugadores.
- La config por defecto la trae a `'clasico'`, así que las partidas guardadas y las salas antiguas siguen igual.
- **Alternativa descartada:** un juego aparte «Tute habanero». El reparto, el robo, los cantes, la mesa y la IA son los mismos, y la suite ya hace variantes como opciones en el Tute subastado de 3 y el Sixty-six.

### Obligaciones del habanero con baceta
`cartasJugables` con 2 jugadores, mazo y habanero: si la salida es de triunfo y el jugador tiene triunfos, solo sus triunfos; si no, toda la mano. Sin baceta usa `cartasObligadas` como siempre.

### El capote
- **Estado:** `capote: Asiento | null` en el estado y en la vista. No hace falta más: se puede cantar mientras se juega la baza número 13 (`bazas` suma 12), si el jugador aún no ha echado carta en ella y nadie lo ha cantado.
- **Acción:** `{ tipo: 'cantarCapote' }`, legal en esas condiciones.
- **Resolución, en `resolverBaza`:**
  - si hay capote y gana la baza el rival de quien lo cantó, la mano se cierra en el acto y la gana el rival;
  - si quien lo cantó gana la última baza, gana la mano aunque tenga menos puntos.
- **Resultado:** `ResultadoManoTute` gana `capote?: 'hecho' | 'fallido'` para el resumen. Los puntos se guardan igual.
- **Sin tute:** en el habanero `cantarTute` nunca es legal.

### El cambio del pinte con 3
- `puedeCambiarSiete` con 3 jugadores: `cambioSiete !== 'no'`, ninguna baza resuelta (`bazas` suma 0), el jugador aún no ha echado carta y tiene la carta de cambio del pinte (`cartaDeCambio(pinte)`, la misma regla del 7 o del 2).
- `cambiarSiete` con 3 cambia esa carta por el pinte, el pinte pasa a la mano y la carta queda como pinte nuevo. El palo de triunfo no cambia.
- Con 3, cualquier valor que no sea `'no'` lo permite. En las opciones solo se ofrecen sí (`'libre'`) y no.

### Las cuarenta antes que las veinte con 3
Con 3 jugadores, si el palo de triunfo está entre los palos cantables del jugador, solo es legal cantar ese palo. Las veinte se pueden cantar en una baza ganada después.

### El contrafallo sigue siendo una opción
- El sobrefallo libre ya existe y está desactivado por defecto.
- Fournier lo da como regla del arrastrado, pero activarlo siempre con 3 cambiaría las partidas de 3 de quien lo juega sin él.
- Con 3 jugadores, la descripción de la opción lo llama contrafallo y la guía dice que en el arrastrado de los libros se juega con él.

### IA
- **Capote seguro (normal y difícil):**
  - Al acabarse el mazo, la mano del rival son las cartas que faltan por salir: `jugadas`, la propia mano y la mesa lo dicen todo.
  - `cartaDeCapote(vista)` es una búsqueda Y-O con las obligaciones (`cartasObligadas`): en cada baza basta que una de mis cartas gane contra todas las respuestas legales del rival, o que todas las salidas del rival pierdan contra alguna mía.
  - Se corta en cuanto el rival gana una baza y se memoriza por las manos que quedan. Con 8 cartas cada uno son como mucho unos miles de nodos.
  - Solo se canta capote si es seguro.
- **Contra un capote cantado:** la heurística de bazas ya intenta ganar la baza que puede. La normal echa la carta más baja que la gane, y la difícil lo decide con la simulación.
- **Cambio del pinte (normal):** cambia salvo que la carta de cambio sea su único triunfo y el pinte no sea el As.
- **Difícil:**
  - `niveles(iaTuteBasica, SIMULABLE_TUTE)` sigue igual;
  - la reconstrucción copia `capote`;
  - el capote solo se ofrece si es seguro, porque la difícil filtra las acciones `cantarCapote` por la misma comprobación antes de simular, para no cantar capotes de farol que la simulación no ve fallar;
  - quien ya cantó capote juega con la base (`decideLaBase`), que sigue la línea que lo asegura.
- **Coste de la búsqueda en la difícil:**
  - Repetida en cada simulación al llegar a la baza 13, la búsqueda subía la jugada difícil de unos 75 ms a unos 190 de media, con picos de 600.
  - Por eso `Simulable` gana `enSimulacion`, un agente opcional que juega las simulaciones en lugar de la base.
  - En el Tute es `iaTuteBasicaEnSimulacion`: igual que la básica, pero sin buscar si el capote es seguro para cantarlo. Quien ya lo cantó sí sigue la línea que lo asegura.
  - Además, la búsqueda descarta en el acto dos casos que no pueden ser capote: que el rival tenga un triunfo mayor que los propios o más triunfos. Identifica las manos con máscaras de bits y comparte la memoria entre llamadas, porque lo calculado para una posición no depende de nada más.

### Cliente
- **Opciones:**
  - con 2 jugadores, «Modalidad: clásica / habanero»;
  - con 3, «3 jugadores (Tute arrastrado)» y «Cambio del pinte: sí / no».
- **Mesa (`MesaTute.svelte`):**
  - el botón «¡Capote!» cuando es legal;
  - el aviso permanente «Capote de …» mientras dura;
  - con 3, el botón «Cambiar el pinte» cuando es legal, junto a la carta del pinte.
- **Resumen:** «Capote hecho» o «Capote fallido» como motivo del ganador de la mano.
- **Guía:** las dos modalidades en la ayuda del Tute, y un ejemplo de capote seguro comprobado con el motor y `cartaDeCapote`.

## Risks / Trade-offs

- **[El capote seguro deja fuera capotes que un humano arriesgaría]** → La IA es conservadora a propósito, y la difícil ya gana por la simulación del resto de la mano.
- **[Con 3, el orden de los cantes cambia las partidas de 3 existentes]** → Es la regla de los dos libros, solo reduce las opciones del jugador en un caso raro (tener las 40 y otras 20 a la vez) y la IA ya cantaba las 40 primero.
- **[El cambio del pinte en la primera baza en vez de «antes de empezar»]** → El motor es por turnos. Ofrecerlo a cada jugador en su primer turno de la mano es lo más cercano y no da ventaja: en la mesa real también se cambia sin ver las cartas de los demás.
