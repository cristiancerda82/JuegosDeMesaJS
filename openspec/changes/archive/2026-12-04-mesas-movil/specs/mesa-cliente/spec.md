## ADDED Requirements

### Requirement: Mesas con el móvil de lado
Con el móvil de lado (orientación horizontal y hasta 520 px de alto), el tamaño de las cartas MUST calcularse con una referencia común para todas las mesas, no con el alto real de la pantalla ni con su ancho entero. La mesa MUST poder desplazarse arriba y abajo cuando no cabe, sin scroll horizontal. Las cartas MUST quedar legibles: ni las mesas que se miden por el alto pueden quedar con cartas diminutas, ni las que se miden por el ancho con cartas tan grandes que se vean menos columnas de las que caben.

#### Scenario: Spider de lado
- **WHEN** se juega un Spider en una pantalla de 800 × 360 px
- **THEN** las 10 columnas se ven enteras a lo ancho, con cartas más pequeñas que en el modo vertical de ese ancho, y la mesa se desplaza arriba y abajo para ver las columnas largas

#### Scenario: Escoba de lado
- **WHEN** se juega una Escoba en una pantalla de 800 × 360 px
- **THEN** las cartas de la mano y de la mesa miden al menos 48 px de ancho y la página se puede desplazar para verlas todas

### Requirement: Prioridad de la mesa central en el móvil
En el móvil (hasta 600 px de ancho, o de lado), las cartas de la zona central de la mesa, donde se juegan las cartas (la baza, la mesa de la Escoba y zonas parecidas), MUST verse más grandes que en el diseño anterior. Los reversos de las manos de los rivales y sus montones boca abajo MUST verse más pequeños. En pantallas mayores el tamaño MUST NOT cambiar.

#### Scenario: Baza de la Brisca en vertical
- **WHEN** se juega una Brisca en una pantalla de 390 × 800 px
- **THEN** las cartas de la baza son más grandes que los reversos de la mano del rival, y más grandes que antes del cambio

#### Scenario: Escritorio
- **WHEN** se juega la misma Brisca en una pantalla de 1280 × 800 px
- **THEN** los tamaños son los mismos que antes del cambio
