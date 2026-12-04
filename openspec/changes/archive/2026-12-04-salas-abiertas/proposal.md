## Why

Con la lista de jugadores conectados ya se puede invitar, pero el flujo es largo. Para invitar a otro jugador hay que elegir el juego otra vez, y la sala de espera no tiene fin: si no entra nadie, el anfitrión se queda esperando. Además, quien juega en la web no ve las salas que se crean en la app, solo puede pedir partida a un jugador concreto.

El usuario lo pidió así:
- crear la sala;
- salir de la espera para invitar a los jugadores conectados, viendo la sala creada y quién espera dentro;
- una espera corta;
- en la web, ver la partida creada, cuántos jugadores faltan y cuándo empieza.

## What Changes

- **Cuenta atrás de la sala:** una sala creada empieza sola a los **60 segundos**, con la IA en los asientos que sigan libres. El anfitrión puede empezar antes, como hasta ahora, por ejemplo en cuanto estén todos. La sala de espera muestra «Empieza en 0:45».
- **Tu sala en «Jugar en red»:**
  - desde la sala de espera, el anfitrión puede volver a «Jugar en red» con «Invitar jugadores» sin salir de la sala;
  - en el bloque «Crear sala» ve su sala: el juego, el código, los jugadores que ya esperan dentro, los que faltan y la cuenta atrás, con «Volver a la sala»;
  - «Invitar» en la lista invita directamente a esa sala, sin elegir el juego otra vez;
  - cuando la partida empieza, el anfitrión pasa a la mesa esté en la pantalla que esté.
- **Partidas abiertas:** «Jugar en red» muestra a todos los conectados, en la app y en la web, las salas que esperan jugadores. De cada una se ve el juego, el anfitrión, cuántos faltan y la cuenta atrás, con el botón «Unirme». Una sala sale de la lista cuando empieza o cuando se llena.

## Capabilities

### New Capabilities

### Modified Capabilities

- `partidas-en-red`: cuenta atrás de 60 s para empezar sola, el anfitrión puede volver a «Jugar en red» sin salir de la sala, y la lista de partidas abiertas.

## Impact

- **Servidor** (`packages/server`):
  - `sala.ts`: la hora a la que empieza sola y el arranque automático al vencer o al llenarse; `empiezaEnMs` en el mensaje `sala`;
  - `vestibulo.ts` y `servidor.ts`: la lista de salas abiertas (`salas` en el mensaje `presentes`), que se difunde cuando una sala cambia;
  - tests.
- **Cliente** (`packages/client`):
  - `App.svelte` mantiene la conexión de la sala propia mientras el anfitrión está en «Jugar en red», y pasa a la mesa cuando empieza;
  - `SalaEspera` muestra la cuenta atrás y «Invitar jugadores»;
  - `PantallaRed` muestra «Tu sala» en el bloque de crear;
  - `ListaConectados` invita a la sala propia y muestra las partidas abiertas;
  - textos en español, inglés y portugués.
- **E2E:** la cuenta atrás, volver a «Jugar en red» con la sala viva, invitar sin elegir juego, unirse desde «Partidas abiertas» y el arranque solo.
- **Despliegue:** Railway se despliega solo con el push. La app necesita un AAB nuevo.
