## Context

- **Lo nuevo:**
  - Es el primer juego de la suite sin turnos en el que todos colocan a la vez una mano entera. El Burro ya es simultáneo, pero cada acción es instantánea.
  - Colocar 13 cartas en tres filas tiene 72.072 formas (C(13,3) × C(10,5)): demasiadas para dar cada colocación como una acción legal.
- **Lo que se reutiliza:**
  - de `holdem-manos.ts`: `valorMano5`, `CATEGORIAS_POKER` y la escala de valores;
  - en el cliente, el modo simultáneo de la sesión (`simultaneo.esperaIA`, como el Burro) y el marcador por manos.
- **La fuente:** el Póker chino cerrado o Pusoy del libro de Huéscar. Las reglas se cuentan con nuestras palabras.

## Goals / Non-Goals

**Goals:**
- Colocar carta a carta con acciones pequeñas y enumerables, sin turnos.
- Una valoración de filas única para 3 y 5 cartas, que sirva para la falta, la comparación y la IA.
- Una IA que coloque bien en menos de 250 ms.

**Non-Goals:**
- Las regalías, rendirse, el Póker chino descubierto (OFC), el Pineapple y la Fantasy Land.

## Decisions

### 1. Acciones: carta a carta

```ts
type Fila = 'arriba' | 'medio' | 'abajo';
type AccionPokerChino =
  | { tipo: 'poner'; carta: IdCarta; fila: Fila }
  | { tipo: 'quitar'; carta: IdCarta }
  | { tipo: 'confirmar' };
```

- **Legales para un asiento que no ha confirmado:**
  - `poner` de cada carta sin colocar en cada fila con hueco (como mucho 39);
  - `quitar` de cada carta colocada (como mucho 13);
  - `confirmar` con las 13 colocadas.
- **Sin turnos:** cualquier asiento sin confirmar tiene acciones, como en el Burro, y el cliente declara el juego como `simultaneo`.
- **Por qué no una acción con la colocación entera:** habría que enumerar hasta 72.072 acciones legales en cada llamada.
- **Un natural de 13 cartas** (dragón, seis parejas) deja al jugador sin colocar: su única acción legal es `confirmar`.

### 2. Estado y vista

- **El estado:** `manos` (las sin colocar), `filas[asiento] = { arriba, medio, abajo }`, `confirmado[]`, `puntos[]`, `numeroMano` y `resultadosManos`. Cada resultado guarda las filas de todos, las faltas, los naturales, `entre[a][b]` (lo que `a` gana de `b`) y el total de cada uno.
- **La vista:** las filas y la mano propias, `confirmado` de todos, `falta` y `natural` propios, y los resultados anteriores. Las filas ajenas solo salen en `resultadosManos`, después de comparar.

### 3. Valor de las filas

```ts
function valorFila(cartas: readonly IdCarta[]): number;
```

- **5 cartas:** `valorMano5(cartas).valor`.
- **3 cartas:** la misma escala, con la categoría `trio`, `pareja` o `cartaAlta` y sus desempates seguidos de ceros. Así una pareja de reyes arriba se compara bien con una pareja de reyes en medio.
- **La falta:** `valorFila(medio) < valorFila(arriba) || valorFila(abajo) < valorFila(medio)`.

### 4. Puntos

- **Por cada pareja de jugadores (a, b):**
  1. los naturales primero (con la opción);
  2. si no, las faltas;
  3. si no, fila por fila, y scoop (±6) si uno gana las tres.
- **El total** de cada uno es la suma de `entre[a][b]` con todos sus rivales; suma cero entre todos.
- **Naturales:**
  - el dragón y las seis parejas se miran en las 13 cartas al repartir;
  - las tres escaleras y los tres colores, en las filas confirmadas sin falta;
  - las tres escaleras admiten el As bajo (A-2-3, A-2-3-4-5);
  - con más de uno, cuenta el mayor.

### 5. IA

- **Normal (`iaPokerChinoBasica`):**
  - recorre las 72.072 colocaciones sin repetir: abajo entre las 1.287 de 5 cartas, en medio entre las 56 del resto, y lo que queda arriba;
  - descarta las que hacen falta;
  - puntúa con una tabla de probabilidades de ganar cada fila, según su categoría y su rango más alto, calculadas una vez con manos al azar y guardadas como constante;
  - la colocación de cada mano se guarda en una caché por mano, como el planificador del Continental;
  - de ahí sale cada `poner`, y al final `confirmar`;
  - si la búsqueda tarda demasiado, la poda deja de lado las combinaciones de abajo que valen menos que la mejor encontrada en medio.
- **Difícil (`iaPokerChinoDificil`):** recorre las mismas colocaciones, pero puntúa cada una con los puntos que espera sacar a un rival:
  - la probabilidad de ganar cada fila sale de los cuantiles reales del valor de cada fila, medidos una vez con 4.000 manos al azar colocadas por la normal y guardados como constante (`poker-chino-cuantiles.ts`);
  - con esas probabilidades suma +1 o −1 por fila, y el scoop de ±6 cuando se ganan o se pierden las tres.
  - **Por qué no se simula:** la primera versión probaba sus 20 mejores colocaciones contra rivales colocados con un reparto rápido. Ganaba solo 43 de 200 partidas a la normal: los rivales simulados colocaban peor que los de verdad.
  - Las cinco cartas se valoran con una versión numérica de `valorMano5` (`valorCincoRapido`), comprobada con un test contra la original. Así la primera decisión de cada mano tarda unos 20 ms.
- **Fácil (`iaPokerChinoFacil`):** coloca una de las 200 mejores colocaciones de la normal, elegida al azar con una semilla sacada de la mano. Nunca hace falta, pero casi nunca coloca lo mejor. Con `conErrores` no bastaba: cada error suelto (poner o quitar una carta al azar) lo corregía la colocación siguiente, y la fácil acababa colocando igual que la normal (la normal le ganaba 66 de 300, menos que su parte).
- **El nivel en la tabla:** para la prueba de fuerza, la difícil gana a la normal en menos de 250 ms por jugada.

### 6. Cliente

- **`MesaPokerChino.svelte`:**
  - la mano abajo;
  - tres bandejas (3, 5 y 5 huecos) con la jugada de cada fila;
  - tocar una carta la marca, y tocar una fila la pone;
  - tocar una carta colocada la devuelve;
  - «Confirmar» y el aviso de falta o de natural;
  - un chip por rival con «colocando» o «listo».
- **El resumen de cada mano:** las filas de todos y una tabla con lo que el jugador gana o pierde con cada rival.
- **`DEF_POKER_CHINO`:** `simultaneo.esperaIA` reparte las 14 acciones de la IA en unos segundos, para que coloque a la vez que el jugador.
- **La guía:** ejemplos comprobados con el motor:
  - una colocación válida y una con falta;
  - la comparación de dos manos con scoop.

## Risks / Trade-offs

- **[Tiempo de la IA]** → 72.072 colocaciones con `valorMano5` pueden pasar de 250 ms. Se mide con un perfil antes de la prueba de fuerza. Si hace falta, se valoran las filas una vez por combinación (1.287 + 56 por cada una) y se poda.
- **[Juego simultáneo en red]** → el servidor ya acepta acciones de cualquier asiento que las tenga legales, como en el Burro.
- **[Los naturales automáticos]** → el libro deja declararlos o no; aquí se cobran siempre que la opción está activada, para no añadir una decisión que casi nunca conviene rechazar.
