## Context

- **Lo que se reutiliza:** el Molino usa la búsqueda `mejorJugada` de `base-tablero` y la familia «Tablero».
- **Lo que no encaja en el `Tablero`:** su tablero no es una rejilla (24 puntos unidos por líneas) y las jugadas de mover son de dos toques, origen y destino.
- **Las jugadas en dos tiempos:** tras formar un molino hay que quitar una ficha. Se modela como una acción aparte del mismo jugador: lo mismo que robar varias veces seguidas en el Dominó.

## Goals / Non-Goals

**Goals:**
- El Molino de 9 fichas con volar (como opción) y tablas por 50 jugadas sin molino.
- Una IA que entienda los molinos.
- Un tablero dibujado que se pueda tocar bien en el móvil.

**Non-Goals:**
- Variantes de 3, 6 o 12 fichas.
- Tablas por repetición.
- Bases de finales.

## Decisions

### 1. Puntos, vecinos y líneas

- **Puntos:** se numeran del 0 al 23, cuadrado a cuadrado (exterior, medio, interior). En cada cuadrado van en el sentido de las agujas del reloj desde la esquina de arriba a la izquierda: esquina, medio, esquina, medio…
- **Tablas fijas:** los vecinos y las 16 líneas son tablas fijas en el motor (`VECINOS_MOLINO` y `LINEAS_MOLINO`). El cliente toma de ellas el dibujo, y las posiciones (x, y) en una rejilla de 7 × 7 salen de la misma numeración.

### 2. Estado y acciones

```ts
interface ConfigMolino { empieza: Asiento | 'azar'; volar: boolean }
type AccionMolino =
  | { tipo: 'poner'; punto: number }
  | { tipo: 'mover'; desde: number; hasta: number }
  | { tipo: 'quitar'; punto: number };
```

- **Lo que guarda el estado:**
  - el dueño de cada punto;
  - las fichas por poner y las quitadas de cada uno;
  - el turno;
  - `quitando`: el jugador que acaba de hacer molino;
  - las jugadas seguidas sin molino;
  - la última jugada.
- **Las acciones legales dependen de la fase:**
  1. con `quitando`, quitar una de las fichas del rival que se puede;
  2. con fichas por poner, poner;
  3. si no, mover a un vecino libre o, con 3 fichas y la opción de volar, a cualquier punto libre.
- **Molino:** se comprueba solo en las líneas que pasan por el punto de destino.
- **Fin:**
  - con todas las fichas puestas, pierde quien se queda con 2 fichas o no puede mover cuando le toca;
  - las tablas, a las 50 jugadas de mover sin molino.

### 3. IA por búsqueda

- **Posición de búsqueda:** `Int8Array(24)` más las fichas por poner, `quitando` y el turno.
- **Valoración, para quien juega:**

  | Componente | Peso |
  |---|---|
  | Fichas (en el tablero y por poner) | ×30 |
  | Molinos formados | ×8 |
  | Líneas con dos propias y el tercer punto libre | ×6 |
  | Movilidad (en la fase de mover) | ×1 |

- **Quitar:** es una jugada más en la búsqueda, del mismo jugador. Para que el signo del valor siga siendo el correcto, se usa `repite` de `Busqueda`.
- **Orden de las jugadas:** primero quitar y las jugadas que forman molino.
- **Profundidad y tope de nodos:**

  | Nivel | Profundidad | Tope de nodos |
  |---|---|---|
  | Normal | 3 | 6.000 |
  | Difícil | 5 | 3.500 |

  Los topes se ajustan con la medida de tiempo de la IA.

### 4. Tablero del Molino en el cliente

- **`TableroMolino.svelte`:** un SVG que dibuja los tres cuadrados y las cuatro líneas de los puntos medios.
- **Los puntos:** sobre el SVG van 24 botones posicionados en porcentaje, con su nombre accesible y `data-jugada` para el modo asistido. Llevan la ficha (`Ficha`) o un punto vacío.
- **El componente no sabe de reglas:** recibe el dueño de cada punto, los puntos jugables y los destinos marcados, y avisa del punto tocado. La mesa decide qué significa cada toque.
- **Teclado:** las flechas mueven el foco entre puntos por proximidad.
- **El tamaño:** lo fija la mesa con `--lado-molino`.

### 5. Opciones y textos

- **Opciones:** quién empieza, como el 4 en raya, y el interruptor «Volar con tres fichas».
- **Junto al nombre de cada jugador:** «por poner N» y «quitadas N».

## Risks / Trade-offs

- **El efecto horizonte:** con muchas jugadas de mover, la IA difícil a 5 jugadas puede no ver un molino en dos tiempos. Gana a la normal, y basta.
- **Las tablas por 50 jugadas sin molino** pueden cortar finales que alguien quiera ganar despacio; es la regla habitual y evita partidas eternas.
