## MODIFIED Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya, Dominó, Generala, Reversi, Molino, Damas, Backgammon, Ajedrez, Continental, Tamalou, Eleusis, Giley, Tomate, Póker chino, Omaha, Matador, Tren mexicano y Garrafina) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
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

### Requirement: Reconstrucción de la Garrafina
La Garrafina MUST tener su reconstrucción para la IA difícil: las fichas que un asiento no ve MUST repartirse al azar entre las manos ajenas y el montón, respetando cuántas tiene cada uno. Si el asiento cambió sus fichas, el montón MUST ser el que conoce. Siempre que sea posible, a quien pasó no le MUST tocar una ficha con el número que tenía el extremo de su brazo entonces. La vista del asiento en el estado reconstruido MUST ser idéntica a la de partida.

#### Scenario: Respeta los pases
- **WHEN** un rival pasó con el extremo de su brazo en 4, y se reconstruye desde otro asiento
- **THEN** ese rival no tiene ningún 4

#### Scenario: La reconstrucción de la Garrafina da la misma vista
- **WHEN** se reconstruye el estado desde la vista de cualquier asiento en mitad de una mano, a 3 con el trueque y a 4
- **THEN** la vista de ese asiento es igual a la de partida y se puede seguir jugando hasta el final

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Garrafina a 3 contra la normal
- **THEN** gana más de las que le corresponderían