# jugadores-conectados Specification

## Purpose
Permite encontrar rivales humanos en el momento: «Jugar en red» muestra quién está conectado en esa pantalla, desde la app se le invita a una partida y desde la web se pide partida a un jugador de la app. Fija qué se muestra de cada jugador, cómo se aceptan o rechazan los avisos y los límites contra el abuso (silenciar, frecuencia y nombres ofensivos).

## Requirements

### Requirement: Lista de jugadores conectados
La pantalla «Jugar en red» MUST mostrar en vivo los jugadores que están en ella con «Aparecer en la lista» activado: su nombre, si juegan desde la app o desde la web, y si están libres o esperando respuesta a un aviso. Quien entra en una sala MUST dejar de aparecer, y quien vuelve a la pantalla MUST aparecer de nuevo. Cada jugador MUST verse a sí mismo marcado como «tú» y MUST NOT ver a los jugadores que ha silenciado. El servidor MUST identificar a cada jugador de la lista con un identificador efímero, no con su testigo ni su IP, y MUST NOT enviar a los demás más datos que el nombre, la plataforma y el estado.

#### Scenario: Dos jugadores en la pantalla de red
- **WHEN** Ana abre «Jugar en red» en la app y Luis en la web
- **THEN** los dos ven en la lista a Ana (app) y a Luis (web), libres

#### Scenario: Entrar en una sala
- **WHEN** Ana crea una sala
- **THEN** desaparece de la lista de Luis

### Requirement: Invitar desde la app
En la app, cada jugador libre de la lista MUST tener el botón «Invitar». Al pulsarlo, el jugador MUST elegir el juego y sus opciones. La app MUST crear la sala y el invitado MUST recibir el aviso «<nombre> te invita a jugar a <juego>» con «Aceptar» y «Rechazar». Al aceptar, el invitado MUST entrar en la sala de espera; al rechazar o pasados 60 segundos sin respuesta, quien invitó MUST ver que no se aceptó, y la sala MUST seguir abierta. En la web MUST NOT haber botón «Invitar».

#### Scenario: Invitación aceptada
- **WHEN** Ana, en la app, invita a Luis a una Escoba y Luis acepta
- **THEN** los dos están en la sala de espera de la Escoba, Ana como anfitriona

### Requirement: Pedir partida desde la web
En la web, cada jugador de la app libre MUST tener el botón «Pedir partida». Al pulsarlo, el jugador MUST elegir el juego. El jugador de la app MUST recibir el aviso «<nombre> quiere jugar a <juego>» con «Aceptar» y «Rechazar». Al aceptar, su app MUST crear la sala de ese juego con las opciones por defecto y el nivel de la IA que tenga guardado, y los dos MUST entrar en la sala de espera, con el de la app como anfitrión. Al rechazar o pasados 60 segundos, quien pidió MUST ver que no se aceptó.

#### Scenario: Petición aceptada
- **WHEN** Luis, en la web, pide una Brisca a Ana, que está en la app, y Ana acepta
- **THEN** los dos están en la sala de espera de una Brisca creada por Ana

### Requirement: Avisos solo en «Jugar en red»
Los avisos de invitación y de petición de partida MUST llegar mientras el jugador está en la pantalla «Jugar en red» o eligiendo el juego desde ella, y MUST mostrarse por encima de esas pantallas con una cuenta atrás. En una sala de espera, en una partida o en el resto de pantallas el jugador MUST NOT estar en la lista ni recibir avisos.

#### Scenario: En una partida
- **WHEN** Ana está jugando una partida
- **THEN** no aparece en la lista de Luis y Luis no puede invitarla

### Requirement: Silenciar y límites
Cada jugador MUST poder silenciar a otro desde la lista. Desde entonces no lo ve y no recibe sus avisos; el silencio MUST guardarse en el dispositivo y poder deshacerse. El servidor MUST:
- rechazar nombres de la lista de palabras ofensivas;
- permitir como mucho 5 invitaciones o peticiones por minuto a cada conexión;
- permitir una sola pendiente entre dos mismos jugadores;
- caducar los avisos a los 60 segundos.

El interruptor «Aparecer en la lista» MUST permitir estar en la pantalla de red sin salir en la lista.

#### Scenario: Silenciado
- **WHEN** Ana silencia a Luis
- **THEN** Ana deja de ver a Luis en la lista y Luis ya no puede invitarla ni pedirle partida

#### Scenario: Demasiadas invitaciones
- **WHEN** un jugador envía la sexta invitación en un minuto
- **THEN** el servidor la rechaza con un error claro
