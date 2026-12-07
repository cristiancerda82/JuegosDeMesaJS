## Context

- **Lo que se reutiliza:**
  - el `Tablero` con `estilo="ajedrez"` y `girado` de las Damas;
  - la búsqueda `mejorJugada` de base-tablero;
  - la familia «Tablero»;
  - la mesa de dos toques (pieza y destino) de las Damas y el Molino.
- **Lo nuevo:**
  - seis tipos de pieza con reglas especiales (enroque, al paso, promoción);
  - la legalidad depende del jaque;
  - tablas por repetición, que obligan a guardar las posiciones;
  - una IA que necesita mucha más búsqueda por segundo que la de las Damas;
  - y tres cosas que no son del motor: el reloj, el deshacer contra la IA y la notación en cada idioma.

## Goals / Non-Goals

**Goals:**
- Reglas completas de la FIDE, con las tablas automáticas.
- Una IA que no regale piezas en el nivel normal y que juegue con soltura en el difícil, en menos de 250 ms por jugada en escritorio.
- Una mesa cómoda en el móvil, con la notación en el idioma del jugador.

**Non-Goals:**
- El reloj en red, el incremento y las otras variantes.
- La IA no ofrece tablas ni se rinde.
- El libro de aperturas y las tablas de finales.

## Decisions

### 1. Tablero y estado

- **Casillas:** cada casilla es `fila * 8 + columna` (a1 = 0, h8 = 63), con la fila 0 en el lado de las blancas, como en las Damas.
- **Pieza:** `{ duenio: Asiento; tipo: 'R' | 'D' | 'T' | 'A' | 'C' | 'P' } | null`. Los tipos usan internamente las letras españolas; cada idioma las traduce al escribir la notación.
- **Estado:**
  - **Posición:** `tablero`, `blancas` (el asiento que las lleva) y `turno`.
  - **Reglas especiales:** `enroques` (cuatro booleanos) y `alPaso` (la casilla o `null`).
  - **Contadores:** `sinAvance` (medias jugadas sin captura ni movimiento de peón) y `posiciones` (las claves de las posiciones desde la última captura o movimiento de peón, para la repetición).
  - **Historial:** `jugadas` (cada una con su acción, su notación neutra y si dio jaque), `capturadas` y `ultima`.
  - **Fin y tablas:** `tablas` (la oferta pendiente) y `fin` (el motivo y el ganador).
- **Las blancas:** la opción de quién lleva las blancas se resuelve al crear, como en las Damas.

### 2. Acciones

```ts
type AccionAjedrez =
  | { tipo: 'mover'; desde: number; hasta: number; promocion?: 'D' | 'T' | 'A' | 'C' }
  | { tipo: 'rendirse' }
  | { tipo: 'ofrecerTablas' }
  | { tipo: 'aceptarTablas' }
  | { tipo: 'rechazarTablas' }
  | { tipo: 'sinTiempo' };
```

- **Enroque:** es el movimiento del rey dos casillas.
- **Captura al paso:** es el movimiento del peón a la casilla de `alPaso`.
- **Las acciones del turno:** todos los `mover` legales, `rendirse`, `ofrecerTablas` (si no la ha ofrecido ya en este turno) y, con reloj, `sinTiempo`.
- **Con una oferta pendiente:** al rival solo le valen `aceptarTablas` y `rechazarTablas`.
- **Reloj y deshacer:** el motor no lee la hora. `sinTiempo` es una acción legal que solo envía el cliente cuando el tiempo del que mueve llega a cero, y deshacer no es una acción: lo hace la sesión local.
- **Lo que no eligen las IA:** las IA filtran `rendirse`, `ofrecerTablas` y `sinTiempo`. La suite del contrato los evita (`evitar`) para que las partidas al azar no acaben enseguida.

### 3. Generación de jugadas

- **Primero las pseudolegales**, sobre un `Int8Array(64)` con las piezas codificadas (signo por color), y para cada una se comprueba que el propio rey no queda atacado tras hacerla.
- **Ataques:** `atacada(casilla, por)` mira desde la casilla hacia fuera: las líneas de torre y dama, las diagonales de alfil y dama, los saltos de caballo, el rey y los peones.
- **Enroque:** exige los derechos y las casillas intermedias libres, y que ni la casilla del rey ni las dos por las que pasa estén atacadas.
- **Derechos de enroque:** se pierden al mover el rey o esa torre, o al capturar la torre en su casilla.
- **Repetición:** la clave de posición junta el tablero, el turno, los enroques y la casilla al paso, esta solo si hay un peón que pueda capturar al paso. Las claves se reinician con cada captura o movimiento de peón, porque esas posiciones ya no pueden repetirse.

### 4. Notación

- **Notación neutra:** el motor guarda la notación de cada jugada con las letras internas (españolas): R D T A C, «x», «=», «+», «#» y O-O. La función `notacionAjedrez(jugada, letras)` la escribe con las letras de un idioma, y el cliente pasa las suyas.
- **Desambiguación:** si otra pieza igual puede ir a la misma casilla, se añade la columna de salida; si no basta, la fila; y si tampoco, las dos. Un peón que captura lleva la columna de salida.
- **«+» y «#»:** se calculan tras aplicar la jugada, con el jaque y las jugadas del rival.

### 5. Una búsqueda propia del Ajedrez

La búsqueda genérica `mejorJugada` copia el estado en cada nodo. Con el Ajedrez, la difícil tardaba hasta 1,8 s por jugada, así que la IA tiene su propia búsqueda en `ia/ajedrez-basica.ts`, con las mismas reglas de juego que `mejorJugada`:
- **El tablero:** un `Int8Array(64)` que se modifica y se restaura en el sitio (`hacer` y `deshacer`), con las jugadas codificadas en enteros, listas de jugadas por profundidad ya reservadas, y huellas Zobrist que se actualizan jugada a jugada para la repetición.
- **La legalidad:** se genera lo posible, se hace la jugada y se descarta si deja el propio rey atacado. Sin ninguna jugada legal, es mate o tablas.
- **La búsqueda:** negamax con poda alfa-beta y profundización iterativa, terminada con una búsqueda de reposo (solo capturas y promociones a dama, con la valoración como mínimo garantizado).
- **El trabajo y el desempate:** igual que `mejorJugada`.
  - El tope de nodos cuenta también los de reposo y se usa la última profundidad terminada.
  - La raíz se ordena por la iteración anterior.
  - Las jugadas igual de buenas se desempatan con el generador.

`ia/alfa-beta.ts` no cambia: el 4 en raya, el Reversi, el Molino y las Damas siguen igual.

### 6. IA del Ajedrez

- **Posición de búsqueda:** la de la decisión 5, con las huellas de las posiciones de la partida desde la última jugada irreversible.
- **Valoración** en centipeones, para el que mueve:
  - material: P 100, C 320, A 330, T 500, D 900;
  - tablas de posición por pieza (peones que avanzan y ocupan el centro, caballos centrales, rey resguardado en el medio juego y central en el final);
  - pareja de alfiles +30;
  - peones doblados −15 y aislados −12;
  - torre en columna abierta +15.
  - **El final:** se detecta por el material que queda sin peones y reyes, y cambia la tabla del rey.
- **Orden de las jugadas:** primero las capturas por MVV-LVA (la víctima más valiosa con el atacante más barato), después las promociones y después el resto.
- **Repetición:** una posición repetida dentro de la búsqueda vale tablas (0).
- **Niveles:** los topes se miden con la prueba de tiempo:

  | Nivel | Profundidad | Tope de nodos | Búsqueda de capturas |
  |---|---|---|---|
  | Normal | 2 | 20.000 | sí |
  | Difícil | 4 | 60.000 | sí |
  | Fácil | la normal con el 30 % de errores | | |

- **Tablas ofrecidas:** las acepta si su valoración de la posición, para ella, está por debajo de −200 centipeones.

### 7. Cliente

- **`PiezaAjedrez.svelte`:** un SVG propio por tipo de pieza, con siluetas sencillas de diseño original (sin copiar juegos de piezas existentes) que se colorean con los tonos de las fichas blancas y negras.
- **El `Tablero`:** gana un snippet opcional `contenido(casilla)` que sustituye a la `Ficha` cuando se da. La mesa del Ajedrez lo usa para dibujar las piezas.
- **La mesa:** usa el patrón de las Damas.
  - Las piezas con jugadas son elegibles y, al elegir una, se marcan sus destinos.
  - Si el destino es una promoción, aparece un diálogo con las cuatro piezas.
  - El rey en jaque se marca en rojo y la última jugada, con las dos casillas resaltadas.
- **Lista de jugadas:** se escribe con `notacionAjedrez` y las letras de `T.ajedrez.letras`, numerada por pares y con desplazamiento a la última.
- **Reloj:** solo en la sesión local y con la opción activa.
  - La sesión guarda el tiempo que le queda a cada asiento y lo descuenta del asiento al que le toca mientras la partida no está en pausa. Las pausas para ver la jugada del rival no cuentan.
  - Se guarda en `Guardado.relojes`, para retomar la partida con el tiempo que quedaba.
  - Al llegar a cero, la sesión juega `sinTiempo` en nombre de ese asiento, sea el jugador o la IA.
  - La mesa enseña los dos relojes con décimas de segundo por debajo de los 10 s.
- **Deshacer:** solo en la sesión local, y solo en los juegos que lo declaran en su `DefJuego` (`deshacer: true`).
  - La sesión quita del registro las jugadas desde la última del jugador y reconstruye el estado repitiendo el registro.
  - Lo que se rehace: las jugadas de la IA, el asistente y el guardado.
  - El reloj no se devuelve.
  - El botón se desactiva mientras piensa la IA.
- **Ofrecer tablas y rendirse:** botones con `data-jugada`. Rendirse pide confirmación. Cuando la IA rechaza las tablas, un aviso lo dice.

## Risks / Trade-offs

- **Velocidad de la IA en JavaScript:** por eso la búsqueda es propia (decisión 5); con ella, la difícil decide dentro del tiempo de respuesta.
- **El reloj en red queda fuera:** necesita que el servidor mida el tiempo, porque el motor no lee la hora y en red los clientes no son de fiar para eso. Queda como mejora futura.
- **Tablas automáticas en lugar de reclamadas:** la triple repetición y los 50 movimientos se aplican solos, en lugar de que un jugador las reclame como en la FIDE. Es lo habitual en las aplicaciones y evita una acción más.
