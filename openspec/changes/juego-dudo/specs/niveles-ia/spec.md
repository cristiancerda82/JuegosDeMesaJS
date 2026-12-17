## MODIFIED Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya, Dominó, Generala, Reversi, Molino, Damas, Backgammon, Ajedrez, Continental, Tamalou, Eleusis, Giley, Tomate, Póker chino, Omaha, Matador, Tren mexicano, Garrafina, Póquer de dados y Dudo) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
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

### Requirement: Nivel difícil del Dudo
La IA difícil del Dudo MUST calcular la probabilidad de cada apuesta con sus dados y los ocultos, contando con que quien apuesta a un número suele tener alguno. MUST dudar cuando la apuesta en curso es más probablemente falsa que la mejor subida, calzar (con la opción) cuando es probable acertar y, si no, subir con la apuesta más probable. Como en el Mentiroso, no simula. MUST ganar claramente más partidas a la normal de las que pierde.

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Dudo a 2 contra la normal
- **THEN** gana más de las que pierde

#### Scenario: Duda de lo imposible
- **WHEN** la apuesta en curso pide más dados del número de los que puede haber, contando los suyos y todos los ocultos
- **THEN** duda
