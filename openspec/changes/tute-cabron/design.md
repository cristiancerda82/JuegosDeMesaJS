## Context

En `juegos/tute-gana-pierde.ts`:
- **Jugadores y reparto:** siempre 3 (`JUGADORES`), con 36 cartas sin doses dadas de tres en tres.
- **Penalización:** `penalizadosGanaPierde(tantos)`. Si los tres tienen tantos distintos, el del medio; con empates, los que no tienen el mínimo; con los tres empatados, nadie.
- **Fin:** la partida termina cuando alguien llega al límite, y ganan todos los que tienen el mínimo.
- **Cantes:** `parejaEnBaza` da una sola pareja por baza, que es lo único posible con 3.
- **IA:** la básica elige a por el mínimo o el máximo, y la difícil simula con `SIMULABLE_TUTE_GANA_PIERDE`.

Huéscar describe el Tute cabrón (ver la propuesta).

## Goals / Non-Goals

**Goals:**
- Las reglas del cabrón como opción del mismo juego, con la IA de los tres niveles, en red y en la mesa.
- Que las partidas y salas sin la opción no cambien.

**Non-Goals:**
- Más de 4 jugadores.
- 4 jugadores con las reglas de Núñez, que no las da.

## Decisions

### `reglas` y `jugadores` opcionales en la config
- `ConfigTuteGanaPierde` gana `reglas?: 'ganaPierde' | 'cabron'` y `jugadores?: 3 | 4`.
- `crear` normaliza a `'ganaPierde'` y 3, y rechaza 4 jugadores con las reglas de Núñez.
- La vista lleva la config normalizada.
- Las funciones leen los jugadores con `jugadoresGanaPierde(config)`, que da 3 si falta.

### Baraja y reparto
- `barajaTuteGanaPierde(jugadores = 3)`: con 3 la de 36 sin doses, con 4 la de 40.
- Con 3 se reparte de tres en tres, como ahora.
- Con 4, como 40 no se puede dar de tres en tres, se da de dos en dos desde el que sale.

### `perdedoresCabron(tantos, bazas)`: función pura
1. Los que tienen 0 bazas, si hay alguno.
2. Si no, los que pasan de 100, si hay alguno.
3. Si no, con `M` el máximo y `m` el mínimo, los que tienen `m < t < M`.
4. Si no hay ninguno, los que comparten tantos con otro.

`penalizados(e)` elige entre esta y `penalizadosGanaPierde` según las reglas. El resultado de cada mano guarda las bazas y el motivo de cada penalizado (`sinBazas`, `masDeCien` o `enMedio`) para el resumen.

### Dos parejas en la misma baza
- `parejasEnBaza(cartas)` da los palos con Rey y Caballo en la baza, ordenados por la posición en la mesa del segundo naipe de cada pareja.
- `parejaEnBaza` queda como el primero de la lista, para la IA y la compatibilidad.
- `BazaGanaPierde` gana `otroCante?`: el segundo cante, de 20, si lo hay.
- Con 3 jugadores nunca hay dos.

### Fin con desempate en el cabrón
- La partida termina cuando alguien llega al límite y hay un único jugador con el mínimo de penalizaciones, o tras 40 manos (salvaguarda).
- Con las reglas de Núñez no cambia nada.

### IA
- **`objetivoGanaPierde`:** el umbral de mano fuerte pasa de 55 a `55 × 3 / jugadores`.
- **Con las reglas del cabrón:**
  - Al responder, quien puede ganar la baza está obligado a montar, así que casi nunca puede entregarla: las decisiones están en la salida y en con qué carta se gana.
  - **A por el mínimo sin ninguna baza:**
    - si puede ganar la baza y lo que hay en la mesa más su carta no pasa de 10 tantos, o le quedan 5 cartas o menos, la gana con la carta más alta;
    - si es la última en jugar, la gana con la que menos aporta;
    - al salir con 5 cartas o menos, sale con la más fuerte;
    - sin poder ganarla, se descarta de las más flojas y guarda las fuertes. Antes tiraba sus cartas altas y con 4 se quedaba sin bazas mucho más que el azar.
  - **A por el máximo con 85 tantos o más:** sale con una carta baja y, obligada a ganar, gana con la que menos aporta.
  - **Con 3 jugadores:** una vez empezada la mano va siempre a por el mínimo. Medido en 300 partidas contra el azar, ir a por el máximo la hacía pasar de 100 más que a sus rivales.
- **Reconstrucción:** la baraja y la config normalizada de la vista, de 3 o 4 manos.
- **Valoración:**
  - usa los penalizados guardados en el resultado de la mano (o los calcula con las reglas si la mano no se cerró);
  - el valor de no perder sigue siendo la separación con el más cercano.

### Cliente
- **Opciones:**
  - «Reglas»: gana-pierde (Núñez) o cabrón (Huéscar);
  - con el cabrón, «Jugadores»: 3 o 4. Si se vuelve a las reglas de Núñez, se envía 3.
- **Mesa y resumen:**
  - la mesa ya pinta los asientos según `config.jugadores`;
  - el resumen tiene una fila por jugador con sus bazas y el motivo de su penalización.
- **Guía:** una sección «Variante: el Tute cabrón», con un ejemplo de 4 jugadores comprobado con `perdedoresCabron` (60, 60, 10 y 0: pierde el de 10).
- **Menú:** la descripción menciona «Tute cabrón» para que se encuentre al buscarlo.

## Risks / Trade-offs

- **[El nombre del juego]** → Sigue siendo «Tute gana-pierde». La búsqueda encuentra «cabrón» por la descripción, y la guía explica que es el mismo juego con otro nombre y otras reglas.
- **[Con 4, la IA difícil simula una mano más larga]** → El presupuesto de simulaciones se mantiene; la prueba de fuerza con el cabrón de 4 lo comprueba en tiempo.
