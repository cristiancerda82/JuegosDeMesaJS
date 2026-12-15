## Why

El reloj del Ajedrez solo existe contra la IA: lo mide la sesión local, y en red no se ofrece porque los clientes no son de fiar para medir el tiempo. Una partida en red sin reloj puede quedarse parada indefinidamente si el rival no mueve, y el reloj es justo lo que más se echa de menos al jugar contra otra persona.

## What Changes

- En red, el anfitrión puede elegir el reloj del Ajedrez (sin reloj, 5, 10 o 15 minutos por jugador), igual que contra la IA.
- El servidor mide el tiempo:
  - corre el reloj del asiento que tiene que actuar, sea un jugador, la IA o la IA que releva a un desconectado;
  - cuando un reloj llega a cero, el servidor juega por ese asiento la acción de tiempo agotado (`sinTiempo`), que ya existe en el motor;
  - el reloj no se para con las pausas de los paneles ni con las desconexiones; en una revancha vuelve a empezar completo.
- Los clientes no pueden jugar `sinTiempo`: el servidor no la incluye en sus jugadas legales y la rechaza si llega, porque, con el rival sin material para dar mate, serviría para sacar tablas de una partida perdida.
- En el motor, `sinTiempo` también es legal para quien tiene que contestar unas tablas ofrecidas: hoy, si se le acaba el tiempo sin contestar, la partida se queda parada (contra la IA no se nota, porque la IA contesta enseguida; en red, un jugador podría dejarla así). Pierde él, como en el ajedrez real, donde corre su reloj mientras decide.
- Cada mensaje de partida lleva el tiempo que le queda a cada asiento y cuál corre; la mesa lo descuenta a partir de la llegada del mensaje, como hoy con el reloj local.
- La definición de un juego en red puede declarar un reloj (cuánto tiempo da la configuración y qué acción se juega al agotarse). Solo lo declara el Ajedrez; el resto de juegos no cambia.
- Compatibilidad: un servidor anterior acepta la configuración con reloj pero no lo mide ni lo envía; la mesa entonces no muestra reloj. El servidor se despliega antes que el cliente.

## Capabilities

### New Capabilities

### Modified Capabilities

- `partidas-en-red`: el servidor mide el reloj de los juegos que lo declaran, lo envía con cada partida y juega el tiempo agotado; los clientes no pueden jugarlo.
- `juego-ajedrez`: el tiempo lo mide el cliente contra la IA y el servidor en red (requisito «Rendirse, ofrecer tablas y reloj en el Ajedrez», todavía en el change `juego-ajedrez` sin archivar).
- `mesa-cliente`: el reloj del Ajedrez también se ofrece y se muestra en red (requisitos «Ajedrez en la suite» y «Mesa del Ajedrez», del change `juego-ajedrez`).

## Impact

- **Motor:** `packages/engine/src/red.ts`: `JuegoEnRed.reloj` opcional y su entrada para el Ajedrez; `juegos/ajedrez.ts`: `sinTiempo` legal al contestar tablas, con su test.
- **Servidor:** `packages/server/src/sala.ts` (relojes de la sala, despertar al agotarse, filtrar la acción de tiempo agotado) y `protocolo.ts` (campo `reloj` del mensaje `partida`), con tests en `test/sala.test.ts`.
- **Cliente:** `sesion/sesion-red.svelte.ts` (el getter `reloj` a partir del mensaje), `pantallas/Opciones.svelte` (el reloj también en red), `sesion/juegos.ts` (comentario del reloj), la guía si menciona que el reloj es solo contra la IA, y el E2E del Ajedrez en red.
- **Despliegue:** el servidor de Railway debe actualizarse antes de publicar el cliente.
- **Archivo:** este change se archiva después de `juego-ajedrez`, porque sus deltas MODIFIED copian requisitos de aquel.
