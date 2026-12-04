## ADDED Requirements

### Requirement: La sala empieza sola
Una sala MUST empezar sola 60 segundos después de crearse si nadie la ha empezado antes. Al empezar sola, los asientos libres los ocupa la IA, como al empezar el anfitrión. El anfitrión MUST poder empezar antes. La información de la sala MUST incluir los milisegundos que faltan para empezar, y la sala de espera MUST mostrar la cuenta atrás.

#### Scenario: Nadie más entra
- **WHEN** Ana crea una sala de Escoba de 2 y no entra nadie en 60 segundos
- **THEN** la partida empieza sola, con la IA en el otro asiento

#### Scenario: El anfitrión no espera
- **WHEN** Luis entra en la sala de Escoba de 2 de Ana a los 10 segundos y Ana pulsa «Empezar»
- **THEN** la partida empieza en ese momento

### Requirement: Volver a «Jugar en red» sin salir de la sala
Desde la sala de espera, el anfitrión MUST poder volver a «Jugar en red» con «Invitar jugadores» sin salir de su sala. Allí, el bloque «Crear sala» MUST mostrar su sala con:
- el juego y el código;
- los jugadores que esperan dentro;
- cuántos asientos faltan;
- la cuenta atrás;
- el botón «Volver a la sala».

«Invitar» en la lista de jugadores MUST invitar a esa sala sin pedir el juego. Cuando la partida empieza, el anfitrión MUST pasar a la mesa desde cualquier pantalla de red.

#### Scenario: Invitar desde la sala creada
- **WHEN** Ana crea una sala de Brisca, pulsa «Invitar jugadores» y después «Invitar» junto a Luis
- **THEN** Ana ve en «Crear sala» su sala de Brisca con la cuenta atrás, y Luis recibe la invitación a esa sala sin que Ana elija el juego otra vez

### Requirement: Partidas abiertas
La pantalla «Jugar en red» MUST mostrar a todos los jugadores conectados, en la app y en la web, las salas que todavía no han empezado y tienen asientos libres. De cada sala MUST verse el juego, el nombre del anfitrión, cuántos jugadores faltan y la cuenta atrás, con el botón «Unirme», que entra en la sala de espera. Una sala MUST dejar de aparecer al empezar o al llenarse.

#### Scenario: Unirse desde la web
- **WHEN** Ana crea en la app una sala de Escoba de 4 y Luis, en la web, abre «Jugar en red»
- **THEN** Luis ve la sala de Escoba de Ana con «Faltan 3» y la cuenta atrás, y al pulsar «Unirme» entra en la sala de espera
