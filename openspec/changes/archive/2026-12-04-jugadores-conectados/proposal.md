## Why

Hoy, para jugar en red, hay que tener ya con quién: crear una sala y mandar el enlace por WhatsApp. Quien abre «Jugar en red» sin nadie a quien invitar no puede hacer nada. Una lista de jugadores conectados permite encontrar rivales humanos en el momento. Además, con la creación de salas solo en la app (change `salas-solo-app`), quien juega en la web necesita una forma de pedir partida a alguien de la app.

## What Changes

- **Jugadores conectados:** «Jugar en red» muestra la lista de los jugadores que están en esa pantalla y no están en una partida: su nombre, si juegan desde la app o desde la web, y si están libres. Se actualiza en vivo.
- **Invitar desde la app:** en la app, junto a cada jugador libre, el botón «Invitar».
  - Se elige el juego y sus opciones, la app crea la sala y al invitado le llega un aviso: «Ana te invita a jugar a la Escoba», con «Aceptar» y «Rechazar».
  - Al aceptar, entra en la sala de espera.
- **Pedir partida desde la web:** en la web, junto a cada jugador de la app que esté libre, el botón «Pedir partida».
  - Se elige el juego y al jugador de la app le llega «Luis quiere jugar a la Brisca».
  - Si acepta, su app crea la sala de ese juego con las opciones por defecto, que puede cambiar antes de empezar, y los dos entran en la sala de espera.
- **Convivencia y seguridad:**
  - los nombres pasan un filtro de palabras ofensivas;
  - cada jugador puede silenciar a otro: deja de verlo y de recibir sus avisos, y queda recordado en el dispositivo;
  - hay límites de invitaciones y peticiones por minuto, y una sola pendiente por pareja;
  - un aviso sin respuesta caduca a los 60 segundos.
- **Visibilidad opcional:** el interruptor «Aparecer en la lista», activado por defecto, permite entrar en «Jugar en red» sin ser visto.
- **Privacidad:** solo se muestra el nombre que el jugador escribe. La política de privacidad lo explica en los tres idiomas.

## Capabilities

### New Capabilities

- `jugadores-conectados`: lista en vivo de los jugadores en «Jugar en red», invitaciones desde la app, peticiones de partida desde la web, silenciar y límites.

### Modified Capabilities

- `partidas-en-red`: el protocolo admite estar en la lista, invitar, pedir partida y responder, y la sala creada al aceptar sigue el flujo normal.

## Impact

- **Servidor** (`packages/server`):
  - registro de conectados en la pantalla de red, con un identificador efímero, el nombre, la plataforma y si está libre;
  - mensajes `presencia`, `invitar`, `pedir`, `responder` y `silenciar`, y su difusión;
  - límites por conexión y por IP, y el filtro de nombres;
  - tests.
- **Cliente** (`packages/client`):
  - lista en `PantallaRed`;
  - aviso de invitación o petición sobre cualquier pantalla, menos en mitad de una partida, donde espera a que termine o caduca;
  - elección del juego al invitar;
  - silenciados guardados en el dispositivo;
  - textos en español, inglés y portugués.
- **Web:** política de privacidad actualizada.
- **Despliegue:** el servidor de Railway se redespliega antes de publicar los clientes, y la app necesita un AAB nuevo.
- **Depende de** `salas-solo-app`: la web pide partida porque no puede crear salas.
