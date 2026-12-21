# Ficha de Google Play

Textos de la ficha de la tienda en los tres idiomas de la app. Se copian en Play Console, en
_Presencia en Google Play → Ficha de la tienda principal_ (es-ES) y en sus traducciones (en-US y
pt-BR). Los pasos están en [publicar-android.md](publicar-android.md#fichas-en-otros-idiomas).

Límites de Google Play: el nombre, 30 caracteres; la descripción breve, 80; la completa, 4000.

Las capturas y el gráfico de funciones se generan con
`CAPTURAS_TIENDA=<carpeta> npx playwright test e2e/capturas-tienda.spec.ts`, desde
`packages/client`. Quedan en `<carpeta>/es`, `<carpeta>/en` y `<carpeta>/pt`.

Si cambia el número de juegos, hay que actualizarlo en las tres descripciones.

## Español (es-ES)

**Nombre:** Juegos de Cartas: Brisca y más

**Descripción breve:** Brisca, Tute, Escoba, Mus, Chinchón, solitarios y más: 101 juegos de naipes.

**Descripción completa:**

> 101 juegos de naipes, el 4 en raya, el Dominó, el Matador, el Tren mexicano, la Garrafina, la Generala, el Póquer de dados, el Dudo, el Farkle, el Cerdo, el Reversi, el Molino, las Damas, el Backgammon, el Plakoto, el Fevga y el Ajedrez en una sola app, con la baraja española y la francesa:
> juega contra la IA sin conexión o con tus amigos en red.
>
> **Juegos de bazas:** Brisca, Tute, Guiñote, Mus, Butifarra, Bridge, Picas, Corazones, Euchre,
> Whist y muchos más.
> **De combinaciones:** Chinchón, Continental, Canasta, Escalera a Cuarenta, Gin Rummy, Pinacle, Remigio…
> **De captura:** Escoba, Scopa, Casino, Cuarenta, Pishti…
> **Solitarios:** Klondike, FreeCell, Spider, Pirámide, Golf y otros, con pistas.
> **Y además:** Ocho loco, Tamalou, Eleusis, Giley, Tomate, Culo, Durak, Blackjack, póker, póker chino, Omaha y Texas Hold'em, siempre sin dinero.
> **De mesa:** el Ajedrez con reloj, las Damas, el Backgammon con su cubo de doblar, el Plakoto y el Fevga griegos, el 4 en raya, el Reversi, el Molino, el Dominó, en parejas o cada uno por su cuenta, y, con dados, la Generala y el Póquer de dados.
>
> **Qué incluye:**
>
> - Tres niveles de IA, que juega con lo mismo que ves tú, sin trampas.
> - Modo asistido, que te explica la jugada recomendada mientras aprendes.
> - Una guía con las reglas y ejemplos de cada juego.
> - Partidas en red con un código de sala: los asientos libres los ocupa la IA.
> - Variantes regionales en las opciones de cada juego.
> - Estadísticas y rachas por juego, y la partida se guarda sola.
> - En español, inglés y portugués.
>
> Sin cuentas ni registros. La app muestra anuncios entre partidas, que puedes quitar con una
> compra única.

## Inglés (en-US)

**Nombre:** Card Games: Solitaire & More

**Descripción breve:** Solitaire, Hearts, Spades, Rummy and more: 101 card games, offline or online.

**Descripción completa:**

> 101 card games, Four in a Row, Dominoes, Matador, Mexican Train, Garrafina, Generala, Poker dice, Dudo, Farkle, Pig, Reversi, Nine Men’s Morris, Draughts, Backgammon, Plakoto, Fevga and Chess in one app, with French and Spanish decks: play against
> the AI offline or with your friends online.
>
> **Trick-taking games:** Hearts, Spades, Euchre, Bridge, Whist, Oh Hell, Brisca, Tute
> and many more.
> **Rummy and melds:** Continental, Gin Rummy, Canasta, Rummy 500, Hand and Foot, Pinacle, Conquian…
> **Capture games:** Casino, Scopa, Escoba, Pishti…
> **Solitaire:** Klondike, FreeCell, Spider, Pyramid, Golf, TriPeaks and more, with hints.
> **And also:** Crazy Eights, Tamalou, Eleusis, Giley, Tomate, Go Fish, President, Durak, Blackjack, five-card draw, Chinese poker, Omaha and Texas
> Hold'em, always without real money.
> **Board games:** Chess with a clock, Draughts, Backgammon with its doubling cube, Greek Plakoto and Fevga, Four in a Row, Reversi, Nine Men’s Morris, Dominoes in pairs or each for themselves, and, with dice, Generala and Poker dice.
>
> **What's included:**
>
> - Three AI levels. The AI plays with the same information you have, no cheating.
> - Assisted mode, which explains the recommended move while you learn.
> - A guide with the rules and examples for every game.
> - Online games with a room code: the AI fills any empty seats.
> - Regional variants in each game's options.
> - Statistics and streaks for each game, and your game saves automatically.
> - In English, Spanish and Portuguese.
>
> No accounts, no sign-up. The app shows ads between games, which you can remove with a one-time
> purchase.

## Portugués de Brasil (pt-BR)

**Nombre:** Jogos de Cartas: Truco e mais

**Descripción breve:** Truco, Canastra, Paciência, Copas e mais: 101 jogos de cartas offline e online.

**Descripción completa:**

> 101 jogos de cartas, o Quatro em Linha, o Dominó, o Matador, o Trem mexicano, a Garrafina, a General, o Pôquer de dados, o Dudo, o Farkle, o Porco, o Reversi, a Trilha, as Damas, o Gamão, o Plakoto, o Fevga e o Xadrez em um só app, com baralho francês e espanhol:
> jogue contra a IA sem internet ou com seus amigos online.
>
> **Jogos de vazas:** Truco, Copas, Spades, Sueca, Brisca, Tute, Bridge, Whist e muitos mais.
> **Jogos de combinações:** Canastra, Continental, Gin Rummy, Pinacle, Conquian…
> **Jogos de captura:** Escova, Scopa, Cassino, Pishti, Vai Pescar…
> **Paciências:** Klondike, FreeCell, Spider, Pirâmide, Golf e outras, com dicas.
> **E também:** Oito Maluco, Tamalou, Eleusis, Giley, Tomate, Presidente, Durak, Blackjack, pôquer, pôquer chinês, Omaha e Texas Hold'em, sempre sem
> dinheiro.
> **De tabuleiro:** o Xadrez com relógio, as Damas, o Gamão com o seu cubo de dobrar, o Plakoto e o Fevga gregos, o Quatro em Linha, o Reversi, a Trilha, o Dominó em duplas ou cada um por si, e, com dados, a General e o Pôquer de dados.
>
> **O que inclui:**
>
> - Três níveis de IA, que joga com as mesmas informações que você, sem trapaça.
> - Modo assistido, que explica a jogada recomendada enquanto você aprende.
> - Um guia com as regras e exemplos de cada jogo.
> - Partidas online com um código de sala: a IA ocupa os lugares vazios.
> - Variantes regionais nas opções de cada jogo.
> - Estatísticas e sequências de vitórias por jogo, e a partida é salva sozinha.
> - Em português, inglês e espanhol.
>
> Sem contas nem cadastro. O app mostra anúncios entre as partidas, que você pode remover com uma
> compra única.
