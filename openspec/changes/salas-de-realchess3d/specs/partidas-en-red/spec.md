## ADDED Requirements

### Requirement: Cada sala pertenece a una app
El servidor de salas MUST atender a más de una app: `juegos-de-mesa` (esta suite) y `realchess3d`. Los mensajes para crear una sala, unirse, volver a una sala y entrar en el vestíbulo MUST admitir el campo de la app. Un mensaje sin ese campo MUST tratarse como de `juegos-de-mesa`, para que los clientes ya publicados sigan igual. Unirse o volver con el código de una sala de otra app MUST responder como si el código no existiera.

#### Scenario: Cliente anterior
- **WHEN** un cliente de esta suite que no manda el campo de la app crea una sala de Brisca
- **THEN** la sala se crea como de `juegos-de-mesa`, igual que antes

#### Scenario: Código de otra app
- **WHEN** un jugador de RealChess3d intenta unirse con el código de una sala de Escoba
- **THEN** recibe el error «No hay ninguna sala con ese código»

### Requirement: Cada app tiene su catálogo de juegos en red
Cada app MUST tener su propio catálogo de juegos en red. Crear una sala con un juego que no es del catálogo de la app MUST rechazarse con `juego-desconocido`. El cliente de esta suite MUST NOT mostrar en ninguna pantalla los juegos de otra app.

#### Scenario: Juego de otra app
- **WHEN** un cliente de `juegos-de-mesa` intenta crear una sala `cubo`
- **THEN** recibe el error `juego-desconocido` y no se crea ninguna sala

#### Scenario: Sala creada desde la web de RealChess3d
- **WHEN** la web de RealChess3d pide crear una sala `cubo`
- **THEN** el servidor la crea, aunque venga de un navegador

### Requirement: El despliegue público acepta la web de RealChess3d
Además de los orígenes de la web publicada y de la app Android, el despliegue público MUST permitir el origen de la web publicada de RealChess3d.

#### Scenario: Web de RealChess3d
- **WHEN** la web publicada de RealChess3d abre una conexión WebSocket con el servidor público
- **THEN** el servidor acepta la conexión

## MODIFIED Requirements

### Requirement: Partidas abiertas
La pantalla «Jugar en red» MUST mostrar a todos los jugadores conectados de la misma app, en la app y en la web, las salas de esa app que todavía no han empezado y tienen asientos libres. De cada sala MUST verse el juego, el nombre del anfitrión, cuántos jugadores faltan y la cuenta atrás, con el botón «Unirme», que entra en la sala de espera. Una sala MUST dejar de aparecer al empezar o al llenarse. Las salas de otra app MUST NOT aparecer.

#### Scenario: Unirse desde la web
- **WHEN** Ana crea en la app una sala de Escoba de 4 y Luis, en la web, abre «Jugar en red»
- **THEN** Luis ve la sala de Escoba de Ana con «Faltan 3» y la cuenta atrás, y al pulsar «Unirme» entra en la sala de espera

#### Scenario: Salas de otra app
- **WHEN** Ana crea una sala `cubo` en RealChess3d y Luis abre «Jugar en red» en esta suite
- **THEN** Luis no ve la sala de Ana
