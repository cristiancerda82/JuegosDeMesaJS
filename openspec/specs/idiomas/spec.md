# idiomas Specification

## Purpose
Permite usar la suite en español, inglés o portugués. Fija qué idiomas hay, cómo se elige el idioma, qué partes deben estar traducidas y cómo se comportan los números, la app Android y las partidas en red con jugadores de distintos idiomas.

## Requirements

### Requirement: Idiomas disponibles
El cliente MUST estar disponible en tres idiomas, que se muestran con su nombre propio:
- español («Español»), uno solo y válido para España y Latinoamérica;
- inglés («English»);
- portugués («Português»), escrito en portugués de Brasil.

Los textos en español MUST evitar las palabras y formas que solo se usan en España o que tienen otro sentido en Latinoamérica: el verbo «coger» y la segunda persona del plural con «vosotros».

#### Scenario: Español neutro
- **WHEN** se revisan todos los textos en español de la interfaz, las guías y el modo asistido
- **THEN** no aparece ninguna forma del verbo «coger» ni del «vosotros»

### Requirement: Idioma inicial
La primera vez que se abre la aplicación, el idioma MUST elegirse según las preferencias de idioma del dispositivo, por orden:
- el primero que empiece por `es`, `en` o `pt` decide el idioma, sea cual sea su región (por ejemplo `es-MX`, `en-GB` o `pt-PT`);
- si ninguno coincide, se usa el inglés.

Un parámetro `idioma` en la dirección (`es`, `en` o `pt`) MUST imponerse a la detección y a la elección guardada mientras dure esa visita, sin guardarse. Un valor desconocido de `idioma` se ignora.

#### Scenario: Dispositivo en portugués de Brasil
- **WHEN** alguien abre la aplicación por primera vez con el dispositivo en `pt-BR`
- **THEN** el menú se muestra en portugués

#### Scenario: Dispositivo en un idioma sin traducción
- **WHEN** alguien abre la aplicación por primera vez con el dispositivo en `de-DE` y después `fr-FR`
- **THEN** el menú se muestra en inglés

#### Scenario: Parámetro en la dirección
- **WHEN** alguien que eligió el español abre la dirección con `?idioma=en`
- **THEN** la aplicación se muestra en inglés, y al abrirla después sin el parámetro vuelve a estar en español

### Requirement: Elegir el idioma
El menú MUST tener un selector de idioma con los tres idiomas, cada uno con su nombre propio, que se pueda usar con teclado y lector de pantalla. La elección MUST aplicarse a toda la aplicación y guardarse en el dispositivo. Si hay una partida en curso guardada, MUST poder continuarse después del cambio de idioma. Si el almacenamiento no está disponible, la elección vale solo durante esa visita.

#### Scenario: Cambiar a inglés y recordarlo
- **WHEN** el jugador elige «English» en el menú y vuelve a abrir la aplicación
- **THEN** el menú y las partidas se muestran en inglés

#### Scenario: La partida guardada sigue
- **WHEN** el jugador deja una Brisca a medias, cambia el idioma a portugués y pulsa «Continuar»
- **THEN** la partida sigue en el mismo punto, con los textos en portugués

### Requirement: Cobertura de la traducción
En cada idioma, todo el texto visible o accesible del cliente MUST estar en ese idioma:
- menú, opciones, mesas, marcadores, resúmenes de mano y fin de partida;
- nombres de las cartas y de los palos, también los accesibles;
- guías de reglas y sus ejemplos;
- explicaciones del modo asistido;
- muestrario, partidas en red, anuncios y avisos de error.

Los nombres de los juegos MUST usar el nombre establecido en ese idioma cuando lo hay (por ejemplo Corazones → «Hearts» y Picas → «Spades» en inglés). Los juegos conocidos por un nombre propio lo conservan (Brisca, Tute, Mus, Chinchón, Skat). Los términos propios de un juego que no tienen traducción establecida (por ejemplo «envido» o «cante») MAY conservarse en el idioma del juego, explicados en su guía. El título de la página y el idioma declarado del documento MUST corresponder al idioma activo.

#### Scenario: Una partida en inglés
- **WHEN** con el inglés activo el jugador juega una Brisca completa, abre su guía y pide ayuda al modo asistido
- **THEN** todos los textos que ve están en inglés y el documento declara `lang="en"`

#### Scenario: Nombre accesible de una carta
- **WHEN** con el portugués activo un lector de pantalla recorre la mano de la Escoba
- **THEN** anuncia cada carta en portugués, por ejemplo «Cavalo de copas»

#### Scenario: Diccionarios completos
- **WHEN** se comprueban los textos en inglés y en portugués
- **THEN** tienen los mismos textos que el español, sin ninguno vacío

### Requirement: Números y unidades
Los números con decimales MUST escribirse con el separador del idioma: coma en español y en portugués, punto en inglés. Los plurales MUST concordar con la cantidad en cada idioma.

#### Scenario: Siete y media en inglés
- **WHEN** con el inglés activo un jugador de la Siete y media tiene 7 y medio
- **THEN** su puntuación se muestra como «7.5»

### Requirement: Mensajes de error traducidos
Los avisos de error que ve el jugador MUST mostrarse en el idioma activo. Los errores del servidor de salas MUST traducirse a partir de su código. Un error del motor de reglas MUST mostrarse como un aviso traducido, nunca con el texto interno del motor.

#### Scenario: Sala inexistente en portugués
- **WHEN** con el portugués activo el jugador intenta unirse a una sala que no existe
- **THEN** el aviso que ve está en portugués

### Requirement: Partidas en red entre idiomas
En una sala MUST poder jugar a la vez jugadores con idiomas distintos. Cada uno ve la partida en su propio idioma. Los nombres que escriben los jugadores se muestran tal como se escribieron.

#### Scenario: Sala con un jugador en inglés y otro en español
- **WHEN** un jugador con el inglés activo crea una sala de Brisca y otro con el español se une con el código
- **THEN** la partida se juega con normalidad y cada uno ve los textos en su idioma

### Requirement: Diseño sin desbordes en ningún idioma
En cada idioma, las pantallas MUST caber en una pantalla de 360 × 640 sin scroll horizontal, como en español, aunque los textos sean más largos.

#### Scenario: Menú y mesas en portugués en móvil
- **WHEN** con el portugués activo, en una pantalla de 360 × 640, se abren el menú, las opciones y la mesa de un juego de cada familia
- **THEN** ninguna pantalla tiene scroll horizontal

### Requirement: Nombre de la app y política de privacidad
En Android, el nombre de la app bajo el icono MUST seguir el idioma del dispositivo: «Juegos de mesa» en español, «Card Games» en inglés y «Jogos de Cartas» en portugués; con cualquier otro idioma se usa el inglés. La política de privacidad MUST poder leerse en los tres idiomas.

#### Scenario: Móvil en inglés
- **WHEN** se instala la app en un móvil configurado en inglés
- **THEN** bajo el icono aparece «Card Games»
