## Why

La app de Android es el producto que se quiere hacer crecer en Google Play. Hoy cualquiera puede crear salas en red desde la web y no tiene motivo para instalarla. Si crear salas queda solo en la app, cada partida en red empieza en un móvil con la app, y quien recibe la invitación ve la app de Play.

## What Changes

- **Crear salas solo en la app:** en la web, sea en el móvil o en el ordenador, desaparecen «Crear sala» de la pantalla de red y «Empezar en red» de las opciones de cada juego.
- **Unirse sigue en la web:** con el enlace de la invitación o con el código, desde cualquier navegador.
- **Enlace a Google Play en la web:** donde estaba «Crear sala» aparece «Para crear una sala, descarga la app» con el enlace a la ficha de Google Play. En las opciones de los juegos en red, en lugar de «Empezar en red», sale ese mismo aviso.
- **Enlace a la app en el pie del menú:** en la web, junto al selector de idioma y la política de privacidad, el botón «Descarga la app en Google Play».
- **El servidor no cambia:** sigue aceptando que se creen salas desde cualquier cliente. Es una decisión de producto, no de seguridad, y así los clientes ya instalados siguen funcionando.
- **Pruebas:** el parámetro de pruebas `?rapido`, o uno nuevo, `?salas-web`, permite crear salas en la web para que las pruebas E2E de red sigan funcionando en el navegador.

## Capabilities

### New Capabilities

### Modified Capabilities

- `partidas-en-red`: crear una sala y «Empezar en red» solo en la app; la web solo se une y enlaza a Google Play.

## Impact

- **Cliente** (`packages/client`):
  - `PantallaRed.svelte` y `Opciones.svelte` ocultan la creación fuera de la app y muestran el enlace a Play;
  - `ajustes.ts` lee `?salas-web`;
  - textos en español, inglés y portugués.
- **E2E:** prueba de la web sin los botones de crear y con el enlace a Play; las de red siguen con `?rapido`.
- **Servidor y app Android:** sin cambios. Llega a la web con el push, y a la app no le afecta.
