## MODIFIED Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya, Dominó, Generala, Reversi, Molino, Damas, Backgammon y Ajedrez) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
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

### Requirement: Niveles por búsqueda en los juegos de tablero
En los juegos de tablero con toda la información a la vista (el 4 en raya, el Reversi, el Molino, las Damas y el Ajedrez), los tres niveles MUST salir de una búsqueda de las jugadas posibles hasta cierta profundidad, en lugar de la simulación con cartas reconstruidas:
- **Normal:** la IA básica del juego, que busca a poca profundidad.
- **Difícil:** MUST buscar más hondo que la normal, sin pasar del tiempo de respuesta de 500 ms.
- **Fácil:** decide como la normal salvo en el 30 % de sus decisiones, en las que juega al azar, como en el resto de juegos.

Cuando una jugada gana en el acto, cualquier nivel salvo el fácil en sus errores MUST elegirla. Cuando el rival puede ganar en su próxima jugada y hay una jugada que lo impide, la normal y la difícil MUST impedirlo.

En cada juego de tablero, la IA difícil MUST ganar claramente más partidas que la normal cuando se enfrentan.

#### Scenario: Gana cuando puede
- **WHEN** la IA normal o la difícil tiene una jugada que gana la ronda
- **THEN** la elige

#### Scenario: Bloquea la amenaza
- **WHEN** en el 4 en raya el rival tiene tres en línea con la cuarta casilla jugable y la IA normal puede ocuparla
- **THEN** la IA la ocupa, salvo que tenga una jugada que gane en el acto

#### Scenario: Difícil contra normal
- **WHEN** en cada juego de tablero la IA difícil juega 200 partidas contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la búsqueda
- **WHEN** la IA difícil decide desde cualquier posición de una partida
- **THEN** responde en menos de 500 ms
