## MODIFIED Requirements

### Requirement: Buscador de juegos
El menú MUST tener un campo de búsqueda. Mientras tenga texto, el menú MUST mostrar, en lugar de las familias, una lista con los juegos cuyo nombre contiene ese texto, de cualquier familia y respetando el filtro por baraja. Cada juego MUST encontrarse por su nombre en el idioma activo y también por su nombre en español. La búsqueda MUST ignorar mayúsculas y tildes. Si ningún juego coincide, el menú MUST decirlo. Al borrar el texto, el menú vuelve a mostrar las familias.

#### Scenario: Búsqueda sin tildes
- **WHEN** el jugador escribe «guinote»
- **THEN** aparece el Guiñote y puede abrir sus opciones

#### Scenario: Sin resultados
- **WHEN** el jugador escribe un texto que no coincide con ningún juego
- **THEN** el menú muestra un aviso de que no hay juegos con ese nombre

#### Scenario: Nombre en el idioma activo y en español
- **WHEN** con el inglés activo el jugador escribe «hearts» y después «corazones»
- **THEN** las dos búsquedas muestran el juego Hearts
