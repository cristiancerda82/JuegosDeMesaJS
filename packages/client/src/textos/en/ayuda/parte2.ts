/** English guide, part 2: Julepe, Auction Tute, Spite and Malice, Oh Hell, Twenty-Nine, Hand and Foot, Briscola Chiamata and Thirty-One. */
export const PARTE2 = {
  tomate: [
    {
      titulo: 'The goal',
      texto: [
        'For 3 to 6, each on their own, with the 40-card Spanish deck. Everyone starts with 30 chips and gets 3 cards each hand: you must take at least one trick so you don’t get the “tomato”. Whoever has the most chips when the hands are over wins.',
      ],
    },
    {
      titulo: 'The turn-up',
      texto: [
        'The dealer puts 3 chips in the pot, deals 3 cards to each player and turns up the next one: the turn-up, which sets trumps. Before looking at their cards, the dealer may take the turn-up and drop a card; then they must play and need 2 tricks instead of one.',
      ],
    },
    {
      titulo: 'Play or pass',
      texto: [
        'Starting with the player after the dealer, each says whether they play or pass. Whoever passes sits that hand out and neither collects nor pays. If nobody plays, the pot stays for the next hand.',
      ],
    },
    {
      titulo: 'The stock hand',
      texto: [
        'If only one plays, those who passed may, in order, take the stock hand: the top 3 cards of the deck, to play against them. If nobody takes it, the player takes the pot without playing.',
        'The options choose how the stock hand is played: for the table, whoever takes it neither collects nor pays; for themselves, they play like anyone else.',
      ],
    },
    {
      titulo: 'Tricks',
      texto: [
        'Three tricks are played with the Brisca order: Ace, Three, King, Knight, Jack, 7, 6, 5, 4 and 2. You must follow suit and beat the winning card if you can; without the suit, you must trump and beat the highest trump; otherwise, any card.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Collecting and the tomato',
      texto: [
        'Each trick is worth a third of the pot. Whoever plays and takes no trick gets the tomato: they pay what the pot was worth, which goes to the next hand’s pot.',
      ],
      ejemplo: 'cobro',
    },
    {
      titulo: 'Tips',
      texto: [
        'With the Ace or Three of trumps, play: you will almost surely take a trick. With low cards and no trumps, pass. The stock hand for the table risks nothing: take it whenever you can.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Tomate is a trick game played all over Spain for its simplicity, and the ancestor of Julepe: Julepe is a Tomate with 5 cards where you need 2 tricks. In Spanish, “giving someone tomato” means leaving them without a single trick.',
      ],
    },
  ],
  julepe: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, for 3 to 6 players, each on their own. Everyone starts with 50 chips and whoever has most when the hands are over (12 by default) wins. Whoever runs out of chips is eliminated.',
      ],
    },
    {
      titulo: 'The deal and the pot',
      texto: [
        'Each receives 5 cards. The dealer’s last card is shown to everyone: its suit is trumps, and that card stays in their hand.',
        'At the start of each hand, the dealer puts 10 chips in the pot.',
        'Variants (in the options): with “Bailarla”, the dealer decides before looking at their cards, seeing only the turn-up, whether to dance it. If they dance it, they play for sure: each of their tricks is worth double (without exceeding what is left in the pot) and, if they don’t take 2, they pay a double julepe. With “Defending the pot”, if only one player plays before the dealer, the dealer defends the pot: they get a sixth card, let go of one without drawing and, if they don’t take 2 tricks, don’t pay julepe.',
      ],
    },
    {
      titulo: 'Do you play or pass?',
      texto: [
        'Looking at your cards, you decide whether to play the hand or pass. If you pass, you neither win nor lose anything that hand. The player after the dealer decides first, and the dealer last.',
        'If only one player wanted to play before the dealer, the dealer must play. If nobody wanted to, the dealer takes the pot.',
      ],
    },
    {
      titulo: 'The exchange',
      texto: [
        'Those who play can exchange any cards they want for others from the stock, while there are some left. Tap the cards you want to exchange and press the button.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        '5 tricks are played among those who play. The order is Brisca’s: Ace, 3, King, Knight, Jack, 7, 6, 5, 4 and 2. The highest trump wins or, if there is none, the highest card of the suit led.',
        'You must follow suit and beat the winning card if you can. If you don’t have that suit, you must play a trump, and beat the trump on the table if you can.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Collecting and the julepe',
      texto: [
        'Each trick is worth a fifth of the pot. But whoever plays and doesn’t take at least 2 tricks pays “julepe”: what the pot was worth, which goes to the next hand’s pot.',
        'For example: with a pot of 10, three play. Whoever takes 3 tricks collects 6, whoever takes 2 collects 4, and whoever takes none pays 10 in julepe.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play when you have high trumps or Aces: with the exchange you can improve the rest.',
        'With many players in the hand, it is harder to take two tricks: think it over before you enter.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a Spanish game of tricks and a pot, very popular in the 19th and 20th centuries, above all in the north of Spain. In Spanish, “dar un julepe” means to teach someone a lesson, and that is how whoever fails to win their two tricks and has to pay the pot feels.',
      ],
    },
  ],

  tuteSubastado: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck and 4 players, without fixed partnerships. In each hand the points to be made are auctioned, and the auction winner plays alone against the other three, who are partners that hand.',
        'It is paid in chips. Everyone starts at 0 and whoever has most when the hands are over (8 by default) wins.',
        'Variant (“3 players” option): as Núñez Elvira describes it, it is played among 3. The twos are removed and each receives 12 cards, the first bid is at least 70 and the tute is not declared. The bidder plays against the other two and collects from each, or pays them, one chip for every 10 points bid.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'Each receives 10 cards. The order and points are Tute’s: Ace (11), 3 (10), King (4), Knight (3) and Jack (2); the 7, 6, 5, 4 and 2 are worth no points. The tricks add up to 120, and the last one is worth 10 more.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'The bidding',
      texto: [
        'The player after the dealer speaks first. On your turn you pass or bid: the first bid is at least 60 and each one raises the previous by 10. Whoever passes can’t bid again.',
        'When the other three have passed, the last bidder wins the auction: they are the bidder. If all four pass, the cards are dealt again.',
      ],
    },
    {
      titulo: 'Trumps and the tricks',
      texto: [
        'The bidder looks at their hand, chooses the trump suit and leads the first trick.',
        'You must follow suit and beat the winning card if you can, even if it is a partner’s. If you don’t have that suit, you must play a trump, and beat the trump on the table if you can.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Declarations',
      texto: [
        'Whoever has just won a trick can declare, before leading, the King and the Knight of a suit: 40 if it is trumps and 20 if not. Declarations count for the declarer’s side.',
        'With the 4 Kings or the 4 Knights the tute is declared: if the bidder declares it, they make their bid on the spot; if someone else does, the bidder fails.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'Collecting',
      texto: [
        'The bidder makes it if their tricks, declarations and the 10 for the last trick reach what they bid. If they make it, they collect from each opponent one chip for every 10 points bid; if not, they pay that to each one.',
        'For example: with a bid of 80 they make 85 points. They collect 8 chips from each opponent: they win 24 and each loses 8.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count your Aces, your Threes and your declarations before bidding: it’s better to bid low and make it than to bid high and pay all three.',
        'If you are defending and the trick is already a partner’s, throw your point cards onto it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a modern version of Tute in which, before playing, the points each player commits to making are auctioned. The auction brings it close to contract games like Tresillo or Bridge, and it is very popular in Spain.',
      ],
    },
  ],

  spiteMalice: [
    {
      titulo: 'The goal',
      texto: [
        'A race for two with two French decks. Each has a pile of 20 cards with the top one face up: whoever empties it first wins.',
      ],
    },
    {
      titulo: 'The centre piles',
      texto: [
        'In the centre there are up to 4 shared piles. They start with an Ace and go up one at a time: 2, 3, 4… up to the Q. When one reaches the Q, it leaves the table.',
        'The Ks are wild cards: they count as whatever card is needed, also to start a pile.',
      ],
      ejemplo: 'escaleras',
    },
    {
      titulo: 'Your turn',
      texto: [
        'At the start you draw up to 5 cards. Then you play onto the centre piles as many cards as you like: from your hand, the top one of your pile or the top one of your discard piles. If you empty your hand, you draw another 5.',
        'The turn ends when you discard a card from your hand onto one of your 4 discard piles.',
        'To play, tap the card and then the centre pile or the discard pile.',
      ],
    },
    {
      titulo: 'The stock',
      texto: [
        'When the stock runs out, the completed piles are shuffled to form a new one. If there are none and nobody can move, the game ends in a draw.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Look for chains: play the cards from your hand and discard piles that leave a centre pile just below the card on your own pile.',
        'Watch the card on your opponent’s pile and don’t leave a centre pile at the rank just below it. Keep the Ks for when you need them.',
        'Discard in descending order (a 9 on a 10) so you can later play several in a row.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a patience game for two players, of the “Russian Bank” family, in which both play at the same time. Its name comes from the fact that it is also played to get in the other player’s way.',
      ],
    },
  ],

  ohHell: [
    {
      titulo: 'The goal',
      texto: [
        'For 3 to 7 players, each on their own, with the 52-card French deck. In each hand you must predict exactly how many tricks you will take.',
        'Whoever has most points at the end of the last hand wins.',
      ],
    },
    {
      titulo: 'The hands',
      texto: [
        'The first hand deals as many cards as possible leaving one (17 with 3 players, 12 with 4, 10 with 5, 8 with 6 and 7 with 7). Each hand deals one card fewer down to 1, and then they go back up to the maximum.',
        'After the deal the next card is turned face up: its suit is trumps.',
        'Variant (“Start with 1 card” option): the first hand has 1 card and each hand deals one more up to the maximum, where the game ends. It is shorter (12 hands with 4 players) and the big hands, which score most, come at the end.',
      ],
    },
    {
      titulo: 'The bids',
      texto: [
        'Starting to the dealer’s left, each player says how many tricks they will take, from 0 to the number of cards in hand.',
        'The dealer bids last and can’t choose the number that would make the bids add up to the cards dealt: someone always fails.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player to the dealer’s left leads. You must follow the suit led if you can; if not, you play any card, with no obligation to trump.',
        'The highest trump wins the trick or, if there is none, the highest card of the suit led. The Ace is the highest card of each suit.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'If you take exactly the tricks you bid, you score 10 plus your bid: bidding 0 and taking none is worth 10.',
        'If you take more or fewer, you score nothing.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count Aces and high trumps as sure tricks; Kings only count if there are few players.',
        'Once you have your tricks, play the highest card that doesn’t win to get rid of the danger.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is an English trick-taking game in which each player says how many tricks they will win, known at least since the early 20th century and under many names, such as “Up and Down the River”. Its name is what you say when you fail by one trick.',
      ],
    },
  ],

  twentyNine: [
    {
      titulo: 'The goal',
      texto: [
        'The great trick-taking game of India, for four in partnerships (you and your partner, opposite). It is played with 32 cards, from 7 to Ace.',
        'The side that reaches 6 game points wins; if a side drops to −6, the other wins.',
      ],
    },
    {
      titulo: 'Order and points',
      texto: [
        'In each suit, from highest to lowest: J, 9, Ace, 10, K, Q, 8 and 7. The J is worth 3 points, the 9 2, the Ace and the 10 1 each; the rest, nothing. There are 28 points in total.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'The bidding and trumps',
      texto: [
        'With 4 cards in hand, each player bids from 16 to 28 (the points their side promises to make) or passes. The winner chooses trumps in secret, or plays without trumps.',
        'The opponents can double the bid and the bidder redouble: the hand is worth 2 or 4 game points. Then 4 more cards are dealt.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow suit. If you can’t, you can play any card or ask for trumps: then they are revealed to everyone and you must play a trump if you have one.',
        'While trumps are hidden, trump cards don’t win tricks. Once trumps are revealed, whoever holds the K and Q of trumps can declare the pair: it lowers the bid by 4 if it belongs to the bidding side and raises it by 4 if it belongs to the other.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Game points',
      texto: [
        'If the bidding side makes at least its bid, it wins 1 game point (2 if doubled, 4 if redoubled); if not, it loses them.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count Jacks and nines before bidding: they are half the points. If your partner is winning the trick, throw your point cards onto it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a trick-taking game from India and Bangladesh, of the European Jass family, in which the J and the 9 are the strongest cards. It is very popular in northern India.',
      ],
    },
  ],

  handAndFoot: [
    {
      titulo: 'The goal',
      texto: [
        'American canasta for four in partnerships (you and your partner, opposite), with 5 decks and their jokers. Each player receives two piles of 11 cards: the hand, played first, and the foot, picked up once the hand runs out.',
        'The game has 4 rounds and the side with most points wins.',
      ],
    },
    {
      titulo: 'The turn',
      texto: [
        'Draw 2 cards from the stock, lay down what you like and discard one. If your side has already laid down and you hold two cards matching the top of the discard pile, you can take it: the three make a meld and you take the next 6 cards.',
        'Red threes go on the table as soon as you get them (they are worth 100) and you draw another card. A black 3 or a wild card on top of the discard pile freezes it.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'Melds and books',
      texto: [
        'A meld has 3 to 7 cards of the same rank (4 to Ace), with at least 2 naturals and at most 3 wild cards (twos and jokers); it can also be made of wild cards only. With 7 cards it is a book: clean without wild cards (500), dirty with them (300) or wild (1500).',
        'The first meld of each round must add up to at least 50, 90, 120 or 150 points. Until you reach it, you can undo it.',
      ],
      ejemplo: 'libros',
    },
    {
      titulo: 'The foot and going out',
      texto: [
        'When your hand runs out you pick up your foot: if it happened while laying down, you keep playing; if it happened when discarding, you play it on your next turn.',
        'With the foot, you can only run out of cards if your side has 2 clean books and 2 dirty ones: that is going out, it is worth 100 and ends the round. If not, keep at least 2 cards before discarding.',
      ],
    },
    {
      titulo: 'The points',
      texto: [
        'At the end of the round you add your laid-down cards, the books, the red threes and going out, and subtract what is left in your hand and in your foot if you didn’t pick it up. Joker 50, 2 and Ace 20, 8 to K 10, 4 to 7 and the black 3 5.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Getting to your foot early gives you 11 new cards. Keep wild cards to complete books, and check how many books your side still needs before running out of cards.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is an American variant of Canasta, from the late 20th century, in which each player has two piles of cards: the “hand” and the “foot”.',
      ],
    },
  ],

  briscolaChiamata: [
    {
      titulo: 'The goal',
      texto: [
        'Italian briscola for five, with the 40-card Spanish deck. In each hand, the auction winner plays with a secret partner against the other three.',
        'The game lasts 5 hands and whoever has most game points at the end wins.',
      ],
    },
    {
      titulo: 'Order and points',
      texto: [
        'In each suit, from highest to lowest: Ace, 3, King, Knight, Jack, 7, 6, 5, 4 and 2. The Ace is worth 11 points, the 3 10, the King 4, the Knight 3 and the Jack 2; the rest, nothing. There are 120 in total.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'The bidding',
      texto: [
        'With your 8 cards, you bid a card lower than the last one, from Ace down to 2, or pass (and can’t bid again). The lower the card, the weaker your partner will be. Each card bid requires making 61 points.',
        'After the 2 the bidding goes by points: “2 with 62”, “2 with 63”… up to 120. If the first four pass, the dealer must bid the Ace.',
      ],
    },
    {
      titulo: 'The call',
      texto: [
        'The auction winner names a suit: the card of their bid in that suit is the called card, and that suit is trumps. Whoever holds it is their partner, but doesn’t say so: it becomes known when they play it.',
        'If you call a card you hold yourself, you play alone against the other four.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You don’t have to follow suit: you can play any card. The highest trump wins or, if there is none, the highest card of the suit led.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Game points',
      texto: [
        'If the caller’s side reaches its bid, the caller wins 2 game points, their partner 1, and each of the others loses 1. If not, the other way round. Playing alone, the caller wins or loses 4.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Call in your longest suit: you’ll have many trumps. Until the partner is known, watch who loads points onto the caller’s tricks.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is Italian Briscola for five players. The auction winner “calls” a card, and its holder is their secret partner: “chiamata” means “called”.',
      ],
    },
  ],

  treintaYUno: [
    {
      titulo: 'The goal',
      texto: [
        'For 2 to 6 players with the French deck. Each has 3 cards and 3 lives: in each round, the worst hand loses a life. The last one left with lives wins.',
      ],
    },
    {
      titulo: 'The value of the hand',
      texto: [
        'Count the highest total of cards in a single suit: the Ace is worth 11, court cards 10 and the rest their number. The maximum is 31 (the Ace and two 10-point cards of the same suit).',
        'Three cards of the same rank are worth 30.5.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'The turn',
      texto: [
        'Tap the stock or the discard pile to draw a card and then tap the card from your hand that you discard (you can’t give back the one you just took from the discard pile).',
        'Instead of drawing, you can knock if you think you won’t have the worst hand. Then each of the others plays one last turn and the hands are shown.',
      ],
    },
    {
      titulo: 'With a widow',
      texto: [
        'Variant (“With a widow” option): there is no drawing or discarding. There are three face-up cards on the table, the “widow”, and on your turn you swap one of your cards for one from the widow, swap all three for all three, pass or knock.',
        'If everyone passes in a row, the widow is set aside and three new cards are put out from the stock. The rest is the same: knocking, the others’ last turn and the lives.',
      ],
      ejemplo: 'viuda',
    },
    {
      titulo: 'The lives',
      texto: [
        'When the hands are shown, whoever has the lowest one loses a life; if several tie at the bottom, they all lose one. Whoever runs out of lives is out.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Collect high cards in one suit and knock early if you have a good hand: the more turns go by, the more the others improve. Watch what your opponents take from the discard pile.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the oldest card games in Europe: it was already known in the 15th century, and in Spain it was played in the Golden Age. The aim is to make 31 with cards of a single suit.',
      ],
    },
  ],
} as const;
