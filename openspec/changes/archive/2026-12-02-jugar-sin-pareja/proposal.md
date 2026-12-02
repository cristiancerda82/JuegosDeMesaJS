## Why

Hoy la Escoba, la Scopa, la Brisca, la Cirulla, el Tute y el Pishti solo se juegan con 2 jugadores o con 4 en parejas. En una reunión de 3 amigos no hay forma de jugarlos, y en la Escoba y el Pishti con 4 no se puede jugar cada uno por su cuenta.

Los reglamentos (pagat.com y la Wikipedia en español) documentan las variantes individuales de estos juegos, así que admitirlas no rompe sus reglas. El Casino ya ofrece algo parecido y sirve de modelo.

## What Changes

- **Lo que admite cada juego**, solo lo que documentan los reglamentos. Las partidas de 2 no cambian.

  | Juego | 3 jugadores | 4 sin parejas |
  |---|---|---|
  | Escoba | sí | sí |
  | Pishti | sí | sí |
  | Scopa | sí | no (a 4 es en parejas: Scopone) |
  | Cirulla | sí | no |
  | Brisca | sí | no |
  | Tute | sí | no |

  Con 4 jugadores, la Escoba y el Pishti ofrecen «4 en parejas» y «4, cada uno por su cuenta».

- **El reparto según la variante de cada juego:**
  - Escoba, Scopa y Cirulla: 3 cartas a cada uno y 4 a la mesa. Hay 4 repartos con 3 jugadores y 3 con 4.
  - Pishti: 4 cartas a cada uno.
  - Brisca a 3: se retira un 2, el de oros, y quedan 39 cartas.
  - Tute a 3: se reparten 13 cartas a cada uno, sin mazo. La que sobra queda boca arriba en la mesa: es el pinte, que marca el triunfo y no se juega.
- **Puntos:** sin parejas se cuentan por jugador. Los que van «a quien tenga más» (cartas, oros, sietes, primiera…) solo se dan si uno tiene más que cada uno de los demás. Si empatan varios en lo más alto, no son para nadie, como dicen los reglamentos.
- **Ganador:** en la meta, en el fin de la mano y en «al mejor de N», gana quien tenga más. Un empate en lo más alto se resuelve como hoy en cada juego: otra mano donde la hay, empate donde no.
- **Reglas de pareja:** no se aplican sin parejas. Son las señas de la Brisca y, en el Tute, montar sobre el compañero y la opción de no hacerlo.
- **IA:** juega sin compañero cuando no hay parejas.
- **Mesa:** muestra 3 asientos cuando hacen falta. Los marcadores y el resumen de la mano dan una columna por jugador.
- **Red:** las salas admiten las configuraciones nuevas.
- **Partidas anteriores:** una partida guardada o una sala de antes del cambio, con 4 jugadores y sin la marca de parejas, sigue en parejas.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `juego-escoba`: 3 o 4 jugadores individuales, con su reparto y su puntuación por jugador.
- `juego-scopa`: 3 jugadores individuales.
- `juego-brisca`: 3 jugadores, sin el 2 de oros.
- `juego-cirulla`: 3 jugadores individuales.
- `juego-tute`: 3 jugadores, con 13 cartas y el pinte.
- `juego-pishti`: 3 o 4 jugadores individuales.
- `ia-jugadores`: la IA de estos juegos juega sin compañero cuando no hay parejas.
- `mesa-cliente`: elegir 2, 3 o 4 jugadores y, donde se puede, 4 sin parejas; mesa de 3 y marcadores por jugador.

## Impact

- **Motor** (`packages/engine/src/juegos/`): `escoba`, `scopa`, `brisca`, `cirulla`, `tute` y `pishti`.
  - La configuración admite 3 jugadores. La Escoba y el Pishti añaden `parejas: boolean`.
  - Los bandos pasan a depender de la configuración (`bandoSegun` y `numBandos`, en `motor/bazas.ts`), y el Casino también los usa.
- **IA** (`packages/engine/src/ia/`): las heurísticas de estos juegos y sus reconstrucciones para el modo difícil.
- **Red:** se valida la configuración nueva. El protocolo no cambia.
- **Cliente:**
  - las opciones de estos seis juegos, sus mesas y sus resúmenes;
  - la guía de cada juego, que explica la variante de 3;
  - los textos en español, inglés y portugués.
- **Pruebas:** tests del motor y de la IA para 3 jugadores y para 4 sin parejas; propiedades del contrato; un E2E por juego.
