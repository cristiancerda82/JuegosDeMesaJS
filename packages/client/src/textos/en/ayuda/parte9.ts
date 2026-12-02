/** English guide, part 9: Canfield, Yukon, TriPeaks, Golf, Pyramid, Truc, Butifarra, Seven and a Half and FreeCell. */
export const PARTE9 = {
  canfield: [
    {
      titulo: 'The goal',
      texto: [
        'Move all 52 cards to the four foundations, one per suit.',
        'The foundations don’t start with the Ace: the first card dealt goes to a foundation and its rank is the base for all four. After the K comes the Ace, until 13 cards are complete.',
      ],
      ejemplo: 'fundacion',
    },
    {
      titulo: 'The table',
      texto: [
        'There is a reserve of 13 cards, of which you only see the top one, four columns of one card and the stock.',
        'When a column is left empty, the top card of the reserve fills it straight away. If the reserve is already empty, you can put any card you like there.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'In the columns you build down in alternating colours, also wrapping around: a K can go on an Ace. You can move a card or an ordered stretch.',
        'The top card of the reserve and the one on the discard pile can be played to the columns and the foundations. Double-tap a card to move it straight up.',
      ],
      ejemplo: 'vuelta',
    },
    {
      titulo: 'The stock',
      texto: [
        'Draw three at a time (or one at a time, if you choose that in the options) and turn the discard pile back into the stock as many times as you like.',
        'You can undo, ask for a hint and, when no stock, discard pile or reserve is left, auto-complete if everything can go up.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Empty the reserve as soon as possible: it is the hardest part of Canfield.',
        'An empty column brings out a card from the reserve, so sometimes it pays to empty one.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is named after Richard Canfield, owner of a famous casino in Saratoga, in the United States, at the end of the 19th century. The story goes that he sold the deck for 50 dollars and paid 5 for each card the player moved to the foundations. In Britain it is known as “Demon”.',
      ],
    },
  ],

  yukon: [
    {
      titulo: 'The goal',
      texto: [
        'Move all 52 cards to the four foundations, one per suit, from Ace to King.',
        'There is no stock: all the cards are dealt into the 7 columns from the start, many face down.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'You can move any face-up card together with all the cards on top of it, even if they are not in order.',
        'The card you move must go onto one a rank higher and of the opposite colour (a black 9 on a red 10). In Russian Solitaire, of the same suit.',
        'Only a King, with whatever is on top of it, can fill an empty column.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Foundations',
      texto: [
        'Move the last card of a column to the foundations. Double-tap a card to move it straight up.',
        'When the last card of a column is face down, it turns over by itself.',
      ],
    },
    {
      titulo: 'Help',
      texto: [
        'You can undo, ask for a hint and, when everything is face up and every column is in order, auto-complete.',
        'Your best time and fewest moves are saved.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Uncover first the columns with most face-down cards.',
        'Don’t empty a column if you don’t have a King to put in it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is related to Klondike and, like it, is named after a region of north-western Canada, the Yukon. It differs in that groups of cards can be moved even if they are not in order. It appears in 20th-century solitaire books.',
      ],
    },
  ],

  tripeaks: [
    {
      titulo: 'The goal',
      texto: [
        'There are three peaks of cards in four rows. Only the bottom row starts face up. You must remove all 28 cards from the peaks by moving them to the discard pile.',
      ],
    },
    {
      titulo: 'Removing cards',
      texto: [
        'You can remove an uncovered card if it is one higher or one lower than the top of the discard pile, whatever the suit. The K and the Ace are adjacent: a Q or an Ace goes on a K.',
        'When the two cards covering another are removed, it turns face up.',
      ],
    },
    {
      titulo: 'The stock',
      texto: [
        'If you can’t remove anything, tap the stock to move a card to the discard pile. The stock goes through only once.',
      ],
    },
    {
      titulo: 'Points',
      texto: [
        'Each card in a streak scores its position in the streak: the first 1, the second 2, the third 3… Drawing breaks the streak.',
        'Clearing a peak scores 15, and clearing all three, 30 more. The best score is kept as a record, even if you don’t win.',
      ],
      ejemplo: 'racha',
    },
    {
      titulo: 'Tips',
      texto: [
        'Before removing, see which card lets you chain the most: one long streak is worth much more than several short ones.',
        'If you can choose, remove the cards that uncover others.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was invented by Robert Hogue in 1989 from Golf, and its name comes from the shape the cards make on the table. It became very popular on computers and later on mobile phones.',
      ],
    },
  ],

  golf: [
    {
      titulo: 'The goal',
      texto: [
        'It is a solitaire with the French deck. There are 7 columns of 5 face-up cards, and you win when you move them all to the discard pile, even if cards are left in the stock.',
      ],
    },
    {
      titulo: 'Moving cards',
      texto: [
        'Tap the last card of a column to move it to the discard pile. You can only do so if it is exactly one higher or one lower than the top of the discard pile, whatever its suit: a 6 or an 8 goes on a 7.',
        'The Ace is worth 1, the J 11, the Q 12 and the K 13. Nothing goes on a K and only a 2 on an Ace, unless you choose in the options that the K and the Ace are adjacent.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'The stock',
      texto: [
        'When you can’t move, tap the stock: its top card goes to the discard pile and you can continue from it. The stock goes through only once.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Before moving, see how far each chain goes: sometimes it pays to start with a card that lets you continue further.',
        'Don’t empty the short columns first: the cards in the long ones are the hardest to get out.',
        'If you get stuck, you can undo or ask for a hint.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is an English solitaire called Golf because, as in golf, you aim for the lowest score: the fewer cards you have left, the better. It already appears in solitaire books from the early 20th century.',
      ],
    },
  ],

  piramide: [
    {
      titulo: 'The goal',
      texto: [
        'It is a solitaire with the French deck. There are 28 face-up cards in the shape of a pyramid, and you win when you remove them all, even if cards are left in the stock.',
      ],
    },
    {
      titulo: 'Removing cards',
      texto: [
        'You remove pairs of cards that add up to 13. The Ace is worth 1, numbers their value, the J 11 and the Q 12. The K is worth 13 and is removed on its own.',
        'Only free cards can be removed: those in the pyramid with no card on top, and the top of the discard pile. Tap one card and then the other; the K is removed with one tap.',
      ],
      ejemplo: 'parejas',
    },
    {
      titulo: 'The stock',
      texto: [
        'Tap the stock to move its top card to the discard pile. When it runs out, tap it again to turn the discard pile over. By default you can go through the stock 3 times.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Before using a card from the discard pile, see if there is another one in the pyramid that makes the pair: freeing the pyramid is what matters.',
        'Watch which cards cover others: sometimes it pays to wait and remove a pair that frees more cards.',
        'If you get stuck, you can undo or ask for a hint.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is an old solitaire of pairs adding up to 13, with the cards laid out in the shape of a pyramid. It already appears in 19th-century solitaire collections, and it became very popular on computers from the 1990s.',
      ],
    },
  ],

  truc: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, with 2 players or with 4 in partnerships (your partner sits opposite). Each receives only 3 cards.',
        'Each hand gives out stones and the first side to reach 12 wins a came. Whoever wins two cames (or one, if you choose that in the options) wins the game.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'The order is not the same as in other games. From strongest to weakest: the Ace of swords, the Ace of clubs, the 7 of swords, the 7 of coins, the threes, the twos, the Aces of cups and coins, the Kings, the Knights, the Jacks, the 7s of cups and clubs, the sixes, the fives and the fours.',
        'There are no trumps and you can play any card: you don’t have to follow suit.',
      ],
      ejemplo: 'jerarquia',
    },
    {
      titulo: 'The tricks',
      texto: [
        'Whoever wins two of the three tricks wins the hand. If two equal cards tie, the trick is “parda”: if the first is parda, the second decides; if someone won the first and then there is a parda, that player wins.',
        'If all three tricks are parda, the elder hand (the player after the dealer) wins. Without bets, the hand is worth 1 stone.',
      ],
    },
    {
      titulo: 'The envit',
      texto: [
        'On the first trick, before playing your card, you can “envidar”: bet that you have more envit points. Two cards of the same suit are worth 20 plus their numbers (court cards are worth 0); if you don’t have two of the same suit, your highest card counts.',
        'The opponent can say “vull” (worth 2), “no vull” (you collect 1), “torne” (raises to 4) or “falta” (what the leading side needs to finish the came). On a tie, the player closest to the elder hand wins. The envit is collected at the end of the hand.',
      ],
      ejemplo: 'envit',
    },
    {
      titulo: 'The truc',
      texto: [
        'On your turn you can “trucar”: the hand becomes worth 2. The opponent says “vull”, “no vull” (and you collect 1) or raises with “retruc” (3). Then come “quatre val” (4) and “joc fora”: whoever wins that hand wins the whole came.',
        'Only whoever accepted the last bet can raise. If you are trucked on the first trick and haven’t played yet, you can envidar before answering: the envit comes first.',
        "With “me'n vaig” you leave the hand: the opponent collects what it is worth at that moment.",
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Trucking with bad cards is a bluff: sometimes the opponent refuses and you take the hand.',
        'If you have already won a trick, your hand is worth more: with a high card held back you can raise.',
        'Watch the envit points your opponent shows: they tell you which cards they hold.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the betting game of Catalonia, Valencia and the Balearic Islands, and it has the same roots as the Truco of Argentina and Uruguay. It is thought to be one of the oldest card games in the Iberian Peninsula, and its charm lies in the betting, the signals and the bluff.',
      ],
    },
  ],

  butifarra: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 48-card Spanish deck (with eights and nines), 4 players in two partnerships: your partner sits opposite. Each receives 12 cards and the whole deck is dealt.',
        'The first side to reach 101 points (or 51 or 151, if you change it in the options) wins the game.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'From strongest to weakest: the 9 (the manilla), the Ace, the King, the Knight, the Jack, and then the 8, 7, 6, 5, 4, 3 and 2.',
        'The manilla is worth 5 points, the Ace 4, the King 3, the Knight 2 and the Jack 1; the rest are worth nothing. Besides, each trick is worth 1 point: in total, each hand gives out 72 points.',
      ],
      ejemplo: 'valoresButifarra',
    },
    {
      titulo: 'Choosing trumps',
      texto: [
        'Before playing, the dealer chooses the trump suit looking at their cards. They can also play “butifarra”: without trumps, and the hand is worth double.',
        'If they don’t have a good hand, they can “delegate” to their partner, who then has to choose (they can’t hand it back).',
      ],
    },
    {
      titulo: 'Contro, recontro and Sant Vicenç',
      texto: [
        'Once trumps have been chosen, the opponents can say “contro” if they think they will win the hand: then it is worth double. If they do, the side that chose can answer with “recontro” (×4), and the opponents still with “Sant Vicenç” (×8).',
        'Each side decides in turn and it is enough for one of the two to say it. If both pass, play begins.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'The player after the dealer leads. The highest trump wins the trick or, if there are no trumps, the strongest card of the suit led. Whoever wins it leads the next.',
        'You must follow the suit led and, if you can, beat the winning card. If you don’t have that suit, you must trump (and beat the highest trump if you can).',
        'If your partner is winning the trick, you only have to follow suit: you don’t need to beat them or trump. The table only lets you play the cards allowed.',
        'Variant (“Free undertrumping” option): if an opponent has trumped and none of your trumps beats it, you may play any card instead of a lower trump.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Scoring',
      texto: [
        'After the 12 tricks, each side counts its points. The side that passes 36 scores the excess, multiplied by the butifarra and the contros; the other scores nothing. At 36 to 36 nobody scores.',
        'For example: butifarra is played with contro (×4) and your side makes 42 points. You score (42 − 36) × 4 = 24.',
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
        'Choose as trumps the suit you hold most cards in, with the manilla or the Ace.',
        'If your partner is winning the trick and nobody can take it from them, throw points onto it.',
        'Count the manillas that have been played: when none is left in a suit, its Ace rules.',
        'Choose trumps when you have many cards of a suit with the Ace or the manilla. Call butifarra if you have Aces and manillas in several suits, because without trumps they are worth more.',
        'If your hand isn’t clear for any suit, delegate: your partner may have the hand you are missing.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the trick-taking game of Catalonia, popular since the 19th century, with championships in clubs and town festivals. It shares its name with the Catalan sausage, although nobody quite knows why; “making butifarra” means playing without trumps.',
      ],
    },
  ],

  sieteYMedia: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, against the computer, for 2 to 4 players. One acts as the dealer and the others play against them.',
        'You must get as close as possible to 7 and a half without going over. At the end of the game whoever has most chips wins.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'From Ace to 7, each card is worth its number. The Jack, the Knight and the King are worth half a point.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'How a hand is played',
      texto: [
        'First, each player who is not the dealer bets some chips. Then everyone receives a card face down, which only its owner sees.',
        'In turn, each player draws cards (they arrive face up, everyone sees them) or stands. If you go over 7 and a half, you are bust and lose your bet on the spot.',
        'The dealer plays last, seeing the others’ face-up cards (but not their face-down card).',
        'Variant (“Draw face down” option): when drawing, you choose whether the card comes face up or face down. Only you see the face-down ones until the end of the hand, so the others don’t know your total. If you go over with a face-down card, you lose just the same, but nobody sees with what.',
      ],
    },
    {
      titulo: 'Who wins',
      texto: [
        'At the end the cards are revealed. If you have more than the dealer, or the dealer goes over, the dealer pays you your bet. If you have the same or less, the dealer collects it: ties go to the dealer.',
        'If you get seven and a half with your first two cards (a 7 and a court card), you collect double.',
        'Variant (“With any seven and a half” option): as Núñez Elvira describes it, any seven and a half that beats the dealer pays double, also with more cards, such as a 4, a 3 and a court card. Ties still go to the dealer.',
      ],
      ejemplo: 'natural',
    },
    {
      titulo: 'The dealer and the end',
      texto: [
        'The dealer passes to the next player each hand (or, if you choose that in the options, to whoever beats it with seven and a half).',
        'The game ends when the chosen hands are over or when someone runs out of chips.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Choose your bet with the − and + buttons and press “Bet”. On your turn, press “Draw a card” or “Stand”. Next to your cards you’ll see your total.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'With 5 or more, it is normal to stand: many cards would make you go over.',
        'Watch what the others show: their face-down card is usually high if they stand early.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a Spanish banking game, related to Twenty-One (Blackjack), played above all at Christmas, with the family and for small stakes. It is thought to have been played as early as the 19th century. Its name comes from the best hand: adding up to seven and a half, because court cards are worth half a point.',
      ],
    },
  ],

  freecell: [
    {
      titulo: 'The goal',
      texto: [
        'It is a solitaire with the 52-card French deck. You win when you move all the cards to the 4 foundations at the top right, each of one suit and in order: Ace, 2, 3… up to the King (K).',
        'All the cards are face up from the start, so it doesn’t depend on luck: almost every game can be solved. Each game has a number, in case you want to replay or share it.',
      ],
    },
    {
      titulo: 'The columns',
      texto: [
        'At the bottom there are 8 columns. Only the last card of each one moves. You can put it on another card exactly one rank higher and of the opposite colour: a black 9 on a red 10. Any card can go in an empty column.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'The free cells',
      texto: [
        'At the top left there are 4 cells. Each holds any one card, to set it aside for a moment. Use them carefully: if they fill up, you run out of room to manoeuvre.',
      ],
    },
    {
      titulo: 'Moving several cards',
      texto: [
        'If there is an ordered sequence in alternating colours at the end of a column, you can move it all at once. The more free cells and empty columns you have, the more cards you can move: the table tells you how many.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Drag a card (or a sequence) to its destination, or tap it and tap the destination: the places where it can go light up. With a double tap, the card goes to its foundation or, if it can’t, to a free cell.',
        'Cards that are no longer needed go up to the foundations by themselves (you can turn this off in the options). You can also undo, and when everything is in order “Auto-complete” appears.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Look for the Aces and the 2s early: they are usually buried.',
        'An empty column is worth more than a cell: it lets you move twice as many cards.',
        'Before filling the last cell, think whether you will be able to empty it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It has its roots in old solitaires with free spaces, but the current version was popularised by Paul Alfille in 1978, on his university’s computer. It reached the whole world with Windows in the 1990s. Almost all its deals can be solved: of the first 32,000 in Windows, only one can’t.',
      ],
    },
  ],
} as const;
