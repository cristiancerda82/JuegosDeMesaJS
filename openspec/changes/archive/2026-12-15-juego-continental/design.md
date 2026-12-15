## Context

- **El parecido con lo que hay:** el Continental se parece mucho a la Escalera a cuarenta:
  - barajas francesas con comodines;
  - tríos y escaleras;
  - colocar en combinaciones ajenas y cambiar comodines;
  - cerrar con −10.
- **Lo nuevo:**
  - el contrato fijo de cada mano;
  - el reparto creciente;
  - el robo de contra, que es una decisión de los demás jugadores dentro del turno de otro;
  - la variante Carioca.

## Goals / Non-Goals

**Goals:**
- Las siete manos del Continental clásico y las ocho rondas del Carioca, de 2 a 6 jugadores.
- Un robo de contra que no frene la partida cuando nadie quiere el descarte.
- Una IA que complete contratos con soltura y compre de contra con criterio.

**Non-Goals:**
- El Supercontinental, mover comodines entre escaleras propias y cerrar con cartas en la mano.

## Decisions

### 1. Cartas y combinaciones

- **Cartas:** las de `CartaRemigio` (francesas con comodines y copia de baraja), como la Escalera a cuarenta.
- **Combinaciones:** `continental-combinaciones.ts` define el trío (3 o más del mismo número, de cualquier palo, sin tope) y la escalera (4 o más seguidas del mismo palo).
  - **El As en la escalera:** con las reglas Continental la escalera puede dar la vuelta (Q-K-A-2); con las del Carioca, el As va solo al principio o al final.
  - **Comodines:** no puede haber dos seguidos en una escalera, ni una combinación hecha solo de comodines.
  - **Copias:** las cartas se agrupan por clase (las copias de distinta baraja son intercambiables) para no repetir jugadas iguales.

### 2. Fases y acciones

```ts
type AccionContinental =
  | { tipo: 'robarMazo' } | { tipo: 'robarPozo' }
  | { tipo: 'comprar' } | { tipo: 'pasar' }               // de contra
  | { tipo: 'bajar'; combinaciones: NuevaCombinacion[] }
  | { tipo: 'colocar'; carta: Carta; combinacion: number; puesto?: number }
  | { tipo: 'cambiar'; carta: Carta; combinacion: number }
  | { tipo: 'descartar'; carta: Carta };
```

- **Fases:** `robar`, después `contra` (si alguien puede comprar) y después `jugar`.
- **`contra`:** se abre cuando el jugador de turno roba del mazo y hay carta en el pozo.
  - Recorre en orden a los demás que no se han bajado y tienen compras, uno a uno (`candidato`), y cada uno decide `comprar` o `pasar`.
  - Si nadie puede, no hay fase.
  - Al comprar, el candidato se lleva el descarte y la carta de arriba del mazo, y la fase acaba.
  - Después juega el de turno.
- **`bajar`:** la acción lleva las combinaciones mínimas del contrato (tríos de 3 y escaleras de 4). Las cartas que sobran se colocan después en el mismo turno con `colocar`.
  - Las bajadas legales son los conjuntos distintos, sin repetir forma, de combinaciones mínimas y disjuntas que cumplen el contrato.
- **Rehacer el mazo:** si se acaba, se rehace barajando el pozo salvo su carta de arriba.
- **Cerrar:** si se rehace dos veces sin que nadie cierre, la mano termina como si nadie cerrara (todos se apuntan su mano), para que la partida acabe siempre.

### 3. Manos, marcador y Carioca

- **Contratos:** cada uno es una lista de `'T'` y `'E'`, y su tabla depende de las reglas (`continental` o `carioca`).
- **Cartas repartidas:** las de la tabla del Continental, o 12 siempre en el Carioca.
- **Al cerrar una mano:**
  - se guarda en `resultadosManos` (puntos de cada uno, quién cerró y cómo);
  - se reparte la siguiente con el siguiente repartidor;
  - la mesa detiene el resultado como en las demás partidas por manos.
- **Fin anticipado:** el marcador de las manos jugadas, con el menor ganando (`'menos'`).

### 4. IA

- **Normal:** un planificador del contrato.
  - **Qué busca:** de las cartas de la mano (comodines incluidos), la asignación a las combinaciones del contrato que deja menos cartas por conseguir. Las combinaciones se ponen en orden y se buscan con poda.
  - **Robar y comprar:** se lleva o compra una carta si baja el número de cartas que le faltan.
  - **Descartar:** la carta fuera del plan que más vale, nunca un comodín.
  - **Bajarse y colocar:** se baja en cuanto puede y coloca todo lo que puede.
- **Difícil:** `niveles(base, SIMULABLE)`, como los demás juegos de cartas.
  - Reconstruye las manos ocultas con lo que se sabe (lo que cada uno se llevó del pozo o compró).
  - Simula unos turnos con la normal para sus tres mejores descartes. Robar y comprar de contra los decide como la normal: con el horizonte corto no se ve lo que vale una carta comprada, y simularlo la dejaba por debajo de la normal (22 de 100 partidas, frente a 29 con solo los descartes).
  - El planificador guarda los planes ya hechos y lee cada mano una sola vez, con índices por número y por palo y número: la IA difícil planea las mismas manos cientos de veces en cada decisión.

### 5. Cliente

- **La mesa:** reutiliza las piezas de `mesas/escaleras/`: la mano ordenable, las combinaciones en la mesa y elegir cartas para una combinación.
- **Bajarse:** el jugador elige las cartas de cada combinación del contrato, en orden, y la mesa busca la acción `bajar` que coincide.
- **Colocar y cambiar:** se toca una carta de la mano y después la combinación.
- **Comprar de contra:** cuando el candidato es el jugador, un aviso con la carta y los botones «Comprar» y «Dejar».
- **Resumen y fin:** el resumen de cada mano y la tabla de la pantalla de fin siguen el patrón de la Escalera a cuarenta.

## Risks / Trade-offs

- **Avisos frecuentes de compra:** en partidas de 4, al jugador le puede tocar decidir si compra a menudo. Se mitiga porque solo se le pregunta si no se ha bajado y le quedan compras, y la decisión es un toque.
- **Muchas bajadas posibles con 13 cartas y comodines:** se acotan agrupando por forma. Si la prueba de tiempo lo pide, la mesa compone la bajada y se valida contra el motor, sin enumerar todas.
- **Variedad de reglas del Carioca:** cambia de una familia a otra; se elige una versión común y se dice en la guía.
