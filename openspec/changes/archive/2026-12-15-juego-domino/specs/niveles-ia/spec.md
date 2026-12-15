## MODIFIED Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya y Dominó) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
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

### Requirement: Reconstrucción del Dominó
El Dominó MUST tener su reconstrucción para la IA difícil: a partir de la vista de un asiento y de un azar, las fichas que ese asiento no ve (las manos ajenas y el pozo) MUST repartirse al azar respetando cuántas fichas tiene cada uno y cuántas quedan en el pozo. Siempre que sea posible, a ningún jugador le MUST tocar una ficha con un número que se sabe que no tiene: cuando alguien pasa, la vista apunta los dos números de los extremos que no pudo cubrir. La vista del asiento en el estado reconstruido MUST ser idéntica a la de partida.

#### Scenario: Respeta lo que se sabe
- **WHEN** un rival ha pasado con los extremos en 3 y 5, y se reconstruye la mano desde la vista de otro jugador
- **THEN** en el estado reconstruido ese rival no tiene ninguna ficha con un 3 ni con un 5

#### Scenario: La reconstrucción da la misma vista
- **WHEN** se reconstruye el estado desde la vista de cualquier asiento en mitad de una mano
- **THEN** la vista de ese asiento en el estado reconstruido es igual a la de partida y se puede seguir jugando hasta el final
