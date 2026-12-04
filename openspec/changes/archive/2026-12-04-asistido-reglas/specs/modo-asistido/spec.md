## ADDED Requirements

### Requirement: Regla relacionada con el mensaje del asistente
Cuando una sugerencia, un comentario o un consejo de fase del modo asistido tiene una regla relacionada en la guía del juego, el mensaje MUST ofrecer el botón «📖 Regla». Al pulsarlo MUST abrirse, sin salir de la partida, un panel flotante con la sección de la guía que explica esa regla, su ejemplo si lo tiene y el enlace «Ver la guía completa». Mientras está abierto, la partida MUST pausarse. El panel MUST cerrarse con ✕, con «Atrás» o al tocar fuera. La sección MUST estar en el idioma activo. Cada sección referida por el mapa de un juego MUST existir en la guía de ese juego en todos los idiomas.

#### Scenario: Regla de una escoba
- **WHEN** en una Escoba el asistente sugiere recoger todas las cartas de la mesa y el jugador pulsa «📖 Regla»
- **THEN** se abre el panel con la sección de la guía que explica la escoba y cómo puntúa, y la partida queda en pausa hasta que lo cierra

#### Scenario: Sin regla relacionada
- **WHEN** el asistente dice que la jugada es la única posible
- **THEN** el mensaje no muestra el botón «📖 Regla»
