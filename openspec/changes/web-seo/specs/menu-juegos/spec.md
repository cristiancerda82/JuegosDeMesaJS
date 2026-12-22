## ADDED Requirements

### Requirement: Abrir un juego desde la dirección
La web MUST abrir directamente las opciones de un juego cuando la dirección lleva `?juego=<id>` con el identificador de un juego del catálogo, y MUST quitar el parámetro de la dirección al abrirlas. Con un identificador que no existe, MUST abrir el menú como siempre. El parámetro MUST combinarse con `?idioma=`. Una invitación a una sala MUST tener prioridad sobre el parámetro; una partida guardada sigue esperando en el menú para retomarla.

#### Scenario: Abrir el Tute por la dirección
- **WHEN** alguien abre la web con `?juego=tute`
- **THEN** ve las opciones del Tute, con «Volver» al menú, y la dirección ya no lleva el parámetro

#### Scenario: Juego desconocido
- **WHEN** alguien abre la web con `?juego=no-existe`
- **THEN** ve el menú

#### Scenario: Juego e idioma
- **WHEN** alguien abre la web con `?juego=plakoto&idioma=en`
- **THEN** ve las opciones del Plakoto en inglés
