## ADDED Requirements

### Requirement: Opciones compactas
La pantalla de opciones de un juego MUST mostrar cada opción con varios valores como una sola fila, con su nombre y el valor elegido. Al tocar la fila MUST abrirse la lista de los valores disponibles, con su descripción si la tienen. Al elegir un valor, la lista MUST cerrarse y la fila MUST mostrar el valor nuevo. El modo asistido, «Permitir el modo asistido» y las variantes de reglas de sí o no MUST mostrarse como interruptores de una línea, con su explicación disponible bajo un botón de información. «Empezar partida» MUST estar siempre a la vista. El nivel de la IA MUST ser Normal la primera vez y recordar el último elegido en cada juego. La pantalla MUST verse entera sin desplazarse en 360 × 640 px en los juegos con hasta cuatro opciones y tres variantes.

#### Scenario: Cambiar el nivel
- **WHEN** el jugador abre las opciones de la Brisca por primera vez, toca la fila «Nivel de la IA · Normal» y elige Difícil
- **THEN** la lista se cierra, la fila dice «Nivel de la IA · Difícil» y la partida empieza con la IA en Difícil

#### Scenario: Pantalla simple
- **WHEN** el jugador abre las opciones de la Escoba en una pantalla de 360 × 640 px
- **THEN** ve en una pantalla, sin desplazarse, las filas de las opciones, los interruptores y «Empezar partida»

### Requirement: Menú principal compacto
El menú principal MUST tener:
- una cabecera compacta con la búsqueda y los botones de favoritos, últimos jugados y ajustes en una barra, sin botones flotantes sobre las tarjetas;
- «Jugar en red» como un botón destacado de una línea;
- las familias en una cuadrícula compacta que se ve entera en una pantalla de 390 × 844 px.

El dorso, la velocidad, el idioma y el diseño de las cartas MUST estar en una hoja de ajustes. El pie MUST ser una fila compacta con Estadísticas, Cartas, Privacidad y, en la web, Google Play. La lista de juegos de una familia MUST mostrar cada juego como una fila compacta con su abanico, su nombre, su descripción corta, la estrella y «Jugar».

#### Scenario: Menú en el móvil
- **WHEN** se abre el menú en una pantalla de 390 × 844 px
- **THEN** se ven sin desplazarse la búsqueda, «Jugar en red» y las ocho familias, y ningún botón tapa las tarjetas

#### Scenario: Ajustes
- **WHEN** el jugador pulsa ⚙ y cambia el idioma
- **THEN** la hoja de ajustes muestra el dorso, la velocidad, el idioma y el diseño de las cartas, y el cambio se aplica como antes

#### Scenario: Lista de una familia
- **WHEN** el jugador abre los solitarios en una pantalla de 390 × 844 px
- **THEN** ve al menos seis juegos sin desplazarse, cada uno en una fila con «Jugar»
