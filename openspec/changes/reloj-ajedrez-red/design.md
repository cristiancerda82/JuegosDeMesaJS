## Context

El reloj del Ajedrez (change `juego-ajedrez`) lo mide hoy la sesión local (`sesion.svelte.ts`): guarda lo que le queda a cada asiento, hace correr el del asiento que tiene acciones legales y, al llegar a cero, aplica `def.reloj.agotado` (`{ tipo: 'sinTiempo' }`). El motor no lee la hora: `sinTiempo` es una acción legal más del que mueve cuando la configuración lleva reloj.

En red, la sala del servidor (`packages/server/src/sala.ts`) es pura: recibe `ahora` en cada llamada, dice cuándo despertarla (`proximoDespertar`) y en `despertar` hace jugar a la IA. Esa forma de medir el tiempo sirve tal cual para el reloj. Las opciones ocultan el reloj en red (`Opciones.svelte`), aunque el servidor ya aceptaría una configuración con reloj sin medirlo.

## Goals / Non-Goals

**Goals:**

- El reloj del Ajedrez en red, medido solo por el servidor.
- Que un cliente no pueda forzar el tiempo agotado.
- Reutilizar la mesa: la sesión en red ofrece el mismo `reloj: RelojMesa | null` que la local.

**Non-Goals:**

- Incremento por jugada (Fischer), retardo o compensar la latencia de cada jugador.
- Reloj en otros juegos (la definición lo admite, pero solo lo declara el Ajedrez).
- Parar el reloj con las pausas de los paneles o con las desconexiones.

## Decisions

### 1. El reloj se declara una vez, en el motor

`JuegoEnRed` gana un campo opcional `reloj?: { ms(config): number | null; agotado: unknown }`, con la misma forma que `DefJuego.reloj` del cliente. El motor exporta `RELOJ_AJEDREZ` desde `juegos/ajedrez.ts` (minutos × 60 000, o `null` sin reloj, y `{ tipo: 'sinTiempo' }`), y la entrada del Ajedrez en `JUEGOS_EN_RED` y su `DefJuego` en el cliente usan ese mismo objeto. Así el tiempo y la acción no pueden divergir entre la partida local y la de red.

### 2. La sala lleva los relojes

En `Sala`:

- `#relojes: number[] | null` (lo que le queda a cada asiento al empezar a correr el actual), `#corre: Asiento | null` y `#correDesde: number`.
- `#nuevaPartida(ahora)` los pone al tiempo completo (o `null` sin reloj); `empezar`, `revancha` y el arranque por la cuenta atrás ya tienen `ahora`.
- `#ajustarReloj(ahora)`, al principio de `#programar` (es decir, en cada `#actualizar`): descuenta al asiento que corría el tiempo desde `#correDesde`, y pone a correr el del primer asiento con acciones legales, desde `ahora`; si la partida ha terminado, no corre ninguno. Llamarlo dos veces seguidas no cambia nada, así que no importa que `#actualizar` se llame también por pausas, conexiones o votaciones.
- `proximoDespertar` añade el momento en que vence el reloj que corre (`#correDesde + restante`), aunque la sala esté en pausa: el reloj no se para.
- `despertar`: antes de las jugadas programadas de la IA, si el reloj que corre ha vencido, la sala juega `agotado` por ese asiento (si es legal para él) y vuelve a programar. Si una jugada de la IA estaba programada para ese asiento antes del vencimiento, se juega antes: los dos sucesos se procesan por orden de hora.
- `jugar`: si llega la jugada de un asiento cuyo reloj ya ha vencido (el temporizador del servidor aún no ha saltado), se aplica antes el tiempo agotado y la jugada no se aplica. La respuesta es correcta (sin error), porque el cliente recibe a continuación la partida terminada; un mensaje de error confundiría.

Alternativa descartada: un temporizador propio por sala en `servidor.ts`. Rompería la pureza de la sala y sus tests con hora falsa.

### 3. La acción de tiempo agotado no es de los clientes

`#legalesDe(asiento)` devuelve las acciones legales del motor sin `agotado`, y se usa en `jugar` (una `agotado` enviada por un cliente es `accion-ilegal`), en `#enviarPartida` y en lo que se pasa a la IA. Sin el filtro, con el rival sin material para dar mate, `sinTiempo` daría tablas en una partida perdida, mejor que rendirse.

### 4. El mensaje `partida` lleva el reloj

`reloj?: { restante: number[]; corre: Asiento | null } | null`, con lo que le queda a cada asiento en el momento de enviar (descontado ya el tiempo del que corre). Ausente en servidores anteriores y `null` sin reloj. No se compensa la latencia: el cliente muestra el reloj un poco por encima de lo real y la autoridad es el servidor.

### 5. La sesión en red ofrece el reloj a la mesa

`SesionRed` guarda el último reloj recibido y la hora de llegada (`Date.now()`) en `#recibir`, no en `#mostrar`: las vistas pueden esperar en la cola por las pausas de animación, pero el reloj tiene que ser el más reciente. Su getter `reloj` devuelve un `RelojMesa` con `restante(a) = max(0, restante[a] − (ahora − llegada))` para el que corre y `corriendo = corre`; `null` si el mensaje no trae reloj. `MesaAjedrez.svelte` no cambia. Al terminar la partida (`fin`), el reloj se para.

### 6. Tiempo agotado al contestar unas tablas

Hoy `sinTiempo` solo es legal para el que tiene el turno. Mientras hay tablas ofrecidas actúa el rival, y su reloj corre; si llega a cero, ni la sesión local ni el servidor pueden aplicar nada y la partida se queda parada. Se añade `sinTiempo` a las acciones del que contesta, con reloj; la transición ya hace perder a quien la juega (o tablas si el rival no puede dar mate). La IA no la elige (`NO_ELIGE`).

### 7. Opciones

`Opciones.svelte` ofrece el reloj del Ajedrez también en red y al empezar en red. Los textos de las opciones no cambian; la guía deja de decir que el reloj es solo contra la IA (es, en, pt).

## Risks / Trade-offs

- [Un cliente nuevo con un servidor anterior] → el servidor acepta la configuración pero no mide ni envía reloj; la mesa no muestra reloj y la partida se juega sin él. Se despliega el servidor en Railway antes de publicar el cliente.
- [Latencia] → cada jugador pierde en su reloj el viaje de su jugada al servidor (decenas o cientos de milisegundos por jugada). Aceptable para 5–15 minutos.
- [Desconexión con reloj] → el reloj sigue corriendo y a los 10 s juega la IA por él, que gasta poco tiempo. Es lo esperable en un reloj real.
- [Reinicio del servidor] → las salas viven en memoria; se pierden con o sin reloj, como hoy.

## Migration Plan

1. Motor y servidor, con sus tests; desplegar el servidor en Railway.
2. Cliente (opciones, sesión en red, guía) y E2E; publicar.

Volver atrás: el cliente anterior no ofrece el reloj en red, y el servidor nuevo sin salas con reloj se comporta como el anterior.
