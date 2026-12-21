/** English guide, part 11: Manilla, Forty-Three, Tute Win-Lose, Burro de Bazas, Spider, Mus, Pocha, Pinacle and online play. */
export const PARTE11 = {
  manilla: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 48-card Spanish deck (with eights and nines), 4 players in two partnerships: your partner sits opposite. Each receives 12 cards and the whole deck is dealt.',
        'The first side to reach 40 points (or 20, if you change it in the options) wins the game.',
      ],
    },
    {
      titulo: 'Trumps: the pinte',
      texto: [
        'The dealer deals the cards four at a time and turns up the last one, their own: it is the pinte, and its suit is trumps for the hand.',
        'The pinte stays in the dealer’s hand, in view of everyone, until it is played.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'From strongest to weakest: the 9 (the manilla), the Ace, the King, the Knight, the Jack, and then the 8, 7, 6, 5, 4, 3 and 2.',
        'The manilla is worth 5 points, the Ace 4, the King 3, the Knight 2 and the Jack 1; the rest are worth nothing. Besides, each trick is worth 1 point: in total, each hand gives out 72 points.',
      ],
      ejemplo: 'valoresManilla',
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'The player after the dealer leads. The highest trump wins the trick or, if there are no trumps, the strongest card of the suit led. Whoever wins it leads the next.',
        'If an opponent is winning the trick, you must follow suit and beat their card if you can; if you don’t have the suit, trump, and beat the highest trump if you can. If you can’t beat it, you can play any card you like.',
        'If your partner is winning the trick, you only have to follow suit: you don’t need to beat them or trump. The table only lets you play the cards allowed.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Scoring',
      texto: [
        'After the 12 tricks, each side counts its card and trick points and scores whatever is above 36. At 36 to 36 nobody scores anything for the cards.',
        'Besides, the dealer’s side scores what the pinte is worth: 5 if it is the manilla, 4 if it is the Ace, and so on.',
      ],
      ejemplo: 'puntuacion',
    },
    {
      titulo: 'When the pinte would win the game',
      texto: [
        'If with the pinte the dealer’s side would reach the game target, it only scores it if it has made at least 36 in the hand. If not, it doesn’t score it and the game goes on.',
      ],
    },
    {
      titulo: 'How to play a card',
      texto: [
        'Drag the card to the table, or tap it and tap the table. A double tap also plays it.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play as in partnership Tute, except when the trick is already your partner’s: then you don’t have to beat it, and it is the moment to load it with points, like the Ace or the King.',
        'Lead the manilla of a suit that is not trumps: it is a sure winner. And keep track of the manillas and Aces that have been played.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is played above all in Catalonia, the Valencian Community and southern France. Spanish authors say it comes from France, and the French that it comes from Spain; given how widespread it is in Spain, the latter seems more likely. Butifarra came from it, in which trumps are no longer set by the turned-up card but chosen by the dealer. The name comes from the “manilla”, the 9, the strongest card of each suit.',
      ],
    },
  ],

  cuarentaYTres: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 3, each on their own, with the 40-card Spanish deck. 13 cards are dealt to each, one at a time, and the one left over, the turn-up, stays face up on the table: its suit is trumps.',
        'The cards of a hand add up, with the last trick, to 129 points, and a third of that is 43: hence the name. At the end of each hand, each player collects whatever they score above 43 points and pays what they are short. The game lasts 6 hands (or 3, if you change it in the options) and whoever ends with the highest balance wins.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'As in Tute: from strongest to weakest, the Ace, the Three, the King, the Knight, the Jack, and then the 7, 6, 5, 4 and 2.',
        'The Ace is worth 11 points, the Three 10, the King 4, the Knight 3 and the Jack 2; the rest are worth nothing. Whoever wins the last trick scores 9 more, the 9 for the last trick, instead of Tute’s 10. There are no declarations.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'The player after the dealer leads, and whoever wins a trick leads the next. The highest trump wins or, if there are no trumps, the strongest card of the suit led.',
        'As in partnership Tute, you must follow suit and beat the winning card if you can. Without the suit, you must trump and beat the highest trump if you can; if you can’t beat it, you can play any card you like. The table only lets you play the cards allowed.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Exchanging the turn-up',
      texto: [
        'Once per hand, whoever holds the 7 of trumps can exchange it for the turn-up if it is higher than the 7; if the turn-up is the 7 or lower, it is exchanged for the 2. You don’t need to have won a trick: you can do it on any of your turns, before playing your card, with the button that appears next to your hand.',
        'The card you hand over stays on the table and is not played. If nobody exchanges the turn-up, its points belong to nobody.',
      ],
      ejemplo: 'cambio',
    },
    {
      titulo: 'Settling each hand',
      texto: [
        'Each player adds up the points in their tricks and, whoever won the last one, the 9 for the last trick. What you score above 43 is added to your balance, or what you are short is subtracted.',
      ],
      ejemplo: 'liquidacion',
    },
    {
      titulo: 'How to play a card',
      texto: [
        'Drag the card to the table, or tap it and tap the table. A double tap also plays it.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Without declarations, there is nothing to save: play your Aces at the right moment, because they almost always help scrape points off the others.',
        'If you have a long trump suit, draw trumps as soon as possible to take them from the others so they can’t trump your good cards.',
        'With 13 cards each it is rare for someone to be void in a suit: if you play last and can take the trick with points, take it. And if you have a Three without its Ace, try to save it by first playing a high card of the same suit, better the King than the Knight.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Núñez Elvira presents it as a “variation on a theme”, that of Tute, as in some musical compositions. It is played with Tute’s cards and obligations, but without declarations, and its name comes from the arithmetic: 129 points per hand among three players makes 43 each. Traditionally it was played for money, collecting and paying for each point, and the game lasted as long as the players agreed.',
      ],
    },
  ],

  tuteGanaPierde: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 3, each on their own, with the 40-card Spanish deck without the twos: 36 cards, 12 each.',
        'At the end of each hand you must have scored more points than anyone or fewer than anyone. Whoever ends up in the middle takes a penalty. The game ends when someone reaches 6 penalties (or 3, if you change it in the options), and those with fewest win.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'As in Tute: from strongest to weakest, the Ace, the Three, the King, the Knight, the Jack, and then the 7, 6, 5 and 4.',
        'The Ace is worth 11 points, the Three 10, the King 4, the Knight 3 and the Jack 2; the rest are worth nothing. Whoever wins the last trick scores 10 more, the 10 for the last trick: 130 points per hand.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'The player after the dealer leads, and whoever wins a trick leads the next. The highest trump wins or, if there are no trumps, the strongest card of the suit led.',
        'You must follow suit and beat the winning card if you can. Without the suit, if there are already trumps, you must trump and beat the highest trump if you can; if you can’t beat it, you can play any card you like. While there are no trumps, without the suit you play anything. The table only lets you play the cards allowed.',
      ],
    },
    {
      titulo: 'Trumps and declarations',
      texto: [
        'The hand starts without trumps. When the King and the Knight of the same suit fall in a trick, whoever wins it is forced to declare forty: they score 40 points, and that suit is trumps from the next trick.',
        'After that, every time the King and the Knight of another suit fall together, whoever wins the trick declares twenty: 20 more points. The hand may end without trumps ever appearing.',
      ],
      ejemplo: 'cuarenta',
    },
    {
      titulo: 'Who takes the penalty',
      texto: [
        'If all three have different points, the one in the middle. If two tie, those who don’t have the minimum: the third if they have more than them, or both if the third has fewer.',
      ],
      ejemplo: 'penalizacion',
    },
    {
      titulo: 'Variant: Tute cabrón',
      texto: [
        'With the Tute cabrón option you play with 3 or 4. With 4 you use the 40-card deck, twos included, and each player gets 10. Tricks, trumps and declarations work as usual; with 4, if two pairs fall in one trick, whoever wins it declares both.',
        'At the end of the hand, whoever took no tricks takes the penalty. If everyone took some, whoever goes over 100 points. If nobody goes over 100, those who have neither the highest nor the lowest score on their own: with 4, usually two.',
        'When someone reaches the penalty limit, the game goes on while there is a tie among those with the fewest.',
      ],
      ejemplo: 'cabron',
    },
    {
      titulo: 'How to play a card',
      texto: [
        'Drag the card to the table, or tap it and tap the table. A double tap also plays it.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'With your cards in hand, decide whether you will try to score more than anyone or less, and change your mind if the others make it easy for you.',
        'If you go for less, never lead a King: someone will throw the Knight so that you declare. And load your Aces and Threes onto the tricks others take.',
        'Watch who wants to lose: if someone keeps loading Aces and Threes, force them to take a trick as soon as you can.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a variant of Tute, the most popular trick-taking game with declarations in Spain, in which you win the opposite way to normal. Núñez Elvira describes it, considering it one of the few pastimes in which, because of its speed and shifting plans, people play laughing. Its idea, winning by doing the opposite, is the same as in other “win-lose” games.',
      ],
    },
  ],

  burroBazas: [
    {
      titulo: 'The goal',
      texto: [
        'A trick game without trumps for 3 to 6 players, with the 48-card Spanish deck (with eights and nines). You must run out of cards: the last one left with any is the donkey and takes a penalty.',
        'The game ends when someone reaches 3 penalties (or 5, if you choose that in the options), and those with fewest win.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        'Each receives 4 cards and the rest stays face down in the stock. The player after the dealer leads, and each hand the next player deals.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'Whoever leads plays any card they like. The others must follow suit, but they don’t need to play a higher card. The highest card of the suit led wins, from King down to Ace: here the Ace is the lowest. Whoever wins leads the next.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Without the suit',
      texto: [
        'If you don’t have the suit, you draw from the stock until you get a card of that suit and play it; the other cards you draw stay in your hand. When the stock runs out, whoever doesn’t have the suit passes without playing a card.',
      ],
      ejemplo: 'robar',
    },
    {
      titulo: 'The donkey',
      texto: [
        'Whoever runs out of cards stops playing, and the others carry on until only one has cards left: that player is the donkey. If the last players run out of cards in the same trick, there is no donkey.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep track of the cards played to know which of yours are now the highest in their suit. When you lead, play them: you win the trick and lead again.',
        'When leading, choose a suit the others have few cards in: whoever is void will have to draw. And try not to run out of a suit that still has cards out, or you will be the one drawing.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Several different games are played under the name Burro in Spain and Latin America. This one, with tricks and no trumps, is played in several Spanish regions, although its origin is unclear. It resembles games from other countries in which you also get rid of your cards by following suit, such as the English “Getaway” or the Indian “Bhabhi”, and as in those the loser is “the donkey”.',
      ],
    },
  ],

  spider: [
    {
      titulo: 'The goal',
      texto: [
        'It is a solitaire with two French decks: 104 cards. You win when you form 8 sequences from King to Ace, each of a single suit: once complete, they leave the table by themselves.',
        'With 1 suit all the cards are spades and it is quite manageable; with 2 or 4 suits it is much harder.',
      ],
    },
    {
      titulo: 'The columns',
      texto: [
        'There are 10 columns with cards face down and only the last one face up. You can put a card on another exactly one rank higher, whatever its suit: a 7 on any 8. Any card can go in an empty column.',
        'When a face-down card is left at the end of its column, it turns over by itself.',
      ],
      ejemplo: 'escaleraSpider',
    },
    {
      titulo: 'Moving sequences',
      texto: [
        'Several cards can be moved together only if they form a descending sequence of the same suit, such as 9, 8 and 7 of spades. If suits are mixed, only the end part of a single suit moves.',
      ],
    },
    {
      titulo: 'The stock',
      texto: [
        'At the top is the stock with the remaining cards. Tapping it deals one card face up to the end of each column (there are 5 deals). You can’t deal if any column is empty, unless you allow it in the options.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Drag a card (or a sequence) to its destination, or tap it and tap the destination: the places where it can go light up. With a double tap it goes to the best possible place.',
        'You can undo as many moves as you like, including the deals.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Try to empty a column: it is the best place to reorganise.',
        'Before dealing, place everything you can: the deal will cover your sequences.',
        'When you can choose, put cards on others of their own suit.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the best-known two-deck solitaires, and it already appears in solitaire books from the early 20th century. The name is thought to come from the eight complete sequences you have to form, like the eight legs of a spider. It became very popular when it arrived in Windows in 1998.',
      ],
    },
  ],

  mus: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, four players in two partnerships: your partner sits opposite. Each receives 4 cards.',
        'The partnerships win stones by betting in four rounds. The first to reach 40 stones wins the game, and the match is best of 3 games (it can be changed in the options).',
      ],
    },
    {
      titulo: 'The lead and the mus',
      texto: [
        'The “lead” (mano) is the player after the dealer: they always speak first and win all ties.',
        'Before betting, each says “mus” if they want to exchange cards or “cut” if not. If all four say mus, each discards 1 to 4 cards and receives as many, and the question is asked again. As soon as someone cuts, the rounds begin.',
      ],
    },
    {
      titulo: 'The eight Kings',
      texto: [
        'It is usually played with eight Kings: threes count as Kings and twos as Aces. From highest to lowest: King, Knight, Jack, 7, 6, 5, 4 and Ace.',
      ],
      ejemplo: 'ochoReyes',
    },
    {
      titulo: 'The four rounds',
      texto: [
        'Big (Grande): whoever has the highest cards wins (the highest is compared, then the next…). Small (Chica): whoever has the lowest wins.',
        'Pairs (Pares): a pair (two equal), medias (three equal) or duples (two pairs or four equal). Duples beat medias and medias beat a pair.',
        'Game (Juego): the cards are added up (court cards 10, Ace 1, the rest their number). There is game with 31 or more, and the best is 31, then 32, 40, 37, 36, 35, 34 and 33. If nobody has game, Point (Punto) is played: the highest total wins.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'The bets',
      texto: [
        'In each round, in turn starting with the lead, you can pass, bet 2 or 5 stones or go all in with an órdago. Faced with a bet, the next opponent answers first and, if they refuse, their partner: they can accept, refuse, raise or go all in.',
        'If accepted, the side with the best hand collects at the end. If refused, the betting side collects what had already been accepted, or 1 stone. An accepted órdago is settled on the spot: whoever wins that round wins the whole game.',
        'In Pairs and Game only those who have the hand bet; when those rounds come, it is shown who has it.',
      ],
    },
    {
      titulo: 'The count',
      texto: [
        'At the end the cards are shown and the rounds are counted in order. Big and Small passed are worth 1 stone. In Pairs, the winning side also collects 1 for a pair, 2 for medias and 3 for duples for each player; in Game, 3 for 31 and 2 for any other game; Point is worth 1.',
        'As soon as a side reaches 40 it wins the game, even if rounds remain to be counted.',
      ],
    },
    {
      titulo: 'Mus with 2 or 3',
      texto: [
        'In the options you can play with 2 or 3 players, each on their own. The cards, the mus, the rounds and the count are the same, but the stones and the games belong to each player, and in Pairs and Game each one collects only for their own hand.',
        'With 3, the other two answer a bet in turn. Whoever refuses drops out of the round: they no longer speak in it or collect its bet, even with the best hand. If nobody accepts, the bettor collects what had been accepted before, or 1 stone; if someone accepts, the bet goes to the best of those still in. An accepted órdago is decided between whoever made it and those who accepted it.',
      ],
      ejemplo: 'tresJugadores',
    },
    {
      titulo: 'At the table',
      texto: [
        'Press “Mus” or “Cut”. To discard, tap the cards you want to exchange and press “Discard”. In the rounds, the buttons show only what you can say. In the centre you’ll see how each round is going and next to each player the last thing they said.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Being the lead is a big advantage: with equal hands, you win.',
        'Don’t accept big bets with middling hands: every stone counts.',
        'A bluffed órdago only works if the opponent doesn’t have a good hand.',
        'Cut the mus when your hand is already good for some round (duples, medias or 31): that way the opponents can’t improve with the discard.',
        'Watch how many cards each opponent asks for: whoever asks for four had nothing to keep; whoever asks for one is usually already well placed in pairs or game.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the most famous betting card game in Spain, probably born in the Basque Country around the 18th century. There are several explanations for its name (from the Basque “musu”, kiss, or from a French game), and none is certain. It is played in partnerships, with signals allowed, and there are championships all over the world.',
      ],
    },
  ],

  pocha: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, against the computer, with 3 or 4 players. Each plays on their own.',
        'In each hand you must guess how many tricks you will win, not one more or one fewer. At the end of the game whoever has most points wins.',
      ],
    },
    {
      titulo: 'The hands',
      texto: [
        'In the first hand 1 card is dealt to each player, in the second 2, and so on up to the maximum; then it goes back down to 1. In the short game the maximum is 5 (9 hands); in the full game the whole deck ends up being dealt.',
        'Each hand the next player deals.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'After the deal the next card of the stock is turned face up: its suit is trumps. If the whole deck is dealt, trumps are set by the dealer’s last card, which everyone can see.',
      ],
    },
    {
      titulo: 'The bids',
      texto: [
        'Before playing, each says how many tricks they will take, starting with the player after the dealer. You can bid from 0 up to the number of cards in hand.',
        'The dealer bids last and can’t choose the number that would make the bids add up to as many tricks as there are cards: that way someone always fails. This rule can be turned off in the options.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'The player after the dealer leads. You must follow the suit led and, if you can, win the trick. If you don’t have that suit, you must play a trump and beat the trump on the table if you can. If you have neither the suit nor trumps, you play any card.',
        'The highest trump wins or, if there is none, the strongest card of the suit led. From strongest to weakest: Ace, 3, King, Knight, Jack, 7, 6, 5, 4 and 2. Whoever wins leads the next.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'If you take exactly the tricks you bid, you score 10 points plus 5 for each trick bid. If you miss, you lose 5 points for each trick of difference, over or under.',
      ],
      ejemplo: 'puntosPocha',
    },
    {
      titulo: 'At the table',
      texto: [
        'To bid, press the button with the number of tricks. Next to each player you’ll see their bid, the tricks they have and their points.',
        'To play, drag the card to the table, or tap it and tap the table; a double tap also plays it. Only the cards you can play light up.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Aces and high trumps usually win a trick; the rest, hardly ever.',
        'Bidding 0 is also worth 10 points: with a weak hand, try not to win any.',
        'Once you have your tricks, get rid of high cards on tricks someone else is winning.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a Spanish game of tricks and bids that was played a lot in the 20th century, in homes and bars. It belongs to the family of the English Oh Hell, in which each player says how many tricks they will win before playing. The origin of its name is unclear.',
      ],
    },
  ],

  pinacle: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with two French decks and 4 jokers (108 cards), against the computer: with 2 players, or with 4 in partnerships (your partner sits opposite and both players’ points are added together).',
        'Hands are played until someone reaches 1500 points at the end of a hand. Whoever has most points wins.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'The 4 jokers and the 8 twos are wild cards: they stand for any card in a meld. A two never counts as a normal card.',
        'Values: joker 30, two 20, Ace 15, 8 to K 10, and 3 to 7 5.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'The turn',
      texto: [
        'Each receives 11 cards, and one is placed face up to start the pile.',
        'On your turn, you first draw: the top card of the stock, or the whole pile. You can only take the pile if you can meld its top card that same turn, and the first thing you meld must include it.',
        'Then you can lay down melds, add cards to yours (or your partner’s) and exchange wild cards. The turn ends when you discard a card onto the pile.',
      ],
    },
    {
      titulo: 'The melds',
      texto: [
        'Set: 3 or more cards of the same rank, from 3 to Ace, of any suit (up to 11).',
        'Run: 3 or more consecutive cards of the same suit, from 3 to Ace. The Ace only goes high.',
        'Each meld has at least 2 normal cards. In a run, each wild card takes a specific place.',
        'If you hold the card that a wild card stands for in one of your melds, you can exchange it: in a run the card takes its place and the wild card moves to an end; in a set the card is added. Each exchange earns a bonus.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'End of the hand and points',
      texto: [
        'The hand ends when someone runs out of cards (goes out) or the stock runs out.',
        'Each side adds the value of its melds and subtracts what is left in hand. Going out gives 20; if you go out without laying down wild cards, what you laid down that turn is worth double; and if you go out laying everything down at once, without having laid down before, everything of your side is worth double (quadruple without wild cards).',
        'Some melds have a bonus: the Pinacle (11 equal cards) is worth 3000 laid down at once and 1500 bit by bit; the complete run from 3 to Ace, 1000 natural, 800 or 750 with one or two wild cards of its suit and 550 mixed; and 8, 7 or 6 equal Aces or court cards without wild cards also have a bonus.',
      ],
    },
    {
      titulo: 'The barbelé',
      texto: [
        'If your side starts the hand with 750 points or more, it is in barbelé: your side’s first meld in the hand must add up to at least 70. If you don’t reach it when discarding, the cards go back to your hand and your side loses 50 points.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap the stock or the pile to draw. Tap cards in your hand to choose them and press “Meld” to form a new meld, or tap one of your melds to add them. To exchange a wild card, choose the card and tap the wild card.',
        'To discard, choose a single card and press “Discard”. You can sort your hand by suit or by rank and see the whole pile.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'A big pile usually pays off: what you lay down counts for you and what is left in your hand counts against you.',
        'Don’t discard cards your opponent can add to their melds.',
        'Holding back your melds to go out all at once can double the hand, but if your opponent goes out first, everything in your hand counts against you.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It comes from French Bezique and reached the United States with German and Swiss immigrants in the 19th century, where it was called “Pinochle”. It is played with a double deck that only has 9 to Ace.',
      ],
    },
  ],

  red: [
    {
      titulo: 'The goal',
      texto: [
        'Play with your friends, each from their own phone or computer, any of the games with AI. Any seats nobody takes are played by the computer.',
      ],
    },
    {
      titulo: 'The server',
      texto: [
        'The published version connects by itself to the online room server: there is nothing to set up.',
        'If you prefer to play on your local network, start a server on a computer with “pnpm servidor” and type its address on the online screen, for example ws://192.168.1.20:8787. This only works from the browser, not from the app.',
      ],
    },
    {
      titulo: 'Creating and joining',
      texto: [
        'Whoever creates the room chooses the game, the options and the AI level, and receives a 5-letter code. The others choose “Join” and type that code and their name.',
        'The quickest way: in the options of any game with AI, type your online name and press “Start online”. The room is created with those options. You can also go to “Play online”, press “Create room” and choose the game by family or with the search box.',
        'To invite, press “Invite” in the waiting room and send the link by WhatsApp or however you like. Whoever opens it goes straight into the room (if it is their first time playing online, they just have to type their name). If they have the app installed, the link opens it.',
        'In the waiting room everyone can move to a free seat. When everyone is there, the host presses “Start”.',
      ],
    },
    {
      titulo: 'Assisted mode online',
      texto: [
        'Whoever creates the room decides whether assisted mode is allowed, and the waiting room tells everyone before starting. If it is allowed, each player turns it on or off from the table: it suggests moves, comments on theirs and gives tips, without the others seeing.',
        'Online it doesn’t explain why the opponents play as they do: that would require seeing their cards.',
      ],
    },
    {
      titulo: 'If the connection drops',
      texto: [
        'If someone reloads the page or loses the connection, they go back to their seat automatically. If it takes more than 10 seconds, the AI plays for them until they return.',
        'At the end, the host can ask for a rematch with the same seats.',
      ],
    },
  ],
  cuatroEnRaya: [
    {
      titulo: 'The goal',
      texto: [
        'Two players, each with discs of one colour, play on an upright board of 7 columns and 6 rows. Whoever gets four of their discs in a row, horizontally, vertically or diagonally, wins the round.',
      ],
    },
    {
      titulo: 'Dropping a disc',
      texto: [
        'In turn, each player drops a disc into a column that has room. The disc falls to the lowest free space in that column: it can’t be left in mid-air. A full column takes no more discs.',
      ],
    },
    {
      titulo: 'Four in a row',
      texto: [
        'As soon as someone lines up four of their discs, they win the round. The line can be horizontal, vertical or diagonal, in either direction.',
      ],
      ejemplo: 'linea',
    },
    {
      titulo: 'Draws and rounds',
      texto: [
        'If the board fills up without anyone making a line, the round is a draw and counts for nobody.',
        'Before starting you choose how many rounds you need to win: one, three or five. Each round is started by whoever didn’t start the previous one. In games to 3 or 5 rounds you can finish early, with the score of the rounds played.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'When it’s your turn, the spaces of the columns with room light up: tap any of them and your disc falls into place. With the keyboard, move with the arrow keys and drop with Enter. When a round ends, the winning line is highlighted; press “Next round” to carry on.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play in the centre: the middle column is part of more lines than any other.',
        'Before dropping, check whether your opponent has three in a row with the fourth space ready, and block it. Watch the space left free above yours too: sometimes it hands your opponent exactly the one they need.',
        'The best move creates two threats at once: your opponent can only block one.',
      ],
      ejemplo: 'bloquear',
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Games of lining up pieces are very old, and the one where you drop them into an upright board so they fall by their own weight became popular in the 1970s. In 1988 computers proved that the first player always wins by playing the first disc in the centre and playing perfectly. The AI in this app doesn’t play perfectly: it looks several moves ahead, more on the hard level.',
      ],
    },
  ],
  domino: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 28 tiles of a double-six set: each has two numbers from 0 to 6, and its points are their sum. The usual game is 4 players in pairs, partners facing each other; you can also play with 2 to 4, each for themselves. The first side to reach 100 points wins.',
      ],
    },
    {
      titulo: 'Dealing and leading',
      texto: [
        'Each player gets 7 tiles. With fewer than 4 players there are tiles left over: they form the boneyard, face down.',
        'In the first hand, whoever has the highest double (with 4 players, the double six) leads with it. In the following hands, whoever won the previous hand leads with any tile.',
      ],
    },
    {
      titulo: 'Playing, drawing and passing',
      texto: [
        'In turn, each player plays a tile that matches one of the two ends of the line: the touching numbers must be the same. Doubles are placed crosswise.',
        'If you have no tile that matches, you draw from the boneyard until you can; if the boneyard is empty you pass, and everyone knows you don’t have those numbers.',
      ],
    },
    {
      titulo: 'Going out and blocked games',
      texto: [
        'The hand ends when someone plays their last tile (they go out): their side scores the points of the tiles left in the opponents’ hands.',
        'If nobody can play and the boneyard is empty, the game is blocked: the side with fewer points in hand wins and scores the opponents’ points. If they tie, nobody scores.',
      ],
      ejemplos: ['puntos', 'cierre'],
    },
    {
      titulo: 'The options',
      texto: [
        'With double nine, Cuban dominoes, you play with 55 tiles, from double blank to double nine, and with 2 to 6 players: 10 tiles each (9 with 6 players) and the rest go to the boneyard. With 4 you can play in partnerships; with 5 or 6, everyone plays for themselves.',
        'If no tile matches, depending on the option you draw until you can play (the usual way), draw just one (if it matches you play it; if not, you pass and keep it) or pass without drawing. Without drawing, the boneyard stays aside, and the hand is blocked as soon as nobody can play.',
        'With capicúa, if you go out with a tile that matches both ends of the line, and those ends are different, the hand scores double: for example, with the ends on 3 and 5, going out with the 3-5.',
      ],
    },
    {
      titulo: 'The scoring systems',
      texto: [
        'Besides the classic one, there are three scoring systems where you also score during the hand, depending on how the ends look after each tile. Each end counts its number, or double if it is a double; the first tile counts whole. A play that scores shows «+N» and scores at once.',
        'All Fives (or Muggins): if the ends add up to a multiple of 5, your side scores that total. For example, with the double 4 on one end and a 2 on the other, 10 points. At the end, you score what the opponents have left rounded to 5 (or, when blocked, the difference). With double six, 5 tiles each with 3 or 4 players. You play to 100, 150 or 200.',
        'Fives and Threes: one point for each 3 and one for each 5 that go into the total: 15 is worth 8, 10 is worth 2 and 9 is worth 3. At the end, one point for every 5 of the rounded count. You play to 31, 61 or 121.',
        'Bergen: leaving both ends on the same number is worth 2, or 3 if one of them is a double, and leading with a double is worth 2. Winning the hand is worth 1; when blocked, whoever has fewer doubles wins and, if tied, fewer points. Each player gets 6 tiles, draws one at a time, and the first hand starts with the lowest double. You play to 10, 15 or 21.',
        'In all of them, the game is decided when the hand ends: even if someone passes the target in the middle of the hand, the hand is played to the end. Capicúa is only for the classic one.',
      ],
    },
    {
      titulo: 'Win-lose',
      texto: [
        'With the Win-lose scoring, the goal is turned around: whoever is left with the most points in hand wins the hand and scores everyone else’s. Going out doesn’t win: whoever plays their last tile is left with 0. If the highest are tied, nobody scores.',
        'It is played with double six, with 3 or 4 players, each on their own, with 7 tiles each. In the next hand, the winner of the previous one leads. You play to 50, 100 or 200.',
      ],
      ejemplos: ['ganaPierde'],
    },
    {
      titulo: 'At the table',
      texto: [
        'On your turn, your tiles that match are highlighted: tap one to play it. If it matches both ends, choose which one to play it next to. If you have none, press “Draw” or “Pass”. The line bends into rows when it doesn’t fit.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid of doubles and heavy tiles early: they cost the most if you are left holding them.',
        'Keep a variety of numbers so you can always answer. Watch what each player passes on: if the opponent on your right passed on a 4, give them a 4; and don’t block the numbers your partner is missing.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Domino tiles come from China, where they were played with centuries ago, and the game reached Italy in the 18th century; from there it spread across Europe and, with emigrants, to the Americas. The name is often linked to the “domino”, a black hood with a white lining, after the colour of old tiles. Today it is the classic bar game in Spain, Cuba, Puerto Rico and Venezuela, almost always in pairs.',
      ],
    },
  ],
  matador: [
    {
      titulo: 'The goal',
      texto: [
        'It is dominoes by addition, with the 28 tiles of a double-six set and 2 to 4 players, each for themselves. Instead of matching equal numbers, the tile you play must add up to 7 with the end it touches. The first player to reach 100 points wins.',
      ],
    },
    {
      titulo: 'Dealing and leading',
      texto: [
        'With 2 players, each gets 7 tiles; with 3 or 4, 5. The tiles left over form the boneyard, face down.',
        'In the first hand, whoever has the highest double (with no doubles, the tile with most points) leads with it. In the following hands, whoever won the previous hand leads with any tile.',
      ],
    },
    {
      titulo: 'Playing: adding up to 7',
      texto: [
        'In turn, each player plays a tile next to one of the two ends of the line, with the touching number adding up to 7 with it: a 2 goes next to a 5, a 1 next to a 6 and a 4 next to a 3. A 0 on an end is a blank: no number adds up to 7 with it.',
      ],
      ejemplos: ['suma'],
    },
    {
      titulo: 'The matadors',
      texto: [
        'The matadors are the tiles that already add up to 7 (6-1, 5-2 and 4-3) and the double blank (0-0). They can be played on any end without adding up: they go crosswise, and whoever plays one chooses which of its two numbers is left open. They are the only tiles that cover a blank.',
      ],
    },
    {
      titulo: 'Drawing and passing',
      texto: [
        'While the boneyard has more than 2 tiles, on your turn you can draw instead of playing, even if you have a tile: you draw one and it is still your turn. The last 2 tiles of the boneyard are never drawn. If you can neither play nor draw, you pass.',
      ],
    },
    {
      titulo: 'Going out and blocked games',
      texto: [
        'The hand ends when someone plays their last tile (they go out): they score the points of the tiles left in everyone else’s hands.',
        'If nobody can play or draw, the game is blocked: whoever has the fewest points in hand wins and scores what each opponent has over them. If two tie for the fewest, nobody scores.',
      ],
      ejemplos: ['cierre'],
    },
    {
      titulo: 'The options',
      texto: [
        'With double nine you play with 55 tiles, 2 to 6 players and 7 tiles each. Tiles must add up to 10, and the matadors are the 0-0 and the tiles that add up to 10 (9-1, 8-2, 7-3, 6-4 and 5-5). You play to 200.',
        'The game can be played to 50, 100 or 200 points.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'On your turn, the tiles you can play are highlighted, and the matadors have a gold stripe. Tap one to play it; if it can be played in several ways, choose which end and, with a matador, which number to leave. “Draw” is shown while more than 2 tiles remain in the boneyard.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid of heavy tiles early and save the matadors for when you have nothing else.',
        'A blank on an end forces the next player to have a matador: if they have already passed on a blank, leave them another. Watch what each player passes on too: they don’t have the number that added up to 7.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Matador appears in 19th-century English books of games among the blocking domino games, and it is also called “All Sevens”. The name is usually explained by the tiles that “kill” any end. Nobody is quite sure where it was born, and today it is played mostly by domino enthusiasts.',
      ],
    },
  ],
  trenMexicano: [
    {
      titulo: 'The aim',
      texto: [
        'A dominoes game with the 91 tiles of a double-twelve set, for 2 to 8 players, each on their own. Each player grows their own train from the station in the centre, and there is also a shared train, the Mexican train. You play 13 hands and whoever has the fewest points at the end wins.',
      ],
    },
    {
      titulo: 'The deal and the start',
      texto: [
        'The first hand is played with the double 12 in the centre as the station; the second with the double 11, and so on down to the double blank in the last one. That double is set aside and the rest are shuffled.',
        'With 2 to 4 players each gets 15 tiles; with 5 or 6, 12; and with 7 or 8, 10. The rest form the boneyard. Each hand is started by the player after the one who started the previous hand.',
      ],
    },
    {
      titulo: 'Playing on the trains',
      texto: [
        'On your turn you play a tile that matches the end of a train: your own train, the Mexican train or another player’s open train. An empty train starts from the station’s number.',
        'Your train is closed to the others until you pass: then it is left open and anyone can play on it. When you play on your train again, it closes again. The Mexican train is always open.',
      ],
      ejemplos: ['donde'],
    },
    {
      titulo: 'Doubles',
      texto: [
        'When you play a double, you play again to cover it with a tile of that number on the same train. If you can’t, you draw; if you still can’t, you pass and your train is left open.',
        'While the double is uncovered, nobody can play on another train: the next player has to cover it, or draw and pass.',
      ],
      ejemplos: ['doble'],
    },
    {
      titulo: 'Drawing and passing',
      texto: [
        'If no tile matches any train, you draw one from the boneyard. If you can play now, you play; otherwise you pass and your train is left open. With the boneyard empty, you pass straight away.',
      ],
    },
    {
      titulo: 'The end of the hand',
      texto: [
        'The hand ends when someone plays their last tile, or when, with the boneyard empty, everyone passes in a row. Each player scores the points of the tiles left in their hand; whoever went out scores nothing.',
      ],
    },
    {
      titulo: 'The game',
      texto: [
        'After the last hand, the double blank one, whoever has the fewest points wins. In the options there is a short game of 7 hands, from double 12 to double 6.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'At the top is the station, and below it one row per train: yours, the Mexican train and your opponents’, with their last tiles and the end highlighted. Next to each player you see how many tiles they have and their points, and a green dot if their train is open.',
        'Tap a highlighted tile to play it; if it matches several trains, choose which. The train of a double still to be covered is highlighted in gold.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play on your own train whenever you can so you don’t have to open it, and keep the Mexican train and the open trains for when you have nothing else.',
        'Get rid of heavy tiles early, and the doubles you can cover: an uncovered double forces you to draw and leave your train open.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Mexican Train is a double-twelve dominoes game that became popular in the United States and Canada in the second half of the 20th century. Despite its name, it is not clear that it comes from Mexico, and its rules vary a lot from one home to another: the most common ones are used here.',
      ],
    },
  ],

  garrafina: [
    {
      titulo: 'The goal',
      texto: [
        'It is a cross-shaped dominoes game with the 28 tiles of the double six, for 3 or 4 players, each on their own. One arm per player comes out of the double in the centre, and each player grows their own. Whoever wins the hand scores the points of everyone else’s tiles, and the game is played to 50, 100 or 200 points.',
      ],
    },
    {
      titulo: 'The deal and the lead',
      texto: [
        'Each player gets 7 tiles. With 3 players, 7 are left over and form the stock: they are not drawn.',
        'In the first hand, whoever has the 6-6 leads (with 3, if it is in the stock, whoever has the highest double) and places it in the centre. In the following hands, the lead passes to the next player, who leads with any double they like; if they have none, it passes on again. After the lead, the player to the right of whoever led plays, and so on in order.',
      ],
    },
    {
      titulo: 'The arms',
      texto: [
        'Your arm comes out of the double in the centre: its first tile must have that number, and each tile matches the end of your arm.',
        'If you can play on your arm, you must. You can also play on the arm of your neighbour on the left (the player before you) if it is free, but that is optional: if that is your only play, you can still pass. You never play on the other arms.',
      ],
      ejemplos: ['donde'],
    },
    {
      titulo: 'Passing and free arms',
      texto: [
        'If you can’t play on your arm, you pass, and your arm is left free until the end of the hand: from then on the player to your right can also play on it. Even if you play on your arm again, it stays free.',
      ],
    },
    {
      titulo: 'The swap',
      texto: [
        'It is an option for 3 players only. Right after placing the double, the leader can swap the tiles they have left for the stock, or keep their own. If they don’t, each of the others can do it on their first turn, before playing, as long as nobody has swapped: there is only one swap per hand.',
        'Whoever swaps sees the stock, which is their old tiles. If they don’t win the hand, it counts double.',
      ],
    },
    {
      titulo: 'The end of the hand',
      texto: [
        'The hand ends when someone plays their last tile (domino), and they win it. It also ends when everyone passes in a row (the cross is blocked): whoever has the fewest points in hand wins, and if the lowest are tied, nobody does.',
        'The winner scores the points of the tiles the others have left; the stock doesn’t count.',
      ],
      ejemplos: ['cierre'],
    },
    {
      titulo: 'The game',
      texto: [
        'The game ends at the end of the hand in which someone reaches the target, and whoever has the most points wins.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'At the top is the double in the centre, and below it one row per arm: yours and your opponents’, with their last tiles and the end highlighted. A green dot marks the free arms.',
        'Tap a highlighted tile to play it; if it matches your arm and your neighbour’s, choose which. When you can, the “Pass” button appears and, with the swap, “Swap for the stock”.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Shed heavy tiles early and keep tiles that follow your arm: if you have to pass, your arm is left free for the player on your right.',
        'Your neighbour’s free arm is an extra way out: use it so you don’t have to pass, or to keep the tiles that follow your arm.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Garrafina is a Spanish dominoes variant in which the tiles form a cross around the lead double, as board-game manuals describe it. Its rules, especially the swap, which originally came with betting, vary from place to place: here they follow the Enciclopedia de los juegos de mesa.',
      ],
    },
  ],

  poquerDados: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with five poker dice, whose faces are 9, 10, J, Q, K and A, by 2 to 6 players, each on their own. Each round goes to whoever gets the best hand, and the first to win 2, 3 or 5 rounds wins the game.',
      ],
    },
    {
      titulo: 'The round and the rolls',
      texto: [
        'Each round is opened by one player, and then the others play in turn. The opener changes from one round to the next.',
        'On your turn you roll the five dice. Then you can stand or roll again: you keep the dice you want and roll the rest. You can also roll again a die you kept earlier.',
        'The opener has up to 3 rolls, and however many they use is the most the others get that round: if they stand after the first, everyone gets a single roll. When you reach your limit, you keep what you have.',
      ],
    },
    {
      titulo: 'The hands',
      texto: [
        'From lowest to highest: nothing, one pair, two pair, three of a kind, full house (three of a kind and a pair), straight (A-K-Q-J-10 or K-Q-J-10-9), four of a kind and five of a kind. A straight beats a full house.',
      ],
      ejemplos: ['jugadas'],
    },
    {
      titulo: 'Tiebreaks',
      texto: [
        'With the same hand, the higher figure wins: three Ks beat three Qs. If the figure is the same, the second figure decides (the lower pair in two pair, the pair in a full house) and then the loose dice, from highest to lowest.',
        'If at the end of the round two or more players have the best hand and are equal in everything, they play a tiebreak: each rolls the five dice once, and the best one wins. If they tie again, it is repeated.',
      ],
      ejemplos: ['desempate'],
    },
    {
      titulo: 'Aces wild',
      texto: [
        'It is an option. Each ace counts as whichever figure suits you best, or as an ace: with K, K, K, A and 9 you have four Ks. With wild aces any hand can be made, including a full house and a straight.',
      ],
    },
    {
      titulo: 'The game',
      texto: [
        'Whoever wins a round scores one round won. The first to reach the chosen number of rounds, 2, 3 or 5, wins the game.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap a die to keep it or release it; kept dice are raised. "Roll" rolls the rest and shows how many rolls you have left, and "Stand" keeps what you have. In the round list you see the hand of each player and who is leading. When the round ends, a summary shows every hand.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep your highest group and roll the rest: with two more rolls, three loose dice often improve a pair or three of a kind.',
        'If you are not opening, do not take risks: stand as soon as you beat the best hand on the table. If you open, standing early with a good hand leaves the others fewer rolls to catch you.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Poker dice, with the figures of the playing cards instead of pips, have been played since at least the nineteenth century, and in Spain they are the classic dice-cup game of bars. The rules vary from place to place, especially the order of the straight and the full house and what the ace is worth: here we follow those of the Enciclopedia de los juegos de mesa.',
      ],
    },
  ],

  farkle: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with six dice by 2 to 6 players, each for themselves. On your turn you roll the dice, set aside the ones that score and decide whether to keep rolling or bank. The first to reach 10,000 points (or 5,000 in the short game) wins.',
      ],
    },
    {
      titulo: 'The turn',
      texto: [
        'You start by rolling all six dice. From each roll you must set aside at least one scoring die, and you can set aside as many of the scoring ones as you like. Then you choose: roll the remaining dice to add more, or bank and score the turn’s points.',
        'If you set aside all six, you roll all six again and keep adding in the same turn.',
      ],
    },
    {
      titulo: 'Scoring',
      texto: [
        'Each 1 is worth 100 and each 5 is worth 50. Three of a kind from the same roll are worth 100 times their number (three 4s are 400), except three 1s, which are worth 1,000. A straight from 1 to 6 is worth 1,000. Other single dice don’t score and can’t be set aside.',
        'Only what comes up in the same roll counts: two 2s from one roll and one from the next are not three of a kind.',
      ],
      ejemplos: ['puntuacion'],
    },
    {
      titulo: 'The farkle',
      texto: [
        'If a roll has no scoring die, it is a farkle: you lose the turn’s points and the turn passes to the next player.',
        'Three farkles in a row also take 1,000 points off your score, which never goes below 0, and the count starts again. Banking resets it.',
      ],
      ejemplos: ['turno'],
    },
    {
      titulo: 'Getting on the board',
      texto: [
        'To score for the first time you need at least 500 points in one turn. Until then you can’t bank with less and you keep rolling. Once you’re on the board, you can bank with any amount.',
      ],
    },
    {
      titulo: 'Keeping the points',
      texto: [
        'This is an option: after a farkle, the next player can keep the lost points. If their first roll scores, they add them to their turn; if it is a farkle, those are lost too.',
      ],
    },
    {
      titulo: 'The end',
      texto: ['The game ends as soon as someone reaches the target when banking, and they win.'],
    },
    {
      titulo: 'At the table',
      texto: [
        'At the top are everyone’s scores, with who isn’t on the board yet and their farkles in a row. Tap the dice you want to set aside: below you can see what they’re worth. “Roll” sets aside your choice and rolls the rest, and “Bank” adds it to your score; the buttons only light up if your choice scores. The dice set aside this turn stay in view.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Set aside only what you need when you have many dice left: sometimes it is better to set aside a 1 and roll five than to set aside a 1 and a 5 and roll four.',
        'With one or two dice left to roll, a farkle is very likely: bank if you already have a few hundred points. With all six dice back, keep rolling.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a dice game of uncertain origin played in many countries under names such as Ten Thousand, Zilch or Hot dice, each with its own scoring. Here we follow the most widespread one, with 500 to get on the board and the penalty for three farkles, and keeping the points as an option.',
      ],
    },
  ],

  cerdo: [
    {
      titulo: 'The aim',
      texto: [
        'It is played with one die, by 2 to 6 players, each on their own. On your turn you roll the die as often as you like, adding up what comes up, and you bank to score those points. The winner is whoever has most when the round in which someone reaches 100 (or 50 in the short game) ends.',
      ],
    },
    {
      titulo: 'The turn',
      texto: [
        'You start by rolling. Each roll adds what comes up to the turn’s points, and then you choose: roll again to add more or bank and add the turn’s points to your score.',
        'If you roll a 1, you lose the turn’s points and the turn passes to the next player. What you already had on your score is not lost.',
      ],
      ejemplos: ['turno'],
    },
    {
      titulo: 'With two dice',
      texto: [
        'This is an option: you roll two dice and add them both. If a single 1 comes up, you lose the turn’s points; if both are 1s, your score also goes back to 0.',
      ],
    },
    {
      titulo: 'The end',
      texto: [
        'When someone banks and reaches the target, the players after them up to the last one at the table take their turn. Then the game ends and the highest score wins; in a tie, whoever reached the target first.',
        'That way the first player does not win just for going first: those after them get their chance to overtake.',
      ],
      ejemplos: ['final'],
    },
    {
      titulo: 'At the table',
      texto: [
        'At the top are everyone’s scores, with who has reached the target. In the middle you see the turn’s points and what the player would have if they banked. “Roll” rolls the die and “Bank” scores the turn; you can only bank after rolling.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'With one die, banking at about 20 in the turn is a good rule; with two dice, at about 15.',
        'Take more risks if you are behind, and if a rival is close to the target, keep rolling: banking a little won’t save you. In the last round, don’t stop until you pass the leader.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the simplest dice games. John Scarne was the first to describe it in print, in 1945, and today it is used in class to explain probability and to study optimal strategies. Here we follow the rules of the Spanish Encyclopaedia of Board Games, with a last round for the others, and two dice as an option.',
      ],
    },
  ],

  dudo: [
    {
      titulo: 'The goal',
      texto: [
        'Each player has five dice under their cup and sees only their own. It is played by 2 to 6, each for themselves. You bid how many dice of a number there are on the whole table, and whoever gets it wrong loses a die. The last player with dice wins.',
      ],
    },
    {
      titulo: 'The round',
      texto: [
        'At the start of each round, everyone rolls their dice at once. Whoever opens makes the first bid and then, in turn, each player raises the last bid or doubts it.',
        'A bid says a quantity and a number: “five fours” means that, counting everyone’s dice, there are at least five fours.',
      ],
    },
    {
      titulo: 'Bidding',
      texto: [
        'To raise you must bid more dice of the same number, or the same quantity or more of a higher number: after four fives, four sixes or five threes are allowed, but not four threes.',
        'The quantity can never be more than the dice on the table.',
      ],
      ejemplos: ['subidas'],
    },
    {
      titulo: 'Aces',
      texto: [
        'Aces (the ones) are wild: they count towards the number bid. That is why there are more of each number, and fewer aces.',
        'To switch to aces, half the quantity is enough, rounded up: after five fours, three aces will do. To switch back from aces to another number you need double plus one: after three aces, seven. Whoever opens cannot start with aces.',
      ],
      ejemplos: ['contar'],
    },
    {
      titulo: 'Doubting and calling it exact',
      texto: [
        'If you think the bid is false, say “Dudo!”: the cups are lifted and the dice of that number are counted, with the aces. If there are at least as many as bid, whoever doubted loses a die; if not, whoever bid. Whoever loses the die opens the next round.',
        'Calling it exact is an option: on your turn you say the bid is exact. If there are exactly that many, you win back a die (never more than five), and if not you lose one. Either way you open the next round.',
      ],
      ejemplos: ['dudar'],
    },
    {
      titulo: 'The palafico round',
      texto: [
        'The first time a player is down to a single die, the next round is palafico: they open it and may start with aces, aces aren’t wild and nobody may change the number, only raise the quantity. Each player gets it only once per game.',
      ],
    },
    {
      titulo: 'The end',
      texto: [
        'Whoever loses their last die is out, and the next round is opened by the player to their left. The game ends when only one player has dice left, and they win.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'At the bottom you see your dice; for each opponent, only how many they have left. Choose the quantity with “−” and “+” and the number by tapping a die: only legal bids can be chosen. “Bid” makes the bid, “Dudo!” doubts and, with the option, “Exact” calls it exact. At the end of the round a summary shows everyone’s dice, with the ones that count marked.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count your dice of the number and your aces, and expect a third of the dice you can’t see: with 15 hidden dice, about five of each number. Doubt when the bid goes well beyond that.',
        'When you raise, bid on the number you have most of, and watch what the others bid: they usually have some of what they say, though sometimes they’re bluffing.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Dudo is a bluffing dice game that is very popular in Chile, Peru and Bolivia, where it is also called cacho, like the cup. Similar games, with hidden dice and bids on what is on the table, are known in many places as liar’s dice. Here the rules follow the Enciclopedia de los juegos de mesa, with aces wild, the palafico and calling it exact as an option, as it is played today.',
      ],
    },
  ],

  generala: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with 5 dice, by 2 to 4 players. Each player has a sheet with 11 boxes, and fills one each turn. When everyone’s sheet is full, the highest total wins.',
      ],
    },
    {
      titulo: 'The turn',
      texto: [
        'You roll the 5 dice. If you like, you keep the ones you need and roll the rest again, up to 3 rolls in total. After any roll, and always after the third, you score the result in a free box of your sheet.',
      ],
    },
    {
      titulo: 'The boxes',
      texto: [
        'From 1 to 6 you score the sum of the dice showing that number: with three fours, 12 in the fours. The combinations are worth a fixed amount: straight (1 to 5 or 2 to 6) 20, full house (three of a kind and a pair) 30, four of a kind 40 and generala (five of a kind) 50. The double generala, 100, only if you have already scored the generala.',
        'If the dice are no good for any free box, you must cross one out: score 0 in the one where you lose least.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'Natural rolls',
      texto: [
        'If the straight, full house or four of a kind come out on the first roll of the turn, they are “natural” and are worth 5 more. A natural generala wins the game outright (you can turn this off in the options).',
      ],
      ejemplo: 'servida',
    },
    {
      titulo: 'Yacht',
      texto: [
        'In the options you can choose the Yacht rules: you play the same way, with 5 dice and up to 3 rolls, but the sheet has 12 boxes. Ones to sixes are as in the Generala. The full house scores the sum of the five dice and four of a kind the sum of the four equal ones. The little straight (1 to 5) and the big straight (2 to 6) score 30 each, “choice” scores the sum of the dice, whatever they are, and the Yacht (five of a kind) scores 50.',
        'In the Yacht there are no natural rolls and no bonus: what comes out on the first roll is worth the same, and the total is the sum of the boxes.',
      ],
      ejemplo: 'yacht',
    },
    {
      titulo: 'At the table',
      texto: [
        'Press “Roll the dice”. Tap the dice you want to keep (they rise and are marked) and roll again. In your column of the sheet, each free box shows the points it would give you; tap it to score.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep the dice of the number that repeats most: they lead to four of a kind and the generala and, if those don’t come, they still score in their number.',
        'Don’t cross out the generala or four of a kind too early: they are the boxes worth most. If you must cross something out, start with the ones.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Generala comes from the dice-cup games brought over from Spain, related to poker dice, and is played in Argentina, Uruguay and Chile, where it is a family-gathering tradition. Similar games, with score sheets and three rolls, became popular all over the world in the 20th century.',
      ],
    },
  ],
  reversi: [
    {
      titulo: 'The goal',
      texto: [
        'Two players, one with black discs and one with white, play on an 8 × 8 board. It starts with four discs in the centre and black moves first. Whoever has more discs of their colour when nobody can move wins.',
      ],
    },
    {
      titulo: 'Placing and flipping',
      texto: [
        'On your turn you place a disc of your colour so that it traps, in a straight line (horizontal, vertical or diagonal), one or more of your opponent’s discs between the new disc and another of yours. All the trapped discs, in every direction at once, flip and become yours.',
      ],
      ejemplo: 'voltear',
    },
    {
      titulo: 'Passing and the end',
      texto: [
        'If you can’t place a disc anywhere, you pass and your opponent plays again. The game ends when neither player can move, almost always with the board full: the discs are counted.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'On your turn, the squares where you can play show a dot: tap one and the discs you trap turn to your colour. The number next to each name is their disc count. If you have no move, press “Pass”.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Corners are gold: a disc in a corner can never be flipped. Avoid the squares next to an empty corner, which hand it to your opponent.',
        'Early on, having many discs doesn’t matter: having many moves and leaving few to your opponent does.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Reversi was invented in England in the late 19th century and was very popular in its day. In the 1970s it became famous again under another trade name, with the same starting position used here. Today there are tournaments and world championships, and it was one of the first board games in which computers surpassed people.',
      ],
    },
  ],
  molino: [
    {
      titulo: 'The goal',
      texto: [
        'Two players, with 9 pieces each, play on a board of three squares joined by lines, with 24 points. Whoever gets three of their pieces in a row makes a mill and removes one of the opponent’s pieces. You lose when you are down to two pieces or cannot move.',
      ],
    },
    {
      titulo: 'Placing and moving',
      texto: [
        'First, in turn, each player places their 9 pieces on free points. Then each player moves one of their pieces along a line to a neighbouring free point.',
        'When a player has only three pieces left, they can “fly”: move one to any free point (you can turn this off in the options).',
      ],
    },
    {
      titulo: 'The mill',
      texto: [
        'Three of your pieces on a line of the board (a side of a square or one of the lines joining them) form a mill. When you make one, you remove one of your opponent’s pieces that is not in a mill; if all of them are, you can remove any. Opening a mill and closing it again counts again.',
      ],
      ejemplo: 'molino',
    },
    {
      titulo: 'The end',
      texto: [
        'You lose when you are down to two pieces, or cannot move on your turn. If 50 moves go by without anyone making a mill, the game is a draw.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'While placing, tap a marked point. To move, tap one of your pieces and then one of the marked points. After a mill, the opponent’s pieces you can remove are marked: tap one.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'While placing, don’t rush for a mill: take the junction points (the middles of the centre square) and leave your pieces room to move.',
        'Best of all is a “running mill”: two mills that share pieces, so each move closes one.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the oldest board games: boards carved in stone have been found from Roman times and in temples of various ages, and it was very popular in medieval Europe, where it appears in Alfonso X’s Book of Games. In Spanish it is called molino or alquerque de nueve, and in English, nine men’s morris.',
      ],
    },
  ],
  damas: [
    {
      titulo: 'The goal',
      texto: [
        'Two players, one with white pieces and one with black, play only on the dark squares. In Spanish, Brazilian and Russian draughts the board is 8 × 8 with 12 pieces each; in international draughts it is 10 × 10 with 20. White moves first. You win by leaving your opponent with no pieces or no moves.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'Men move diagonally to a free neighbouring square, always forward. Kings fly: they move diagonally as many squares as they like, forward or backward, as long as the path is clear.',
      ],
    },
    {
      titulo: 'Capturing',
      texto: [
        'You capture by jumping over an opponent’s piece diagonally to the free square behind it. Capturing is compulsory, and if after a jump you can jump another piece, you carry on in the same move. Captured pieces are removed at the end and the same piece can’t be jumped twice.',
        'You must take the capture that takes the most pieces and, in Spanish draughts, if equal, the one that takes the most kings; in Russian draughts you may choose any capture. In Spanish draughts men capture only forward; in the other variants, backward too. A king captures from a distance and lands on any free square behind, but if it can keep capturing from some of them, it must land on one of those.',
      ],
      ejemplo: 'mayoria',
    },
    {
      titulo: 'Brazilian and Russian',
      texto: [
        'Brazilian draughts is international draughts on the 8 × 8 board: men capture backward too, kings fly and you must take the most pieces, whether they are kings or not.',
        'Russian draughts is played the same way, with two differences: you may choose any capture, even one that takes fewer pieces than another, and a man that reaches the last row in the middle of a capture is crowned at once and carries on jumping as a king. In the other variants, that man carries on as a man and is crowned only if it ends there.',
      ],
      ejemplo: 'alPaso',
    },
    {
      titulo: 'Crowning and the end',
      texto: [
        'A man that ends its move on the opponent’s back row is crowned: it becomes a king. You lose when you have no pieces or no moves, and if 50 moves in a row go by with no captures and no man moves, the game is a draw.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap a marked piece and then its destination; in a long capture, tap straight away the square where it ends; if several captures end on that square, the table asks you which route. Your opponent’s last move stays highlighted. Kings wear a crown.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Don’t leave loose pieces your opponent can capture for free, and remember that capturing is compulsory: sometimes you offer a piece to lead your opponent where you want.',
        'Keep the men on your back row as long as you can: they stop your opponent crowning. A king is worth far more than a man.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Draughts was born in the Middle Ages, when people began to play alquerque on a chessboard; in Spain it was already described in the late 15th century. Flying kings and compulsory capture spread later, and the 10 × 10 international variant became popular in France and the Netherlands and is the one played at world championships. Brazilian draughts takes its rules to the 8 × 8 board, and Russian draughts, or shashki, is the game of Russia and its neighbouring countries.',
      ],
    },
  ],
  backgammon: [
    {
      titulo: 'The goal',
      texto: [
        'Two players, with 15 checkers each, play on a board of 24 points. Each player moves in the opposite direction to the other, from their 24 point towards their home board (points 1 to 6). The first to bear all their checkers off the board wins.',
        'To start, each player rolls one die: whoever rolls higher starts and plays those two dice as the first roll. After that, two dice are rolled each turn.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'For each die you move a checker that many points; it can be the same checker twice. With doubles, the number is played four times. You can’t land on a point with two or more of your opponent’s checkers.',
        'You must use as many dice as you can; if you can only use one, the higher one. If you can’t move at all, you lose your turn.',
      ],
    },
    {
      titulo: 'Hitting and the bar',
      texto: [
        'If a checker lands on a point with a single opposing checker, it hits it: that checker goes to the bar. A player with checkers on the bar must enter them in the opponent’s home board before moving any other: with a 4 it enters on the 21 point, with a 1 on the 24.',
      ],
    },
    {
      titulo: 'Bearing off',
      texto: [
        'Once all 15 of your checkers are in your home board, you can start bearing them off: with a 4 you bear off a checker from the 4 point. With a die higher than your highest point, you bear off one from that point. If one of your checkers is hit while bearing off, you must bring them all home again before carrying on.',
      ],
    },
    {
      titulo: 'Game value, the cube and the match',
      texto: [
        'A game is worth 1 point; 2 (gammon) if the loser hasn’t borne off any checker, and 3 (backgammon) if they also still have one on the bar or in your home board. That value is multiplied by the cube.',
        'Before rolling, you can double if the cube is in the middle or yours. Your opponent accepts, keeping the cube at twice the value, or declines and loses the game at its current value. Games are played until someone reaches the match length; in the game after someone gets within one point (the Crawford game) there is no doubling.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'Nackgammon',
      texto: [
        'In the options you can choose the Nackgammon start: each player begins with 2 checkers on their 24-point, 2 on the 23, 4 on the 13, 3 on the 8 and 4 on the 6. With four checkers back instead of two, games are longer and there is more fighting over the back points. Everything else is played the same, and every game of the match begins with that start.',
      ],
      ejemplo: 'salidas',
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap a marked checker and then one of its destinations: each move uses a die, and used dice are dimmed. “Undo” takes back the last move. Once all the dice are used, the turn is played. If you can’t double, the dice are rolled for you. Your opponent’s moves stay highlighted.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Make points (two checkers together) in and in front of your home board, especially in a row: they block your opponent. Avoid leaving single checkers where your opponent can hit them with many rolls.',
        'When you are ahead in the race, run and stop taking risks. Double when you have a clear advantage, and accept as long as you still have one chance in four of winning.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Race games with dice are among the oldest known: almost 5,000 years ago they were already played in Mesopotamia. The Romans played tabula, and in the Middle Ages “tables” was described in the book of games of Alfonso X of Castile. The doubling cube was invented in New York in the 1920s, and with it came matches and tournaments.',
      ],
    },
  ],
  plakoto: [
    {
      titulo: 'The goal',
      texto: [
        'Two players play on the Backgammon board, with 15 checkers each. At the start, each player has all 15 checkers on their 24-point, and moves them in the opposite direction to the other player towards their home board (points 1 to 6). The first to bear off all their checkers wins.',
        'To start, each player rolls one die: the higher number starts and plays those two dice as their first roll. After that, two dice are rolled each turn.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'For each die you move a checker as many points as it shows; it can be the same checker twice. With doubles, the number is played four times. You must use as many dice as you can; if you can only use one, the higher. If you can’t move at all, you lose your turn.',
        'You can’t land on a point with two or more of your opponent’s checkers, nor on one where your opponent has a checker pinning one of yours.',
      ],
    },
    {
      titulo: 'Pinning',
      texto: [
        'There is no hitting here. If you land on a point with a single checker of your opponent’s, you pin it: it stays under yours and can’t move, and the point is yours. You can add more of your checkers on top.',
        'When your last checker leaves that point, your opponent’s checker is free again. A checker pinned far from home is a burden: it can’t move on and it stops its owner from bearing off.',
      ],
      ejemplo: 'atrapar',
    },
    {
      titulo: 'The mother',
      texto: [
        'The mother is the last checker left alone on your 24-point, the one you start from. If your opponent pins it, you lose the game at once and it is worth 2 points. So it’s best not to leave it alone while your opponent’s checkers can still reach that point.',
      ],
    },
    {
      titulo: 'Bearing off',
      texto: [
        'When all 15 of your checkers are in your home board, pinned ones included, you can bear off the free ones: with a 4 you take a checker off the 4-point. With a die higher than your highest point, you take one off that point. A checker of yours pinned outside your home board stops you from bearing off.',
      ],
    },
    {
      titulo: 'Value of a game and the match',
      texto: [
        'A game is worth 1 point, or 2 if the loser hasn’t borne off any checker. Pinning your opponent’s mother is also worth 2. There is no doubling cube. Games are played until someone reaches the match points.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'At the table',
      texto: [
        'Press “Roll”, then tap a marked checker and one of its destinations: each move uses a die, and the used dice fade. “Undo” takes back the last move. Once all the dice are used, the turn is played. Pinned checkers are drawn smaller, under the checker that pins them, and the mother carries a mark.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Pinning one of your opponent’s checkers near their starting point is the best thing that can happen to you: it stays stuck for a long time. The other way round, don’t leave single checkers where your opponent can pin them.',
        'Move your checkers off your 24-point early, but don’t leave the mother alone while your opponent can reach it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Plakoto is one of the three games of Tavli, the way tables is played in Greece, together with Portes, which is almost Backgammon, and Fevga. Its name comes from “plakono”, to crush. Similar games, where a checker is pinned instead of hit, were already played in the Byzantine Empire and in Turkey, where it is called Mahbusa, and it isn’t clear which is the oldest.',
      ],
    },
  ],
  fevga: [
    {
      titulo: 'The goal',
      texto: [
        'Two players play on the Backgammon board, with 15 checkers each. At the start, each player has all 15 checkers on their 24-point, in opposite corners of the board, and both move them the same way round, one behind the other, towards their home board (points 1 to 6). Each player’s 24-point is the other’s 12-point. The first to bear off all their checkers wins.',
        'To start, each player rolls one die: the higher number starts and plays those two dice as their first roll. After that, two dice are rolled each turn.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'For each die, a checker moves that many points; it can be the same checker twice. With doubles, the number is played four times. You must use as many dice as you can; if you can only use one, the higher. If you cannot move at all, you lose your turn.',
        'There is no hitting and no pinning: you cannot land on a point with any of your opponent’s checkers, even a single one. One checker is enough to hold a point.',
      ],
    },
    {
      titulo: 'The first checker',
      texto: [
        'At first only one checker may leave your 24-point. Until that first checker reaches the quarter where your opponent starts (your points 7 to 12) or beyond, you cannot move another one off the 24; your other checkers that have already left can move.',
      ],
      ejemplo: 'primera',
    },
    {
      titulo: 'Blocks',
      texto: [
        'You may not hold six points in a row on your opponent’s path if none of their checkers is ahead of them: they would have no way past. With one of their checkers already ahead, the block is allowed. This is checked on every move.',
      ],
      ejemplo: 'barrera',
    },
    {
      titulo: 'Bearing off',
      texto: [
        'When all 15 of your checkers are in your home board, you can bear them off: with a 4 you take off a checker from the 4-point. With a die higher than your highest point, you take one off from that point.',
      ],
    },
    {
      titulo: 'Value of a game and the match',
      texto: [
        'A game is worth 1 point, or 2 if your opponent hasn’t borne off any checker. There is no doubling cube. Games are played until someone reaches the match points.',
      ],
      ejemplo: 'valor',
    },
    {
      titulo: 'At the table',
      texto: [
        'Press “Roll”, then tap a highlighted checker and one of its destinations: each move uses one die, and used dice are dimmed. “Undo” takes back the last move. Once all the dice are used, the turn is played.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get your first checker to your opponent’s starting quarter early, so the rest can leave. Then hold points in a row in front of your opponent’s checkers: a single checker is already enough to slow them down.',
        'Don’t fall behind in the race: if your opponent blocks your path, your checkers pile up and you waste rolls.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Fevga is one of the three games of Tavli, the way backgammon is played in Greece, along with Portes and Plakoto; a game of Tavli alternates between them. Its name means “flee” or “go away”. It belongs to the family of backgammon games where both players run the same way round, like Narde from Russia and the Middle East or the Turkish Moultezim, with which it shares the first-checker rule and the rule on blocks.',
      ],
    },
  ],
  ajedrez: [
    {
      titulo: 'The goal',
      texto: [
        'Two players play on an 8 × 8 board, one with white and one with black, each with a king, a queen, two rooks, two bishops, two knights and eight pawns. White moves first. You win by checkmate: attacking the opposing king so that it cannot escape.',
      ],
    },
    {
      titulo: 'How the pieces move',
      texto: [
        'The king moves one square in any direction. The queen moves any number of squares in a straight line or diagonally; the rook in a straight line; the bishop diagonally. The knight jumps in an “L” (two squares in one direction and one to the side) over other pieces. The pawn moves forward one square (two from its starting square) and captures diagonally forward.',
        'Except for the knight, no piece can jump over another. You capture by moving onto the square of an opposing piece.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Special moves',
      texto: [
        'Castling: the king moves two squares towards a rook and the rook jumps to the other side of the king. It is only allowed if neither has moved, there are no pieces between them, the king is not in check and does not pass through or land on an attacked square.',
        'En passant: if an opposing pawn moves two squares and lands next to one of yours, on the very next move you can capture it as if it had moved one. Promotion: a pawn that reaches the last rank becomes a queen, rook, bishop or knight.',
      ],
    },
    {
      titulo: 'Chess960',
      texto: [
        'In the options you can choose the 960 variant: the back pieces are placed at random in each game, with the bishops on squares of different colours and the king between the two rooks, and Black mirrors White. There are 960 possible positions and the table shows the number of yours; the classic one is 518. Everything else is played the same.',
        'Castling leaves the king and the rook where they end up in classic chess: kingside, the king on g1 and the rook on f1; queenside, the king on c1 and the rook on d1 (g8, f8, c8 and d8 for Black). The squares they cross must be empty, and the king cannot be in check or pass through an attacked square. To castle, tap the king and then the square where it ends up, or the rook; if the king is already on that square, tap the rook. If the square is also a normal king move, the table asks you what you want to do.',
      ],
      ejemplo: 'enroques960',
    },
    {
      titulo: 'Check and checkmate',
      texto: [
        'An attacked king is in check, and you can never leave your king in check: you must get out by moving the king, blocking the attack or capturing the attacking piece. If there is no way, it is checkmate and the game ends.',
      ],
      ejemplo: 'pastor',
    },
    {
      titulo: 'Draws',
      texto: [
        'The game is drawn if the player to move is not in check and has no legal move (stalemate), if the same position occurs three times, if 50 moves by each player go by without captures or pawn moves, or if there is not enough material left to checkmate (for example, only the kings).',
      ],
    },
    {
      titulo: 'Clock, draws and resigning',
      texto: [
        'Against the AI and online you can play with a clock: 5, 10 or 15 minutes each. Yours runs while it is your turn, including when you have to answer a draw offer. If your time runs out you lose, unless your opponent has no material to checkmate you, in which case it is a draw. Online, the server keeps the time.',
        'On your turn, before moving, you can offer a draw: the AI only accepts if it is clearly worse. You can also resign.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap a piece and then one of the marked squares; when promoting, choose the piece. The last move stays highlighted and a king in check is marked in red. Below the board you have the game written down. Against the AI, “Undo” takes back your last move and the AI’s reply.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'At the start, take the centre with your pawns, bring out your knights and bishops, and castle early to keep your king safe. Don’t bring your queen out too soon.',
        'Before each move, check what your opponent threatens and don’t leave pieces undefended. Count the value of what you trade: a knight for a pawn is a bad deal.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Chess comes from chaturanga, played in India around the 6th century, which passed to Persia and the Arab world and reached Europe through the Iberian Peninsula. Alfonso X of Castile described it in his book of games of 1283. In the late 15th century the queen and the bishop gained their long moves, and modern chess was born; the first official world championship was played in 1886.',
      ],
    },
  ],
  continental: [
    {
      titulo: 'The goal',
      texto: [
        'From 2 to 6 players, each for themselves, with two French decks and 4 jokers (three decks and 6 jokers from 5 players). A game has seven hands, each with a fixed contract to make. The cards left in your hand when someone goes out score points, and whoever has the fewest at the end wins.',
      ],
    },
    {
      titulo: 'Sets, runs and jokers',
      texto: [
        'A set is 3 or more cards of the same number, any suit. A run is 4 or more consecutive cards of the same suit; it can go round the ace (Q-K-A-2). A joker stands for any card, but a run cannot have two jokers next to each other.',
      ],
    },
    {
      titulo: 'The contracts',
      texto: [
        'Each hand has its contract, from easiest to hardest, and you are dealt one card more than you need.',
      ],
      ejemplo: 'contratos',
    },
    {
      titulo: 'Your turn',
      texto: [
        'On your turn you draw from the stock or take the top discard, and you finish by discarding a card. Once you have the contract you can lay down: you put those melds on the table. From then on, on your turns you add cards to any meld on the table, yours or not, and you can swap a joker in a run for the card it stands for.',
      ],
    },
    {
      titulo: 'Buying out of turn',
      texto: [
        'If the player whose turn it is doesn’t take the discard, the others who haven’t laid down yet can buy it in order, taking a card from the stock as a penalty too. Each player can buy at most three times per hand.',
      ],
    },
    {
      titulo: 'Going out and scoring',
      texto: [
        'You go out when you run out of cards, discarding the last one or laying everything down. The others score their cards; if you lay down and go out in the same turn, you score −10.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Carioca',
      texto: [
        'With the Carioca option you play as in Chile: eight rounds of 12 cards, the last one with four sets, the joker is worth 30 and the ace cannot go between the king and the 2. Carioca rules vary from family to family; this is a common version.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'To lay down, choose the cards of the whole contract and tap “Lay down”. To add a card, choose it and tap the meld. When you can buy out of turn, the table shows you the card and you choose to buy it or leave it.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Don’t throw away jokers: they are worth a lot and complete any contract. Only buy out of turn cards that bring you closer to the contract, because each buy leaves you an extra card in hand.',
        'Once someone has laid down, get rid of high cards you don’t need: if they go out, they will cost you less.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Continental belongs to the family of contract rummies, which became popular in the 20th century under names such as Contract Rummy or Shanghai. In Spain it has been played under this name for decades, and in Chile its relative, Carioca, is one of the most popular card games at family gatherings.',
      ],
    },
  ],
  tamalou: [
    {
      titulo: 'The goal',
      texto: [
        'From 2 to 6 players, each for themselves, with a French deck. Each card is worth its number: ace 1, jack 11, queen 12 and king 13. You have a row of face-down cards and want them to add up to as little as possible; the hard part is remembering what you have and where.',
        'At the start of each round you get 4 cards in a row and only look at the 2 in the middle. The row cannot be rearranged.',
      ],
    },
    {
      titulo: 'Your turn',
      texto: [
        'On your turn you can draw from the stock: you see the card and swap it for one in your row, which goes face up to the discard pile, or you discard it. You can also take the top discard and swap it for one in your row; that card stays face up, for everyone to see.',
        'Or you can call “Tamalou!” if you think your total is the lowest: the others play one last turn and the cards are turned over.',
      ],
    },
    {
      titulo: 'The powers',
      texto: [
        'If you draw a card from 7 to queen from the stock and discard it without swapping, you can use its power: 7 and 8 let you peek at one of your cards, 9 and 10 spy on an opponent’s, and jack and queen swap one of your cards for an opponent’s without looking. Only you see what you look at, but everyone knows which card you looked at.',
      ],
      ejemplo: 'poderes',
    },
    {
      titulo: 'Matching',
      texto: [
        'After each discard, in order and starting with whoever discarded, everyone can throw a card from their row of the same number onto the pile. If you’re right, you get rid of the card. If you’re wrong, the card stays face up and you draw a penalty card without looking.',
      ],
    },
    {
      titulo: 'End of the round and scoring',
      texto: [
        'The round ends when everyone has played after “Tamalou!” or when the stock runs out. Everyone adds up their cards. If the caller has the lowest total, they score 0; on a tie, the caller and the tied players score 0; and if someone has less, the caller scores their total plus 10, and those with less score 0.',
        'You play as many rounds as there are players, and the lowest score at the end wins.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap the stock to draw, or the discard pile and then your card to take it. With the card you drew, tap the card in your row you swap or press “Discard”. To use a power, tap the cards; what you look at is shown for a moment and covered again, unless you turn on “Remember seen cards”.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid of the high cards you know early and use 7s and 8s to learn your own. Watch what the others look at and swap: if someone swaps a card with you, they have probably given you a high one.',
        'Only call when you’re sure: if someone has less, you take a 10-point penalty.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Tamalou belongs to a family of memory games with face-down cards played in many countries under different names; in Spain it is also known as Cabo. Its name comes from the French “t’as mal où?” (“where does it hurt?”), what you say when you call.',
      ],
    },
  ],
  omaha: [
    {
      titulo: 'The goal',
      texto: [
        'A poker tournament for 2 to 6 players, like Texas Hold’em: everyone starts with 100 chips, whoever runs out is eliminated and the last one standing wins. The blinds start at 1/2 and go up every 10 hands.',
      ],
    },
    {
      titulo: 'Two hole cards and three from the board',
      texto: [
        'Each player gets 4 face-down cards, and 5 community cards come out: 3 on the flop, 1 on the turn and 1 on the river, with a betting round before and after each.',
        'Your hand is the best poker hand with exactly two of your cards and exactly three from the board. No more and no fewer: with four hearts in hand and only one on the board you don’t have a flush.',
      ],
      ejemplo: 'color',
    },
    {
      titulo: 'Pot limit',
      texto: [
        'With pot limit, the most common way to play, nobody can raise more than the pot. The biggest raise is to call and add everything on the table after calling. You can also play no limit, in the options.',
      ],
      ejemplo: 'limite',
    },
    {
      titulo: 'The showdown',
      texto: [
        'If everyone but one folds, that player takes the pot. Otherwise the cards are shown and the best hand of two hole cards and three from the board wins. In the summary, the two cards of each hand that are not used are dimmed.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Before the flop, look for cards that work together: high pairs, connected cards and two of the same suit. Afterwards, remember that with four cards everyone has more options: a pair or two pair win less than in Hold’em, and a flush without the Ace can lose to a higher one.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Omaha appeared in the casinos of Las Vegas in the eighties as a Texas Hold’em variant with more cards, and became popular above all in Europe with pot-limit betting. Today it is the second most played poker in the world.',
      ],
    },
  ],
  pokerChino: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 4, each on their own, with the French deck and no betting. Everyone gets 13 cards and arranges them into three poker hands. Then they are compared with each rival’s, and whoever has the most points when the hands are over wins.',
      ],
    },
    {
      titulo: 'The three rows',
      texto: [
        'The cards go into three rows: 3 on top, 5 in the middle and 5 at the bottom. Everyone arranges at the same time, with no turns, and confirms when done.',
        'The bottom must be worth at least the middle, and the middle at least the top. Otherwise the hand is a foul. On top, with 3 cards, only pairs, three of a kind and high card count: three in a row or of the same suit are neither a straight nor a flush.',
      ],
      ejemplo: 'filas',
    },
    {
      titulo: 'Points',
      texto: [
        'Each player is compared with each rival, row by row. Each row won is worth +1 and each row lost −1. Whoever wins all three rows against a rival scoops and takes 6 instead of 3. Whoever fouls pays 6 to each rival who doesn’t.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Naturals',
      texto: [
        'With the option on, some hands win without comparing rows: the dragon (2 to Ace, 13 points), six pairs (6 points), three straights (4 points) and three flushes (3 points). With the dragon or six pairs you don’t even arrange.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap a card in your hand and then the row it goes in. To return it to your hand, tap it in its row. Each full row shows the hand it makes, and the table warns you if your rows are a foul.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Start at the bottom: put your best five-card hand there, then the best of the rest in the middle, and see what is left on top. Sometimes it pays to weaken the bottom a little to put a pair on top, which wins often.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Chinese poker comes from card games of southern China and Southeast Asia, such as pusoy in the Philippines, where cards are arranged into several hands. It became popular among poker players in the nineties because it has no betting and the best arrangement can be worked out.',
      ],
    },
  ],
  giley: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 5 players, each on their own, with the Spanish deck without eights, nines, fours, fives or sixes: 28 cards. It is a tournament: everyone starts with 100 chips, whoever runs out is eliminated, and the last one left wins.',
      ],
    },
    {
      titulo: 'The points',
      texto: [
        'The Ace is worth 11; the King, the Knight, the Jack, the Three and the Two are worth 10, and the Seven 7. Your hand is the sum of your cards of one suit, whichever adds up most: cards of other suits don’t count. All four of the same suit make a giley, the best hand.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'The hand',
      texto: [
        'In each hand the dealer puts an ante in the pot: 2 chips, going up every 10 hands. Everyone gets 2 cards and there is a first betting round; those still in get 2 more cards and there is a second round; then each player discards as many cards as they like, from 0 to 4, and there is a final betting round.',
        'The player after the dealer always speaks first, and the deal passes to the next player each hand.',
      ],
    },
    {
      titulo: 'Betting',
      texto: [
        'On your turn you can pass if nobody has bet, bet, call the highest bet, raise or fold and leave the hand. There is no limit, but nobody can put in more chips than they have: whoever puts them all in is all in.',
        'If everyone passes, everyone stays in. If someone bets and nobody calls, they take the pot without showing their cards.',
      ],
    },
    {
      titulo: 'Who wins',
      texto: [
        'After the final round, those still in show their cards, even if everyone passed, and the most points win. On a tie, the player closest to the one after the dealer wins.',
        'If someone is all in, whatever the others bet above that goes into a side pot only they can win.',
      ],
      ejemplo: 'desempate',
    },
    {
      titulo: 'Tips',
      texto: [
        'With your first two cards, bet with two of the same suit and call with an Ace. When discarding, keep the cards of your best suit and change the rest.',
        'Watch how many cards each rival draws: whoever keeps them all usually has a giley, and whoever draws three had almost nothing.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Giley is an old Spanish betting game, much played in the villages with big cattle fairs. Its name seems to come from germanía, the old Spanish underworld slang, and because of its reputation it was played more in casinos and homes than in public. It resembles golfo and, from afar, poker: there is betting between deals and you try to gather cards of one suit.',
      ],
    },
  ],
  eleusis: [
    {
      titulo: 'The goal',
      texto: [
        'From 2 to 6 players, each for themselves, with two French decks. At the start of each round the app thinks of a secret rule saying which card may follow the previous one, and nobody knows it. Everyone gets 12 cards, and whoever ends up with the fewest wins.',
      ],
    },
    {
      titulo: 'The secret rule',
      texto: [
        'A face-up card starts the line. Each card played is compared with the previous one, the last right card in the line: if it follows the rule, it goes to the line; if not, it stays under the previous card, for everyone to see. The rules are about colour, suit, number or whether it is even or odd.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'Your turn',
      texto: [
        'On your turn you play a card from your hand. If it’s wrong, you draw 2. You can also say “No play”: if you’re right, you keep 4 fewer cards; if not, the app plays a right card for you and you draw 3.',
        'Or you can guess the rule by choosing it from the list. If you’re right, the round ends; if not, you draw 3 and that rule is ruled out.',
      ],
    },
    {
      titulo: 'Working out the rule',
      texto: [
        'Each card in the line and each rejected card gives you clues: rules that don’t explain them are ruled out. Look at what the right cards share with the previous one, and what went wrong with the rejected ones.',
      ],
      ejemplo: 'deducir',
    },
    {
      titulo: 'End of the round and scoring',
      texto: [
        'The round ends when someone runs out of cards, when someone guesses the rule or when the stock runs out, and then the rule is revealed. Everyone scores the cards they have left; whoever ran out or guessed scores 0.',
        'You play as many rounds as there are players, each with a new rule, and the lowest score at the end wins.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap a card in your hand to play it. “Guess the rule” opens the list of rules; the ones ruled out are crossed out. With the “All” option, rules that compare numbers or combine two conditions come in too.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Early on, play cards that teach you something: a card very different from the previous one rules out many rules at once. When only a few rules are left, risk a guess: getting it right takes you to 0, and missing only costs 3 cards.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Eleusis was invented by Robert Abbott in 1956 and made known by Martin Gardner in his mathematical games columns. It has been used to explain how science works: you observe cases, propose hypotheses and discard those that don’t fit. Its name comes from the Eleusinian Mysteries of ancient Greece.',
      ],
    },
  ],
} as const;
