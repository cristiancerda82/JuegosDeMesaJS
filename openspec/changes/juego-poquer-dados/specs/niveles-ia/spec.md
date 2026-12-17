## MODIFIED Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya, Dominó, Generala, Reversi, Molino, Damas, Backgammon, Ajedrez, Continental, Tamalou, Eleusis, Giley, Tomate, Póker chino, Omaha, Matador, Tren mexicano, Garrafina y Póquer de dados) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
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

### Requirement: Nivel difícil del Póquer de dados
En el Póquer de dados no hay nada oculto salvo los dados que aún no se han tirado. Su IA difícil MUST probar cada opción razonable del turno (plantarse y cada forma de guardar dados que tenga sentido) simulando el resto de la ronda con dados al azar sacados de su propio azar, y MUST quedarse con la que más veces gana la ronda. MUST ganar claramente más partidas a la normal de las que pierde.

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Póquer de dados a 2 contra la normal
- **THEN** gana más de las que pierde

#### Scenario: Se planta si ya gana seguro
- **WHEN** a la difícil le toca la última en la ronda y su jugada ya gana a las de todos los demás
- **THEN** se planta
