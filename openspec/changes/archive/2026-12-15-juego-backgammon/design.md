## Context

- **Lo que se reutiliza:**
  - el azar de la partida y el `Dado` de la Generala;
  - la familia «Tablero» y su miniatura;
  - el patrón de rondas del 4 en raya, donde la propia mesa detiene el fin de cada ronda con su resumen;
  - el fin anticipado de los juegos con marcador.
- **Lo nuevo:**
  - un tablero que no es una rejilla;
  - turnos de varios movimientos que forman una sola acción;
  - una IA que tiene que contar con el azar, por lo que no le sirve la alfa-beta;
  - el cubo, una decisión de apuesta dentro del turno.

## Goals / Non-Goals

**Goals:**
- Las reglas completas del Backgammon de torneo: salida, uso obligatorio de los dados, sacar fichas, gammon y backgammon, cubo y match con regla Crawford.
- Una IA que juegue con criterio (no dejar fichas solas sin motivo, hacer puntos, correr cuando va por delante) y use bien el cubo.
- Una mesa cómoda en el móvil, que deje mover dado a dado y deshacer.

**Non-Goals:**
- La regla Jacoby, los dobles automáticos y los beavers.
- Otras variantes.
- Una IA de red neuronal o con tablas de equidad.

## Decisions

### 1. Posición

- **Puntos:** el tablero es un array de 24 enteros con signo, indexado por el punto según la numeración del asiento 0 (índice 0 = su punto 1). Los positivos son fichas del asiento 0 y los negativos, del asiento 1.
- **El resto:** `barra: [n0, n1]` y `fuera: [n0, n1]`.
- **Numeración de cada asiento:** el punto p (1–24) del asiento 1 es el índice `24 − p` del array. Una función `punto(asiento, i)` traduce en los dos sentidos, para que las reglas se escriban desde el punto de vista de quien mueve.

### 2. Fases y acciones

```ts
type AccionBackgammon =
  | { tipo: 'tirar' }
  | { tipo: 'doblar' }
  | { tipo: 'aceptar' }
  | { tipo: 'rechazar' }
  | { tipo: 'mover'; pasos: readonly { desde: number; hasta: number }[] };
```

- **Los pasos:** `desde` y `hasta` van en la numeración de quien mueve. 25 es la barra y 0, la salida.
- **Fases del estado:** `'tirar'` (antes de tirar), `'doble'` (el rival decide) y `'mover'`. La salida tira los dos dados iniciales sola al crear la partida y al empezar cada partida del match; repite los empates con el azar.
- **Tirar:** saca los dos dados del azar del estado.
  - Si no hay ninguna forma de moverlos, el turno pasa solo al rival y `ultima` lo recoge como jugada sin pasos.
  - Sin cubo, con el cubo del rival, en la partida Crawford o si el valor del cubo ya le basta para ganar el match, en la fase `'tirar'` la única acción es `tirar`.
  - El cliente la envía sin esperar al jugador cuando no puede doblar, para no añadir un toque.

### 3. Generación de turnos

- **Búsqueda recursiva:** una búsqueda en profundidad sobre los dados que quedan (los dos órdenes si no son dobles; cuatro veces el número si lo son) genera todas las secuencias.
- **Selección:** se quedan las que usan más dados; si el máximo es 1 y se pueden usar los dos dados por separado, solo las del mayor.
- **Duplicados:** se eliminan las secuencias con la misma posición final; la clave es el tablero, la barra y la salida.
- **Coste:** con dobles salen como mucho unos cientos de secuencias antes de quitar duplicados, y unas decenas después. Las IA trabajan sobre la misma lista.
- **Reglas en el paso:**
  - entrar desde la barra primero;
  - destino bloqueado con 2 o más rivales;
  - comer al caer sobre una ficha sola;
  - sacar solo con todas en casa, con el dado exacto o mayor sin fichas más altas.

### 4. Cubo, partidas y match

- **Estado del cubo:** `cubo: { valor: number; duenio: Asiento | null }`.
- **Al doblar:** pasa a la fase `'doble'` con el turno del rival.
  - **Aceptar:** dobla el valor, el cubo pasa a quien acepta y el que dobló vuelve a `'tirar'`; ya no puede doblar en ese turno porque el cubo no es suyo.
  - **Rechazar:** cierra la partida con el valor del cubo de antes.
- **Valor de la partida:** se calcula al sacar la última ficha: 1, 2 o 3 por el cubo.
- **Al cerrar una partida:** se apunta en `partidas: { ganador, puntos, tipo }[]` y se suma al marcador. Si nadie ha llegado a los puntos del match, se prepara la siguiente partida con la salida.
- **Regla Crawford:** `crawford` es verdadero en la partida que empieza justo cuando un jugador está a 1 punto del match y no lo estaba antes. Después de ella se puede volver a doblar.
- **Puntos que no cuentan:** en el match, los puntos por encima de los que faltan no cuentan (se recorta al total del match).
- **Fin anticipado:** el resultado con el marcador de las partidas terminadas, como en el resto de juegos con marcador.

### 5. IA

- **Posición de búsqueda:** `Int8Array(28)`, con los 24 puntos, las dos barras y las dos salidas, desde el punto de vista del asiento que decide. Se generan los turnos sobre ella sin crear estados del motor.
- **Valoración, en centésimas de partida:**

  | Componente | Peso |
  |---|---|
  | Carrera | diferencia de pips × 1,5 |
  | Ficha sola que el rival puede alcanzar con un dado directo | −(número de tiradas que la alcanzan / 36) × 60, más si está en la casa propia |
  | Punto hecho en la casa | +18 (más los puntos 4, 5 y 7) |
  | Bloqueo | +12 por cada punto seguido a partir de 3 |
  | Ficha del rival en la barra | +25 |
  | Ficha sacada | +6 |

  Cuando no hay contacto (las fichas ya se han cruzado), la valoración pasa a ser de carrera pura: pips más las fichas que faltan por sacar.
- **Niveles:**
  - **Normal:** el máximo de la valoración tras su propio turno.
  - **Difícil:** simula las 5 mejores candidatas de la normal: 36 simulaciones por candidata, cada una empezando por una de las 36 tiradas posibles del rival, de 6 medias jugadas con la política de la normal, y al final la probabilidad estimada de ganar. Todas las candidatas usan los mismos dados (las mismas tiradas y la misma secuencia del generador), para que la diferencia entre ellas no sea suerte. Elige la de más partidas ganadas.
  - **Por qué simular:** se probó a mirar las 21 tiradas del rival y su mejor respuesta, también con una valoración más fina, y apenas ganaba a la normal (un 50–53 %). Simular gana el 62 % de las partidas sueltas, en unos 100 ms por jugada.
- **Cubo:**
  - **Probabilidad de ganar:** se estima con una función logística de la valoración (y, sin contacto, con la fórmula de carrera de Keith simplificada: pips propios ajustados frente a los del rival).
  - **Decisiones:** dobla por encima del 70 %, salvo si es tan alta que juega a ganar un gammon. Acepta por encima del 25 %.
  - **Match:** los umbrales se ajustan con el marcador: si al rival le basta con esta partida para ganar el match, se acepta siempre; si doblar regala el match, no se dobla.
- **Reproducibilidad:** los empates se deshacen con el generador de la IA.

### 6. Cliente

- **`TableroBackgammon.svelte`:**
  - se dibuja con CSS (triángulos con `clip-path`): dos mitades con la barra en medio y la columna de fichas sacadas al lado;
  - **las fichas:** usan la `Ficha` del Tablero, apiladas, con un número cuando hay más de 5;
  - **la orientación:** el jugador ve su casa abajo a la derecha;
  - **los botones:** cada punto, la barra y la salida son botones con nombre accesible («punto 13, 5 fichas blancas»).
- **El turno en la mesa:** se compone en la mesa, sin pasar por el motor.
  - Con la lista de turnos legales, los movimientos jugables son los primeros pasos de las secuencias que empiezan por los pasos ya hechos.
  - Al tocar una ficha se marcan sus destinos; al tocar un destino, se añade el paso y se pinta la posición intermedia.
  - Cuando los pasos hechos forman una secuencia completa (no hay más pasos posibles), se envía la acción `mover`.
  - «Deshacer» quita el último paso.
  - **Los pasos y los dados:** cada paso es un solo dado y se identifica por su salida y su destino. Para validar el orden que elija el jugador, la mesa genera las secuencias sin quitar duplicados ni órdenes repetidos (	urnosBackgammon(r, dados, true)) y, al completar una, envía la acción del motor que deja la misma posición.
  - **Dados usados:** se marca el dado igual a la distancia y, al sacar con un dado mayor, el menor de los que sirven.
- **Dados y cubo:** los dados, a la derecha del tablero, usan el `Dado` de la Generala con los usados atenuados; el cubo, en la barra o en el lado de su dueño.
- **Fin de cada partida:** la mesa detiene el fin de cada partida con un resumen, como el 4 en raya con las rondas. `pausaTras` añade una pausa tras el turno del rival para ver sus movimientos.

## Risks / Trade-offs

- **La IA no llega al nivel de los programas fuertes:** sin una red de valoración, juega con criterio pero lejos de ellos. Es suficiente para la mayoría y la difícil gana a la normal.
- **Tiempo de la difícil:** 5 × 36 simulaciones de 6 medias jugadas, unos 100 ms en escritorio. Se acota con las candidatas, las simulaciones y la generación sobre `Int8Array`.
- **Secuencias en cualquier orden en la mesa:** con dobles, generarlas sin quitar órdenes repetidos cuesta más, pero se calcula una vez por turno y solo en la mesa del jugador.
