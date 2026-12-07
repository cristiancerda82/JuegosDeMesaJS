## MODIFIED Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya, Dominó, Generala, Reversi, Molino, Damas y Backgammon) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
- deciden solo con la vista de su asiento;
- eligen siempre una acción legal;
- son reproducibles con su semilla;
- deciden en menos de 500 ms.

#### Scenario: Partidas completas con todos los niveles
- **WHEN** se juegan partidas de cada juego mezclando asientos de los tres niveles, con semillas distintas
- **THEN** todas terminan sin ninguna acción ilegal

#### Scenario: Misma decisión en todos los niveles
- **WHEN** se pide dos veces una decisión a la IA de cualquier nivel con la misma vista y la misma semilla
- **THEN** elige la misma acción

## ADDED Requirements

### Requirement: Niveles del Backgammon
Los tres niveles del Backgammon MUST salir de valorar las posiciones a las que llevan sus dados, sin conocer los dados futuros:
- **Normal:** la IA básica, que elige la mejor posición tras su propia jugada.
- **Difícil:** MUST simular sus mejores jugadas candidatas unas cuantas jugadas por delante, empezando por cada una de las 36 tiradas posibles del rival y con los mismos dados para todas las candidatas, y elegir la que más partidas gana, sin pasar del tiempo de respuesta de 500 ms.
- **Fácil:** decide como la normal salvo en el 30 % de sus decisiones, en las que juega al azar, como en el resto de juegos.

La IA difícil MUST ganar claramente más partidas que la normal cuando se enfrentan.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas sueltas contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la difícil
- **WHEN** la IA difícil decide desde cualquier posición de una partida, también con dobles
- **THEN** responde en menos de 500 ms
