# Design

## Context

La Generala ya tiene lo que este juego necesita de los dados:
- en el motor, las tiradas con el azar de la partida, guardando dados por índices;
- en la IA, una difícil que simula el resto del turno con `Simulable` y una reconstrucción trivial (no hay nada oculto);
- en el cliente, `Dado.svelte`, la miniatura de dados del catálogo y una mesa que guarda dados al tocarlos.

El Póquer de dados cambia sobre todo la forma de ganar: no hay hoja que llenar, sino rondas en las que se comparan jugadas, con un límite de tiradas que pone quien abre y desempates.

## Goals / Non-Goals

**Goals:**
- Un juego aparte, `poquerDados`, en la familia «Dados», con las reglas que eligió el usuario.
- Reutilizar lo de la Generala que no es de la Generala, sin cambiar cómo se juega ni cómo se ve.
- IA de tres niveles y juego en red, como el resto.

**Non-Goals:**
- Las variantes del libro distintas de los ases comodín: comodín a doses, dados indios, «La ronda» con tabla de figuras y el juego de los ases.
- Apuestas o fichas: la partida se cuenta en rondas ganadas.
- El formato del libro de legs y final.

## Decisions

### 1. Los dados son números del 1 al 6
El motor guarda los dados como en la Generala, del 1 al 6, y el 1 es el 9, el 2 el 10, el 3 la J, el 4 la Q, el 5 la K y el 6 el A. Así el orden de las figuras es el de los números y la tirada se escribe igual que en la Generala. Solo el cliente dibuja las figuras.

Alternativa: guardar las figuras como texto. Se descarta porque obliga a convertir para comparar y no aporta nada.

### 2. Una función `valorJugadaPoquer` que da una clave comparable
`valorJugadaPoquer(dados, comodin)` devuelve `{ jugada, clave }`:
- `jugada` es la categoría: `'nada' | 'pareja' | 'doblePareja' | 'trio' | 'full' | 'escalera' | 'poker' | 'repoker'`;
- `clave` es una lista de números: primero el rango de la jugada y luego las figuras por orden de desempate (grupos de mayor a menor tamaño y, a igual tamaño, de mayor a menor figura; en la escalera, su dado más alto).

Dos jugadas se comparan con `compararJugadasPoquer` lexicográficamente por la clave. Con ases comodín, `valorJugadaPoquer` prueba cada figura para cada as (como mucho 6⁵ combinaciones, y en la práctica muchas menos porque solo se prueban los ases) y se queda con la clave más alta. Es fuerza bruta, pero barata, y sigue exactamente la regla: el as vale lo que más le conviene.

### 3. Estado de la ronda
`EstadoPoquerDados` lleva:
- `abre`: quien abre la ronda;
- `orden`: los asientos que juegan en esta vuelta, por turno (todos en la ronda; los empatados en un desempate);
- `limite`: 3 para quien abre y, tras su turno, las tiradas que usó; 1 en un desempate;
- `dados`, `guardados` y `tiradas` del turno en curso;
- `jugadas`: los cinco dados con los que terminó cada asiento en la vuelta en curso (`null` si aún no ha jugado o no juega);
- `desempate`: si la vuelta en curso es un desempate;
- `rondasGanadas` y `resultadosRondas`, cada resultado con las jugadas de cada uno, los desempates jugados y el ganador.

### 4. El turno termina solo al llegar al límite
Al llegar al límite, el turno termina dentro de la misma transición de la tirada, sin una jugada de «plantarse» que no aporta nada. Las acciones son `tirar { guardar }` y `plantarse`. `plantarse` solo es legal tras la primera tirada y antes del límite. Quien abre fija el límite al plantarse o al llegar a 3.

### 5. Los desempates son vueltas de una tirada
Si al cerrar la vuelta hay varios en lo más alto, se abre otra vuelta con `orden` igual a los empatados (en el orden de la ronda), `limite` 1 y `desempate: true`. Se repite hasta que gane uno. Así la mesa y la IA tratan el desempate con el mismo código que la ronda.

### 6. El fin de la ronda no pausa el motor
Como en el Dominó y el Tren mexicano, al cerrar la ronda el motor deja la siguiente preparada y guarda el resultado en `resultadosRondas`. El cliente pausa la sesión y enseña el resumen hasta que el jugador lo cierra.

### 7. IA difícil por simulación, como la Generala
La reconstrucción es la de la Generala: la vista con un azar nuevo. `SIMULABLE_POQUER_DADOS` termina la simulación al cerrar la ronda y la valora por si la gana el asiento, con `bonoPartida` si gana la partida. Las opciones razonables son:
- plantarse;
- la jugada de la básica;
- guardar cada grupo;
- guardar los cuatro de cada escalera posible;
- no guardar nada.

### 8. Cliente: `Dado.svelte` aprende las figuras
`Dado.svelte` recibe `figuras` y entonces dibuja en la cara el 9, el 10, la J, la Q, la K o el A, en texto, igual en los tres idiomas, como en los dados de póquer de verdad. La Generala no cambia. La mesa nueva, `MesaPoquerDados.svelte`, toma de la de la Generala la fila de dados que se tocan para guardar y los botones de tirar. Añade:
- la lista de jugadores con su jugada en la ronda y sus rondas ganadas;
- el límite de tiradas;
- el aviso del desempate;
- el resumen de la ronda.

La miniatura del catálogo son tres dados con figuras: `{ tipo: 'dados', valores: [6, 6, 6], figuras: true }`.

## Risks / Trade-offs

- [Desempates largos] Dos jugadores pueden empatar varias veces seguidas → cada vuelta es de una tirada y empatar en todo es raro; las propiedades de fast-check comprueban que las partidas terminan.
- [Comodín por fuerza bruta] Con muchos ases hay más combinaciones → como mucho 7776 claves por jugada y solo con la opción. La IA difícil la llama muchas veces, así que se mide su tiempo en la tabla de niveles.
- [Plantarse pronto al abrir] Si quien abre se planta en la primera, la ronda depende casi solo del azar → es la regla del libro y le da a la IA algo que decidir.
- [Orden de las jugadas] Hay quien pone la escalera por debajo del full → se sigue al libro, que la pone por encima, y la escalera es también menos probable que el full con cinco dados.
