/** English guide, part 5: Barbu, Klaverjas, Jass, Piquet, Sueca, French Tarot, Doppelkopf and Bezique. */
export const PARTE5 = {
  barbu: [
    {
      titulo: 'The goal',
      texto: [
        'For four players, each against all, with 52 cards. Each receives 13.',
        'In each hand, the dealer chooses a contract among those not yet played. After 7 hands all seven have been played and whoever has most points wins.',
      ],
    },
    {
      titulo: 'The trick contracts',
      texto: [
        'The dealer leads and you must follow suit. The highest card of the suit led wins the trick (the Ace is highest).',
        'No tricks: −2 per trick. No hearts: −2 per heart and −6 for the Ace of hearts. No Queens: −6 per Queen. No King of hearts: −20 to whoever takes it. No last two: −10 for the second-to-last trick and −20 for the last.',
        'In no hearts and no King of hearts you can’t lead hearts if you have other suits, and in the King one, if you can’t follow suit and hold it, you must play it. The hand ends as soon as no penalty cards are left.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Trumps',
      texto: [
        'The dealer chooses the trump suit and each trick is worth +5. If you are void in the suit led, you must trump and, if there is already a trump in the trick, overtrump if you can.',
      ],
    },
    {
      titulo: 'Dominoes',
      texto: [
        'It is played from the Jacks. A Jack opens the row of its suit; then the next and the previous card of each row fit (from 2 to Ace).',
        'If you have no card that fits, you pass. The first to run out of cards scores +45, the second +20, the third +5 and the last −5.',
        'Variant (“Dominoes: choose the rank” option): the dealer, when choosing dominoes, decides which rank opens the rows, from 2 to Ace, instead of the Jacks. The rows grow the same way, and if they start with the Ace or the 2 they only grow in one direction. Choose the rank you hold most of, ideally with consecutive cards.',
      ],
      ejemplo: 'domino',
    },
    {
      titulo: 'Tips',
      texto: [
        'Choose first the contracts that suit you best: trumps with a long suit and Aces, dominoes with Jacks and consecutive cards.',
        'In the negative contracts, get rid of high cards and penalty cards early when you can’t follow suit.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 20th-century French trick-taking game, with seven different contracts in each round. Its name, “the bearded one”, comes from the King of hearts, who is drawn with a beard.',
      ],
    },
  ],

  klaverjas: [
    {
      titulo: 'The goal',
      texto: [
        'The card game of the Netherlands. It is played by four, in partnerships: your partner sits opposite. 32 cards are used, 7 to Ace of each suit.',
        '8 hands are played and the side with most points at the end wins.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'Each receives 8 cards and a suit is proposed at random. In turn, each says whether they play with that trump or pass. The first to play makes their side the one playing the hand.',
        'If all four pass, the player after the dealer must play and chooses whichever suit they like. The player after the dealer always leads.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'In trumps, the Jack (20 points) is highest and the 9 (14) second; then come Ace 11, 10 10, King 4, Queen 3, 8 and 7.',
        'In the other suits: Ace 11, 10 10, King 4, Queen 3, Jack 2, 9, 8 and 7. The last trick is worth 10 more: 162 per hand.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow suit. If you can’t, you must trump, even if the trick is your partner’s.',
        'If there is already a trump in the trick, you must play a higher one if you can; if you can’t, you don’t play a lower one unless you only have trumps left. If trumps are led, you must also go higher.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Roem',
      texto: [
        'Whoever wins a trick scores the roem of its cards: a sequence of 3 in the same suit 20, of 4 50; four of a kind 100 (four Jacks 200); the King and Queen of trumps together (stuk) 20.',
        'Winning all 8 tricks (pit) is worth 100 more roem.',
      ],
      ejemplo: 'roem',
    },
    {
      titulo: 'Nat',
      texto: [
        'The playing side must score more points (cards and roem) than the other. If not, it is “nat”: the other side takes all 162 and all the roem of the hand.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play with the proposed trump if you hold the Jack or the 9 and another trump or two.',
        'If the trick is your partner’s, load it with a 10 or an Ace. Be careful not to give roem away to your opponents.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the most popular trick-taking game in the Netherlands, known since the 18th century, and related to Belote and Jass. “Klaver” means clover (clubs).',
      ],
    },
  ],

  jass: [
    {
      titulo: 'The goal',
      texto: [
        'Schieber is the most played Jass in Switzerland. It is played by four, in partnerships: your partner sits opposite. 36 cards are used, 6 to Ace of each suit.',
        'The first side to reach 1,000 points wins, at the moment it reaches them, even in the middle of a hand.',
      ],
    },
    {
      titulo: 'Choosing the mode',
      texto: [
        'Each receives 9 cards. The player after the dealer chooses the mode: a trump suit, Obenabe (no trumps, the Ace is highest) or Undenufe (no trumps, the 6 is highest).',
        'If they don’t like their hand, they can pass the choice to their partner (Schieben), who must choose. Whoever had the choice always leads.',
        'Points are multiplied: diamonds and clubs ×1, hearts and spades ×2, Obenabe and Undenufe ×3.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'In trumps, the Jack (Buur, 20 points) is highest and the 9 (Nell, 14) second; then come Ace, King, Queen, 10, 8, 7 and 6.',
        'In the other suits the order is the normal one: Ace 11, King 4, Queen 3, Jack 2 and 10 10. In Obenabe and Undenufe the 8 is worth 8, and in Undenufe the 6 is worth 11 and the Ace nothing.',
        'Each hand gives out 157 points with the 5 for the last trick. Whoever takes all 9 tricks (Match) scores 257.',
      ],
      ejemplo: 'triunfo',
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow the suit led, but you can always play a trump even if you have the suit. If you are void, any card.',
        'If trumps are led, you must play a trump, unless the only one you have is the Jack: the Buur is never compulsory.',
        'You can’t play a trump lower than one already in the trick, unless you only have trumps left.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Weis and Stöck',
      texto: [
        'Declarations are compared automatically at the end of the first trick: sequences in the same suit (3 cards 20, 4 cards 50, 5 cards 100…) and four of a kind (Jacks 200, nines 150, Aces, Kings, Queens or tens 100).',
        'Only the side with the best declaration scores, and it scores all of its own. The King and Queen of trumps in the same hand (Stöck) are worth 20 when the second one is played.',
      ],
      ejemplo: 'weis',
    },
    {
      titulo: 'Tips',
      texto: [
        'Choose trumps with the Jack and the 9 of the suit; if nothing is clear, pass to your partner.',
        'If the trick is your partner’s, load it with a 10 or an Ace. Keep the Buur: no card beats it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the national game of Switzerland. It is thought to have arrived from the Netherlands at the end of the 18th century, and its name was that of the trump Jack, the strongest card.',
      ],
    },
  ],

  piquet: [
    {
      titulo: 'The goal',
      texto: [
        'For two players, with 32 cards: 7 to Ace of each suit. The order is A, K, Q, J, 10, 9, 8 and 7.',
        'A rubber of 6 hands is played. In each, points are scored for the combinations in hand and for the tricks. Whoever scores most wins.',
      ],
    },
    {
      titulo: 'The exchange',
      texto: [
        'Each receives 12 cards and 8 are left in the talon. The non-dealer is the elder: they discard 1 to 5 cards and draw as many.',
        'Then the younger can exchange at most the ones left, or none. Tap the cards you want to discard and then “Draw”.',
      ],
    },
    {
      titulo: 'The declarations',
      texto: [
        'The point: the longest suit wins (if tied, the one that adds up to more: Ace 11, court cards 10). It is worth as many points as cards.',
        'The sequence: the longest run in one suit wins, of 3 or more. It is worth 3, 4, or 10 more than its length with 5 or more; the winner also scores their other sequences.',
        'The set: three or four equal cards from 10 to Ace. Four of a kind wins (worth 14) and, if not, the highest (worth 3); the winner also scores their other sets.',
      ],
      ejemplo: 'declaraciones',
    },
    {
      titulo: 'The tricks',
      texto: [
        'The elder leads. You must follow suit; there are no trumps. Leading to a trick is worth 1, winning a trick the other led to is worth 1 and the last trick is worth 1 more.',
        'Whoever wins most tricks scores 10; whoever wins them all (capot), 40.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Repique and pique',
      texto: [
        'Repique: if you reach 30 with declarations alone and the other has won none, you score 60 more.',
        'Pique: if you are the elder and reach 30 before the other scores anything in the hand, you score 30 more.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'When exchanging, keep the longest suit, the sequences and the Aces, Kings and Queens. As elder, almost always exchange all 5.',
        'Win tricks with just the right card and lead your longest suit.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the oldest card games still played, known in France since the 16th century. The short 32-card deck, from 7 to Ace, was used for it.',
      ],
    },
  ],

  sueca: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by four, in partnerships: your partner sits opposite. 40 French cards are used, without eights, nines or tens.',
        'Each hand 10 tricks are played and the side that makes more than 60 points wins games. The first side to reach 4 games wins the match.',
      ],
    },
    {
      titulo: 'The cards',
      texto: [
        'The order, from highest to lowest, is A, 7, K, J, Q, 6, 5, 4, 3 and 2: the 7 beats the King.',
        'The Ace (11), the 7 (10), the King (4), the Jack (3) and the Queen (2) score points. There are 120 in total.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Trumps',
      texto: [
        'Each receives 10 cards. The dealer’s last card is shown: its suit is trumps, and the card stays theirs until they play it.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player after the dealer leads. You must follow the suit led; if you can’t, you can play any card, including a trump.',
        'The highest trump wins the trick or, if there is none, the highest card of the suit led. Whoever wins it leads the next.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The games',
      texto: [
        'At the end of the hand, the side with 61 to 90 points wins 1 game; with 91 to 119, 2 games; and with all 120, 4 games. At 60 to 60 nobody wins.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'If the trick is your partner’s, load it with an Ace or a 7. If it is an opponent’s, don’t give points away.',
        'Keep your trumps to catch your opponents’ Aces and sevens.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the most popular trick-taking game in Portugal, and it is played in partnerships with 40 cards. Its name means “Swedish”, although nobody really knows why.',
      ],
    },
  ],

  tarot: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 3, 4 or 5 with the Tarot deck: the four suits with Jack, Knight, Queen and King, 21 trumps and the Excuse.',
        'In each hand, one player (the taker) bids a contract against the rest. The game lasts a round in which everyone deals twice, and whoever has most points wins.',
      ],
    },
    {
      titulo: 'The bidding',
      texto: [
        'Each, in order and only once, passes or bids higher: Petite (×1), Garde (×2), Garde sans le chien (×4) or Garde contre le chien (×6). Whoever bids highest is the taker; if everyone passes, the hand is void.',
        'With 5 players, the taker calls a King they don’t hold: whoever holds it plays with them, secretly, until it is played.',
      ],
    },
    {
      titulo: 'The dog',
      texto: [
        'In Petite and Garde, the dog is shown and the taker keeps it, discarding as many cards (neither Kings nor the 1, the 21 or the Excuse; trumps only if they have nothing else).',
        'In Garde sans, the dog counts for the taker unseen; in Garde contre, it counts for the defence.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow the suit led. If you can’t, you must play a trump, higher than those in the trick if you can. Without the suit or trumps, you play what you like.',
        'The Excuse can always be played: it never wins and goes back to your side, which gives half a point in exchange.',
        'With many trumps you can show a poignée on your first turn: it is worth 20, 30 or 40 to the side that wins the hand.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'Kings and oudlers (the 1, the 21 and the Excuse) are worth 4.5; Queens 3.5; Knights 2.5; Jacks 1.5; the rest 0.5. 91 in total.',
        'The taker needs 56 without oudlers, 51 with one, 41 with two and 36 with three. The hand is worth (25 + the difference) times the contract’s multiplier; they collect from or pay each defender.',
        'Petit au bout: whoever wins the last trick with the 1 of trumps scores 10 times the multiplier.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Tips',
      texto: [
        'Bid with high trumps and oudlers: the 21 and the Excuse are never lost. Protect the Petit: if it gets caught, you lose it.',
        'If your side is winning the trick, load it with a King or a Queen.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Tarot cards were born in Italy in the 15th century for playing, not for fortune-telling: the esoteric use came much later. French Tarot, with its 21 trumps and the Excuse, is very popular in France.',
      ],
    },
  ],

  doppelkopf: [
    {
      titulo: 'The goal',
      texto: [
        'For four players, with 48 cards: the A, 10, K, Q, J and 9 of each suit, two copies of each. They are worth A 11, 10 10, K 4, Q 3, J 2 and 9 nothing: 240 points in total.',
        '8 hands are played and whoever scores most wins. In each hand, a side wins or loses according to the card points it takes in tricks.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'Trumps, from highest to lowest: the 10 of hearts, the Queens (♣, ♠, ♥, ♦), the Jacks (in the same order) and the A, 10, K and 9 of diamonds.',
        'The other suits are clubs and spades (A, 10, K and 9) and hearts (A, K and 9). You must follow the suit led (trumps are one suit); if you can’t, you play what you like. With two equal cards, the first one wins.',
      ],
      ejemplos: ['triunfos', 'baza'],
    },
    {
      titulo: 'Secret partnerships',
      texto: [
        'The two who hold the Queens of clubs form the Re side, and the other two the Contra side. You know your side, but not who your partner is until a Queen of clubs is played or someone announces.',
      ],
    },
    {
      titulo: 'Reservations: wedding and solos',
      texto: [
        'Before playing, each says “healthy” or asks for a special game. If you hold both Queens of clubs, you must ask for a wedding or a solo.',
        'Wedding: your partner is the first to win one of the first three tricks; if you win them all, you play alone.',
        'Queen solo (only Queens are trumps), Jack solo (only Jacks) or trump solo (the normal trumps): you play alone against the other three and collect or pay triple. A solo beats a wedding.',
      ],
    },
    {
      titulo: 'Announcements',
      texto: [
        'On your turn, before playing, you can announce “Re” or “Contra” for your side while you have 11 or more cards left. Each announcement is worth 2 points to the winner and reveals your side.',
        'Then come the lower announcements: “no 90” (10 cards), “no 60” (9), “no 30” (8) and “black” (7). They promise the opponents won’t reach those points or won’t win any trick; if they fail, you lose the hand.',
      ],
    },
    {
      titulo: 'The points',
      texto: [
        'Re wins with 121 or more; at 120 to 120 Contra wins. The winner scores 1 for winning, 1 for each threshold the opponents miss (90, 60, 30, no tricks), the announcements and the lower announcements made. If Contra wins it scores one more, “against the Queens”.',
        'Special points: the fox (winning the opponents’ Ace of diamonds), the doppelkopf (a trick worth 40 points or more) and Charlie (winning the last trick with the Jack of clubs).',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'If your partner is winning the trick, load it with points: an Ace or a 10. Keep high trumps for the tricks that matter.',
        'Announce only with many high trumps: the announcement doubles what is at stake.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a German trick-taking game of the Schafkopf family, with a double deck; its name means “double head”. It is played above all in northern Germany.',
      ],
    },
  ],

  bezique: [
    {
      titulo: 'The goal',
      texto: [
        'For two players, with two piquet decks: 64 cards, 7 to Ace of each suit, two copies of each. The order is A, 10, K, Q, J, 9, 8 and 7.',
        'Points are scored by declaring combinations and by winning Aces and tens in tricks. Whoever reaches 1,000 points first wins.',
      ],
    },
    {
      titulo: 'The deal and trumps',
      texto: [
        'Each receives 8 cards and the next one is turned up: its suit is trumps. If it is a 7, the dealer scores 10. The rest forms the stock.',
      ],
    },
    {
      titulo: 'Tricks with the stock',
      texto: [
        'While there is stock left you can play any card: you don’t have to follow suit. The highest trump wins or the highest card of the suit led; if they are equal, the first one wins.',
        'After each trick the winner draws first and then the other. The last card of the stock goes to the winner and the turned-up card to the other.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Declarations',
      texto: [
        'Whoever wins a trick can declare a combination: marriage (K and Q of the same suit) 20, or 40 in trumps; bezique (Q of spades and J of diamonds) 40; double bezique 500; four Js 40, four Qs 60, four Ks 80 and four Aces 100; trump sequence (A, 10, K, Q and J) 250.',
        'Declared cards stay face up, but remain in your hand. Each declaration needs at least one new card, and a card can’t count twice for the same kind of combination.',
        'Instead of declaring, you can declare the 7 of trumps (10) or exchange it for the turned-up card (10).',
      ],
      ejemplo: 'cantes',
    },
    {
      titulo: 'The last tricks',
      texto: [
        'When the stock runs out the last 8 tricks are played, without declarations: you must follow suit and win if you can; if you are void, trump. The last trick is worth 10.',
        'At the end of the hand, each Ace and each 10 won in tricks is worth 10 (the brisques).',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep the Ks, the Qs, the Q of spades and the J of diamonds: they make the declarations. Win tricks so you can declare.',
        'Don’t give away Aces or tens while there is stock left: keep them for the last tricks.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 19th-century French game that became fashionable in England around 1860; Winston Churchill is said to have been very fond of it. It is played with two short decks and is the ancestor of Pinochle.',
      ],
    },
  ],
} as const;
