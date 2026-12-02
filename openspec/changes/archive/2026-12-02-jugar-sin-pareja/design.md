## Context

Seis juegos admiten hoy `jugadores: 2 | 4`, y con 4 siempre se juega en parejas: Escoba, Scopa, Brisca, Cirulla, Tute y Pishti.
- El bando sale de `bandoDe(asiento)`, en `motor/bazas.ts`, que devuelve `asiento % 2`.
- Los arrays de puntos, recogidas y escobas tienen siempre dos posiciones.
- El Casino ya admite `jugadores: 2 | 3 | 4` con `parejas: boolean`, y sirve de modelo.

Las partidas se guardan en el dispositivo y viajan por la red como JSON. Una configuración antigua de 4 jugadores no lleva `parejas`.

### Lo que dicen las fuentes (tarea 1.1)
Fuentes: pagat.com (Escoba, Scopa, Briscola, Tute, Pishti, Cirulla) y la Wikipedia en español (Brisca, Tute, Pináculo).
- **Escoba:** «for two, three or four players - four can play individually or in partnerships».
- **Pishti:** a 3, «each keeping an individual score»; a 4, «commonly played … by four playing as individuals».
- **Scopa y Cirulla:** a 3 cada uno por su cuenta, con las mismas reglas. A 4 solo en parejas.
- **Brisca (Briscola):** a 3, «the deck is reduced to 39 cards by taking away a 2». No dice cuál: el usuario eligió el 2 de oros. A 4, en parejas.
- **Tute a tres (Wikipedia):** «Se reparten todas las cartas, sobrando una que se coloca de pinte sobre la mesa y que no juega», trece a cada uno. A 4 sin parejas es «raro».
- **Pinacle (Pináculo):** solo en parejas. Queda fuera.
- **Empates en los puntos «a quien tenga más»:** en todas las fuentes, el punto no es para nadie.

## Goals / Non-Goals

**Goals:**
- Que los seis juegos admitan 3 jugadores, y la Escoba y el Pishti también 4 sin parejas, con las reglas documentadas.
- Un solo modelo de bandos para todos, el del Casino.
- Que las partidas guardadas y las salas de antes del cambio sigan igual.

**Non-Goals:**
- Lo que las fuentes no documentan:
  - la Scopa, la Cirulla, la Brisca y el Tute a 4 sin parejas;
  - el Pinacle sin parejas.
- Los juegos que son siempre de 4 en parejas: Canasta, Picas, Euchre, Five Hundred y Hand and Foot. Tienen variantes individuales, pero irán en otro change.
- Más de 4 jugadores.

## Decisions

### Configuración y bandos comunes
`motor/bazas.ts` gana estas funciones:
- `ConfigBandos { jugadores, parejas? }`;
- `enParejas(config) = config.parejas ?? jugadores === 4`;
- `numBandos(config)`;
- `bandoSegun(config, asiento)`;
- `unicoMaximo(valores)`.

El Casino pasa a usarlas: `bandoCasino` y `numBandosCasino` quedan como alias.

Solo la Escoba y el Pishti llevan `parejas` en su configuración. En los otros cuatro, la regla por defecto basta: 4 jugadores es en parejas y 2 o 3 es cada uno por su cuenta.

`bandoDe(asiento)` se queda como está para los juegos que siempre van en parejas, y las funciones nuevas tienen otro nombre. Así no se tocan otros juegos.

### Compatibilidad
`crear` guarda `parejas` normalizado en la Escoba y el Pishti. Las partidas guardadas sin ese campo no pasan por `crear`, pero los juegos no leen `config.parejas` directamente: siempre pasan por `enParejas`, que aplica la misma regla por defecto.

Todos los arrays por bando se crean con `numBandos(config)` posiciones. Con 2 jugadores hay 2 bandos, igual que con 4 en parejas, así que las partidas de 2 no cambian.

### Puntos «a quien tenga más»
`unicoMaximo` sustituye a las comparaciones entre dos bandos, como `> 20 cartas`, `> 5 oros` o «más que el otro». Con 2 bandos da el mismo resultado de siempre: con 40 cartas, tener más de 20 es tener más que el otro.

### Variantes de 3 jugadores
| Juego | Baraja | Reparto | Repartos por mano |
|---|---|---|---|
| Escoba, Scopa, Cirulla | 40 | 4 a la mesa y 3 a cada uno | 4 (Escoba con 4: 3) |
| Pishti | 52 | 4 al montón y 4 a cada uno | 4 (con 4: 3) |
| Brisca | 39, sin el 2 de oros | 3 y la muestra; se roba de uno en uno | hasta acabar el mazo |
| Tute | 40: 13 a cada uno y el pinte | sin mazo | 1 |

**El pinte del Tute a 3.** El Tute de 4 ya tiene una carta de triunfo visible, la del repartidor, que juega con su mano. El de 3 tiene una carta aparte, `pinte`, que se ve, marca el triunfo y no juega. Se juegan 13 bazas, las obligaciones rigen desde la primera, y el 10 de últimas es para quien gana la última baza.

### Fin de mano y de partida con varios bandos
Gana el `unicoMaximo` de los puntos. Si nadie es único arriba, se aplica la regla de empate de cada juego:
- en la Escoba, la Scopa, la Cirulla y el Pishti se juega otra mano;
- en la Brisca y el Tute, la mano es empate.

Al mejor de N con 3 jugadores, hacen falta `⌈N/2⌉` manos ganadas. Si se juegan las N y nadie llega, gana quien tenga más manos ganadas; si varios empatan arriba, es empate.

`Fin.ganadores` son los asientos del bando ganador, y sin parejas es un único asiento.

### IA
Las heurísticas que buscan al compañero pasan a usar `bandoSegun` con la configuración de la vista. Sin parejas no hay compañero.

Las reconstrucciones del modo difícil:
- reparten las cartas desconocidas entre las manos que indique la vista;
- descuentan el 2 de oros retirado en la Brisca y el pinte en el Tute;
- valoran el bando propio frente a la media de los demás, como el Casino.

### Cliente
- **Opciones:** número de jugadores 2, 3 o 4 en los seis juegos. En la Escoba y el Pishti, un solo grupo con 2, 3, «4 en parejas» y «4, cada uno por su cuenta»: es más claro que una casilla aparte y mantiene la etiqueta «4 jugadores en parejas» que ya usan las pruebas.
- **Mesas:** el Culo, el Casino y el Tute gana-pierde ya dibujan 3 asientos, y se reutiliza esa disposición.
- **Resúmenes:** una columna por bando, con el nombre del jugador cuando no hay parejas, como `nombresBandoCasino`.

### Red
`red.ts` crea la partida con `crear` del juego, así que la validación nueva llega sola. Hay que comprobar que la sala admite 3 asientos para estos juegos. El protocolo no cambia.

## Risks / Trade-offs

- **[Riesgo] Una partida guardada a medias puede no cargar.** → Mitigación: un test por juego crea un estado de 4 sin `parejas` y comprueba que sigue en parejas.
- **[Riesgo] Las vistas cambian de tuplas `[a, b]` a arrays.** El cliente leía `[0]` y `[1]`. → Mitigación: TypeScript marca cada sitio, y los E2E de los seis juegos cubren las mesas.
- **[Trade-off] Con 3 jugadores, el que reparte cambia el orden de salida en cada mano.** El reparto rota como hoy, sin compensación: es la regla de los juegos individuales.

## Migration Plan

No hace falta migrar nada: las partidas guardadas y las salas abiertas siguen en parejas por la regla por defecto. Para deshacer el cambio basta con revertir el commit.

## Open Questions

Ninguna.
