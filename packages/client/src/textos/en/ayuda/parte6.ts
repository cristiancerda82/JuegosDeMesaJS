/** English guide, part 6: Kings in the Corner, Go Fish, Bridge, Skat, Sixty-Six, Schnapsen, Belote, Cribbage and Big Two. */
export const PARTE6 = {
  kingsCorner: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 4 players, each on their own, with the 52-card French deck. Whoever runs out of cards first wins.',
      ],
    },
    {
      titulo: 'The table',
      texto: [
        'Each receives 7 cards. The stock stays in the centre and, around it, 4 cards face up in a cross. The 4 corners start empty.',
      ],
    },
    {
      titulo: 'The piles',
      texto: [
        'On a card you place another one rank lower and of the opposite colour: a red 7 on a black 8, a black 6 on that 7… The Ace is lowest and the K highest.',
        'The corners can only be started with a K. A gap in the cross takes any card.',
      ],
      ejemplo: 'pilas',
    },
    {
      titulo: 'The turn',
      texto: [
        'At the start of your turn you draw a card from the stock. Then you play as many cards as you like and, when you don’t want to play any more, you pass.',
        'You can also move a whole pile of the cross onto another pile if its first card fits; its place is left free for any card. Tap the pile and then the destination.',
      ],
    },
    {
      titulo: 'The end',
      texto: [
        'Whoever plays their last card wins. If the stock runs out and everyone passes in a row without playing, whoever has fewest cards wins.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Move piles to open gaps: in a gap you can start a sequence with your own cards.',
        'Keep the Ks for the corners and don’t leave gaps that suit your opponent.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 20th-century American game, like a group solitaire, in which the Kings are placed in the corners and descending sequences are built from them.',
      ],
    },
  ],

  pesca: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 6 players, each on their own, with the 52-card French deck. You have to collect books: the four cards of the same rank.',
        'Whoever has most books when all 13 have been laid down wins.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        'With 2 or 3 players 7 cards are dealt to each; with 4 to 6, 5. The rest forms the pond, face down.',
      ],
    },
    {
      titulo: 'Asking',
      texto: [
        'On your turn you ask an opponent for all their cards of a rank you hold at least one of: tap the rank in your hand and then the opponent.',
        'If they have any, they give you them all and you ask again. If not, they say “Go fish!” and you draw a card from the pond: if it is the rank you asked for, you show it and carry on; if not, it is the turn of the player on your left.',
      ],
      ejemplo: 'pedir',
    },
    {
      titulo: 'Books and cards',
      texto: [
        'As soon as you collect the four cards of a rank, you lay them down in front of you.',
        'If you run out of cards, you draw one from the pond and carry on; if the pond is empty, you are out until the end.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Watch what the others ask for: whoever asks for a rank has it. If it is your turn later, ask them for it.',
        'Whoever said “Go fish!” didn’t have that rank; don’t ask them for it until they draw again.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a very well-known children’s game in which you ask the others for cards to collect four of a kind. When they don’t give them to you, you “go fishing” in the pile.',
      ],
    },
  ],

  bridge: [
    {
      titulo: 'The goal',
      texto: [
        'Four players in two partnerships: your partner sits opposite. It is played with the 52-card French deck and each receives 13 cards.',
        'Each deal, the partnerships bid for a contract and then the 13 tricks are played. The partnership with most points at the end of Chicago (4 deals per cycle) wins.',
      ],
    },
    {
      titulo: 'The auction',
      texto: [
        'The dealer starts. Each bid says how many tricks over 6 your partnership commits to taking (1 to 7) and in which denomination: ♣, ♦, ♥, ♠ or NT (no trumps), from lowest to highest.',
        'Each bid must be higher than the previous one: at a higher level, or at the same level with a higher denomination. You can also pass, double the opponents’ bid or redouble if you are doubled.',
        'The auction ends with three passes in a row after a bid. If all four pass, the cards are dealt again.',
      ],
    },
    {
      titulo: 'Declarer and dummy',
      texto: [
        'The contract is played by the player of the winning partnership who first named its denomination: the declarer. The player to their left leads.',
        'After the first card, the declarer’s partner lays their hand face up: it is dummy. The declarer plays the cards of both hands.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow the suit led if you can; if not, you play any card. The highest trump wins or, if there is none, the highest card of the suit led (the Ace is highest).',
        'In no trumps there are no trumps: the highest card of the suit led always wins.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'If you make it, each trick of the contract is worth 20 in ♣ and ♦, 30 in ♥ and ♠, and in no trumps 40 for the first and 30 for the rest. With 100 or more it is game: a 300 bonus, or 500 if you are vulnerable; if not, it is a part score and worth 50.',
        'Slams give more: 500 or 750 for a small slam (level 6) and 1000 or 1500 for a grand slam (level 7). Overtricks add what a trick is worth.',
        'If you go down, the opponents score 50 for each trick short, or 100 if you are vulnerable. Doubling and redoubling multiply the points and the penalties.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Chicago and vulnerability',
      texto: [
        'Each cycle has 4 deals: on the first nobody is vulnerable, on the second and third the dealer’s partnership, and on the fourth both.',
        'Being vulnerable gives bigger bonuses for games and slams, but the penalties are also bigger.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count your high-card points: Ace 4, K 3, Q 2 and J 1. With 12 or more you can open; with 15–17 and a balanced hand, 1 NT.',
        'Between the two of you, 25 points usually give game (3 NT or 4 in a major with 8 cards between you) and 33, a small slam.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It comes from Whist. Contract Bridge, the one played today, was created by Harold Vanderbilt in 1925 during a boat trip. It is the card game with the most competitions in the world, with olympiads and world championships.',
      ],
    },
  ],

  skat: [
    {
      titulo: 'The goal',
      texto: [
        'Three players with 32 cards of the French deck, 7 to Ace. In each hand, one plays alone (the declarer) against the other two.',
        'The declarer adds the value of their game if they win and subtracts double if they lose. After the chosen rounds, whoever has most points wins.',
      ],
    },
    {
      titulo: 'The bidding',
      texto: [
        'Each receives 10 cards and 2 are left face down: the Skat. The player to the dealer’s left is Vorhand, the next Mittelhand and the dealer Hinterhand.',
        'Mittelhand bids to Vorhand (18, 20, 22, 23, 24, 27…) and Vorhand answers “yes” or passes. The one left faces Hinterhand. The winner is the declarer.',
        'If nobody bids, Vorhand can play for 18 or pass, and the cards are dealt again.',
      ],
    },
    {
      titulo: 'The Skat and the game',
      texto: [
        'The declarer can pick up the Skat and discard 2 cards, or play hand without looking at it. The points in the Skat are theirs.',
        'Then they choose the game: a trump suit, Grand (only the Js are trumps) or Null (take no tricks). Playing hand they can announce schneider, schwarz or ouvert.',
      ],
    },
    {
      titulo: 'The cards and the tricks',
      texto: [
        'The four Js are the highest trumps: J♣, J♠, J♥ and J♦. Then come the Ace, 10, K, Q, 9, 8 and 7. The Js count as trumps, not as their suit.',
        'You must follow the suit led if you can, but there is no obligation to trump. The cards are worth Ace 11, 10 10, K 4, Q 3 and J 2: 120 in total.',
        'In Null there are no trumps and the order is A, K, Q, J, 10, 9, 8 and 7.',
      ],
      ejemplos: ['jotas', 'baza'],
    },
    {
      titulo: 'Winning and the game value',
      texto: [
        'The declarer wins with 61 points or more. If the loser makes 30 or less it is schneider, and if they take no tricks, schwarz.',
        'The value is the base (♦ 9, ♥ 10, ♠ 11, ♣ 12, Grand 24) times the multiplier: the consecutive Js they hold or lack from the Jack of clubs, plus 1 for the game and 1 each for hand, schneider, schwarz and every announcement. Null is worth 23, 35 hand, 46 ouvert or 59 ouvert hand.',
        'If the game is worth less than the bid, the declarer loses.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Bid with Js and a long suit, or with several Js and Aces for a Grand. Work out the value before raising further.',
        'As a defender, if your partner is winning the trick and you play last, throw your highest-scoring cards onto it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was born in Altenburg, in Germany, around 1810, and it is the German national game; in Altenburg there is even a fountain dedicated to it. Its name comes from the Italian “scartare”, to discard, because of the two cards set aside.',
      ],
    },
  ],

  sixtySix: [
    {
      titulo: 'The goal',
      texto: [
        'The German classic for two from which Schnapsen was born. It is played with 24 cards: Ace, 10, K, Q, J and 9 of each suit, worth 11, 10, 4, 3, 2 and 0.',
        'Whoever reaches 66 points with their tricks and declarations wins the hand, and whoever scores 7 game points wins the game.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'The deal and the tricks',
      texto: [
        'Each receives 6 cards and the next one is placed face up: its suit is trumps. While there is stock you can play any card, and after each trick the winner draws first.',
        'If you hold the 9 of trumps, when leading you can exchange it for the turned-up card.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Declarations and closing',
      texto: [
        'When leading, if you hold the K and Q of a suit you can declare them: 20 points, or 40 in trumps, and you lead one of the two. Declarations count once you have a trick.',
        'You can also close the stock: from then on you must follow suit, win if you can and trump if you are void, and you have to reach 66.',
      ],
    },
    {
      titulo: 'Ten for the last trick',
      texto: [
        'If the stock runs out without being closed, the rules also become strict, and whoever wins the last trick scores 10 more points.',
      ],
    },
    {
      titulo: 'Game points',
      texto: [
        'The winner of the hand scores 1 point, 2 if the other didn’t reach 33 and 3 if they took no tricks. If whoever closed doesn’t reach 66, the other scores 2 (or 3).',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Nines are worth nothing: use them to lose tricks without giving points away.',
        'Keep your Aces and tens for when the stock is closed, and close when you know you’ll reach 66.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a very old German game; the story goes that it was born in Paderborn in the 17th century. It is called that because whoever reaches 66 points wins the hand, and Schnapsen and other central European games come from it.',
      ],
    },
  ],

  schnapsen: [
    {
      titulo: 'The goal',
      texto: [
        'A trick-taking game for two with 20 cards of the French deck: Ace, 10, K, Q and J of each suit. Whoever reaches 66 points first wins the hand.',
        'Each hand gives 1, 2 or 3 game points, and whoever reaches 7 first wins the game.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'The order is Ace (11 points), 10 (10), K (4), Q (3) and J (2). The turned-up card, face up under the stock, sets trumps.',
        'The highest trump wins the trick or, if there is none, the highest card of the suit led. After each trick the winner draws first.',
      ],
      ejemplos: ['valores', 'baza'],
    },
    {
      titulo: 'With the stock open',
      texto: [
        'While there are cards in the stock you can play any card, without following suit.',
        'When leading, if you hold the J of trumps you can exchange it for the turned-up card.',
        'When leading, if you hold the K and Q of a suit you can declare them: 20 points, or 40 in trumps. Then you lead one of the two. The declaration points count once you have won a trick.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'Closing the stock',
      texto: [
        'When leading you can close the stock: no more cards are drawn and play continues as when the stock runs out, with strict rules.',
        'With strict rules you must follow suit and win the trick if you can; without the suit, you must trump.',
        'If you close, you have to reach 66. If you don’t, your opponent wins the hand.',
      ],
    },
    {
      titulo: 'Game points',
      texto: [
        'Whoever wins the hand scores 3 if the opponent took no tricks, 2 if they made fewer than 33 points and 1 otherwise.',
        'If nobody reaches 66 with the stock exhausted, whoever takes the last trick wins. If whoever closed doesn’t make it, the opponent scores 2, or 3 if they had no tricks when the stock was closed.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'With the stock open, lead low cards and keep your trumps and pairs for declaring.',
        'Close the stock when your 66 is almost certain, above all if your opponent hasn’t taken any tricks yet.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the classic game of Austria and the countries of the former Austro-Hungarian Empire, of the Sixty-Six family. Its name comes from “Schnaps”, brandy: it was played for a glass.',
      ],
    },
  ],

  belote: [
    {
      titulo: 'The goal',
      texto: [
        'Four players in two partnerships: your partner sits opposite. It is played with 32 cards of the French deck, 7 to Ace, and the aim is to make more points in tricks with your partner than the other side.',
        'The side with most points at the end of a hand in which either reaches 501 wins.',
      ],
    },
    {
      titulo: 'Choosing trumps',
      texto: [
        'Each receives 5 cards and one is placed face up: the turned-up card. In turn, each player can take it, and its suit becomes trumps. If everyone passes, there is a second round to name any other suit; if everyone passes again, the cards are dealt again.',
        'Whoever chooses trumps takes the turned-up card and 2 more cards, and the others 3: everyone ends up with 8.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'In trumps the J (20 points) and the 9 (14) rule, followed by the Ace (11), 10 (10), K (4), Q (3), 8 and 7.',
        'In the other suits the order is Ace (11), 10 (10), K (4), Q (3), J (2), 9, 8 and 7. The cards add up to 152 points, and the last trick is worth 10 more.',
      ],
      ejemplo: 'triunfo',
    },
    {
      titulo: 'Playing the tricks',
      texto: [
        'You must follow the suit led. If trumps are led, you must go higher: play a higher trump if you have one.',
        'If you are void in the suit, you must trump (overtrumping if there is already one), unless your partner is winning the trick.',
        'If you hold the K and Q of trumps, when you play them you say “Belote” and “Rebelote” and your side scores 20.',
      ],
      ejemplos: ['baza', 'belote'],
    },
    {
      titulo: 'The points',
      texto: [
        'The side that chose trumps must make at least as many points as the other. If it does, each side scores its own.',
        'If not, it is “inside”: the opponents score all 162. If a side takes all 8 tricks, it is capot and scores 252.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Take with the J or the 9 of trumps and at least two more trumps. Aces in other suits help a lot.',
        'When the trick is already your partner’s and you play last, throw your highest-value cards onto it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the most popular card game in France, known since the early 20th century. It comes from trick-taking games of the Netherlands, such as Klaverjas, in which the J and the 9 of trumps are the strongest cards.',
      ],
    },
  ],

  cribbage: [
    {
      titulo: 'The goal',
      texto: [
        'Two players with the French deck. Points are scored when playing the cards and when counting the hand, and the first to reach 121 wins, even in the middle of a hand.',
        'Each receives 6 cards and puts 2 in the crib, an extra hand that counts for the dealer. Then the starter is turned up, which counts for every hand; if it is a J, the dealer scores 2.',
      ],
    },
    {
      titulo: 'Playing the cards',
      texto: [
        'In turn, each plays a card and its value is added (the Ace 1, court cards 10) without going over 31. You score 2 if you reach 15 or 31, 2 for a pair with the previous card (6 for a pair royal, 12 for a double pair royal) and 1 per card if the last ones form a run of 3 or more, even out of order.',
        'If none of your cards fits, you say “go” and the other continues as long as they can; the last to play scores 1. The count goes back to 0, and the last card of the hand also scores 1.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'The show',
      texto: [
        'At the end, the hands are counted with the starter: first the non-dealer’s hand, then the dealer’s and finally their crib. Each combination adding up to 15 is worth 2; each pair, 2; each run, 1 per card; a flush, 4 (5 with the starter; in the crib, only 5), and the J of the starter’s suit, 1.',
      ],
      ejemplo: 'recuento',
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep fives and pairs, and if the crib is your opponent’s, don’t give them fives or cards that make 15.',
        'When playing, avoid leaving the count at 5 or 21: a 10 from your opponent gives them 15 or 31.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is attributed to the English poet John Suckling, around 1630, from an older game called “Noddy”. The score is kept with pegs on a board with holes, and it was very popular among sailors.',
      ],
    },
  ],

  bigTwo: [
    {
      titulo: 'The goal',
      texto: [
        'Four players, each on their own, with the whole French deck: 13 cards each. You must run out of cards before anyone else.',
        'At the end of each hand, the others score a point for each card they have left (double with 10 or more, triple with 13). When someone reaches 50, whoever has fewest points wins.',
      ],
    },
    {
      titulo: 'The order',
      texto: [
        'From lowest to highest: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A and 2. With equal ranks the suit breaks the tie: ♦, ♣, ♥ and ♠, from lowest to highest.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'The plays',
      texto: [
        'You can play a single card, a pair, a triple or a five-card hand. Five-card hands, from lowest to highest: straight (5 consecutive ranks, no wrapping), flush (5 of the same suit), full house (a triple and a pair), four of a kind (four equal plus one) and straight flush.',
        'A play can only be beaten by another with the same number of cards and higher.',
      ],
      ejemplo: 'jugadas',
    },
    {
      titulo: 'The rounds',
      texto: [
        'Whoever holds the 3♦ starts, and their first play must include it. In turn, each beats the play on the table or passes; passing doesn’t stop you playing later.',
        'When the other three pass in a row, whoever made the last play leads with whatever they like.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid of your low cards early in pairs or five-card hands, and keep your 2s to regain the lead when needed.',
        'If an opponent has few cards left, don’t let them lead with singles: play strong.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was born in southern China in the mid-20th century and is very popular in Hong Kong, Taiwan and Southeast Asia. It is called that because the 2 is the highest card.',
      ],
    },
  ],
} as const;
