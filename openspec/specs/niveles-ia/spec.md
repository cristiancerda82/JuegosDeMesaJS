# niveles-ia Specification

## Purpose
TBD - created by archiving change niveles-ia. Update Purpose after archive.

## Requirements

### Requirement: Tres niveles en cada juego contra la máquina
Cada juego con IA (Brisca, Tute, Guiñote, Escoba, Chinchón, Siete y media, Cinquillo, Pocha, Mus, Corazones, Burro, Pinacle, Butifarra, Truc, Julepe, Remigio, Tute subastado, Cuatrola, Mentiroso, Ocho loco, Picas, Blackjack, Gin Rummy, Rummy 500, Texas Hold'em, Culo, Canasta, Whist, Sevens, Casino, Durak, Euchre, Big Two, Cribbage, Belote, Schnapsen, Skat, Oh Hell, Spite and Malice, Bridge, Pesca, Kings in the Corner, Bezique, Doppelkopf, Tarot, Sueca, Piquet, Jass, Klaverjas, Barbu, Five Hundred, Scopa, Tressette, Schafkopf, Truco, Préférence, Cuarenta, Pishti, Écarté, Sixty-six, Tysiącha, Sheepshead, Rentz, Bourré, Tresillo, Conquián, Treinta y uno, Twenty-Nine, Briscola Chiamata, Hand and Foot, Polignac, Póker de cinco cartas, Casita robada, Burro de bazas, Manilla, Tute gana-pierde, Cuarenta y tres, Cuatro seises, Cirulla, Rams, Escalera a cuarenta, Boston, Crapette, 4 en raya, Dominó, Generala, Reversi, Molino, Damas, Backgammon, Plakoto, Fevga, Ajedrez, Continental, Tamalou, Eleusis, Giley, Tomate, Póker chino, Omaha, Matador, Tren mexicano, Garrafina, Póquer de dados, Dudo, Farkle y Cerdo) MUST ofrecer una IA para cada nivel (el Sixty-six, como variante del Schnapsen, usa las del Schnapsen): `facil`, `normal` y `dificil`. La IA `normal` MUST ser la IA básica del juego. Todos los niveles MUST cumplir las garantías generales de la IA:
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

### Requirement: Nivel fácil
La IA fácil MUST decidir como la normal salvo en una parte de sus decisiones (el 30 %, elegida con su propio azar), en las que MUST elegir una acción legal al azar. En el Burro, el error MUST afectar solo a la carta que pasa (en el 50 % de los pases), nunca a plantarse.

En cada juego, la IA normal MUST ganar claramente más partidas que la fácil cuando se enfrentan.

#### Scenario: Se equivoca a veces
- **WHEN** la IA fácil decide muchas veces en situaciones en las que la normal elige siempre la misma acción
- **THEN** a veces elige esa acción y a veces otra

#### Scenario: Normal contra fácil
- **WHEN** la IA normal juega 500 partidas contra la fácil (un bando contra otro, o un asiento contra los demás, alternando asientos)
- **THEN** gana más partidas de las que le corresponderían si las dos fueran iguales

### Requirement: Reconstrucción de las cartas ocultas
Cada juego con IA difícil y cartas ocultas (todos menos el Burro, el Mentiroso, el Texas Hold'em, el Póker de cinco cartas y los juegos de tablero con toda la información a la vista, como el 4 en raya) MUST tener una función que, a partir de la vista de un asiento y de un azar, construya un estado completo del juego coherente con esa vista. Las cartas que el asiento no ve (las manos ajenas, el mazo y cualquier otra carta oculta) MUST repartirse al azar entre los sitios ocultos, respetando cuántas cartas hay en cada uno. Todo lo visible MUST quedar igual. La vista de ese asiento en el estado reconstruido MUST ser idéntica a la vista de partida.

Si una vista no tiene datos públicos suficientes para reconstruir el estado, se MUST añadir a la vista lo que falte, siempre que no sea información oculta y que la spec del juego no lo prohíba. Se añaden:
- las cartas ya jugadas en bazas de la mano (Brisca, Tute, Guiñote, Pocha, Corazones, Butifarra, Truc, Julepe, Tute subastado, Cuatrola, Picas y Whist);
- los puntos de las bazas de cada jugador (Brisca, Tute y Guiñote) o de cada bando (Butifarra);
- quién puede cantar todavía (Tute, Guiñote y Tute subastado);
- quién ha pasado ya en el lance y cuántas cartas hay en el montón de descartes, sin cuáles (Mus).
- cuántos jugadores han pasado seguidos sin poder robar y, de la última vez que robó cada uno, qué palo y qué número no tenía (Ocho loco).

En la Escoba, las cartas recogidas siguen sin mostrarse (spec juego-escoba): la reconstrucción las reparte al azar con el número de cartas que se ve. En el Mus, las manos ajenas MUST cuadrar con lo declarado de pares y juego. En la Butifarra, la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo, y la de uno que no falló pudiendo, sin triunfos. En el Truc, si se aceptó el envit, la mano de cada jugador cuyos puntos de envit se mostraron MUST dar esos puntos con sus cartas en mano y las que ya jugó. En el Julepe, las cartas descartadas y las del mazo son ocultas, y la carta de triunfo a la vista MUST seguir en la mano del repartidor. En el Remigio, la vista muestra todo el montón y las combinaciones de la mesa, y la reconstrucción reparte al azar entre las manos ajenas y el mazo solo las cartas que no se ven. En el Tute subastado, la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo, y la de uno que tampoco jugó triunfo, sin triunfos. En la Cuatrola, la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo (contando los matadores como triunfo, salvo los que el privilegio le dejaba guardar), y mientras el compañero esté oculto la carta llamada MUST quedar en la mano de uno de los otros tres, nunca en la del jugador. En Picas, la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo. En el Blackjack, la carta tapada de la banca y la baraja MUST repartirse al azar entre las cartas que no se ven; si la banca miró su carta tapada sin descubrirla, esa carta MUST ser una que no le dé blackjack. En el Ocho loco, quien robó por no poder jugar no tenía entonces ni ese palo, ni ese número, ni ochos: todas sus cartas menos una (la robada) MUST elegirse entre las que lo cumplen, y si las cartas ocultas no alcanzan para cumplirlo, se reparten sin esa restricción. En el Gin Rummy, el descarte entero es público, y las cartas que el rival cogió del descarte y no ha soltado MUST quedar en su mano; el resto de su mano y el mazo se reparten al azar entre las cartas que no se ven. En el Rummy 500, el descarte y las combinaciones de la mesa son públicos; las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven. En el Culo, todas las cartas jugadas son públicas y las manos ajenas se reparten al azar entre las cartas que no se ven; las cartas que el asiento dio en el intercambio y aún no se han jugado MUST quedar en la mano de quien las recibió. En la Canasta, el pozo, las combinaciones y los treses rojos son públicos, y las cartas que cada jugador se llevó del pozo y aún tiene MUST quedar en su mano; el resto de las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven. En el Whist, como en Picas, la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo, y la carta del triunfo MUST seguir en la mano del repartidor mientras no la haya jugado. En el Sevens, como en el Cinquillo, las escaleras de la mesa son públicas y las manos ajenas se reparten al azar entre las cartas que no se ven. En el Casino, la mesa y las cartas recogidas son públicas; las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven, y el dueño de cada construcción ajena MUST tener en la mano una carta de su valor. En el Durak, la mesa, el descarte y la carta del triunfo son públicos; las cartas que cada jugador se llevó de la mesa y aún tiene, y la carta del triunfo si ya la robó alguien, MUST quedar en su mano, y el resto de las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven. En el Euchre, como en el Whist, la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo (con el bower izquierdo como triunfo); si el repartidor recogió la carta vuelta y aún no la ha jugado, MUST seguir en su mano; las 3 cartas ocultas y el descarte del repartidor se reparten al azar con el resto de las cartas que no se ven. En el Big Two, como en el Culo, todas las cartas jugadas son públicas y las manos ajenas se reparten al azar entre las cartas que no se ven, cada una con el número de cartas que tiene. En el Cribbage, el starter y las cartas jugadas son públicos; la mano del otro, las cartas que echó al crib y el mazo se reparten al azar entre las cartas que no se ven, y las que el propio jugador echó al crib MUST seguir en el crib. En el Belote, la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo, y la de uno que tampoco jugó triunfo cuando debía, sin triunfos; la carta vuelta MUST seguir en la mano de quien eligió el triunfo mientras no la haya jugado, y quien anunció «Belote» MUST tener la otra carta (rey o dama del triunfo) hasta que la juegue; el resto de las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven. En el Schnapsen, la mano del rival y las cartas boca abajo del mazo se reparten al azar entre las cartas que no se ven; la carta vuelta que se llevó el rival al cambiar la J, y la pareja de un cante suyo que aún no ha jugado, MUST quedar en su mano; con las reglas estrictas, la mano del rival MUST quedar sin el palo de salida que no siguió, y sin triunfos si tampoco falló. En el Skat, las manos ajenas y el Skat se reparten al azar entre las cartas que no se ven; la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo (con las J como triunfo en palo y Grand); si el solista juega ouvert, su mano es visible, y si el asiento es el solista y cogió el Skat, el Skat es su descarte. En el Oh Hell, la carta del triunfo es pública; las manos ajenas y el resto del mazo se reparten al azar entre las cartas que no se ven, y la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo. En el Spite and Malice, los descartes, las escaleras, las escaleras completas y la carta de arriba de cada montón son públicos; la mano del rival, las cartas boca abajo de los dos montones (también las del propio) y el mazo se reparten al azar entre las cartas que no se ven, contando las copias de las dos barajas. En el Bridge, la mano del muerto es pública desde la primera carta; las manos ajenas que no se ven se reparten al azar entre las cartas que no se ven, cada una con el número de cartas que tiene, y la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo. En la Pesca, los cuartetos y las cartas que se dieron o se enseñaron son públicos: las que siguen en una mano MUST quedarse en ella; cada jugador MUST tener al menos una carta de cada valor que pidió y aún no ha dado ni bajado, y ninguna de un valor que le pidieron y no tenía, mientras no haya vuelto a robar; el resto de las manos ajenas y el mar se reparten al azar entre las cartas que no se ven. En Kings in the Corner, las pilas son públicas; las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven. En el Bezique, las cartas cantadas del rival son públicas y MUST quedarse en su mano; el resto de su mano y el mazo se reparten al azar entre las cartas que no se ven, contando las copias de las dos barajas, y la carta vuelta sigue en la mesa mientras nadie la haya cambiado ni robado. En el Doppelkopf, las bazas de la mano son públicas y las manos ajenas se reparten al azar entre las cartas que no se ven, respetando lo que se sabe: la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo; en el juego normal, quien se sabe del bando Re y aún no ha jugado una Q de tréboles MUST tener una, quien se sabe del bando Contra MUST NOT tener ninguna, y las dos Q de tréboles MUST quedar en manos distintas. En el Tarot, las bazas de la mano, el perro que se enseña, los triunfos descartados y las poignées son públicos. Las manos ajenas, el perro que no se ve y el descarte (para quien no es el preneur) se reparten al azar entre las cartas que no se ven, respetando lo que se sabe: la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo, y la de uno que no jugó triunfo sin poder seguir, sin triunfos; los triunfos enseñados en una poignée y aún no jugados MUST quedar en la mano de quien la enseñó; el descarte del preneur MUST NOT tener Reyes ni oudlers; y con 5, la carta llamada aún no jugada MUST NOT quedar en la mano del preneur. En la Sueca, como en el Whist, la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo, y la carta del triunfo MUST seguir en la mano del repartidor mientras no la haya jugado. En el Piquet, la mano del rival, sus descartes y el montón se reparten al azar entre las cartas que no se ven, con el tamaño que se ve de cada uno: las cartas de las combinaciones que el rival ganó en las declaraciones y no ha jugado MUST quedar en su mano, y la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo. En el Jass, la mano de un jugador que echó una carta que no era del palo de salida ni del triunfo MUST quedar sin cartas del palo de salida; la de uno que no echó triunfo cuando salió triunfo MUST quedar sin más triunfos que la Jota del triunfo; y las cartas de las declaraciones ganadoras que no se han jugado MUST quedar en la mano de su jugador. En el Klaverjas, la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo; si además no echó triunfo cuando no había triunfo en la baza, o no echó triunfo cuando salió triunfo, MUST quedar sin triunfos. En el Barbu, en los contratos de bazas, la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo y, en el triunfo, si además no falló, sin triunfos; en el dominó, la mano de un jugador que pasó MUST quedar sin cartas que encajaran en ese momento. En el Five Hundred, las manos ajenas y los descartes de la viuda (si los hizo otro) se reparten al azar entre las cartas que no se ven, con su tamaño; la mano de un jugador que no siguió el palo de salida (contando la otra Jota del color del triunfo como triunfo) MUST quedar sin cartas de ese palo, y en el misère abierto las cartas de quien juega MUST ser las que se ven. En la Scopa, como en la Escoba, las cartas recogidas no se ven: la reconstrucción reparte al azar las manos ajenas, el mazo y las recogidas de cada bando, con el número de cartas que se ve. En el Tressette, como no hay triunfo, la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo; el resto de las manos ajenas se reparte al azar entre las cartas que no se ven. En el Schafkopf, la mano de un jugador que no siguió el palo de salida en una baza de la mano MUST quedar sin cartas de ese palo (contando todos los triunfos como un palo); en el Rufspiel, mientras no se haya echado el As llamado, MUST quedar en la mano de uno de los dos jugadores que no son ni el que juega ni el que reconstruye, salvo que lo tenga él, y nunca en la de quien ya no puede tenerlo por los palos que no siguió. En el Truco, como en el Truc, si se quiso el envido, la mano de cada jugador cuyos puntos de envido se mostraron MUST dar esos puntos con sus cartas en mano y las que ya jugó. En el Préférence, la viuda enseñada es pública, y las manos ajenas, la viuda sin enseñar y los descartes ajenos se reparten al azar entre las cartas que no se ven, con su tamaño: la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo y, si tampoco echó triunfo, sin triunfos. En el Cuarenta, como en la Scopa, las cartas recogidas no se ven: la reconstrucción reparte al azar las manos ajenas, el mazo y las recogidas de cada bando, con el número de cartas que se ve; la mano de quien anunció ronda en el reparto MUST tener las cartas de ese número que tenía y aún no ha jugado, y si su ronda era de tres, MUST NOT tener la cuarta. En el Pishti, las cartas recogidas y las tapadas del montón no se ven: la reconstrucción reparte al azar las manos ajenas, el mazo, las tapadas y las recogidas de cada bando, con el número de cartas que se ve; las cartas a la vista del montón se quedan donde están. En el Écarté, la mano del rival, sus descartes y el montón se reparten al azar entre las cartas que no se ven, con su tamaño: la mano del rival MUST quedar sin el palo de salida que no siguió, y sin triunfos si tampoco falló; si anunció el rey de triunfo y aún no lo ha jugado, MUST tenerlo en la mano. En el Sixty-six, la reconstrucción es la del Schnapsen con la baraja de 24 cartas y las manos de 6. En el Tysiącha, el prikup enseñado es público; las manos ajenas, el prikup sin enseñar y la carta que recibió el otro rival se reparten al azar entre las cartas que no se ven, con su tamaño. La carta que el propio jugador recibió del declarante, o las dos que dio si es el declarante, MUST quedar donde están mientras no se jueguen; las cartas del prikup que no se han jugado MUST quedar en la mano del declarante o en la de un rival (solo si se la dio a él); la pareja de un matrimonio cantado que no se ha jugado MUST quedar en la mano de quien lo cantó; y la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo y, si tampoco echó el triunfo que había, sin triunfos. En el Sheepshead, las manos ajenas, el blind sin coger y las cartas enterradas (para quien no es el picker) se reparten al azar entre las cartas que no se ven, con su tamaño: la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo (contando todos los triunfos como un palo); con picker y el blind ya enterrado, si el jugador no tiene la J de diamantes y aún no se ha jugado, MUST quedar en la mano de uno de los otros, nunca enterrada. En el Rentz, como en el Barbu, las manos ajenas se reparten al azar entre las cartas que no se ven: la de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo, y en el dominó, la de uno que pasó MUST quedar sin las cartas que encajaban entonces. En el Bourré, la vuelta es pública; las manos ajenas, las de quienes pasaron, los descartes y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño. La vuelta MUST seguir en la mano del que reparte mientras no la haya jugado, y la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo y, si tampoco echó triunfo, sin triunfos. En el Tresillo, las manos ajenas, los descartes y el resto del monte se reparten al azar entre las cartas que no se ven, con su tamaño. La carta vuelta MUST seguir en la mano del hombre mientras no la haya jugado; la mano de un jugador que no siguió un palo que no es triunfo MUST quedar sin cartas de ese palo, y la de uno que no echó triunfo al salir triunfo, sin triunfos que lo obligaran (los que no son matadores y los matadores más bajos que la carta de salida). En el Conquián, la mano del rival y el mazo se reparten al azar entre las cartas que no se ven (las combinaciones bajadas, las cartas muertas y la carta descubierta están a la vista), con su tamaño. En el Treinta y uno, las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño; las cartas que un jugador cogió del descarte y aún tiene MUST seguir en su mano. Con la viuda, la viuda y las viudas apartadas son públicas, y las cartas que un jugador cogió de la viuda y aún tiene MUST seguir en su mano. En el Twenty-Nine, las manos ajenas y las cartas aún por repartir se reparten al azar entre las cartas que no se ven, con su tamaño, y la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo. Si el triunfo está oculto para el jugador, la reconstrucción MUST elegir al azar un palo de triunfo entre los que el que pujó puede tener. En la Briscola Chiamata, las bazas jugadas, la puja y la carta llamada son públicas, y las manos ajenas se reparten al azar entre las cartas que no se ven, con su tamaño. Mientras no se juega, la carta llamada es una carta más que no se ve: si el jugador no la tiene, MUST quedar en la mano de uno de los otros cuatro (también en la del llamador, que podría jugar solo, salvo que quien reconstruye sea el llamador). En el Hand and Foot, como en la Canasta, el descarte, las combinaciones y los treses rojos son públicos, y las cartas que cada jugador cogió del descarte y aún tiene MUST quedar en su mano; el resto de las manos ajenas, los pies sin coger (también el propio) y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño. En el Polignac, como en el Rentz, las manos ajenas se reparten al azar entre las cartas que no se ven, con su tamaño (con 3, 5 o 6 jugadores, el 7 de picas y el de tréboles no están en el juego), y la mano de un jugador que no siguió el palo de salida MUST quedar sin cartas de ese palo. En la Casita robada, la mesa y las casitas son públicas enteras; las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño. En la Manilla, el pinte MUST seguir en la mano del que reparte mientras no lo haya jugado, y las manos ajenas se reparten al azar entre las cartas que no se ven, con su tamaño, sin lo que se sabe por las obligaciones, que solo rigen cuando la baza la gana un rival: quien no siguió el palo de salida no lo tiene; quien lo siguió sin superar la carta que ganaba de ese palo no tiene ninguna mayor; quien no siguió ni echó triunfo no tiene triunfos (o, si ganaba un triunfo, ninguno mayor que él), y quien echó un triunfo menor que el que ganaba no tiene uno mayor. En el Tute gana-pierde, las manos ajenas se reparten al azar entre las cartas que no se ven, con su tamaño, sin lo que se sabe por las obligaciones con el triunfo que regía en cada baza (ninguno hasta que nace): quien no siguió el palo de salida no lo tiene; quien lo siguió sin superar la carta que ganaba de ese palo no tiene ninguna mayor; con triunfo, quien no siguió ni echó triunfo no tiene triunfos (o, si ganaba un triunfo, ninguno mayor que él), y quien echó un triunfo menor que el que ganaba no tiene uno mayor. En el Cuarenta y tres, la muestra es pública; si alguien la ha cambiado, MUST seguir en su mano mientras no la haya jugado, y las manos ajenas se reparten al azar entre las cartas que no se ve, con su tamaño, sin lo que se sabe por las obligaciones: quien no siguió el palo de salida no lo tiene; quien lo siguió sin superar la carta que ganaba de ese palo no tiene ninguna mayor; quien no siguió ni echó triunfo no tiene triunfos (o, si ganaba un triunfo, ninguno mayor que él), y quien echó un triunfo menor que el que ganaba no tiene uno mayor. En el Cuatro seises, las manos ajenas se reparten al azar entre las cartas que no se ven, con su tamaño, y la mano de un jugador MUST quedar sin las cartas que encajaban en la mesa cada vez que pasó. En la Cirulla, como en la Scopa, de las cartas recogidas solo se sabe cuántas son, y las cartas que un jugador enseñó al acusar MUST seguir en su mano mientras no las juegue; el resto de su mano, las de los demás, el mazo y las recogidas se reparten al azar entre las cartas que no se ven, con su tamaño. En el Rams, el pinte MUST seguir en la mano del que reparte mientras no lo haya jugado, y las manos ajenas, la niña, la carta que descartó el que reparte y las que no se repartieron se reparten al azar entre las cartas que no se ven, con su tamaño, sin lo que se sabe por las obligaciones: quien no siguió el palo de salida no lo tiene, y quien no siguió ni echó triunfo no tiene triunfos. En la Escalera a cuarenta, como en el Remigio, el montón entero y las combinaciones de la mesa son públicos, y las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño; la carta que el jugador del turno cogió del montón y aún no ha puesto MUST seguir en su mano, y el resto de su mano MUST dejarle ponerla (o tirar con ella, si no ha tirado) siempre que el reparto al azar lo consiga en unos cuantos intentos. En el Boston, como en el Whist, las manos ajenas se reparten al azar entre las cartas que no se ven, con su tamaño; la carta del triunfo MUST seguir en la mano del que reparte mientras no la haya jugado, y la mano de un jugador que no siguió el palo de salida (con el boston como triunfo) MUST quedar sin cartas de ese palo. En el Crapette, las casillas, las bases, los pozos y la carta de arriba de cada crapette son públicos; las cartas tapadas de los dos jugadores (cada crapette por debajo de la de arriba y cada mazo) MUST repartirse al azar entre todas las que no se ven, de las dos barajas, con su tamaño: al cargar al rival, las cartas de uno acaban tapadas en la crapette o en el mazo del otro. En el Burro de bazas, las manos ajenas y el mazo se reparten al azar entre las cartas que no se ven, con su tamaño, y la mano de un jugador MUST quedar sin los palos que se sabe que no tiene: el de salida de una baza en la que robó o pasó, y los que ya no tenía antes, salvo si desde entonces robó alguna carta de otro palo.

#### Scenario: La reconstrucción da la misma vista
- **WHEN** en cualquier estado alcanzado en partidas al azar se reconstruye un estado desde la vista de un asiento
- **THEN** la vista de ese asiento en el estado reconstruido es igual a la original, y el estado es válido para seguir jugando

#### Scenario: Las cartas ocultas cambian con el azar
- **WHEN** se reconstruye dos veces desde la misma vista con azares distintos
- **THEN** las cartas ocultas pueden estar en sitios distintos, pero las propias y las visibles son las mismas

#### Scenario: Fallos conocidos en la Butifarra
- **WHEN** en la Butifarra un rival no siguió el palo de copas en una baza anterior y se reconstruye el estado
- **THEN** la mano reconstruida de ese rival no tiene ninguna copa

#### Scenario: Envit mostrado en el Truc
- **WHEN** en el Truc un rival mostró 33 puntos de envit y se reconstruye el estado
- **THEN** sus cartas en mano, junto con las que ya jugó, suman 33 puntos de envit

#### Scenario: Cartas dadas en el intercambio del Culo
- **WHEN** en el Culo el presidente devolvió un 3 y un 4 al culo, el culo no los ha jugado y el presidente reconstruye el estado
- **THEN** la mano reconstruida del culo tiene el 3 y el 4

#### Scenario: Carta del triunfo en el Whist
- **WHEN** en el Whist el repartidor aún no ha jugado la carta del triunfo y otro jugador reconstruye el estado
- **THEN** la mano reconstruida del repartidor tiene la carta del triunfo

#### Scenario: Construcción ajena en el Casino
- **WHEN** en el Casino el rival tiene en la mesa una construcción de 8 y el jugador reconstruye el estado
- **THEN** la mano reconstruida del rival tiene al menos un 8

#### Scenario: Cartas que se llevó un rival en el Durak
- **WHEN** en el Durak el rival se llevó de la mesa el 9 de corazones y aún no lo ha jugado, y el jugador reconstruye el estado
- **THEN** la mano reconstruida del rival tiene el 9 de corazones

#### Scenario: Carta vuelta en la mano del repartidor en el Euchre
- **WHEN** en el Euchre se pidió el triunfo, el repartidor recogió la carta vuelta y aún no la ha jugado, y otro jugador reconstruye el estado
- **THEN** la mano reconstruida del repartidor tiene la carta vuelta

#### Scenario: Belote anunciado
- **WHEN** en el Belote un rival anunció «Belote» con el rey del triunfo y aún no ha jugado la dama, y el jugador reconstruye el estado
- **THEN** la mano reconstruida de ese rival tiene la dama del triunfo

#### Scenario: Cante del rival en el Schnapsen
- **WHEN** en el Schnapsen el rival cantó 20 en picas saliendo con el K y el jugador reconstruye el estado
- **THEN** la mano reconstruida del rival tiene la Q de picas

#### Scenario: Descarte del solista en el Skat
- **WHEN** en el Skat el solista cogió el Skat, se descartó y reconstruye el estado
- **THEN** el Skat reconstruido es su descarte

#### Scenario: Fallos en el Oh Hell
- **WHEN** en el Oh Hell un rival no siguió el palo de corazones en una baza de la mano y el jugador reconstruye el estado
- **THEN** la mano reconstruida de ese rival no tiene ningún corazón

#### Scenario: Montón propio en el Spite and Malice
- **WHEN** en el Spite and Malice el jugador reconstruye el estado
- **THEN** la carta de arriba de su montón es la que ve, y las de debajo pueden cambiar con el azar

#### Scenario: El muerto en el Bridge
- **WHEN** en el Bridge un defensor reconstruye el estado después de la primera carta
- **THEN** la mano del muerto es la que ve, y solo cambian las manos del declarante y de su compañero

#### Scenario: Lo que se sabe en la Pesca
- **WHEN** en la Pesca el jugador 1 pidió reyes y se reconstruye el estado desde la vista del jugador 0
- **THEN** la mano reconstruida del jugador 1 tiene al menos un rey

#### Scenario: Las pilas en Kings in the Corner
- **WHEN** en Kings in the Corner se reconstruye el estado desde la vista de un jugador
- **THEN** las 8 pilas son las que ve, y las manos ajenas y el mazo pueden cambiar con el azar

#### Scenario: Cartas cantadas en el Bezique
- **WHEN** en el Bezique el rival tiene cantado un matrimonio y se reconstruye el estado
- **THEN** la mano reconstruida del rival tiene el K y la Q de ese matrimonio

#### Scenario: Bandos en el Doppelkopf
- **WHEN** en el Doppelkopf el jugador 2 anunció «Re» sin haber jugado una Q de tréboles y se reconstruye el estado desde la vista del jugador 0
- **THEN** la mano reconstruida del jugador 2 tiene una Q de tréboles

#### Scenario: Poignée en el Tarot
- **WHEN** en el Tarot el jugador 2 enseñó una poignée y se reconstruye el estado desde la vista del jugador 0
- **THEN** la mano reconstruida del jugador 2 tiene todos los triunfos de la poignée que aún no ha jugado

#### Scenario: Carta del triunfo en la Sueca
- **WHEN** en la Sueca el repartidor aún no ha jugado la carta del triunfo y se reconstruye el estado desde la vista de otro jugador
- **THEN** la mano reconstruida del repartidor tiene la carta del triunfo

#### Scenario: Declaraciones en el Piquet
- **WHEN** en el Piquet el rival ganó la secuencia con una quinta de corazones que aún no ha jugado y se reconstruye el estado
- **THEN** la mano reconstruida del rival tiene esas cinco cartas

#### Scenario: Fallar en el Jass no dice nada
- **WHEN** en el Jass un jugador echa triunfo en una baza de corazones y se reconstruye el estado desde la vista de otro jugador
- **THEN** la mano reconstruida de ese jugador puede tener corazones

#### Scenario: Sin triunfos en el Klaverjas
- **WHEN** en el Klaverjas un jugador no sigue una baza de corazones sin triunfos y echa una carta de picas, que no es triunfo, y se reconstruye el estado desde la vista de otro jugador
- **THEN** la mano reconstruida de ese jugador no tiene corazones ni triunfos

#### Scenario: Pasar en el dominó del Barbu
- **WHEN** en el dominó del Barbu un jugador pasa con la fila de picas del 9 a la Dama y se reconstruye el estado desde la vista de otro jugador
- **THEN** la mano reconstruida de ese jugador no tiene el 8 ni el Rey de picas

#### Scenario: Descartes ajenos en el Five Hundred
- **WHEN** en el Five Hundred otro jugador ganó la subasta y se reconstruye el estado desde la vista del jugador 0
- **THEN** el jugador 0 conserva su mano, las manos ajenas tienen su tamaño y los descartes del otro son 3 cartas que el jugador 0 no ve

#### Scenario: Recogidas en la Scopa
- **WHEN** en la Scopa se reconstruye el estado desde la vista del jugador 0
- **THEN** el jugador 0 conserva su mano y la mesa, y las manos ajenas, el mazo y las recogidas tienen el tamaño que se ve

#### Scenario: Palos no seguidos en el Tressette
- **WHEN** en el Tressette el jugador 1 no siguió una baza de oros y se reconstruye el estado desde la vista del jugador 0
- **THEN** la mano reconstruida del jugador 1 no tiene ningún oro

#### Scenario: As llamado en el Schafkopf
- **WHEN** en un Rufspiel del jugador 1 con el As de picas aún sin echar se reconstruye el estado desde la vista del jugador 0, que no lo tiene
- **THEN** el As de picas está en la mano del jugador 2 o del 3

#### Scenario: Envido mostrado en el Truco
- **WHEN** en el Truco un rival mostró 31 puntos de envido y se reconstruye el estado
- **THEN** sus cartas en mano, junto con las que ya jugó, suman 31 puntos de envido

#### Scenario: Fallos en el Préférence
- **WHEN** en el Préférence con triunfo de corazones el jugador 1 no siguió una baza de picas y echó un diamante, y se reconstruye el estado desde la vista del jugador 0
- **THEN** la mano reconstruida del jugador 1 no tiene picas ni corazones

#### Scenario: Ronda en el Cuarenta
- **WHEN** en el Cuarenta el rival anunció ronda de cincos, aún no ha jugado ninguno y el jugador reconstruye el estado
- **THEN** la mano reconstruida del rival tiene tres cincos

#### Scenario: Tapadas del Pishti
- **WHEN** en el Pishti el jugador reconstruye el estado al empezar la mano
- **THEN** la carta de arriba del montón es la que ve, y las 3 tapadas pueden cambiar con el azar

#### Scenario: Rey anunciado en el Écarté
- **WHEN** en el Écarté el rival anunció el rey de triunfo, aún no lo ha jugado y el jugador reconstruye el estado
- **THEN** la mano reconstruida del rival tiene el rey de triunfo

#### Scenario: Baraja del Sixty-six
- **WHEN** en el Sixty-six el jugador reconstruye el estado al empezar la mano
- **THEN** la mano reconstruida del rival tiene 6 cartas de la baraja de 24, y las cartas que no ve pueden ser nueves

#### Scenario: Matrimonio cantado en el Tysiącha
- **WHEN** en el Tysiącha un rival cantó el matrimonio de corazones saliendo con la Q, aún no ha jugado el K y el jugador reconstruye el estado
- **THEN** la mano reconstruida de ese rival tiene el K de corazones

#### Scenario: La J de diamantes en el Sheepshead
- **WHEN** en el Sheepshead hay picker, ya enterró, aún no se ha jugado la J de diamantes, el jugador no la tiene y reconstruye el estado
- **THEN** la J de diamantes está en la mano de otro jugador, nunca enterrada

#### Scenario: Pasar en el dominó del Rentz
- **WHEN** en el dominó del Rentz un rival pasó cuando encajaba la J de picas y el jugador reconstruye el estado
- **THEN** la mano reconstruida de ese rival no tiene la J de picas

#### Scenario: La vuelta en el Bourré
- **WHEN** en el Bourré el que reparte no ha jugado la vuelta y el jugador reconstruye el estado
- **THEN** la vuelta sigue en la mano del que reparte

#### Scenario: La vuelta en el Tresillo
- **WHEN** en el Tresillo el hombre de una vuelta no ha jugado la carta vuelta y otro jugador reconstruye el estado
- **THEN** la carta vuelta está en la mano del hombre

#### Scenario: Lo que se ve en el Conquián
- **WHEN** en el Conquián el jugador reconstruye el estado
- **THEN** las combinaciones bajadas, las cartas muertas y la carta descubierta son las de la vista, y solo cambian la mano del rival y el mazo

#### Scenario: Carta cogida del descarte en el Treinta y uno
- **WHEN** en el Treinta y uno un rival cogió una carta del descarte, no la ha descartado y el jugador reconstruye el estado
- **THEN** esa carta sigue en la mano del rival

#### Scenario: Triunfo oculto en el Twenty-Nine
- **WHEN** en el Twenty-Nine el triunfo está oculto y un rival del que pujó reconstruye el estado
- **THEN** el estado tiene un palo de triunfo elegido al azar y la vista que se obtiene de él es la misma

#### Scenario: Carta llamada en la Briscola Chiamata
- **WHEN** en la Briscola Chiamata el llamador reconstruye el estado antes de que salga la carta llamada, y no la tiene
- **THEN** la carta llamada queda en la mano de uno de los otros cuatro y la vista que se obtiene es la misma

#### Scenario: Pies sin coger en el Hand and Foot
- **WHEN** en el Hand and Foot un jugador que aún juega su mano reconstruye el estado
- **THEN** su pie y los de los demás tienen cartas al azar entre las que no ve, con su tamaño, y la vista que se obtiene es la misma

#### Scenario: Sietes quitados en el Polignac
- **WHEN** en el Polignac con 5 jugadores un jugador reconstruye el estado
- **THEN** ninguna mano tiene el 7 de picas ni el de tréboles, y la vista que se obtiene es la misma

#### Scenario: Casitas a la vista en la Casita robada
- **WHEN** en la Casita robada un jugador reconstruye el estado a mitad de partida
- **THEN** la mesa y las casitas quedan igual, las manos ajenas y el mazo tienen cartas al azar entre las que no ve, y la vista que se obtiene es la misma

#### Scenario: La viuda en el Treinta y uno
- **WHEN** en el Treinta y uno con viuda un jugador reconstruye el estado después de que un rival cogiera una carta de la viuda
- **THEN** la viuda queda igual, el rival tiene esa carta y la vista que se obtiene es la misma

#### Scenario: Palos que no tiene en el Burro de bazas
- **WHEN** en el Burro de bazas un rival robó una sola carta, la de oros con la que siguió la baza, y antes ya se sabía que no tenía copas
- **THEN** su mano reconstruida no tiene ni oros ni copas

#### Scenario: El pinte en la Manilla
- **WHEN** en la Manilla el que reparte aún no ha jugado el pinte y otro jugador reconstruye el estado
- **THEN** el pinte está en la mano reconstruida del que reparte

#### Scenario: No falló contra un rival en la Manilla
- **WHEN** en la Manilla un jugador no siguió el palo ni echó triunfo cuando la baza la ganaba un rival con una carta de ese palo
- **THEN** su mano reconstruida no tiene triunfos

#### Scenario: No siguió el palo sin triunfo en el Tute gana-pierde
- **WHEN** en el Tute gana-pierde, antes de que nazca el triunfo, un jugador no siguió el palo de salida
- **THEN** su mano reconstruida no tiene cartas de ese palo, pero puede tener de cualquier otro

#### Scenario: La muestra cambiada en el Cuarenta y tres
- **WHEN** en el Cuarenta y tres un rival ha cambiado la muestra y aún no la ha jugado, y otro jugador reconstruye el estado
- **THEN** la muestra está en la mano reconstruida de ese rival y en la mesa queda la carta que dio a cambio

#### Scenario: Lo que se sabe al pasar en el Cuatro seises
- **WHEN** en el Cuatro seises un rival pasó cuando en la mesa solo estaba el 6 de oros
- **THEN** su mano reconstruida no tiene ni el 5 ni el 7 de oros, ni el 6 de ningún otro palo

#### Scenario: Las cartas acusadas en la Cirulla
- **WHEN** en la Cirulla un rival acusó tres cartas iguales y aún tiene dos, y otro jugador reconstruye el estado
- **THEN** esas dos cartas están en la mano reconstruida del rival y la vista que se obtiene es la misma

#### Scenario: El pinte en el Rams
- **WHEN** en el Rams el que reparte ha cambiado una carta por el pinte y aún no lo ha jugado, y otro jugador reconstruye el estado
- **THEN** el pinte está en la mano reconstruida del que reparte

#### Scenario: Lo que se ve en la Escalera a cuarenta
- **WHEN** en la Escalera a cuarenta un jugador reconstruye el estado
- **THEN** el montón y las combinaciones de la mesa son los que ve, y las manos ajenas y el mazo tienen su tamaño con las cartas que no ve

#### Scenario: El triunfo y los fallos en el Boston
- **WHEN** en el Boston el que reparte aún no ha jugado la carta del triunfo, un rival no siguió el palo de corazones y otro jugador reconstruye el estado
- **THEN** la mano reconstruida del que reparte tiene la carta del triunfo y la de ese rival no tiene corazones

#### Scenario: Las cartas tapadas en el Crapette
- **WHEN** en el Crapette un jugador reconstruye el estado
- **THEN** la carta de arriba de cada crapette, las casillas, las bases y los pozos son los que ve, y las cartas tapadas son las que no ve, con el tamaño de cada crapette y cada mazo

### Requirement: Nivel difícil por simulación
La IA difícil MUST decidir así:
1. Si solo hay una acción legal, la elige.
2. Si hay varias, reconstruye varias veces el estado a partir de su vista.
3. En cada reconstrucción, prueba cada acción legal y juega el resto de la mano con la IA normal en todos los asientos.
4. Valora el resultado de cada partida simulada desde su punto de vista (los puntos, bazas, fichas o piedras de la mano para su bando, menos los de los rivales).
5. Elige la acción que elegiría la IA normal, salvo que otra le gane claramente: su ventaja media, medida reconstrucción a reconstrucción, MUST superar 1,5 veces su error típico. Si varias le ganan claramente, elige la de mayor ventaja media. Con pocas simulaciones y mucho azar, elegir sin más la de mejor media escoge a menudo una acción que solo tuvo suerte.

El número de simulaciones MUST ser fijo para cada juego, no depender del reloj, para que la decisión sea reproducible y siga por debajo de 500 ms. Cada juego MUST tener un presupuesto de simulaciones por decisión. Con muchas acciones legales se hacen menos reconstrucciones, y si no llegan a dos por acción, la IA difícil MUST decidir como la normal (por ejemplo, al elegir las 3 cartas del pase en los Corazones). Un juego MAY limitar cuántas jugadas se simulan tras la acción y valorar lo que queda en ese punto (el Chinchón y el Pinacle, de manos largas).

En el Burro no hay simulación: la IA difícil pasa cartas como la normal y su ventaja está en reaccionar más rápido en la mesa.

En el Mus, la IA difícil MUST jugar como la normal mientras no haya una IA experta del Mus. La simulación no le gana a la normal porque, al repartir las manos ocultas al azar, no ve que el rival envida o acepta justo cuando lleva buena mano. La reconstrucción del Mus se conserva para esa IA futura.

En el Pinacle, la IA difícil MUST simular solo dos decisiones: si roba del mazo o se lleva el montón, y qué carta descarta cuando la normal descartaría. Lo que baja, añade o cambia lo decide como la normal. Con un montón de 10 cartas o más, o con alguna mano de más de 18, MUST decidir como la normal: quien se lleva el montón en la simulación acaba con muchas cartas y cada jugada simulada cuesta tanto que no cabría en el tiempo. La vista del Pinacle ya muestra todo lo público, incluidas las cartas que cada rival se llevó del montón, y la reconstrucción MUST mantenerlas en su mano.

En la Butifarra, la IA difícil MUST simular la elección del triunfo y cada carta que juega. Los contros MUST decidirse como la normal, por la misma razón que las apuestas del Mus: al repartir al azar las manos ocultas, la simulación no ve que el rival dice contro justo cuando lleva buena mano.

En el Truc, la IA difícil MUST simular solo la carta que juega. El envit, el truc, las respuestas y retirarse MUST decidirse como la normal, por la misma razón que en el Mus: la simulación no ve el farol ni que el rival apuesta justo cuando lleva buena mano.

En el Julepe, la IA difícil MUST simular si juega o pasa y cada carta que juega. Los descartes MUST decidirse como la normal: hay hasta 32 formas de descartar y no caben en el presupuesto.

En el Remigio, como en el Pinacle, la IA difícil MUST simular solo si roba del mazo o del montón y qué carta descarta cuando la normal descartaría. Lo que baja, añade o cambia lo MUST decidir como la normal.

En el Tute subastado, la IA difícil MUST simular la elección del triunfo, los cantes y cada carta que juega. Las pujas MUST decidirse como la normal, por la misma razón que en el Mus: la simulación no ve que el rival puja alto justo cuando lleva buena mano.

En la Cuatrola, la IA difícil MUST simular la elección del triunfo y de la carta llamada, y cada carta que juega. Las pujas MUST decidirse como la normal, por la misma razón que en el Tute subastado.

En el Mentiroso no hay simulación ni reconstrucción. La IA difícil MUST llevar la cuenta de las cartas que ha visto: las suyas que bajó, las descubiertas en cada «¡Mentiroso!» y quién se las llevó. Con esa cuenta MUST desconfiar cuando sabe que es imposible que digan la verdad, y calcula mejor que la normal lo probable que es una bajada. Al bajar MUST ser prudente: la verdad, o una sola carta si no tiene el valor, sin rellenar con falsas. Como en el resto de juegos, MUST ganar más partidas que la normal cuando se enfrentan.

En Picas, la IA difícil MUST simular solo la carta que juega, valorando los puntos de la mano de su pareja frente a los de la otra. La apuesta MUST decidirla como la normal, por la misma razón que en el Tute subastado: la simulación no ve que el rival apuesta alto justo cuando lleva buena mano.

En el Ocho loco, la IA difícil MUST simular sobre una IA experta que guarda los ochos mientras tenga otra carta que case, en lugar de sobre la normal, que los suelta como cualquier otra carta: guardar los ochos es lo que más pesa en el juego, y entre estrategias que los guardan la simulación apenas encuentra ventaja. Elige lo que elegiría la experta salvo que otra acción le gane claramente.

En el Blackjack, la IA difícil MUST simular sobre una IA experta que sigue la estrategia básica completa (pedir, plantarse, doblar o separar según su mano y la carta visible de la banca), en lugar de sobre la normal, que juega como la banca. Elige lo que elegiría la experta salvo que otra acción le gane claramente. La apuesta la MUST decidir como la experta, sin simular. En el Blackjack la suerte pesa tanto en una partida que ganar más partidas no mide el nivel: su prueba de fuerza MUST comparar, con las mismas cartas, las fichas que gana por mano cada nivel jugando solo, y la difícil MUST perder claramente menos por mano que la normal.

En el Gin Rummy, como en el Remigio, la IA difícil MUST simular solo qué carta roba (o si se queda la primera carta) y qué carta descarta cuando la normal descartaría. Si la normal cierra, MUST cerrar como ella. Como las manos son largas, MAY limitar cuántas jugadas se simulan y valorar los puntos sueltos que quedan en ese punto.

En el Rummy 500, como en el Remigio, la IA difícil MUST simular solo desde dónde roba (el mazo o una carta del descarte) y qué carta descarta cuando la normal descartaría. Lo que baja y añade lo MUST decidir como la normal. Como las manos son largas, MAY limitar cuántas jugadas se simulan y valorar lo que queda en ese punto.

En el Texas Hold'em no hay simulación de partidas ni reconstrucción: jugar el resto de la mano con la IA normal no dice nada de lo que harían los rivales con sus cartas. La IA difícil MUST estimar su probabilidad de ganar (su equity) repartiendo al azar, un número fijo de veces, las cartas tapadas de los rivales que siguen en la mano (a quien ha apostado o subido en la ronda, entre las manos jugables, como haría un jugador) y las comunes que faltan, y comparando su mejor mano con las de ellos. Con esa probabilidad:
- se retira si es menor que lo que le cuesta igualar frente al bote que quedaría (las probabilidades del bote);
- iguala o pasa si llega;
- apuesta o sube, entre medio bote y el bote, si es claramente mayor que la que le correspondería con todos iguales;
- y a veces, con poca probabilidad y cuando nadie ha apostado, apuesta de farol.

El azar de esas simulaciones y del farol sale de la semilla de la IA, así que la decisión es reproducible. Como en el resto de juegos, MUST ganar más partidas que la normal cuando se enfrentan.

En el Póker de cinco cartas, como en el Texas Hold'em, no hay simulación de partidas ni reconstrucción. La IA difícil MUST estimar su equity repartiendo al azar, un número fijo de veces, las cinco cartas de cada rival que sigue en la mano, entre las que no ve:
- antes del descarte, simula también los cambios: los de los rivales, con la regla de la IA normal, y el suyo, con el que hará; a quien ha subido le da, entre unos intentos, una mano de pareja o mejor;
- después del descarte, a quien no cambió ninguna carta le da, entre unos intentos, una mano de escalera o mejor, y a quien enseñó un As, una mano con ese As.

Con esa equity apuesta, iguala, se retira o va de farol como la difícil del Texas Hold'em. Las cartas que cambia las MUST decidir como la normal.

En el Culo, la IA difícil MUST simular solo las cartas que juega o si pasa, valorando el puesto en que acaba la mano. Como los palos no cuentan, MUST probar una sola jugada por cada valor y número de cartas. Las cartas que devuelve en el intercambio las MUST decidir como la normal.

En la Canasta, como en el Pinacle, la IA difícil MUST simular solo si roba del mazo o se lleva el pozo, y qué carta descarta cuando la normal descartaría. Lo que baja, añade o deshace lo MUST decidir como la normal. Como las manos son largas, MAY limitar cuántas jugadas se simulan y valorar lo que queda en ese punto.

En el Whist, la IA difícil MUST simular cada carta que juega, valorando las bazas de su pareja frente a las de la otra al acabar la mano, como en Picas.

En el Sevens, la IA difícil MUST simular cada carta que juega, como en el Cinquillo, valorando las cartas que le quedan a cada uno al acabar la mano.

En el Casino, la IA difícil MUST simular cada jugada (recoger, construir o dejar) hasta el final de la mano, valorando los puntos de la mano de su lado frente a los de los demás.

En el Durak, la IA difícil MUST simular cada decisión (atacar, echar, defender, llevarse las cartas o pasar) un número limitado de jugadas, valorando quedarse sin cartas antes que los demás.

En el Euchre, la IA difícil MUST simular cada carta que juega hasta el final de la mano, valorando los puntos de la mano de su pareja; la elección del triunfo, jugar solo y el descarte los MUST decidir como la normal.

En el Big Two, la IA difícil MUST simular hasta el final de la mano unas pocas jugadas candidatas (la de la normal, pasar y las más bajas de cada tipo), valorando quedarse sin cartas antes y con menos puntos que los demás.

En el Cribbage, la IA difícil MUST simular cada carta que juega hasta el final de la mano, valorando sus puntos de la mano frente a los del otro; las cartas que echa al crib las MUST decidir como la normal.

En el Belote, la IA difícil MUST simular cada carta que juega hasta el final de la mano, valorando los puntos de la mano de su pareja frente a los de la otra; la elección del triunfo la MUST decidir como la normal.

En el Schnapsen, la IA difícil MUST simular cada decisión (cambiar la J, cantar, cerrar el mazo y la carta que juega) hasta el final de la mano, valorando los puntos de partida que gana o pierde y los puntos de la mano.

En el Skat, la IA difícil MUST simular cada carta que juega hasta el final de la mano, valorando los puntos que gana o pierde el solista desde su lado; la subasta, el Skat, el descarte y la declaración del juego los MUST decidir como la normal, por la misma razón que las pujas del Tute subastado.

En el Oh Hell, la IA difícil MUST simular su apuesta y cada carta que juega hasta el final de la mano, valorando sus puntos de la mano frente a la media de los demás. Con manos largas, si hay demasiadas apuestas posibles para el presupuesto, MUST apostar como la normal.

En el Spite and Malice, la IA difícil MUST simular cada jugada candidata (las que mueven la carta de su montón, las de la cadena de la normal y los descartes) un número limitado de jugadas por delante, valorando las cartas que le quedan en el montón frente a las del rival.

En el Bridge, la IA difícil MUST subastar como la normal y simular cada carta que juega, también por el muerto, hasta el final de la mano, valorando los puntos de la mano de su pareja frente a los de la rival.

En la Pesca, la IA difícil MUST simular cada petición posible unos turnos por delante, valorando sus cuartetos y sus cartas frente a los del mejor rival.

En Kings in the Corner, la IA difícil MUST simular cada jugada posible un número limitado de jugadas por delante, valorando las cartas que le quedan frente a las del rival que menos tiene.

En el Bezique, la IA difícil MUST declarar como la normal y simular cada carta que juega hasta el final de la mano, valorando sus puntos de la mano frente a los del rival.

En el Doppelkopf, la IA difícil MUST hacer las reservas y los anuncios como la normal y simular cada carta que juega hasta el final de la mano, valorando lo que gana o pierde en la mano.

En el Tarot, la IA difícil MUST pujar, llamar, descartar y enseñar la poignée como la normal y simular cada carta que juega hasta el final de la mano, valorando lo que gana o pierde en la mano.

En la Sueca, la IA difícil MUST simular cada carta que juega hasta el final de la mano, valorando los puntos de cartas y los juegos de su pareja frente a los de la otra.

En el Piquet, la IA difícil MUST cambiar como la normal y simular cada carta que juega hasta el final de la mano, valorando sus puntos de la mano frente a los del rival.

En el Jass, la IA difícil MUST elegir el modo como la normal y simular cada carta que juega hasta el final de la mano, valorando los puntos de su pareja frente a los de la otra.

En el Klaverjas, la IA difícil MUST decidir el triunfo como la normal y simular cada carta que juega hasta el final de la mano, valorando lo que anota su pareja frente a la otra.

En el Barbu, la IA difícil MUST elegir el contrato como la normal y simular cada jugada hasta el final de la mano, valorando lo que anota frente a lo que anotan los demás.

En el Five Hundred, la IA difícil MUST descartarse como la normal; en la subasta MUST comparar, simulando la mano, la puja de la normal con pasar y con una baza más del mismo palo (o, si la normal pasa, con la puja más baja de cada palo), y en las bazas MUST simular cada carta que juega hasta el final de la mano, valorando lo que suma su pareja frente a la otra.

En la Scopa, la IA difícil MUST simular cada jugada (carta y captura) hasta el final de la mano, valorando los puntos de su bando frente a los del otro, con el recuento de cartas, oros, sietes y primiera para desempatar.

En el Tressette, la IA difícil MUST simular cada carta que juega hasta el final de la mano, valorando los puntos de cartas de su pareja frente a los de la otra.

En el Schafkopf, la IA difícil MUST anunciar el contrato como la normal y simular cada carta que juega hasta el final de la mano, valorando las fichas que gana o pierde en la mano y, para desempatar, los puntos de cartas de su lado.

En el Truco, como en el Truc, la IA difícil MUST simular solo la carta que juega. El envido, el truco, las respuestas e irse al mazo MUST decidirse como la normal, por la misma razón que en el Mus: la simulación no ve el farol ni que el rival apuesta justo cuando lleva buena mano.

En el Préférence, la IA difícil MUST pujar, descartar, declarar el contrato y decidir el whist como la normal, y simular cada carta que juega hasta el final de la mano, valorando lo que gana o pierde en el cierre de cuentas con esa mano.

En el Cuarenta, la IA difícil MUST simular cada jugada (carta y captura) hasta el final de la mano, valorando los puntos de la mano de su bando contra los del otro.

En el Pishti, la IA difícil MUST simular cada carta que echa hasta el final de la mano, valorando los puntos de la mano de su bando contra los del otro.

En el Écarté, la IA difícil MUST simular cada decisión (proponer o jugar, aceptar o rehusar, cada descarte y cada carta) hasta el final de la mano, valorando los puntos que gana o pierde con esa mano.

En el Tysiącha, la IA difícil MUST pujar, dar las cartas y fijar el contrato como la normal, y simular cada carta que juega hasta el final de la mano, valorando lo que anota con esa mano contra lo que anotan los rivales.

En el Sheepshead, la IA difícil MUST coger o pasar y enterrar como la normal, y simular cada carta que juega hasta el final de la mano, valorando lo que anota con esa mano.

En el Rentz, la IA difícil MUST elegir el contrato como la normal y simular cada carta que juega (en las bazas y en el dominó) hasta el final de la mano, valorando lo que anota con esa mano contra la media de los otros.

En el Bourré, la IA difícil MUST cambiar como la normal, y simular la decisión de jugar o pasar y cada carta que juega hasta el final de la mano, valorando las fichas que gana o paga con esa mano.

En el Tresillo, la IA difícil MUST cambiar como la normal, y simular la subasta, la elección del triunfo y cada carta que juega hasta el final de la mano, valorando las fichas que gana o paga con esa mano.

En el Conquián, la IA difícil MUST simular si usa la carta descubierta, con qué jugada y qué carta descarta, hasta el final de la mano, valorando si gana o pierde esa mano. Como puede tener muchas jugadas para elegir, MAY limitar cuántas simula y decidir las demás como la normal.

En el Treinta y uno, la IA difícil MUST simular si se planta o roba, de dónde roba y qué carta descarta, hasta el final de la ronda, valorando si pierde una vida en esa ronda.

En el Twenty-Nine, la IA difícil MUST pujar, elegir el triunfo, doblar y redoblar como la normal, y simular cada carta, cuándo pedir el triunfo y cantar la pareja hasta el final de la mano, valorando los puntos de juego que gana o pierde su pareja.

En la Briscola Chiamata, la IA difícil MUST pujar y llamar como la normal, y simular cada carta hasta el final de la mano, valorando los puntos de partida que gana o pierde.

En el Hand and Foot, la IA difícil MUST simular solo qué carta descarta cuando la normal descartaría, unas jugadas por delante, valorando lo que tiene bajado cada pareja (los puntos de las cartas, los libros y la mitad de un libro por cada combinación de 5 o 6 cartas) menos la mitad de lo que suman los pies sin coger; al terminar la ronda, lo que sume de verdad. Robar o coger el descarte, y lo que baja, añade o deshace, lo MUST decidir como la normal: simular también el robo no la hace más fuerte, y las cartas de la mano a mitad de ronda no se restan, porque son con qué bajar.

En el Polignac, la IA difícil MUST decidir el general como la normal y simular cada carta que juega. Al repartir al azar las manos ocultas, la simulación cumpliría el general por suerte en manos que no lo aseguran.

En cada juego con simulación, la IA difícil MUST ganar más partidas que la normal cuando se enfrentan.

#### Scenario: Una sola acción legal
- **WHEN** la IA difícil tiene una sola acción legal
- **THEN** la elige sin simular

#### Scenario: Demasiadas acciones para el presupuesto
- **WHEN** la IA difícil de los Corazones elige las 3 cartas del pase entre 286 combinaciones
- **THEN** decide como la normal, sin simular

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas contra la normal (un bando contra otro, o un asiento contra los demás, alternando asientos)
- **THEN** gana más partidas de las que le corresponderían si las dos fueran iguales: más de la mitad con dos bandos, o más de una de cada N con N jugadores por su cuenta

#### Scenario: Qué simula el difícil del Pinacle
- **WHEN** la IA difícil del Pinacle puede bajar una combinación
- **THEN** la baja como la normal, sin simular

#### Scenario: Contros del difícil en la Butifarra
- **WHEN** la IA difícil de la Butifarra decide si dice contro
- **THEN** decide como la normal, sin simular

#### Scenario: Apuestas del difícil en el Truc
- **WHEN** la IA difícil del Truc decide si truca o responde a un envit
- **THEN** decide como la normal, sin simular

#### Scenario: Descartes del difícil en el Julepe
- **WHEN** la IA difícil del Julepe elige qué cartas descartar
- **THEN** decide como la normal, sin simular

#### Scenario: Qué simula el difícil del Remigio
- **WHEN** la IA difícil del Remigio puede bajar una combinación
- **THEN** la baja como la normal, sin simular

#### Scenario: Pujas del difícil en el Tute subastado
- **WHEN** la IA difícil del Tute subastado decide si puja o pasa
- **THEN** decide como la normal, sin simular

#### Scenario: Pujas del difícil en la Cuatrola
- **WHEN** la IA difícil de la Cuatrola decide si pasa, puja con rey o puja solo
- **THEN** decide como la normal, sin simular

#### Scenario: Apuesta del difícil en Picas
- **WHEN** la IA difícil de Picas decide cuántas bazas apuesta
- **THEN** decide como la normal, sin simular

#### Scenario: Cierre del difícil en el Gin Rummy
- **WHEN** la IA difícil del Gin Rummy puede cerrar
- **THEN** cierra como la normal, sin simular

#### Scenario: Qué simula el difícil del Rummy 500
- **WHEN** la IA difícil del Rummy 500 puede bajar una combinación
- **THEN** la baja como la normal, sin simular

#### Scenario: Cambios del difícil en el Póker de cinco cartas
- **WHEN** a la IA difícil del Póker de cinco cartas le toca cambiar cartas
- **THEN** cambia las mismas que la normal

#### Scenario: Probabilidades del bote en el Texas Hold'em
- **WHEN** la IA difícil del Texas Hold'em tiene que igualar 50 a un bote de 50 y estima que gana el 20 % de las veces
- **THEN** se retira, porque necesitaría ganar al menos un tercio

#### Scenario: Fuerza del difícil en el Blackjack
- **WHEN** la IA difícil y la normal juegan solas 300 partidas de 20 manos con las mismas semillas
- **THEN** la difícil pierde de media claramente menos fichas por mano que la normal

#### Scenario: Estrategia básica del difícil en el Blackjack
- **WHEN** la IA difícil del Blackjack tiene 12 y la banca muestra un 4
- **THEN** se planta, aunque la normal pediría

#### Scenario: El difícil del Ocho loco guarda los ochos
- **WHEN** la IA difícil del Ocho loco puede jugar el 4 de corazones o el 8 de picas, y las simulaciones no dan una ventaja clara a ninguna
- **THEN** juega el 4 de corazones y guarda el 8

#### Scenario: El difícil del Mentiroso recuerda las cartas
- **WHEN** en el Mentiroso se descubrieron 2 reinas que se llevó el asiento 1, la IA difícil tiene otra reina y el asiento 2 declara 2 reinas
- **THEN** la IA difícil dice «¡Mentiroso!», porque solo puede quedar una reina fuera de su mano y de la del asiento 1

#### Scenario: Intercambio del difícil en el Culo
- **WHEN** la IA difícil del Culo es presidente y elige qué cartas devolver
- **THEN** decide como la normal, sin simular

#### Scenario: Qué simula el difícil de la Canasta
- **WHEN** la IA difícil de la Canasta puede bajar una combinación
- **THEN** la baja como la normal, sin simular

#### Scenario: Qué simula el difícil del Hand and Foot
- **WHEN** la IA difícil del Hand and Foot puede añadir un comodín a un libro
- **THEN** decide como la normal, sin simular

#### Scenario: El general del difícil en el Polignac
- **WHEN** a la IA difícil del Polignac le toca decidir el general
- **THEN** decide como la normal, sin simular

### Requirement: Reconstrucción del Polignac con el orden antiguo
Con la opción del orden antiguo, la reconstrucción del Polignac MUST respetar además lo que se sabe de las Jotas: la mano de un jugador que no siguió el palo y echó una carta que no era Jota MUST quedar sin Jotas, y la de uno que echó una Jota que no era la de picas sin seguir el palo MUST quedar sin la Jota de picas.

#### Scenario: Quien no soltó Jota no tiene Jotas
- **WHEN** con la opción un rival no siguió el palo y echó un 8, y otro jugador reconstruye el estado
- **THEN** la mano reconstruida de ese rival no tiene ninguna Jota

### Requirement: IA difícil del Remigio de diez cartas
Con la opción «Diez cartas», la IA difícil del Remigio MUST simular solo desde dónde roba y qué carta descarta cuando la normal descartaría. Si la normal cierra, MUST cerrar como ella. Al valorar una mano que no ha terminado, MUST contar los puntos sin ligar de cada jugador. La reconstrucción MUST repartir las cartas ocultas de la baraja francesa.

#### Scenario: El difícil cierra como la normal
- **WHEN** con diez cartas, la IA difícil puede cerrar
- **THEN** cierra, igual que la normal

### Requirement: Reconstrucción de la Brisca con señas
Con las señas, la reconstrucción de la IA difícil de la Brisca MUST repartir al compañero las cartas de sus señas. El resto de su mano MUST salir de las cartas ocultas que no sean de triunfo con puntos, y ninguna MUST ser de triunfo si las señas dicen que no tiene triunfo. Las manos de los rivales y el mazo MUST repartirse al azar como sin señas.

#### Scenario: La mano del compañero cumple sus señas
- **WHEN** con señas, la IA difícil reconstruye una partida en la que su compañero señala el Caballo de triunfo
- **THEN** en todas las reconstrucciones el compañero tiene el Caballo de triunfo y ninguna otra carta de triunfo con puntos

#### Scenario: El compañero sin triunfo
- **WHEN** con señas, el compañero de la IA difícil señala que no tiene triunfo
- **THEN** en ninguna reconstrucción tiene cartas del palo de triunfo

### Requirement: Niveles por búsqueda en los juegos de tablero
En los juegos de tablero con toda la información a la vista (el 4 en raya, el Reversi, el Molino, las Damas y el Ajedrez, clásico y 960), los tres niveles MUST salir de una búsqueda de las jugadas posibles hasta cierta profundidad, en lugar de la simulación con cartas reconstruidas:
- **Normal:** la IA básica del juego, que busca a poca profundidad.
- **Difícil:** MUST buscar más hondo que la normal, sin pasar del tiempo de respuesta de 500 ms.
- **Fácil:** decide como la normal salvo en el 30 % de sus decisiones, en las que juega al azar, como en el resto de juegos.

Cuando una jugada gana en el acto, cualquier nivel salvo el fácil en sus errores MUST elegirla. Cuando el rival puede ganar en su próxima jugada y hay una jugada que lo impide, la normal y la difícil MUST impedirlo.

En cada juego de tablero, la IA difícil MUST ganar claramente más partidas que la normal cuando se enfrentan. En el Ajedrez MUST ganarlas también en el 960.

#### Scenario: Gana cuando puede
- **WHEN** la IA normal o la difícil tiene una jugada que gana la ronda
- **THEN** la elige

#### Scenario: Bloquea la amenaza
- **WHEN** en el 4 en raya el rival tiene tres en línea con la cuarta casilla jugable y la IA normal puede ocuparla
- **THEN** la IA la ocupa, salvo que tenga una jugada que gane en el acto

#### Scenario: Difícil contra normal
- **WHEN** en cada juego de tablero la IA difícil juega 200 partidas contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Difícil contra normal en el 960
- **WHEN** la IA difícil juega 200 partidas 960 contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la búsqueda
- **WHEN** la IA difícil decide desde cualquier posición de una partida
- **THEN** responde en menos de 500 ms

### Requirement: Reconstrucción del Dominó
El Dominó MUST tener su reconstrucción para la IA difícil. A partir de la vista de un asiento y de un azar, las fichas que ese asiento no ve (las manos ajenas y el pozo) MUST repartirse al azar, sacadas del juego de fichas de la partida (doble 6 o doble 9). El reparto MUST respetar cuántas fichas tiene cada uno y cuántas quedan en el pozo.

Siempre que sea posible, a ningún jugador le MUST tocar una ficha con un número que se sabe que no tiene. Cuando alguien pasa, la vista apunta los dos números de los extremos que no pudo cubrir.

La vista del asiento en el estado reconstruido MUST ser idéntica a la de partida, también la ficha robada que tiene que poner y los puntos de la mano en curso.

Con Siempre cinco, Treses y cincos o Bergen, la IA difícil MUST valorar cada simulación por lo que gana su bando en el marcador frente al rival que más gana, contando los puntos hechos durante la mano y los del final. Con la puntuación clásica, la valoración MUST ser la de antes.

#### Scenario: Respeta lo que se sabe
- **WHEN** un rival ha pasado con los extremos en 3 y 5, y se reconstruye la mano desde la vista de otro jugador
- **THEN** en el estado reconstruido ese rival no tiene ninguna ficha con un 3 ni con un 5

#### Scenario: La reconstrucción da la misma vista
- **WHEN** se reconstruye el estado desde la vista de cualquier asiento en mitad de una mano, con doble 6 o doble 9, con cualquier modo de robo y con cualquier puntuación
- **THEN** la vista de ese asiento en el estado reconstruido es igual a la de partida y se puede seguir jugando hasta el final

#### Scenario: Difícil en Siempre cinco
- **WHEN** la IA difícil juega a 2 en Siempre cinco contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

### Requirement: Nivel difícil de la Generala
En la Generala no hay nada oculto salvo los dados que aún no se han tirado. Su IA difícil MUST probar cada opción razonable del turno (cada casilla en la que puede apuntar y cada forma de guardar dados que tenga sentido) simulando el resto del turno con dados al azar sacados de su propio azar, y MUST quedarse con la que mejor sale de media: los puntos que consigue en el turno frente a lo que suele valer la casilla que gasta con las reglas de la partida. MUST ganar claramente más partidas a la normal de las que pierde, con las reglas de la Generala y con las del Yacht.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas a 2 contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Difícil contra normal en el Yacht
- **WHEN** la IA difícil juega 200 partidas de Yacht a 2 contra la normal, alternando quién empieza
- **THEN** gana más partidas de las que pierde

#### Scenario: Reproducible
- **WHEN** se pide dos veces la decisión de la IA difícil con la misma vista y el mismo azar
- **THEN** elige la misma acción

### Requirement: Niveles del Backgammon
Los tres niveles del Backgammon MUST salir de valorar las posiciones a las que llevan sus dados, sin conocer los dados futuros, con la salida clásica y con la del Nackgammon:
- **Normal:** la IA básica, que elige la mejor posición tras su propia jugada.
- **Difícil:** MUST simular sus mejores jugadas candidatas unas cuantas jugadas por delante, empezando por cada una de las 36 tiradas posibles del rival y con los mismos dados para todas las candidatas, y elegir la que más partidas gana, sin pasar del tiempo de respuesta de 500 ms.
- **Fácil:** decide como la normal salvo en el 30 % de sus decisiones, en las que juega al azar, como en el resto de juegos.

La IA difícil MUST ganar claramente más partidas que la normal cuando se enfrentan, también en el Nackgammon.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas sueltas contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Difícil contra normal en el Nackgammon
- **WHEN** la IA difícil juega 200 partidas sueltas de Nackgammon contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la difícil
- **WHEN** la IA difícil decide desde cualquier posición de una partida, también con dobles
- **THEN** responde en menos de 500 ms

### Requirement: Reconstrucción del Matador
El Matador MUST tener su reconstrucción para la IA difícil: las fichas que un asiento no ve MUST repartirse al azar entre las manos ajenas y el pozo, respetando cuántas tiene cada uno. Siempre que sea posible, a quien pasó no le MUST tocar una ficha que ponga en los extremos de entonces ni una matadora. La vista del asiento en el estado reconstruido MUST ser idéntica a la de partida.

#### Scenario: Respeta los pases
- **WHEN** un rival pasó con los extremos en 3 y 5, con doble 6, y se reconstruye desde otro asiento
- **THEN** ese rival no tiene ningún 4 ni ningún 2, ni matadoras

#### Scenario: La reconstrucción del Matador da la misma vista
- **WHEN** se reconstruye el estado desde la vista de cualquier asiento en mitad de una mano, con doble 6 y con doble 9
- **THEN** la vista de ese asiento es igual a la de partida y se puede seguir jugando hasta el final

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Matador a 2 contra la normal
- **THEN** gana más de las que le corresponderían

### Requirement: Reconstrucción del Tren mexicano
El Tren mexicano MUST tener su reconstrucción para la IA difícil: las fichas que un asiento no ve MUST repartirse al azar entre las manos ajenas y el pozo, respetando cuántas tiene cada uno. Siempre que sea posible, a quien pasó no le MUST tocar una ficha con los números de los extremos donde podía poner entonces. La vista del asiento en el estado reconstruido MUST ser idéntica a la de partida.

#### Scenario: Respeta los pases
- **WHEN** un rival pasó cuando solo podía poner en extremos con el 4 y el 9, y se reconstruye desde otro asiento
- **THEN** ese rival no tiene ningún 4 ni ningún 9

#### Scenario: La reconstrucción del Tren mexicano da la misma vista
- **WHEN** se reconstruye el estado desde la vista de cualquier asiento en mitad de una mano, con 2 y con 6 jugadores
- **THEN** la vista de ese asiento es igual a la de partida y se puede seguir jugando hasta el final

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas cortas de Tren mexicano a 2 contra la normal
- **THEN** gana más de las que le corresponderían

### Requirement: IA difícil del Dominó en el Gana-pierde
En el Gana-pierde, la IA difícil del Dominó MUST valorar cada simulación al revés que en la clásica:
- con la mano terminada, por los puntos que gana o pierde frente al ganador de la mano;
- sin terminar la mano, por cuántos puntos más que los demás le quedan en la mano.

La reconstrucción MUST ser la misma que en la clásica.

#### Scenario: Difícil en Gana-pierde
- **WHEN** la IA difícil juega a 3 en Gana-pierde contra dos IA normales, rotando los asientos
- **THEN** gana más partidas de las que le corresponderían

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

### Requirement: Nivel difícil del Póquer de dados
En el Póquer de dados no hay nada oculto salvo los dados que aún no se han tirado. Su IA difícil MUST probar cada opción razonable del turno (plantarse y cada forma de guardar dados que tenga sentido) simulando el resto de la ronda con dados al azar sacados de su propio azar, y MUST quedarse con la que más veces gana la ronda. MUST ganar claramente más partidas a la normal de las que pierde.

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Póquer de dados a 2 contra la normal
- **THEN** gana más de las que pierde

#### Scenario: Se planta si ya gana seguro
- **WHEN** a la difícil le toca la última en la ronda y su jugada ya gana a las de todos los demás
- **THEN** se planta

### Requirement: Nivel difícil del Dudo
La IA difícil del Dudo MUST calcular la probabilidad de cada apuesta con sus dados y los ocultos, contando con que quien apuesta a un número suele tener alguno. MUST dudar cuando la apuesta en curso es más probablemente falsa que la mejor subida, calzar (con la opción) cuando es probable acertar y, si no, subir con la apuesta más probable. Como en el Mentiroso, no simula. MUST ganar claramente más partidas a la normal de las que pierde.

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Dudo a 2 contra la normal
- **THEN** gana más de las que pierde

#### Scenario: Duda de lo imposible
- **WHEN** la apuesta en curso pide más dados del número de los que puede haber, contando los suyos y todos los ocultos
- **THEN** duda

### Requirement: Nivel difícil del Farkle
En el Farkle no hay nada oculto salvo los dados que aún no se han tirado. Su IA difícil MUST probar las opciones razonables de cada tirada (qué dados aparta y si sigue o se planta) simulando el resto del turno con dados al azar sacados de su propio azar, y MUST quedarse con la que más puntos le da de media. MUST ganar claramente más partidas a la normal de las que pierde.

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 200 partidas de Farkle a 2 contra la normal
- **THEN** gana más de las que pierde

#### Scenario: Se planta si gana la partida
- **WHEN** con los puntos del turno la difícil llega a la meta
- **THEN** se planta

### Requirement: Nivel difícil del Cerdo
En el Cerdo no hay nada oculto salvo los dados que aún no se han tirado. Su IA difícil MUST seguir la estrategia «mantener el ritmo y cerrar la carrera»: MUST plantarse si llega a la meta; MUST seguir tirando hasta la meta si algún rival está cerca de ella; y si no, MUST plantarse con un umbral que sube cuanto más por detrás va del mejor rival. En la última ronda MUST jugar como la básica. MUST ganar más partidas a la normal de las que pierde.

#### Scenario: La difícil gana a la normal
- **WHEN** la IA difícil juega 1.000 partidas de Cerdo a 2 contra la normal, cambiando quién empieza
- **THEN** gana más de las que pierde

#### Scenario: Cierra la carrera
- **WHEN** a 100 un rival tiene 80 y la difícil, con 50, lleva 25 en el turno
- **THEN** sigue tirando

#### Scenario: Se planta si llega a la meta
- **WHEN** con los puntos del turno la difícil llega a la meta
- **THEN** se planta

### Requirement: Niveles del Plakoto
Los niveles del Plakoto MUST valorar las posiciones a las que llevan sus dados, sin conocer los futuros:
- **Normal:** la IA básica.
- **Difícil:** MUST simular sus mejores candidatas unas jugadas por delante desde las 36 tiradas del rival, con los mismos dados para todas, y elegir la que más puntos gana, en menos de 500 ms.
- **Fácil:** como la normal salvo en el 30 % de sus decisiones, que juega al azar.

La difícil MUST ganar claramente a la normal.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas sueltas contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la difícil
- **WHEN** la IA difícil decide desde cualquier posición de una partida, también con dobles
- **THEN** responde en menos de 500 ms

### Requirement: Niveles del Fevga
Los niveles del Fevga MUST valorar las posiciones a las que llevan sus dados, sin conocer los futuros:
- **Normal:** la IA básica.
- **Difícil:** MUST simular sus mejores candidatas unas jugadas por delante desde las 36 tiradas del rival, con los mismos dados para todas, y elegir la que más puntos gana, en menos de 500 ms.
- **Fácil:** como la normal salvo en el 30 % de sus decisiones, que juega al azar.

La difícil MUST ganar claramente a la normal.

#### Scenario: Difícil contra normal
- **WHEN** la IA difícil juega 200 partidas sueltas contra la normal, alternando quién es cada asiento
- **THEN** gana más partidas de las que pierde

#### Scenario: Tiempo de la difícil
- **WHEN** la IA difícil decide desde cualquier posición de una partida, también con dobles
- **THEN** responde en menos de 500 ms
