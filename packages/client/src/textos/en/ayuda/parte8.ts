/** English guide, part 8: Gin Rummy, Blackjack, Spades, Crazy Eights, Cheat, Cuatrola, La Belle Lucie, Scorpion and Forty Thieves. */
export const PARTE8 = {
  ginRummy: [
    {
      titulo: 'The goal',
      texto: [
        'A duel for two with the French deck. Each has 10 cards and wants to match them into melds to be left with few loose points.',
        'Whoever reaches 100 points first wins the game.',
      ],
    },
    {
      titulo: 'Melds',
      texto: [
        'Sets of 3 or 4 cards of the same rank, or runs of 3 or more consecutive cards of the same suit. The Ace is always low: A-2-3 counts, Q-K-A doesn’t.',
        'Loose cards count points: the Ace 1, 2 to 10 their number, and the J, Q and K 10.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'The turn',
      texto: [
        'At the start of each hand, the non-dealer can take the face-up card or pass; if they pass, the other can take it.',
        'Then, on your turn you draw a card (from the stock or the top of the discard pile) and discard another. A card taken from the discard pile can’t be discarded on the same turn, and your opponent sees it.',
      ],
    },
    {
      titulo: 'Knocking',
      texto: [
        'If after discarding you have 10 loose points or fewer, you can knock. With 0 it is Gin.',
        'When someone knocks both hands are revealed. If it isn’t Gin, the opponent lays off their loose cards on your melds (the computer does it, as well as possible for them).',
      ],
      ejemplo: 'cerrar',
    },
    {
      titulo: 'Points',
      texto: [
        'If you have fewer loose points than your opponent, you win the difference. If they have the same or fewer, it is an undercut: they win the difference plus 25. With Gin you win their loose points plus 25.',
        'If only 2 cards are left in the stock and someone discards without knocking, the hand is void.',
        'At the end, each hand won adds 25 and the winner adds 100 more; if the opponent won no hands, the winner doubles their score.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid early of the court cards you don’t need: they weigh a lot if your opponent knocks.',
        'Watch what your opponent takes from the discard pile, and don’t discard cards that match theirs.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is thought to have been invented in New York, in 1909, by Elwood Baker and his son, from Rummy. It became fashionable in the 1930s and 40s among Hollywood stars. The name would be a pun: gin after rum.',
      ],
    },
  ],

  blackjack: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the French deck against the dealer, played by the computer. Each player starts with 100 chips and whoever has most when the hands are over wins (playing alone, if you end with more than 100).',
        'In each hand you must get closer to 21 than the dealer, without going over.',
      ],
    },
    {
      titulo: 'Values',
      texto: [
        '2 to 10, their number; the J, Q and K are worth 10; the Ace is worth 11 or 1, whichever suits you best.',
        'An Ace and a 10-value card as your first two cards are a blackjack, the best hand: it pays 3 for every 2 bet.',
      ],
      ejemplos: ['valores', 'blanda', 'blackjack'],
    },
    {
      titulo: 'The hand',
      texto: [
        'First you bet 2 to 20 chips. You receive two cards face up; the dealer, one face up and one face down.',
        'You can hit as many times as you like or stand. With your first two cards you can also double (you double the bet and receive just one more card) or, if they have the same value, split them into two hands.',
      ],
    },
    {
      titulo: 'The dealer',
      texto: [
        'When everyone has played, the dealer reveals their card and hits while they have 16 or less; with 17 or more they stand.',
        'If you go over 21 you lose even if the dealer also goes over. If you tie, you get your bet back.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'If the dealer shows a 2 to 6, they are likely to bust: with 12 or more, stand.',
        'Double with 11, and always split Aces and eights.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It comes from Twenty-One (“Vingt-et-un”), already played in France in the 18th century. The story goes that some casinos in the United States paid a bonus for holding the Ace and Jack of spades, a black Jack: hence the name. It is the most played banking game in casinos.',
      ],
    },
  ],

  picas: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the French deck by 4, in two partnerships: your partner sits opposite. Each receives 13 cards.',
        'Before playing, each partnership commits to taking a number of tricks. The first side to reach 500 points wins.',
      ],
    },
    {
      titulo: 'Bidding',
      texto: [
        'In turn, each player says how many tricks they will take, from 1 to 13. The partnership’s contract is the sum of both bids.',
        'You can also bid Nil: that you will take no tricks. If you make it, your side scores 100; if not, it loses 100.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'You must follow the suit led if you can; if not, you can play any card. Spades are always trumps: the highest spade wins the trick, and if there are no spades, the highest card of the suit led. The Ace is the highest card.',
        'You can’t lead spades until someone has played a spade on another suit (“spades broken”), unless you only have spades left.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Points',
      texto: [
        'If the partnership makes its contract, it scores 10 for each trick bid and 1 for each extra trick. If not, it loses 10 for each trick bid.',
        'Each extra trick is a bag. When a side collects 10 bags, it loses 100 points: it doesn’t pay to overshoot.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Tips',
      texto: [
        'Count as tricks your Aces, guarded Kings and high or long spades.',
        'If your partner bids Nil, try to win the tricks they might take yourself.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It was born in the United States around 1930, of the Whist and Bridge family, and became very popular among soldiers during the Second World War. It is called that because spades are always trumps.',
      ],
    },
  ],

  ochoLoco: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the French deck, for 2 to 5 players, each on their own. 7 cards are dealt with 2 players and 5 with more, and one is turned face up to start the discard pile.',
        'Whoever runs out of cards first wins the hand. Hands are played until someone reaches 100 points.',
      ],
    },
    {
      titulo: 'Playing',
      texto: [
        'On your turn you play a card of the current suit or of the same rank as the top of the discard pile. For example, on the 9 of hearts any heart or any 9 is valid.',
        'An 8 can always be played, on top of any card, and you choose the next suit.',
      ],
      ejemplo: 'jugar',
    },
    {
      titulo: 'Drawing',
      texto: [
        'If you have no card that matches, you draw one from the stock. If the drawn card matches, you can play it; if not, you pass.',
        'When the stock runs out, the discard pile (except the top card) is shuffled to make a new one.',
      ],
    },
    {
      titulo: 'Special cards (option)',
      texto: [
        'American Eights variant (“Special cards” option): the 10 reverses the direction of play; the Ace makes the next player play another Ace or draw 2; the 6, play another 6 or draw 1; the 7 makes the next player lose their turn.',
        'After a 9, whoever can’t play any card draws one and loses their turn. Whoever draws because of an Ace or a 6 carries on playing normally, and the table tells you what you have to do.',
      ],
    },
    {
      titulo: 'Points',
      texto: [
        'Whoever runs out of cards scores what the others have left: the 8 is worth 50, court cards 10, the Ace 1 and the rest their number.',
        'If nobody can play or draw, the hand is blocked and whoever has fewest points in hand wins it.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep your eights for when you have nothing else: they save you from drawing. But if someone is about to run out of cards, an 8 in your hand is 50 points for them.',
        'When choosing a suit with an 8, choose the one you hold most of.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It became popular in the United States in the mid-20th century, and commercial games such as UNO come from it. Its name comes from the eights, which can always be played and change the suit. Similar games already existed in Europe, like German Mau-Mau.',
      ],
    },
  ],

  mentiroso: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the French deck, for 3 to 6 players, each on their own. All the cards are dealt, and the first to run out wins.',
      ],
    },
    {
      titulo: 'Playing cards',
      texto: [
        'Each turn has a rank, in order: Aces, twos, threes… up to Kings, and back to the start. You play 1 to 4 cards face down saying they are of that rank.',
        'You can tell the truth or lie: nobody sees the cards. Tap the cards to mark them and press “Play”.',
      ],
      ejemplo: 'bajar',
    },
    {
      titulo: 'Cheat!',
      texto: [
        'Before playing, you can call “Cheat!” on the player who has just played. Their cards are revealed: if any was not of the rank they claimed, they take the whole pile; if it was true, you take it.',
        'Then you play, with the next rank.',
      ],
    },
    {
      titulo: 'Winning',
      texto: [
        'When someone plays their last cards, the next player decides: if they believe them, they win. If they call “Cheat!” and they were lying, they take the pile and keep playing.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Look at your cards: if you have two Kings and someone says they are playing three, they are surely lying.',
        'Lying with many cards at once is risky if the pile is big: if you get caught, you take it all.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a very widespread bluffing game, also called “I doubt it” or “BS”. The cards are played face down and you can lie about what they are. It is a party game, more about nerve than calculation.',
      ],
    },
  ],

  cuatrola: [
    {
      titulo: 'The goal',
      texto: [
        'It is Tresillo for 4 players, with the 40-card Spanish deck. Each receives 10. In each hand, one player commits to taking 6 of the 10 tricks: alone, or with a partner chosen by calling a King.',
        'It is paid in chips. Everyone starts at 0 and whoever has most when the hands are over (8 by default) wins.',
      ],
    },
    {
      titulo: 'The bidding',
      texto: [
        'The player after the dealer speaks first. On your turn you pass, bid “with a King” or bid “alone”, which is worth more. You can go up from “with a King” to “alone”, and whoever passes doesn’t speak again.',
        'Whoever made the last bid wins: they are the player. If all four pass, the cards are dealt again.',
      ],
    },
    {
      titulo: 'Trumps and the King',
      texto: [
        'The player chooses the trump suit. If they play with a King, they name a King they don’t hold: whoever holds it is their partner, but nobody knows until it is played. The other two defend together.',
      ],
    },
    {
      titulo: 'The matadores',
      texto: [
        'Some cards are always trumps, even if they belong to another suit: the espadilla (Ace of swords), the malilla (the 7 of trumps, or the 2 if trumps are swords or clubs), the basto (Ace of clubs) and, if trumps are coins or cups, the punto (their Ace). They are the highest, in that order.',
        'Then come the King, Knight and Jack of trumps, and their numbers. Note: in coins and cups the numbers go the other way round, the 2 beats the 7, and the Ace comes right after the Jack.',
      ],
      ejemplo: 'matadores',
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player after the dealer leads. You must follow suit if you can; if not, you play what you like: there is no obligation to trump or to beat the trick. The highest trump wins or, if there is none, the highest card of the suit led.',
        'Matadores have a privilege: if trumps are led with a card lower than your matador, you are not obliged to play it.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Collecting',
      texto: [
        'The player (with their partner) wins if they take 6 tricks or more. With a King, if they win, each defender pays 1 chip to each member of the pair; if they lose, only the player pays: 2 to each defender. Alone, they collect or pay 2 to each of the other three.',
        'If a side takes all 10 tricks, it is a slam (bola) and the payment doubles.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Count your matadores before bidding: with two or three and a few trumps, you can already play with a King.',
        'Call the King of the suit you hold fewest cards in: your partner will win those tricks for you.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is an Asturian trick-taking game for four, a descendant of Tresillo, still played in the bars and cider houses of Asturias. Its name comes from being played by four.',
      ],
    },
  ],

  belleLucie: [
    {
      titulo: 'The goal',
      texto: [
        'A solitaire with the 52-card French deck. You must move all the cards to the 4 foundations, one per suit, from Ace to K.',
      ],
    },
    {
      titulo: 'The fans',
      texto: [
        'The cards are dealt face up in 18 fans: 17 of 3 cards and one of 1. Only the top card of each fan can be moved.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'The top card of a fan can go to its foundation if it is the next one, or onto the top card of another fan if it is the next lower card of the same suit: the 6 of spades on the 7 of spades.',
        'Tap the card and then the destination; tapping it twice moves it to its foundation. Empty fans are not refilled.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Redeals and merci',
      texto: [
        'Twice per game you can redeal: the cards in the fans are gathered, shuffled and dealt again in threes.',
        'After the last redeal you have a merci: tap “Merci” and then a card under the top of a fan to move it to the top.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Before moving, look at which card is left underneath: the best is freeing an Ace or the next card for a foundation.',
        'A card of the same suit on top of a lower one blocks it; redeal when you can no longer undo those knots.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 19th-century French solitaire, “La Belle Lucie” (“beautiful Lucy”), in which the cards are dealt in fans of three. That is why it is also called “The Fan”.',
      ],
    },
  ],

  scorpion: [
    {
      titulo: 'The goal',
      texto: [
        'With one French deck, you must form on the table the four sequences, one per suit, from K down to Ace.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        'There are 7 columns of 7 cards. In the first 4, the bottom 3 are face down. The 3 cards left over form the reserve.',
      ],
    },
    {
      titulo: 'Moving',
      texto: [
        'You can move any face-up card, together with all the cards on top of it even if they are out of order, onto the next card of its suit: the 6 of spades on the 7 of spades.',
        'Only a K, with whatever is on top of it, can go in an empty column. When a face-down card is left on top, it turns over by itself.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'The reserve',
      texto: [
        'Whenever you like, tap the reserve to deal it: it puts one card on top of each of the first 3 columns. It is only dealt once.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'The first thing is to uncover the face-down cards: look for moves that leave them on top.',
        'An empty column is valuable: keep it for a K with cards you need underneath.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 19th-century solitaire, related to Spider, in which sequences of one suit are also built, but with all the cards dealt from the start. The origin of its name is not well known.',
      ],
    },
  ],

  cuarentaLadrones: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with two French decks. You must move all 104 cards to the 8 foundations: two per suit, from Ace to K.',
      ],
    },
    {
      titulo: 'The columns',
      texto: [
        'At the start there are 10 columns of 4 cards, all face up. On each card goes one a rank lower and of the same suit: the 7 of spades on the 8 of spades.',
        'Any card can go in an empty column.',
      ],
      ejemplo: 'mover',
    },
    {
      titulo: 'Moving',
      texto: [
        'One card is moved at a time: the last of a column or the top of the discard pile.',
        'To save steps, you can move an ordered group of the same suit if you could do it card by card using the empty columns: with one empty, two cards; with two, four…',
      ],
    },
    {
      titulo: 'The stock',
      texto: [
        'Tap the stock to move a card to the discard pile. The stock only goes through once: when it runs out, it doesn’t come back.',
        'Double-tap a card to move it to a foundation. If you get stuck, ask for a hint or undo moves.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Empty columns are worth their weight in gold: don’t fill them with just anything.',
        'Before drawing, see if you can move something: each card in the stock only goes through once.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a 19th-century two-deck solitaire, and one of the hardest to win. Its name recalls the tale of Ali Baba and the Forty Thieves: they are the forty cards dealt at the start.',
      ],
    },
  ],
} as const;
