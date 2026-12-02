## Why

Muchas partidas son a varias manos: la Escoba a 21, el Tute al mejor de N, la Canasta a 5000 o el Pinacle a 1500. Pueden durar más de lo que dura la reunión. Hoy, si hay que irse, solo se puede abandonar, y nadie sabe quién iba ganando. Los jugadores quieren poder acordar terminar antes y que la app diga quién ganó con los puntos que llevan.

## What Changes

- **Terminar la partida antes:** en los juegos con marcador de partida, que suman puntos o manos ganadas a lo largo de varias manos, se puede terminar la partida en cualquier momento.
- **Ganador:** gana quien va mejor en el marcador con las **manos ya terminadas**. La mano en curso no cuenta. En los juegos donde gana quien tiene menos, como Corazones, gana quien tenga menos. Si varios empatan en lo mejor, la partida es empate.
- **Contra la IA:** con un solo jugador humano, la cabecera de la partida ofrece el botón «Terminar partida», con una confirmación. Las IAs no votan.
- **En red:**
  - un jugador propone terminar y los demás humanos conectados votan;
  - la partida termina **solo si todos aceptan**;
  - mientras dura la votación, la IA espera;
  - la votación caduca a los 60 segundos o en cuanto alguien rechaza;
  - quien propuso no puede volver a proponer hasta pasado un minuto;
  - si el único humano conectado es quien propone, la partida termina al confirmar.
- **Pantalla final:** dice que la partida se terminó antes de tiempo y muestra el marcador con el que se decidió. La revancha funciona como siempre.
- **Juegos sin marcador de partida:** solitarios, Durak, Burro y demás juegos de una sola mano o sin puntos acumulados. No ofrecen la opción, porque no hay con qué decidir un ganador.
- **Estadísticas:** las partidas terminadas antes se cuentan aparte, en «Terminadas antes». No suman victorias, derrotas ni empates, y no tocan la racha.

## Capabilities

### New Capabilities

- `terminar-partida-antes`: terminar por acuerdo una partida a varias manos y decidir el ganador por el marcador de las manos terminadas, contra la IA y en red.

### Modified Capabilities

- `motor-reglas`: el contrato de los juegos admite un resultado anticipado opcional, calculado con las manos terminadas.
- `partidas-en-red`: mensajes para proponer terminar y votar, y estado de la votación en la sala.
- `estadisticas`: contador aparte de partidas terminadas antes, sin tocar victorias ni rachas.

## Impact

- **Motor** (`packages/engine/src/motor/contrato.ts`): nueva función opcional del contrato, `finAnticipado(estado)`.
  - Cada juego con marcador de partida la implementa a partir de los puntos o manos ya cerrados. Son decenas de juegos; el inventario es la primera tarea.
  - `Fin` lleva una marca de partida terminada antes.
- **Servidor** (`packages/server/src/protocolo.ts` y `sala.ts`):
  - mensajes `proponer-fin` y `votar-fin`;
  - votación con caducidad y la IA en espera mientras dura;
  - límite de propuestas por jugador.
- **Cliente:**
  - el botón «Terminar partida» en la cabecera de la partida;
  - el aviso de votación en red, con «Aceptar» y «Rechazar»;
  - la pantalla final con la nota de partida terminada antes;
  - los textos en español, inglés y portugués.
- **Pruebas:**
  - tests de `finAnticipado` por juego, incluidos los de «menos es mejor» y los empates;
  - tests de la votación en el servidor: unanimidad, rechazo, caducidad, desconexiones y límite;
  - E2E local y en red con dos jugadores.
