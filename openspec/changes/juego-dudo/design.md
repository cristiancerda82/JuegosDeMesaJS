# Design

## Context

La Generala y el Póquer de dados ya tienen lo que este juego necesita para tirar dados: el azar de la partida en el estado, `Dado.svelte` y la miniatura de dados del catálogo. Lo nuevo del Dudo es que hay información oculta: cada uno ve solo sus dados durante la ronda, y se descubren todos al dudar o calzar. En eso se parece al Mentiroso, que también se juega a farol y cuya IA difícil no simula, porque al repartir al azar lo oculto la simulación no ve los faroles.

## Goals / Non-Goals

**Goals:**
- Un juego aparte, `dudo`, en la familia «Dados», con las reglas que eligió el usuario.
- Que ninguna vista ni la red enseñen los dados de los demás antes de que se descubran.
- IA de tres niveles y juego en red, como el resto.

**Non-Goals:**
- Las variantes que el usuario no eligió: sin comodín, palafico solo con un jugador con un dado, o que en el palafico quien tiene un dado pueda cambiar de número.
- Calzar fuera de turno: se calza en el propio turno, en lugar de subir o dudar.
- La tirada inicial para ver quién abre: en una partida contra la máquina no aporta nada, y abre el primer asiento.
- Apuestas con fichas: la partida se gana conservando dados.

## Decisions

### 1. Los dados son números del 1 al 6 y el 1 es el as
Como en la Generala, el motor guarda cada dado como un número, y el 1 es el as. Así `Dado.svelte` los dibuja sin cambios, y el orden de los números para subir es el de los números, con el as aparte por sus reglas de paso.

### 2. Una función `apuestaLegalDudo` con todas las reglas de subida
`apuestaLegalDudo(anterior, nueva, { palafico, total })` decide si `nueva` sube a `anterior` (o abre, si `anterior` es `null`):
- la cantidad va de 1 a `total`;
- al abrir, no a ases, salvo en palafico;
- en palafico, el mismo número que la apuesta que abrió y más cantidad;
- de un número a otro que no es el as: más cantidad, o la misma o más con un número mayor;
- a ases desde otro número: al menos `ceil(q / 2)`;
- de ases a otro número: al menos `2q + 1`;
- de ases a ases: más cantidad.

`accionesLegales` genera las apuestas recorriendo cantidad y número, como mucho 30 × 6, y se queda con las legales; la mesa usa la misma función para el selector. `contarDudo(dados, cara, comodin)` cuenta los del número, con los ases si `comodin` es verdadero y la cara no es el as.

### 3. Estado
`EstadoDudo` lleva:
- `azar` y `config`;
- `dados`: los dados de cada asiento en la ronda (vacío si está fuera);
- `abre` y `turno`;
- `apuestas`: las de la ronda, cada una con su asiento, cantidad y cara;
- `palafico`: el asiento de la ronda palafico, o `null`;
- `palaficoHecho`: quién ya tuvo su ronda palafico;
- `eliminados`: los asientos fuera, en el orden en que salieron;
- `resultadosRondas`: cada ronda terminada con los dados de todos, la apuesta, quién dudó o calzó, cuántos había, quién perdió o ganó un dado y si era palafico;
- `ultimaAccion`.

Las acciones son `apostar { cantidad, cara }`, `dudar` y `calzar`.

### 4. La ronda siguiente se tira dentro de la transición
Al dudar o calzar, la misma transición:
- cuenta;
- quita o devuelve el dado;
- elimina al que se queda sin dados;
- guarda el resultado;
- decide quién abre y si la ronda es palafico;
- tira los dados de la ronda nueva con el azar de la partida.

No hay una jugada de «tirar», que no decide nada. Como en el Póquer de dados, el motor no se pausa: el cliente pausa la sesión y enseña el resumen hasta que el jugador lo cierra.

### 5. El palafico se decide al perder el dado
Si quien pierde un dado se queda con uno, no estaba en `palaficoHecho` y la partida sigue, la ronda siguiente es palafico de ese asiento. Ese asiento abre siempre la ronda siguiente, porque pierde el dado él (al dudar, al ser dudado o al fallar calzando), así que «la abre él» sale sin regla aparte. Recuperar un dado calzando no quita la marca de `palaficoHecho`.

### 6. La vista oculta los dados ajenos
`vistaDe(estado, asiento)`:
- da `misDados` del asiento;
- da `cuantos` de todos;
- no da los dados de nadie más, y la vista sin asiento no da ninguno;
- `resultadosRondas` sí lleva todos los dados, porque ya se descubrieron.

La comprobación genérica `vistas-sin-cartas-ocultas` del contrato busca identificadores de cartas, que aquí no hay, así que un test propio comprueba con fast-check que ninguna vista lleva los dados de la ronda en curso de otro asiento.

### 7. IA sin simulación
- **Básica:** la estimación del número `c` es lo que tiene de `c` (con sus ases si cuentan) más `ocultos × p`, con `p = 1/3` si los ases son comodín y la cara no es el as, y `1/6` si no. Duda si la cantidad apostada pasa de la estimación de su número; si no, hace la subida legal más baja del número con más estimación. Al abrir apuesta su mejor número con la estimación redondeada hacia abajo, al menos 1.
- **Difícil:** cada dado oculto de un rival es del número con una probabilidad que sube si ese rival ha apostado a ese número en la ronda, es decir, una inferencia sencilla de los faroles con un peso fijo. Con esas probabilidades calcula, por la suma de binomiales, `P(hay ≥ q)` y `P(hay = q)`. Decide así:
  - duda si `P(apuesta en curso) < 1 − P(mejor subida)`;
  - calza (con la opción) si `P(= q)` pasa de un umbral que depende de los dados que le quedan;
  - si no, sube con la apuesta legal más probable, y a igual probabilidad con la más baja.

Se registra como el Mentiroso: `facil: conErrores(básica)`, `normal: básica`, `dificil: experta`. No hace falta `Simulable` ni reconstrucción.

### 8. Cliente
`MesaDudo.svelte` usa `Dado.svelte` para los dados propios y los del resumen. Cada rival tiene un cubilete (un icono con el número de dados que le quedan), y los eliminados se ven tachados. El selector tiene:
- la cantidad con − y +;
- los seis números como dados que se tocan.

El selector empieza en la apuesta legal más baja que no es a ases, porque pasar a ases baja la cantidad y no es lo que se espera al subir (si solo quedan ases, en ases), y no deja pasar a una ilegal, con la misma `apuestaLegalDudo` del motor. El resumen de la ronda marca en cada fila los dados que cuentan para la apuesta. La miniatura del catálogo son dados con ases: `{ tipo: 'dados', valores: [1, 5, 5] }`.

## Risks / Trade-offs

- [Muchas apuestas legales] Con 30 dados hay hasta 180 apuestas → el motor las genera solo cuando se piden, y la IA las evalúa con una fórmula, sin simular.
- [Inferencia de faroles simple] La difícil supone que quien apuesta un número tiene algo de él → contra la básica, que nunca va de farol al abrir, es una buena aproximación; la tabla de niveles mide que gana a la normal.
- [Fuga de información en la red] El servidor manda a cada uno su vista → la vista no lleva los dados ajenos, y el test con fast-check lo comprueba en partidas aleatorias.
- [Partidas largas a 6] con 30 dados se juegan de 25 a 29 rondas, y más si se calza → cada ronda es corta y se guarda en `resultadosRondas`; la mesa enseña solo la última en el resumen.
