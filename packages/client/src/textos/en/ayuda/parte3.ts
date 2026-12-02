/** English guide, part 3: Conquian, Tresillo, Bourré, Rentz, Polignac, Sheepshead, Thousand, Écarté and Casita Robada. */
export const PARTE3 = {
  conquian: [
    {
      titulo: 'The goal',
      texto: [
        'The Mexican rummy, one-on-one with the 40-card Spanish deck. Each receives 10 cards; whoever manages to have 11 cards laid down in melds wins the hand.',
        'The game is best of 5: whoever wins 3 hands wins. Drawn hands don’t count.',
      ],
    },
    {
      titulo: 'The melds',
      texto: [
        'Set: 3 or 4 cards of the same rank. Run: 3 or more consecutive cards of the same suit, in the order Ace, 2… 7, Jack, Knight and King (the 7 and the Jack are consecutive, and it doesn’t wrap from King to Ace).',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'The face-up card',
      texto: [
        'You never draw into your hand. Each turn the top card of the stock is turned up: whoever turns it can use it and, if not, the opponent can. If nobody uses it, it is dead and the other player turns the next one.',
        'Using it means laying it down: choose cards from your hand and press “Lay down” to form a new meld with it, or tap one of your melds to add it (with the chosen cards, if needed).',
        'After using it, discard a card. Your discard is only offered to your opponent.',
      ],
      ejemplo: 'descubierta',
    },
    {
      titulo: 'Winning the hand',
      texto: [
        'When you lay down your last card you have 11 laid down and win the hand. If the stock runs out without anyone managing it, the hand is a draw.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep pairs and consecutive cards of the same suit: they let you use more face-up cards. And don’t discard a card that fits your opponent’s melds.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is thought to be the ancestor of the Rummy games, born in Mexico or the southern United States in the 19th century. It is played with the 40-card Spanish deck.',
      ],
    },
  ],

  tresillo: [
    {
      titulo: 'The goal',
      texto: [
        'The great Spanish trick-taking game, for three, with the 40-card deck. Whoever wins the bidding (the hombre) plays alone against the other two.',
        'Each starts with 100 chips and puts 1 in the pot every hand. After 12 hands (or when someone runs out of chips) whoever has most wins.',
      ],
    },
    {
      titulo: 'The matadores and the order',
      texto: [
        'The espadilla (Ace of swords) and the basto (Ace of clubs) are always trumps. The malilla is the 2 of trumps if trumps are swords or clubs, and the 7 if they are coins or cups. They are the three highest trumps: espadilla, malilla and basto.',
        'With swords or clubs as trumps, the King, Knight, Jack and 7 down to 3 follow. With coins or cups, after the matadores comes the punto (the Ace of trumps), then the King, Knight, Jack and 2 up to 6.',
        'In the suits that are not trumps: the black ones go King, Knight, Jack and 7 down to 2; the red ones, King, Knight, Jack, Ace and 2 up to 7.',
      ],
      ejemplo: 'matadores',
    },
    {
      titulo: 'The bidding',
      texto: [
        'Each receives 9 cards and 13 are left in the talon. Starting with the elder hand, players bid higher or pass (and whoever passes can’t come back). From lowest to highest:',
        'Entrada: you choose trumps and exchange cards with the talon. Vuelta: the first card of the talon is turned up, its suit is trumps and you keep it when exchanging. Solo: you choose trumps and play without exchanging.',
        'After the hombre, each defender can also exchange cards with what is left of the talon. If all three pass, the hand is not played and the pot grows.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        '9 tricks are played and the elder hand leads. You must follow suit; if you can’t, you can play any card, with no obligation to trump.',
        'If trumps are led and you only have matadores, you are not obliged to play them, unless the card led is a higher matador than yours.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Sacada, puesta and codillo',
      texto: [
        'The contract is worth 2 for entrada, 4 for vuelta and 6 for solo. Sacada: if the hombre takes more tricks than each defender, they take the pot and each defender pays them the contract.',
        'Puesta: if they tie with the defender who takes most, they pay into the pot as much as was in it and the contract to each defender. Codillo: if a defender beats them, they pay that defender what is in the pot, and the contract to each one.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'The matadores are the key: with two or three and a few more trumps, bid. As a defender, help your partner and don’t waste high cards on a trick that is already theirs.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It comes from “Hombre”, the 17th-century Spanish game that conquered the courts of Europe: in England it was called “Ombre”. It was the most important trick-taking game in Europe for two centuries, and it is called Tresillo because it is played by three.',
      ],
    },
  ],

  bourre: [
    {
      titulo: 'The goal',
      texto: [
        'The Louisiana game of tricks and betting, for five. Each starts with 100 chips; after 15 hands (or when only one player has chips left) whoever has most wins.',
        'It is played with the French deck, ranked Ace, K, Q, J, 10… down to 2.',
      ],
    },
    {
      titulo: 'The hand',
      texto: [
        'At the start, each player puts 1 chip in the pot and receives 5 cards. The dealer’s last card is shown: its suit is trumps.',
        'In turn, each decides whether to play or pass. Those who play can exchange 0 to 5 cards for others from the stock.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'If you lead and hold the Ace of trumps, you must lead it. You must follow suit and win the trick if you can.',
        'Without the suit you must play a trump, and beat the highest trump in the trick if you can.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The pot and the bourré',
      texto: [
        'Whoever takes most tricks takes the pot; if there is a tie, it stays for the next hand.',
        'Whoever plays and takes no tricks is “bourré”: they pay into the pot as much as was in it. If only one player plays, they take the pot without playing.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Pass with a weak hand: being bourré is expensive once the pot has grown. With two or three high trumps, play and exchange the rest.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It comes from a French game and is played above all in Louisiana, in the United States, where it arrived with the French settlers. Whoever wins no tricks is “bourré” and has to pay the pot.',
      ],
    },
  ],

  rentz: [
    {
      titulo: 'The goal',
      texto: [
        'The great German compendium game for four. It is played with 32 cards, from 7 to Ace, ranked Ace, K, Q, J, 10, 9, 8 and 7, without trumps.',
        'Each player chooses, when dealing, one of their seven contracts. After 28 hands (everyone’s seven), whoever has most points wins.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player who chose leads. You must follow the suit led; if you can’t, you can play any card. The highest card of the suit led wins.',
      ],
    },
    {
      titulo: 'The contracts',
      texto: [
        'No tricks: −5 per trick. No hearts: −5 per heart. No Queens: −10 per Queen. No King of hearts: −40 to whoever takes it. No last trick: −40 to whoever wins it.',
        'Tricks: +5 for each trick you win. In no hearts, no Queens and no King, the hand ends as soon as all the remaining scoring cards have been won.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Dominoes',
      texto: [
        'The player who chose opens. Each suit starts with its J and grows one at a time up and down. If you have no card that fits, you pass.',
        'In order of finishing, players score +40, +20, +10 and 0.',
      ],
      ejemplo: 'domino',
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep the tricks contract for a hand with many Aces and Ks, and dominoes for one with Jacks and consecutive cards.',
        'In the avoidance contracts, get rid of your high cards early when you are void in the suit.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a game of several contracts, similar to French Barbu, played in central and eastern Europe. In each round what must be achieved or avoided changes.',
      ],
    },
  ],

  polignac: [
    {
      titulo: 'The goal',
      texto: [
        'The French trick-avoidance classic, for 3 to 6 players. It is played with 32 cards, from 7 to Ace, ranked Ace, K, Q, J, 10, 9, 8 and 7, without trumps. With 3, 5 or 6 players the 7 of spades and the 7 of clubs are removed, leaving 30.',
        'All the cards are dealt. Each Jack you take counts against you, and the game ends when someone reaches the limit (−10 unless another is chosen). Whoever has most points wins.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player after the dealer leads. You must follow the suit led; if you can’t, you can play any card. The highest card of the suit led wins, and the winner leads the next trick.',
        'Variant (“Old ranking” option): the Ace ranks below the Jack (K, Q, J, A, 10, 9, 8 and 7), so Jacks win more tricks. And whoever doesn’t have the suit led must play a Jack if they have one: the Jack of spades first, then any other. Only without Jacks can you play what you like, and then everyone knows you have none left.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The Jacks',
      texto: [
        'Each Jack you win costs 1 point, and the Jack of spades, the “Polignac”, costs 2. The hand ends as soon as all four Jacks have been won.',
      ],
      ejemplo: 'sotas',
    },
    {
      titulo: 'The general',
      texto: [
        'Before the first trick, starting with the leader, each player can announce that they will win every trick. The first to announce it leads.',
        'If they win them all, each of the others scores −5. As soon as they lose one, the hand ends and they score −5. In that hand, Jacks don’t count.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'When you are void in the suit, get rid of the Jack of spades first and then the other Jacks.',
        'Lead low cards from your short suits and don’t win a trick with a Jack if you can avoid it. Announce the general only if your cards are the highest in each suit.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 19th-century French game named after Jules de Polignac, minister of Charles X. The story goes that the name was a joke: the minister would be the Jack of spades, the card nobody wants.',
      ],
    },
  ],

  sheepshead: [
    {
      titulo: 'The goal',
      texto: [
        'The great trick-taking game of Wisconsin, for five. It is played with 32 cards, from 7 to Ace, worth Ace 11, 10 10, K 4, Q 3 and J 2 (120 in total).',
        '10 hands are played and whoever has most points at the end wins.',
      ],
    },
    {
      titulo: 'Trumps',
      texto: [
        'There are 14 trumps: the four Qs (clubs, spades, hearts and diamonds), the four Js in the same order and the diamonds (Ace, 10, K, 9, 8 and 7).',
        'In the other suits the order is Ace, 10, K, 9, 8 and 7.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'Picking up the blind',
      texto: [
        'Each receives 6 cards and 2 are left face down: the blind. In turn, each player picks it up or passes. Whoever picks it up is the picker: they keep the 2 cards and bury 2 others, which count for them.',
        'Their partner is whoever holds the Jack of diamonds, and nobody knows until it is played. If the picker holds it, they play alone.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow the suit led; all the trumps count as one suit. If you can’t, you can play any card. You don’t have to win or trump.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'The picker’s side wins with 61 or more: the picker scores +2, the partner +1 and each opponent −1. With 91 or more (schneider) it doubles, and with every trick (schwarz), it triples.',
        'If they lose, the picker scores −4, the partner −2 and each opponent +2, double with 30 or less and triple without tricks. Alone, the picker takes their own share and the partner’s.',
      ],
    },
    {
      titulo: 'The leaster',
      texto: [
        'If nobody picks, each plays for themselves and whoever scores fewest points with at least one trick wins: they score +4 and the others −1. The blind goes to whoever wins the last trick.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the American version of Bavarian Schafkopf, brought to the United States by German immigrants in the 19th century. It is very popular in Wisconsin, where tournaments are held.',
      ],
    },
  ],

  tysiacha: [
    {
      titulo: 'The goal',
      texto: [
        'The great trick-taking game for three from Russia, Poland and Ukraine. It is played with 24 cards: Ace, 10, K, Q, J and 9 of each suit, worth 11, 10, 4, 3, 2 and 0 (120 in total).',
        'Whoever, as declarer, makes their contract and reaches 1000 points wins.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'The bidding',
      texto: [
        'Each receives 7 cards and 3 are left face down: the prikup. The player after the dealer opens with 100; then each raises by 5 or passes, and whoever passes can’t come back.',
        'To bid more than 120 you must hold a marriage (the K and Q of a suit).',
      ],
    },
    {
      titulo: 'The prikup and the contract',
      texto: [
        'The auction winner shows the prikup, keeps it and gives one card to each opponent. Then they can raise the contract, up to 120 plus the value of their marriages.',
      ],
    },
    {
      titulo: 'Tricks and marriages',
      texto: [
        'The declarer leads. You must follow suit; without it, you must play a trump if there is one. You don’t have to win the trick.',
        'At the start there are no trumps. If you have already won a trick and lead the K or Q of a marriage, you declare it: hearts 100, diamonds 80, clubs 60 and spades 40, and its suit becomes trumps.',
      ],
      ejemplos: ['matrimonios', 'baza'],
    },
    {
      titulo: 'The points',
      texto: [
        'The declarer adds up their cards and marriages: if they reach the contract they score it, and if not, they subtract it. The opponents score their own, rounded to 5.',
        'Whoever reaches 880 climbs onto the barrel: from then on they only score by winning a contract that takes them to 1000. If they don’t manage it in 3 hands, they drop to 760.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Marriages give lots of points: bid strongly if you have one, and try to win a trick early so you can declare it.',
        'Give your opponents your weakest cards, the nines and loose Jacks.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a Russian and Ukrainian game of tricks and declarations. “Tysiacha” means “thousand”, the points needed to win. It is related to Sixty-Six.',
      ],
    },
  ],

  ecarte: [
    {
      titulo: 'The goal',
      texto: [
        'The French trick-taking classic for two, with 32 cards (7 to Ace). Each hand has only 5 tricks: whoever takes 3 wins the hand. The first to reach 5 points wins the game.',
        'In each suit, the order is K, Q, J, Ace, 10, 9, 8 and 7: the Ace ranks between the J and the 10.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'The deal',
      texto: [
        'Each receives 5 cards and the next one is turned face up: it is the turn-up, and its suit is trumps. If the turn-up is a King, the dealer scores 1 point.',
      ],
    },
    {
      titulo: 'Propose or play',
      texto: [
        'The non-dealer (the elder) can propose an exchange of cards or play. If they propose, the other accepts or refuses.',
        'If accepted, the elder discards 1 to 5 cards and draws as many, and then the dealer exchanges as many as they like. Then the elder can propose again, while there is talon left.',
      ],
    },
    {
      titulo: 'Playing on',
      texto: [
        'If the elder plays without proposing, or the dealer refuses the first proposal, they play on: they are sure of their hand.',
        'If they then don’t take 3 tricks, the other scores 2 points instead of 1.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The elder leads. You must follow suit and, if you can, win the trick. If you are void in the suit, you must trump if you can.',
        'Whoever holds the King of trumps announces it when playing their first card and scores 1 point.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The points',
      texto: [
        'Whoever takes 3 or 4 tricks scores 1 point (2 if the other played on). With all 5 tricks, the vole, 2 points.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'With three trumps, or with high trumps and a King, play on: your opponent won’t be able to improve their hand.',
        'When exchanging, keep the trumps and the Kings and let go of the rest.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was born in France in the early 19th century and spread across Europe with Napoleon’s army. It was the fashionable game in the Parisian salons. Its name comes from “écarter”, to discard.',
      ],
    },
  ],

  casitaRobada: [
    {
      titulo: 'The goal',
      texto: [
        'A capture game for 2 to 4 players with the 40-card Spanish deck. Whoever ends up with most cards in their house, the pile of what they have taken, wins.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        '4 cards are placed face up on the table and 3 are dealt to each player. When everyone has run out of cards, another 3 are dealt, until the deck runs out.',
      ],
    },
    {
      titulo: 'Taking cards',
      texto: [
        'On your turn you play a card. You take every card on the table of the same rank and put them in your house with yours on top, face up. If you take nothing, your card stays on the table.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Stealing the house',
      texto: [
        'If the top card of an opponent’s house has the same rank as the one you play, you can steal their whole house: it goes onto yours, with your card on top.',
      ],
      ejemplo: 'robo',
    },
    {
      titulo: 'The end',
      texto: [
        'When the deck and the hands run out, the cards left on the table go to the last player who took cards. Whoever has most cards in their house wins.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Watch the top card of your house: if others of that rank are still to come, it can be stolen.',
        'When you take nothing, leave on the table a card of a rank that has already been played a lot: it is harder for someone to take it.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Casita robada (“stolen little house”) is a traditional Spanish-deck game with which many children in Spain and Latin America learn to play cards. Its origin is unknown; it is played at home and handed down from adults to children, with small variations depending on the family and the country.',
      ],
    },
  ],
} as const;
