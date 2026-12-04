## ADDED Requirements

### Requirement: Crear salas solo desde la app
Crear una sala, desde «Jugar en red → Crear sala» o con «Empezar en red» en las opciones de un juego, MUST estar disponible solo en la app de Android. En la web, en cualquier navegador, esos botones MUST NOT aparecer. En su lugar, la web MUST mostrar «Para crear una sala, descarga la app» con el enlace a la ficha de Google Play. Unirse con el enlace de una invitación o con el código MUST seguir funcionando en la web. El servidor MUST seguir aceptando la creación de salas de cualquier cliente. El pie del menú de la web MUST tener además el enlace «Descarga la app en Google Play»; en la app MUST NOT aparecer.

#### Scenario: Pie del menú en la web
- **WHEN** alguien abre el menú en el navegador
- **THEN** el pie del menú tiene el enlace a la app en Google Play, junto al idioma y la política de privacidad

#### Scenario: Jugar en red en la web
- **WHEN** alguien abre «Jugar en red» en el navegador
- **THEN** puede unirse con un código, no ve «Crear sala» y ve el enlace a la app en Google Play

#### Scenario: Opciones de un juego en la web
- **WHEN** alguien abre en el navegador las opciones de la Escoba
- **THEN** ve «Empezar partida» y el aviso con el enlace a Google Play, pero no «Empezar en red»

#### Scenario: Invitación en la web
- **WHEN** alguien abre en el navegador el enlace de una sala creada desde la app
- **THEN** entra en la sala de espera como siempre

#### Scenario: En la app
- **WHEN** alguien abre «Jugar en red» en la app de Android
- **THEN** puede crear salas y unirse, como hasta ahora
