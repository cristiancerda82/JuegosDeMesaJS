/** English guide, part 4: Pishti, Cuarenta, Preference, Truco, Schafkopf, Tressette, Scopa and Five Hundred. */
export const PARTE4 = {
  pishti: [
    {
      titulo: 'The goal',
      texto: [
        'The most popular fishing game in Turkey, with the 52-card French deck. It is played by two, by three or by four, in partnerships or each for themselves.',
        'You take the pile on the table and, at the end of each hand, points are given out. The first to reach 151 wins.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        '4 cards are placed in the pile: 3 face down and the top one face up. Each player receives 4 cards, and when everyone has run out, another 4 until the deck runs out.',
      ],
    },
    {
      titulo: 'Playing',
      texto: [
        'You play a card onto the pile. If it has the same rank as the top card, you take the whole pile, face-down cards included.',
        'A J always takes the pile, whatever the top card. If you take nothing, your card stays on top.',
      ],
    },
    {
      titulo: 'The pishti',
      texto: [
        'If the pile has a single card and you take it with another of the same rank, you make pishti: 10 points. If both are Js, 20.',
        'Taking a single card that is not a J with a J is not pishti.',
      ],
      ejemplo: 'pishti',
    },
    {
      titulo: 'The points',
      texto: [
        'At the end of the hand, the pile goes to the last player who took one. 3 points for having most cards, 1 for each Ace and each J, 2 for the 2 of clubs and 3 for the 10 of diamonds, plus the pishtis.',
      ],
    },
    {
      titulo: 'With 3 or 4, each for themselves',
      texto: [
        'With 3 players, or with 4 if you choose to play without partnerships, everyone takes and scores their own cards. Each player gets 4 cards, as usual.',
        'The 3 points for cards go to whoever has more than each of the others; if two tie at the top, nobody gets them.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep your Js for when the pile is worth it: with many cards, or with Aces, Js, the 2 of clubs or the 10 of diamonds.',
        'When the pile is empty, play a card of a rank that has already been played: that way the next player won’t make pishti on you.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a capture game very popular in Turkey and the Balkans. “Pişti” is the play of capturing a single card on the table with a matching one, which gives extra points.',
      ],
    },
  ],

  cuarenta: [
    {
      titulo: 'The goal',
      texto: [
        'The card game of Ecuador: it is played by two or by four in partnerships, with the French deck without the 8s, 9s and 10s.',
        'Cards are captured from the table and points are scored during the hand (rondas, caídas and limpias) and at the end (cartones). The first to reach 40 wins, as soon as they reach it.',
      ],
    },
    {
      titulo: 'The deal and the ronda',
      texto: [
        'Each receives 5 cards and the table starts empty; when everyone has run out of cards, another 5 are dealt until the deck runs out.',
        'If you are dealt three cards of the same rank (or four), you have a ronda: 4 points, and the others see which rank it is.',
      ],
    },
    {
      titulo: 'Capturing',
      texto: [
        'You play a card and can take one from the table of the same rank, or, with a card from Ace to 7, several from Ace to 7 that add up to its value. The J, Q and K don’t add up.',
        'Then you take in sequence the next card, if it is on the table, and the next, while there are any: Ace, 2… 7, J, Q, K. Capturing is not compulsory: you can leave your card on the table.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Caída and limpia',
      texto: [
        'Caída: if you take by rank the card the previous player has just played, 2 points. A card left on the table from an earlier deal doesn’t give a caída.',
        'Limpia: if you leave the table empty when capturing, 2 points. Caída and limpia together are worth 4.',
      ],
    },
    {
      titulo: 'The cartones',
      texto: [
        'At the end of the hand, the cards on the table go to the last player who captured, and each side counts its cards.',
        'With 20 cards, 6 points, and 1 more for each card over 20, rounding up to the next even number: 21 or 22 cards, 8; 23 or 24, 10. With fewer than 20, nothing; with 20 each, nobody.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Before letting go of a card, think whether the next player may have a matching one: they would score a caída. Cards whose other three have already been played are the safest.',
        'Don’t leave the table with a single card or with a few that add up to 7 or less: it’s an easy limpia for your opponent.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the national card game of Ecuador, very popular in Quito and in the highlands. It is played to reach 40 points, hence its name (“forty”), and it is related to Escoba.',
      ],
    },
  ],

  preference: [
    {
      titulo: 'The goal',
      texto: [
        'The great game of Russia, for three, with 32 French cards (7 to Ace). Each receives 10 cards and 2 are left in the widow.',
        'In each hand one player commits to winning a number of tricks and the others decide whether to play against them. The score is kept in three columns: the pulka (the good), the mountain (the bad) and the whists (what the others owe you).',
      ],
    },
    {
      titulo: 'The bidding',
      texto: [
        'Starting with the player after the dealer, each bids higher or passes, and whoever passes can’t come back. Bids go from 6 to 10 tricks and, at each number, in spades, clubs, diamonds, hearts and no trumps.',
        'Misère (winning no tricks) ranks between 8 no trumps and 9 spades, and can only be bid as a first bid. If all three pass, raspasy is played.',
      ],
    },
    {
      titulo: 'The widow and the contract',
      texto: [
        'The auction winner shows the widow, keeps it and discards 2 cards. Then they declare their contract: equal to or higher than their bid.',
        'Each of the other two says whether they whist (play to take tricks off them) or pass. If both pass, the contract counts as made. Between them, the whisters must win 4 tricks against a 6, 2 against a 7, 1 against an 8 or a 9, and none against a 10.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow suit; if you can’t, you must play a trump; and if you can’t do that either, any card. The highest trump wins, or the highest card of the suit led.',
        'In raspasy there are no trumps and each plays for themselves: each trick you win adds 1 to your mountain.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The score',
      texto: [
        'Contracts are worth 2, 4, 6, 8 and 10 (6 to 10 tricks) and misère 10. If you make it, you add the value to your pulka; if you fail, you add the value to your mountain for each trick you are short.',
        'Whoever whists scores whists against the declarer: the value for each trick they win. If the whisters don’t reach their tricks, they add to their mountain.',
      ],
      ejemplo: 'contratos',
    },
    {
      titulo: 'Settling up',
      texto: [
        'The game ends when the three pulkas add up to 30. Each point of mountain (minus your pulka) above the average costs you 10 whists, and the whists the others owe you are added. Whoever ends with the highest balance wins.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the classic trick-taking game of Russia and Eastern Europe, born in the 19th century. Its name comes from the “preferred” suit, which in the first versions was worth more than the others.',
      ],
    },
  ],

  truco: [
    {
      titulo: 'The goal',
      texto: [
        'The most popular card game in Argentina and Uruguay, with the 40-card Spanish deck. It is played one-on-one or by four in partnerships, and each receives 3 cards.',
        'You win with good cards and with bluffs: you bet on the envido and on the truco. The first side to reach 30 points wins the game; the first 15 are the malas and the next 15, the buenas.',
      ],
    },
    {
      titulo: 'The cards and the tricks',
      texto: [
        'From highest to lowest: Ace of swords, Ace of clubs, 7 of swords, 7 of coins, threes, twos, Aces of cups and coins, Kings, Knights, Jacks, 7 of cups and clubs, sixes, fives and fours. You don’t have to follow suit.',
        'Whoever wins two of the three tricks wins the hand. If a trick is tied, it is parda: if the first is parda, the second decides; if the second is parda, whoever won the first wins; if everything is parda, the leader wins.',
      ],
      ejemplo: 'jerarquia',
    },
    {
      titulo: 'The envido',
      texto: [
        'With two cards of the same suit, your points are 20 plus their values (court cards are worth 0); if not, your highest card. It is only called on the first trick, before playing your card and before a truco is accepted.',
        'You can call envido (2), real envido (3) or falta envido (what the leading side needs to reach 30). The opponent accepts, refuses or raises: up to two envidos, then the real and finally the falta. If accepted, the points are compared and the highest wins; if refused, whoever called last collects what had been accepted before, or 1.',
      ],
      ejemplo: 'envido',
    },
    {
      titulo: 'The truco',
      texto: [
        'Without truco the hand is worth 1. With truco accepted it is worth 2, with retruco 3 and with vale cuatro 4. Only whoever accepted the last bet can raise, and whoever refuses gives the previous value.',
        'Envido comes first: if truco is called on the first trick and you haven’t played yet, you can call envido before answering.',
      ],
    },
    {
      titulo: 'Folding',
      texto: [
        'On your turn or when answering you can fold (go to the deck): the opponent wins the hand and collects what it is worth. At the end of the hand the envido is scored first and then the truco.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'With 30 or more envido, call it. Keep your high cards for the second trick if you already won the first.',
        'A truco with a bad hand can work: the opponent can’t see your cards. But if they accept, be ready to lose two points.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the most popular betting card game in Argentina, Uruguay and southern Brazil, where it arrived from Spain. Signals, the verses recited when calling and the art of deceiving your opponent are part of the game.',
      ],
    },
  ],

  schafkopf: [
    {
      titulo: 'The goal',
      texto: [
        'The traditional game of Bavaria, for four. It is played with 32 French cards: the Queens act as Ober and the Jacks as Unter. The cards are worth Ace 11, 10 10, King 4, Queen 3 and Jack 2: 120 in total.',
        'In each hand one player chooses the contract and their side must make 61 points or more. Chips are collected and paid, and after 12 hands whoever has most wins.',
      ],
    },
    {
      titulo: 'The contracts',
      texto: [
        'Starting with the player after the dealer, each passes or announces a contract higher than the one announced: Rufspiel, Wenz and Solo, from lowest to highest. Whoever announces the highest plays; if everyone passes, another hand is dealt.',
        'In the Rufspiel you call an Ace of clubs, spades or diamonds that you don’t have, of a suit in which you hold some card: whoever holds it is your partner, but nobody knows until it is played. In the Wenz and the Solo you play alone against the other three.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'In the Rufspiel, the trumps are, from highest to lowest, the Queens (clubs, spades, hearts and diamonds), the Jacks in the same order and the hearts. In the Solo, the same, with the suit you choose instead of hearts.',
        'In the Wenz only the four Jacks are trumps, and the Queens rank in their suit, between the King and the 9. In the other suits the order is Ace, 10, King, 9, 8 and 7.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow the suit led, and all the trumps count as one suit: if a Queen is led, you must play a trump. If you can’t, you play any card. The highest trump wins, or the highest card of the suit led.',
        'Whoever holds the called Ace must play it when its suit is led, can’t discard it on another suit until the last trick and, if they lead that suit, must lead the Ace.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The chips',
      texto: [
        'The Rufspiel is worth 10 and the Wenz and the Solo 50. Add 10 if the losers make 30 points or less (Schneider), another 10 if they win no tricks (Schwarz) and 10 for each Laufende: the consecutive highest trumps held by one side, from 3 (from 2 in the Wenz).',
        'In the Rufspiel, each loser pays the rate to one of the winners. In the Wenz and the Solo, the other three each pay the rate to the lone player, or collect it from them if they lose.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'For a Rufspiel four trumps with two Queens or Jacks are enough; call the Ace of the suit you hold fewest of. For a Solo you need six trumps or more.',
        'If you are the player, draw trumps early to take them from your opponents. If you are defending, lead the called suit so the Ace comes out and the partner is revealed.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the traditional game of Bavaria, in Germany, known since the 18th century. Its name means “sheep’s head”; some say it is because the points were kept by drawing a sheep’s head, but that is not certain.',
      ],
    },
  ],

  tressette: [
    {
      titulo: 'The goal',
      texto: [
        'The great trick-taking game of Italy. It is played by four, in partnerships: your partner sits opposite. The 40-card Spanish deck is used and each receives 10.',
        'Each hand 10 tricks are played and each side adds up the points of the cards it wins. The first side to reach 21 wins the game.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'There are no trumps. You must follow the suit led if you can; if not, you can play any card, but it doesn’t win.',
        'The highest card of the suit led wins. The order, from highest to lowest, is 3, 2, Ace, King, Knight, Jack, 7, 6, 5 and 4. Whoever wins the trick leads the next.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'The Ace is worth 1 point; the 3, the 2, the King, the Knight and the Jack, a third of a point each; the rest, nothing. The last trick is worth 1 more point.',
        'At the end of the hand, each side scores only whole points, without the leftover thirds: between the two they always add up to 11.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'The game',
      texto: [
        'It is played to 21. If both sides pass 21 in the same hand, the one with more wins; if they tie, another hand is played.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Aces are worth as much as three court cards: don’t let go of them if an opponent can take them with the 3 or the 2.',
        'Count the threes and twos that have been played: when your card is the highest left in its suit, the trick is yours. If the trick is safe for your partner, load it with points.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is an Italian trick-taking game, known since the 18th century and very popular in southern Italy. Its name, “three sevens”, is thought to come from an old play that rewarded collecting three sevens.',
      ],
    },
  ],

  scopa: [
    {
      titulo: 'The goal',
      texto: [
        'The most popular capture game in Italy, with the 40-card Spanish deck. It is played by two, by three each for themselves or by four in partnerships (Scopone).',
        'Cards are captured from the table and, at the end of each hand, points are given out. The first to reach 11 wins.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        'With two, each receives 3 cards and 4 are placed on the table; when both have run out of cards, another 3 are dealt until the deck runs out.',
        'With four (Scopone), each receives 10 cards and the table starts empty.',
      ],
    },
    {
      titulo: 'Capturing',
      texto: [
        'Cards are worth their number; the Jack 8, the Knight 9 and the King 10. You play a card: if there is one of the same value on the table, you take it; if not, you take several that add up to its value.',
        'Capturing is compulsory, and if there is a matching card you must take it rather than a sum. If you can’t capture, your card stays on the table.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'The scopa',
      texto: [
        'If you leave the table empty when capturing, you make a scopa: 1 point. The last play of the hand doesn’t count as a scopa.',
        'At the end of the hand, the cards left on the table go to the last player who captured.',
      ],
    },
    {
      titulo: 'The points',
      texto: [
        '1 point for having more than 20 cards, 1 for more than 5 coins, 1 for the seven of coins (settebello) and 1 for each scopa.',
        'And 1 for the primiera: add up the best card of each suit, with the 7 at 21, the 6 at 18, the Ace at 16, the 5 at 15, the 4 at 14, the 3 at 13, the 2 at 12 and the court cards at 10. The highest primiera wins.',
      ],
    },
    {
      titulo: 'With 3 players',
      texto: [
        'Everyone plays for themselves, with the same rules as with 2: 4 cards on the table and 3 to each player.',
        'The points for cards, coins and primiera go to whoever has more than each of the others; with a tie at the top, nobody gets them. With 4 it is always played in partnerships (Scopone).',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Sevens are worth a lot for the primiera: take them whenever you can, above all the 7 of coins.',
        'Don’t leave cards on the table that add up to 10 or less: your opponent could take them all at once and make a scopa.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the most popular games in Italy, known at least since the 18th century. “Scopa” means broom: you score a point every time you sweep the table.',
      ],
    },
  ],

  fiveHundred: [
    {
      titulo: 'The goal',
      texto: [
        'For four in partnerships: your partner sits opposite. 43 cards are used: 5 to Ace of each suit, the red fours and a joker.',
        'The side that reaches 500 points by making its contract wins. The side that drops to −500 loses.',
      ],
    },
    {
      titulo: 'The bidding',
      texto: [
        'Each receives 10 cards and 3 are left in the kitty. Bidding goes in turn: how many tricks (6 to 10) your side will win and with which trump, or no trumps. Each bid must be worth more than the previous one; whoever passes can’t bid again.',
        'Values go from 40 (6 spades) to 520 (10 no trumps): spades, clubs, diamonds, hearts and no trumps, each 20 more, and each extra trick, 100.',
        'Misère (250) and open misère (500, with your cards face up) are contracts to win no tricks, playing alone: your partner doesn’t play.',
      ],
      ejemplo: 'pujas',
    },
    {
      titulo: 'The kitty',
      texto: [
        'The auction winner takes the 3 cards of the kitty and discards 3. Then they lead the first trick.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'The joker is the highest trump; then the Jack of trumps and the other Jack of the same colour, which counts as a trump (not of its own suit); then Ace, King, Queen, 10…',
        'In no trumps, the joker wins any trick, but it can only be played if you are void in the suit led; if you lead it, you name the suit to be followed.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'The points',
      texto: [
        'You must follow suit. If your side makes its contract, it adds its value; if not, it subtracts it. With all 10 tricks at least 250 are added.',
        'The opponents add 10 for each trick they win, but they can’t go above 490: you have to win the game by playing a contract.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count your high trumps and your Aces, and count on one or two tricks from your partner.',
        'With the kitty, void yourself in a suit so you can trump.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was created by the United States Playing Card Company in 1904 from Euchre. It was the most popular trick-taking game in the United States until Bridge arrived, and today it is played above all in Australia.',
      ],
    },
  ],
} as const;
