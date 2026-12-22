## Context

El Backgammon (`juegos/backgammon.ts`) crea la posición con `posicionInicialBackgammon()`, que pone la salida clásica, y la vuelve a usar en `nuevaPartida` al empezar cada partida del match. Las dos IA (`ia/backgammon-basica.ts` y la difícil) valoran posiciones: la carrera, las fichas solas, los puntos hechos y los bloqueos. No tienen libro de aperturas ni nada que dependa de la salida. En el cliente, `MesaBackgammon` pinta lo que hay en la vista.

## Goals / Non-Goals

**Goals:**
- El Nackgammon como opción del Backgammon, con su salida en todas las partidas del match.
- Que las partidas y salas de antes sigan igual: sin la opción, la salida clásica y el mismo azar.
- Las mismas IA para las dos salidas.

**Non-Goals:**
- Otras salidas, como el Hypergammon; el usuario solo quiso el Nackgammon.
- Ajustar la valoración de las IA al Nackgammon.
- Un juego aparte en el catálogo.

## Decisions

### 1. Una opción `salida` en `ConfigBackgammon`
`salida?: 'clasica' | 'nackgammon'`, con `salidaBackgammon(config)` que da `'clasica'` si falta, como la `variante` del Ajedrez. `crear` rechaza otro valor. La salida no gasta azar, así que con la misma semilla la tirada de salida y los dados son los mismos con las dos salidas. La vista ya lleva la configuración: la mesa lee de ahí la salida.

### 2. La posición sale de una tabla por salida
`posicionInicialBackgammon(salida = 'clasica')` usa la tabla de la salida:
- clásica: 24×2, 13×5, 8×3 y 6×5;
- Nackgammon: 24×2, 23×2, 13×4, 8×3 y 6×4.

`crear` y `nuevaPartida` la llaman con la salida de la configuración. Un test comprueba que las dos suman 15 fichas por jugador y que la del rival es la simétrica.

*Alternativa descartada:* guardar la posición inicial en el estado. No hace falta, porque sale de la configuración, y añadiría un campo a las partidas guardadas.

### 3. Las IA, sin cambios
Las dos IA valoran cada posición sin saber de dónde viene, así que juegan el Nackgammon tal cual. Se miden así:
- una entrada «Nackgammon» en `tabla-niveles`, con partidas sueltas como la del Backgammon;
- la prueba de fuerza de 200 partidas con `FUERZA=1`;
- un test contra el azar.

Si la difícil no ganara a la normal, se volvería a hablar con el usuario antes de tocar la valoración.

### 4. El cliente
- En las opciones, «Salida» con radios `backgammon-salida-clasica|nackgammon`, inicializada a `clasica`, y en red con las mismas opciones.
- `MesaBackgammon` muestra «Nackgammon» con `data-testid="salida-nackgammon"` cuando la salida lo es.
- «Nackgammon» va en los otros nombres del Backgammon en `catalogo.ts`.
- La guía tiene una sección «El Nackgammon» con un ejemplo de tabla con las fichas de cada punto en las dos salidas. Sus números salen de `posicionInicialBackgammon` y un test de `ejemplos` los comprueba.

## Risks / Trade-offs

- **[La difícil gana menos en el Nackgammon, porque las partidas son más largas y con más contacto]:** se mide con la prueba de fuerza. Si no gana, se avisa antes de cambiar nada.
- **[Salas con clientes viejos]:** un cliente sin la opción no sabría mostrar el nombre, aunque dibuja la posición que le llega. Por eso el servidor de Railway debe actualizarse antes que el cliente, como siempre.
