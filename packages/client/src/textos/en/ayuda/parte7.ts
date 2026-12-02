/** English guide, part 7: Euchre, Durak, Casino, Sevens, Whist, Canasta, President, Hold’em, Five-Card Draw and Rummy 500. */
export const PARTE7 = {
  euchre: [
    {
      titulo: 'The goal',
      texto: [
        'Four players in two partnerships: your partner sits opposite. It is played with 24 cards of the French deck, 9 to Ace, and the aim is to take at least 3 of the 5 tricks in each hand.',
        'The side that reaches 10 points first wins.',
      ],
    },
    {
      titulo: 'Choosing trumps',
      texto: [
        'Each receives 5 cards and one is placed face up: the turned-up card. In turn, each player can order up its suit as trumps; if someone does, the dealer keeps the turned-up card and discards another.',
        'If everyone passes, there is a second round to name any other suit. If everyone passes again, the cards are dealt again. Whoever chooses trumps can go alone: their partner sits out the hand.',
      ],
    },
    {
      titulo: 'The Jacks',
      texto: [
        'The Jack of trumps is the highest card. Second is the Jack of the other suit of the same colour, which becomes a trump: with hearts as trumps, the Jack of diamonds is a heart. Then come the Ace, K, Q, 10 and 9.',
        'You must follow the suit led if you can, and the highest trump or the highest card of the suit led wins the trick.',
      ],
      ejemplos: ['jotas', 'baza'],
    },
    {
      titulo: 'The points',
      texto: [
        'If the side that chose trumps takes 3 or 4 tricks, it wins 1 point; if it takes all 5, 2 points, or 4 if playing alone.',
        'If it takes fewer than 3, it is euchred: the opponents win 2 points.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Order up with both Jacks or with three good trumps. If the dealer is an opponent, remember they keep the turned-up card.',
        'If your partner chose trumps, don’t waste your trumps on tricks they are already winning.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is thought to have reached the United States with German immigrants, from a game from Alsace, and in the 19th century it was one of the most popular games in the country. A special card was added to the deck to play it, and that is how the joker was born.',
      ],
    },
  ],

  durak: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 6 players, each on their own, with a 36-card French deck: 6 to Ace, with the Ace highest. You must get rid of your cards: the last one left holding them is the durak, the fool, and loses.',
        'Each receives 6 cards. The last card of the stock is placed face up under it and sets trumps.',
      ],
    },
    {
      titulo: 'Attacking and defending',
      texto: [
        'Whoever holds the lowest trump starts, attacking the player on their left with any card. The defender must beat it with a higher card of the same suit or with a trump, or take the cards on the table.',
        'Once they have beaten everything on the table, the others can add more cards of a rank already on the table, starting with the attacker. There are at most 6 attacks per round.',
      ],
      ejemplos: ['defensa', 'triunfo'],
    },
    {
      titulo: 'End of the round',
      texto: [
        'If the defender beats everything, the cards go to the discard pile and they attack next. If they take them, they lose their turn to attack.',
        'Then everyone draws up to 6, the defender last. With the stock empty, whoever runs out of cards is out and safe.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep your trumps for the end: with the stock empty they decide the game.',
        'Attack with ranks you hold more than one of, so you can add the pair later. Sometimes it pays to take low cards early instead of spending a high trump.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the most popular card game in Russia, widespread across the former Soviet Union. “Durak” means “fool”: there is no winner, just a loser, the last one left with cards.',
      ],
    },
  ],

  casino: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 4 players with the 52-card French deck; with 4 you can play in partnerships. The aim is to capture cards from the table, above all those that score points.',
        'Each receives 4 cards and 4 are placed face up on the table. When everyone has run out of cards, another 4 are dealt until the deck runs out. The first to reach 21 points wins.',
      ],
    },
    {
      titulo: 'Capturing',
      texto: [
        'On your turn you play a card. The Ace is worth 1 and 2 to 10 their number. With it you capture matching cards on the table, combinations that add up to its value (an 8 captures a 5 with a 3) and builds of that value.',
        'Court cards (J, Q and K) only capture a matching one. If you leave the table empty when capturing, you make a sweep.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Building',
      texto: [
        'You can also put your card together with cards from the table into a pile with a value, if you hold another card of that value to capture it later: with a 3 on a 5, holding an 8, you build an 8.',
        'You can raise a build, including an opponent’s (a 2 on a 6 raises it to 8), or make it multiple by adding cards that add up to the same; a multiple build can no longer be raised. While you have a build on the table, you can’t just trail cards.',
      ],
    },
    {
      titulo: 'The points',
      texto: [
        'At the end of the hand, what is left on the table goes to the last player who captured. Most cards: 3 points. Most spades: 1. The 10 of diamonds (Big Casino): 2. The 2 of spades (Little Casino): 1. Each Ace: 1. Each sweep: 1.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Build to secure cards nobody else can take, but watch out: an opponent can raise your build and take it from you.',
        'Don’t leave Aces, spades or the two Casinos on the table if you can avoid it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a capture game already played in England at the end of the 18th century, related to Escoba and Scopa. Its name is thought to come from the Italian “casino”, which was a small house or a club, and not from gambling halls.',
      ],
    },
  ],

  sevens: [
    {
      titulo: 'The goal',
      texto: [
        'For 3 to 6 players, each on their own, with the 52-card French deck. You must run out of cards before anyone else.',
        'At the end of each hand, the others score a point for each card they have left. When someone reaches 50, whoever has fewest points wins.',
      ],
    },
    {
      titulo: 'The sequences',
      texto: [
        'Whoever holds the 7 of diamonds opens the hand. Each suit forms a sequence on the table that starts with its 7.',
        'You can play the 7 of a suit not yet on the table, or extend a sequence with the next card: upwards to the K and downwards to the Ace.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Play or pass',
      texto: ['If you can play, you must. If you have no card that fits, you pass.'],
    },
    {
      titulo: 'Tips',
      texto: [
        'Hold on to the cards that open the way for your opponents and play first those that bring your other cards closer.',
        'The sevens of suits in which you have few cards can wait: opening them helps the others.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the English version of the game of laying cards out in rows from the sevens, like Spanish Cinquillo. It is also called “Fan Tan” or “Domino”.',
      ],
    },
  ],

  whist: [
    {
      titulo: 'The goal',
      texto: [
        'Four players in two partnerships: your partner sits opposite. It is played with the 52-card French deck and the aim is to take tricks.',
        'The match is best of three games, and each game is won on reaching 5 points.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'Each player receives 13 cards. The last one goes to the dealer and is shown: its suit is trumps for the hand.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player to the dealer’s left leads. You must follow the suit led if you can; if not, you play any card.',
        'The highest trump wins the trick or, if there are no trumps, the highest card of the suit led (the Ace is highest). Whoever wins it leads the next.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'At the end of the hand, the side that has taken more than 6 tricks scores 1 point for each extra trick: with 9 tricks, 3 points.',
        'The first side to reach 5 wins the game; any extra points are lost and the next game starts from 0.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'If your partner is already winning the trick, don’t take it from them: play a low card.',
        'Lead your longest suit and keep your trumps to ruff your opponents’ good cards.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the great English trick-taking game of the 18th and 19th centuries, and Bridge and Spades come from it. Edmond Hoyle wrote his famous treatise on Whist in 1742. Its name is thought to come from “whist!”, “hush!”, because it was played in silence.',
      ],
    },
  ],

  canasta: [
    {
      titulo: 'The goal',
      texto: [
        'Four players in two partnerships, with two French decks and four jokers. It is played to 5,000 points: the first side to reach them wins.',
        'Points are won by laying down melds of cards of the same rank, and above all canastas: melds of seven cards.',
      ],
    },
    {
      titulo: 'The turn',
      texto: [
        'Draw a card from the stock or take the whole pile. Then lay down melds or add cards to your side’s melds, and finish by discarding a card.',
        'A meld has 3 or more cards of the same rank, at least two natural and at most three wild cards (jokers and twos). A canasta of seven without wild cards is natural (500) and with wild cards, mixed (300).',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'The initial meld',
      texto: [
        'The first time your side melds in each hand, what you lay down that turn must add up to a minimum: 50 at the start, 90 from 1,500 and 120 from 3,000 (15 if your score is negative).',
        'Until you reach the minimum you can undo what you have laid down.',
      ],
    },
    {
      titulo: 'The pile',
      texto: [
        'To take the pile you must immediately meld its top card with cards from your hand. If it is frozen (it has a wild card, or your side hasn’t melded yet), you need two naturals of that rank.',
        'With a black 3 or a wild card on top it can’t be taken: discarding a black 3 blocks the pile for the next player.',
      ],
      ejemplo: 'pozo',
    },
    {
      titulo: 'Red threes and going out',
      texto: [
        'Red threes are laid down automatically and are worth 100 (800 all four), in your favour if your side has melded and against you if not.',
        'To run out of cards and go out, your side needs at least one canasta. Going out is worth 100. At the end, what is left in your hand counts against you.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'A big pile is worth a lot: keep pairs so you can take it, and freeze it with a wild card if your opponents are about to take it.',
        'Don’t discard cards of the ranks of your opponents’ melds.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was born in Uruguay in the 1940s, probably in Montevideo, and its name means “basket” in Spanish. It reached the United States and Europe around 1950, where it was a real craze.',
      ],
    },
  ],

  culo: [
    {
      titulo: 'The goal',
      texto: [
        'For 3 to 6 players, each on their own, with the 40-card Spanish deck. In each hand you must run out of cards before the others.',
        'The game lasts 5 hands. Each place gives points: last 0, second-to-last 1, and so on up to first. Whoever scores most wins.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'From lowest to highest: 3, 4, 5, 6, 7, Jack, Knight, King, Ace and 2. Suits don’t count.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'The rounds',
      texto: [
        'Whoever leads plays 1 to 4 cards of the same rank. The next players must play the same number of cards of a higher rank, or pass.',
        'Passing doesn’t take you out of the round: if your turn comes again, you can play. When all the others pass, the round is cleared and whoever played last leads.',
        'Twos cut: they clear the round instantly and whoever played them leads again.',
        'In the first hand whoever holds the 3 of coins leads; in the following ones, the scum.',
      ],
      ejemplo: 'ronda',
    },
    {
      titulo: 'Ranks and the exchange',
      texto: [
        'The first to run out of cards is the president and the last the scum. With 4 or more, the second is the vice-president and the second-to-last the vice-scum.',
        'From the second hand on, the scum gives their 2 best cards to the president, who gives back 2 of their choice. The vice-scum gives their best card to the vice-president, who gives back 1.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid of low cards early, ideally in pairs or triples, and don’t break up groups if you can avoid it.',
        'Keep your twos for the end: cutting and leading with your last cards is the surest way out.',
        'If you are president, give back your lowest loose cards.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a shedding game very widespread at gatherings, with different names in each country: “President” in France or “Daifugō” in Japan. Whoever finishes first rules the next hand, and whoever finishes last is the “scum”, who must give them their best cards.',
      ],
    },
  ],

  holdem: [
    {
      titulo: 'The goal',
      texto: [
        'A poker tournament for 2 to 6 players. Each starts with 100 chips; whoever runs out of them is eliminated, and the last one left wins.',
        'The blinds start at 1/2 and go up every 10 hands.',
      ],
    },
    {
      titulo: 'The hand',
      texto: [
        'Each player receives two hidden cards. There are four betting rounds: before the flop, with the flop (three community cards), with the turn (one more) and with the river (the fifth).',
        'On your turn you can fold, check if there is nothing to call, call or raise. No limit: you can raise as much as you like, up to all your chips (all-in). The minimum raise is the last raise of the round.',
      ],
    },
    {
      titulo: 'The showdown',
      texto: [
        'If everyone folds but one, that player takes the pot. If not, the cards are shown and the best five-card hand from your two and the five community cards wins.',
        'If someone goes all-in, what the others bet above that goes to a side pot that only they can win.',
      ],
    },
    {
      titulo: 'The hands',
      texto: [
        'The highest of the nine hands in the example wins. The Ace can be high or low in a straight (A-2-3-4-5). With the same hand, the one with higher cards wins.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'Tips',
      texto: [
        'Play few hands before the flop and bet the good ones hard.',
        'Weigh what it costs you to call against what is in the pot: if it is expensive and your hand is weak, fold.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is thought to have been born in Robstown, Texas, in the early 20th century, and it reached Las Vegas in the 1960s. Since tournaments were televised and online poker arrived, at the beginning of this century, it has been the most played form of poker in the world.',
      ],
    },
  ],

  pokerCinco: [
    {
      titulo: 'The goal',
      texto: [
        'A poker tournament for 2 to 6 players. Each starts with 100 chips; whoever runs out of them is eliminated, and the last one left wins.',
        'The blinds start at 1/2 and go up every 10 hands, as in Texas Hold’em.',
      ],
    },
    {
      titulo: 'The hand',
      texto: [
        'Each player receives five hidden cards and there is a betting round: the player after the big blind speaks first.',
        'On your turn you can fold, check if there is nothing to call, call or raise. No limit: you can raise as much as you like, up to all your chips (all-in).',
      ],
    },
    {
      titulo: 'The draw',
      texto: [
        'Then, starting with the player after the button, each exchanges 0 to 3 cards, or 4 if they keep an Ace and show it. Everyone sees how many each player draws: whoever draws none “stands pat”.',
        'Then there is another betting round, in which the player after the button speaks first.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'The showdown and the hands',
      texto: [
        'If everyone folds but one, that player takes the pot. If not, the cards are shown and the best of the nine hands in the example wins.',
        'If someone goes all-in, what the others bet above that goes to a side pot that only they can win.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'Tips',
      texto: [
        'With a pair, draw three; with two pair, one; with three of a kind, two. With four cards to a flush, draw the other one.',
        'Watch what the others draw: whoever draws three usually has a pair, and whoever stands pat, a made hand or a bluff.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Poker was born in New Orleans in the early 19th century, from European betting games, and spread up the Mississippi on the steamboats. Five-card draw is the classic form, the one in the Westerns.',
      ],
    },
  ],

  rummy500: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 4 players, each on their own, with the French deck. 13 cards are dealt to each with 2 players and 7 with 3 or 4.',
        'Whoever has most points when someone reaches 500 wins.',
      ],
    },
    {
      titulo: 'Melds',
      texto: [
        'Sets of 3 or 4 cards of the same rank, or runs of 3 or more consecutive cards of the same suit. The Ace goes low (A-2-3) or high (Q-K-A), but doesn’t wrap around (K-A-2 doesn’t count).',
        'You can add cards to any meld on the table, including the others’: the fourth of a set or the card that extends a run. Each card counts for whoever plays it.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'The turn',
      texto: [
        'Draw the top card of the stock, or take any card from the discard pile (which is spread open) together with all the cards on top of it. If you take more than one, you must meld or lay off the bottom one straight away.',
        'Then lay down and lay off what you like and finish by discarding a card. A card you take alone from the top of the discard pile can’t be discarded on the same turn.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'End of the hand',
      texto: [
        'The hand ends when someone discards their last card (you always need one left to discard) or when the stock runs out.',
        'Each player adds the points of what they have put on the table and subtracts those of what is left in their hand. The Ace is worth 15 (1 in A-2-3), court cards 10 and the rest their number.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Lay down early: what you hold when someone goes out counts against you.',
        'Look at the whole discard pile: sometimes it pays to take many cards for one that lets you meld.',
        'Don’t discard cards that fit the table: the next player scores them.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 20th-century American Rummy in which you can also add cards to the others’ melds. It is called that because the game ends when someone reaches 500 points.',
      ],
    },
  ],
} as const;
