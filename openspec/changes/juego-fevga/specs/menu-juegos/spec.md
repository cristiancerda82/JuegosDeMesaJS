## MODIFIED Requirements

### Requirement: Familias de juegos
Cada juego de la suite MUST pertenecer a una sola familia, y el menú principal MUST mostrar las familias, no la lista completa de juegos. Cada familia MUST mostrar su nombre y cuántos juegos contiene. Las familias y sus juegos son:

| Familia | Juegos |
|---|---|
| Solitarios | Klondike, FreeCell, Spider, Belle Lucie, Scorpion, Cuarenta ladrones, Canfield, Yukon, TriPeaks, Golf, Pirámide |
| Bazas por puntos | Brisca, Tute, Guiñote, Tressette, Schnapsen, Sixty-Six, Belote, Klaverjas, Jass, Sueca, Bezique, Skat, Doppelkopf, Schafkopf, Sheepshead, Tysiacha, Piquet, Écarté, Butifarra, Manilla, Cuarenta y tres |
| Bazas con contrato o subasta | Bridge, Whist, Picas, Oh Hell, Pocha, 500, Tresillo, Preference, Tute subastado, Cuatrola, Julepe, Euchre, Bourré, Tarot, Twenty-Nine, Briscola Chiamata, Boston, Tomate |
| Bazas para evitar | Corazones, Barbu, Rentz, Polignac, Tute gana-pierde |
| Combinaciones | Chinchón, Remigio, Gin Rummy, Rummy 500, Canasta, Hand and Foot, Conquián, Pinacle, Cribbage, Escalera a cuarenta, Continental |
| Captura | Escoba, Scopa, Casino, Cuarenta, Pishti, Pesca, Casita robada, Cirulla |
| Descarte | Ocho loco, Culo, Big Two, Durak, Cinquillo, Cuatro seises, Sevens, Mentiroso, Burro, Burro de bazas, Kings Corner, Spite & Malice, Crapette, Tamalou, Eleusis |
| Envite y apuestas | Mus, Truco, Truc, Texas Hold'em, Póker de cinco cartas, Blackjack, Siete y media, Treinta y uno, Rams, Giley, Póker chino, Omaha |
| Tablero | 4 en raya, Dominó, Matador, Tren mexicano, Garrafina, Reversi, Molino, Damas, Backgammon, Plakoto, Fevga, Ajedrez |
| Dados | Generala, Póquer de dados, Dudo, Farkle, Cerdo |

Al elegir una familia, el menú MUST mostrar sus juegos, cada uno con su nombre, su descripción y su muestra: tres cartas en los juegos de naipes, como hasta ahora, una miniatura de su tablero en los juegos de tablero y unos dados en los de dados. Las tarjetas de las familias «Tablero» y «Dados» MUST mostrar la miniatura de su primer juego. Desde ahí el jugador MUST poder abrir las opciones de un juego o volver a las familias. Al volver desde las opciones de un juego, el jugador MUST regresar a la vista de la que vino.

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
- **THEN** ve el 4 en raya, el Dominó, el Matador, el Tren mexicano y la Garrafina, cada uno con su miniatura

#### Scenario: La familia «Dados»
- **WHEN** el jugador elige la familia «Dados»
- **THEN** ve la Generala, el Póquer de dados, el Dudo, el Farkle y el Cerdo, cada uno con su miniatura de dados, y al elegir el Cerdo se abren sus opciones

#### Scenario: El Plakoto en «Tablero»
- **WHEN** el jugador elige la familia «Tablero»
- **THEN** ve el Plakoto con su miniatura, y al elegirlo se abren sus opciones

#### Scenario: El Fevga en «Tablero»
- **WHEN** el jugador elige la familia «Tablero»
- **THEN** ve el Fevga con su miniatura, y al elegirlo se abren sus opciones
