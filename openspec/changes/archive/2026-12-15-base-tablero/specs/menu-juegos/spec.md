## MODIFIED Requirements

### Requirement: Familias de juegos
Cada juego de la suite MUST pertenecer a una sola familia, y el menú principal MUST mostrar las familias, no la lista completa de juegos. Cada familia MUST mostrar su nombre y cuántos juegos contiene. Las familias y sus juegos son:

| Familia | Juegos |
|---|---|
| Solitarios | Klondike, FreeCell, Spider, Belle Lucie, Scorpion, Cuarenta ladrones, Canfield, Yukon, TriPeaks, Golf, Pirámide |
| Bazas por puntos | Brisca, Tute, Guiñote, Tressette, Schnapsen, Sixty-Six, Belote, Klaverjas, Jass, Sueca, Bezique, Skat, Doppelkopf, Schafkopf, Sheepshead, Tysiacha, Piquet, Écarté, Butifarra, Manilla, Cuarenta y tres |
| Bazas con contrato o subasta | Bridge, Whist, Picas, Oh Hell, Pocha, 500, Tresillo, Preference, Tute subastado, Cuatrola, Julepe, Euchre, Bourré, Tarot, Twenty-Nine, Briscola Chiamata, Boston |
| Bazas para evitar | Corazones, Barbu, Rentz, Polignac, Tute gana-pierde |
| Combinaciones | Chinchón, Remigio, Gin Rummy, Rummy 500, Canasta, Hand and Foot, Conquián, Pinacle, Cribbage, Escalera a cuarenta |
| Captura | Escoba, Scopa, Casino, Cuarenta, Pishti, Pesca, Casita robada, Cirulla |
| Descarte | Ocho loco, Culo, Big Two, Durak, Cinquillo, Cuatro seises, Sevens, Mentiroso, Burro, Burro de bazas, Kings Corner, Spite & Malice, Crapette |
| Envite y apuestas | Mus, Truco, Truc, Texas Hold'em, Póker de cinco cartas, Blackjack, Siete y media, Treinta y uno, Rams |
| Tablero | 4 en raya |

Al elegir una familia, el menú MUST mostrar sus juegos, cada uno con su nombre, su descripción y su muestra: tres cartas en los juegos de naipes, como hasta ahora, y una miniatura de su tablero en los juegos de tablero. La tarjeta de la familia «Tablero» MUST mostrar la miniatura de su primer juego. Desde ahí el jugador MUST poder abrir las opciones de un juego o volver a las familias. Al volver desde las opciones de un juego, el jugador MUST regresar a la vista de la que vino.

#### Scenario: Elegir un solitario
- **WHEN** el jugador abre la aplicación y elige la familia «Solitarios»
- **THEN** ve los 11 solitarios y, al elegir Spider, se abren las opciones de Spider

#### Scenario: Volver desde las opciones
- **WHEN** el jugador entra en «Captura», abre las opciones de la Escoba y pulsa «Volver»
- **THEN** vuelve a la lista de juegos de «Captura», no a la pantalla de familias

#### Scenario: Todos los juegos están en una familia
- **WHEN** se recorren todas las familias
- **THEN** cada juego de la suite aparece exactamente una vez

#### Scenario: La familia «Tablero»
- **WHEN** el jugador elige la familia «Tablero»
- **THEN** ve el 4 en raya con la miniatura de su tablero y, al elegirlo, se abren sus opciones

### Requirement: Filtro por baraja
El menú MUST ofrecer un filtro por baraja con tres valores: Todas (por defecto), Española y Francesa. Con Española o Francesa, el menú MUST mostrar solo los juegos que se juegan con esa baraja: el número de cada familia se recalcula y las familias que se quedan sin juegos no se muestran. Un juego que admite las dos barajas MUST aparecer con ambos filtros. El Tarot cuenta como francesa. Los juegos que no usan baraja, como los de tablero, MUST aparecer solo con «Todas». La búsqueda MUST seguir respetando el filtro. El filtro elegido MUST recordarse en el dispositivo.

#### Scenario: Solo baraja española
- **WHEN** el jugador elige el filtro «Española»
- **THEN** la familia «Solitarios» no se muestra, y en «Bazas por puntos» aparecen la Brisca, el Tute y el Guiñote pero no el Skat

#### Scenario: Los juegos sin baraja
- **WHEN** el jugador elige el filtro «Francesa»
- **THEN** la familia «Tablero» no se muestra, y vuelve a mostrarse al elegir «Todas»

#### Scenario: El filtro se recuerda
- **WHEN** el jugador elige «Francesa», cierra la aplicación y la vuelve a abrir
- **THEN** el filtro sigue en «Francesa»
