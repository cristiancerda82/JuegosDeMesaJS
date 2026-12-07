## Context

- **Lo que se reutiliza:** las Damas usan la búsqueda alfa-beta, el `Tablero` cuadrado del Reversi y la familia «Tablero».
- **Lo nuevo:**
  - casillas claras y oscuras;
  - piezas con dos tipos (peón y dama);
  - jugadas de varios saltos, que son una sola acción.
- **Lo que deja preparado:** con esto el Tablero ya sirve para el Ajedrez.

## Goals / Non-Goals

**Goals:**
- Las damas españolas, por defecto, y las internacionales como opción: capturas obligatorias, ley de la mayoría (y de la calidad en las españolas), dama voladora y coronación al terminar la jugada.
- Una IA que capture bien y corone.
- Una mesa de dos toques que funcione también con capturas largas.

**Non-Goals:**
- Otras variantes.
- Tablas por repetición.
- Reloj.
- Elegir entre recorridos distintos con el mismo origen y destino.

## Decisions

### 1. Tablero y piezas

- **Casillas:** cada casilla es `fila * n + columna` (n = 8 o 10), con la fila 0 en el lado de las blancas. Una casilla es oscura si `(fila + columna) % 2 === 0`.
- **Pieza:** se guarda como `{ duenio: Asiento, dama: boolean } | null`.
- **Las blancas:** las lleva el asiento que diga la opción y están en las filas bajas. «Hacia delante» es subir de fila para las blancas y bajar para las negras.

### 2. Acciones

```ts
interface AccionDamas { tipo: 'mover'; camino: readonly number[]; capturadas: readonly number[] }
```

- **Qué es cada campo:** `camino` es la casilla de salida seguida de cada casilla donde cae; `capturadas`, las casillas de las piezas saltadas, en orden.
- **Generación de jugadas:** una búsqueda recursiva de saltos por pieza (el peón, a la casilla de detrás; la dama, a cualquiera libre tras la pieza).
- **Saltos:** cada pieza saltada se marca para no volver a saltarla, y no se retira hasta el final, así que bloquea el paso.
- **Filtrado:** de las capturas se quedan solo las de más piezas y, en las españolas, entre ellas las de más damas.
- **Sin capturas:** se generan los movimientos simples.
- **Recorridos repetidos:** si dos recorridos tienen el mismo camino, solo se guarda uno.

### 3. Coronación y fin

- **Coronación:** al terminar la jugada, un peón que acaba en la última fila contraria corona. Un peón que pasa por ella en mitad de una captura no corona, porque la búsqueda de saltos lo sigue tratando como peón.
- **Tablas:** el contador `sinAvance` se pone a 0 con cada captura o movimiento de peón, y la partida es tablas al llegar a 50.
- **Fin:** pierde quien no tiene jugadas cuando le toca, lo que incluye no tener piezas.

### 4. IA por búsqueda

- **Posición de búsqueda:** `Int8Array` con 0 (vacía), ±1 (peón) y ±2 (dama), con signo positivo para el asiento 0; más el turno.
- **Valoración:**

  | Componente | Peso |
  |---|---|
  | Peón | 100 |
  | Dama | 280 en las españolas y 300 en las internacionales, por volar |
  | Peón por fila avanzada | +4 |
  | Pieza en las casillas centrales | +6 |
  | Peones en la última fila propia mientras el rival tenga peones | +8 |

- **Orden de las jugadas:** las capturas (las únicas legales cuando las hay); después, las coronaciones; después, el resto.
- **Topes:** se miden con la prueba de tiempo:

  | Nivel | Profundidad | Tope de nodos |
  |---|---|---|
  | Normal | 4 | 6.000 |
  | Difícil | 7 | 6.000 |

### 5. Cliente

- **El `Tablero`:** gana `estilo="ajedrez"`, con las casillas claras y oscuras en tonos de madera y las piezas solo en las oscuras.
- **La `Ficha`:** gana `corona`, una marca con forma de corona dibujada con CSS sobre la ficha.
- **Orientación del tablero:** se gira según el asiento: el que lleva las negras ve sus piezas abajo, y para eso el `Tablero` acepta `girado`.
- **La mesa:** usa el mismo patrón que el Molino.
  - Las piezas que pueden jugar son elegibles.
  - Al elegir una, sus destinos (la última casilla de cada camino) se marcan.
  - Al tocar un destino se juega la primera acción con ese origen y ese destino.
- **El recorrido de la última jugada:** se resaltan sus casillas.

## Risks / Trade-offs

- **Dos recorridos distintos al mismo destino con capturas distintas** se resuelven con el primero. Es muy raro y lo cuenta la guía.
- **La IA internacional (10 × 10) busca menos hondo con el mismo tope:** juega algo más flojo que en las españolas, pero sigue ganando a la normal.
