## ADDED Requirements

### Requirement: La guía en la web
La guía de cada juego MUST tener, al final, un enlace «Ver las reglas en la web» a la página de reglas de ese juego en el idioma de la aplicación, con la dirección pública de la web. En la app, el enlace MUST abrirse en el navegador del dispositivo. La guía de jugar en red no lleva el enlace.

#### Scenario: Enlace desde la guía
- **WHEN** el jugador abre la guía de las Damas en español
- **THEN** ve el enlace «Ver las reglas en la web» a la página `reglas/damas/` de la dirección pública

#### Scenario: La guía de jugar en red
- **WHEN** el jugador abre la ayuda de jugar en red
- **THEN** no ve el enlace a las reglas en la web
