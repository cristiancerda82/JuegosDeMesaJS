/** English guide, part 10: Cinquillo, Four Sixes, Cirulla, Rams, Crapette, Boston, Escalera a Cuarenta, Hearts and Donkey. */
export const PARTE10 = {
  cinquillo: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, against the computer, for 2 to 4 players. All the cards are dealt.',
        'The first to run out of cards wins the hand. The others score a point for each card they have left. At the end of the game whoever has fewest points wins.',
      ],
    },
    {
      titulo: 'How it starts',
      texto: [
        'Whoever holds the 5 of coins starts, and must play it: it is the first card on the table.',
      ],
    },
    {
      titulo: 'The sequences',
      texto: [
        'A sequence per suit is formed on the table, always starting with the 5. On your turn you can play the 5 of a suit not yet on the table, or extend a sequence at one of its ends.',
        'Upwards go the 6, the 7, the Jack, the Knight and the King; downwards, the 4, the 3, the 2 and the Ace. Always the very next card: without skipping any.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Play or pass',
      texto: [
        'If you have a card that can be played, you must play it. If you have none, you pass and it is the next player’s turn.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Your playable cards light up. Drag one to the table, or tap it and tap the table; a double tap also plays it. When you can’t play, press “Pass”.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play first the cards that open the way for you: if you have the 6 and the 7 of a suit, the 6 lets you play the 7 afterwards.',
        'Hold back the fives and the cards that would open the way for the others if you don’t need them.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a very familiar Spanish game, of a family called “Domino” or “Sevens” in other countries, because the cards are laid out in a row like dominoes. It is called that because it starts with the fives (“cinco”), and it is one of the first games children learn.',
      ],
    },
  ],

  cuatroSeises: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 4 to 8 players, each on their own, with the 40-card Spanish deck or the 48-card one, which also has the eights and nines. The whole deck is dealt, one by one, and everyone has the same number of cards: that is why with 40 cards it is played by 4, 5 or 8, and with 48, by 4, 6 or 8.',
        'The first to run out of cards wins the hand and takes the pot. The game lasts 3 hands (or 1 or 5, if you change it in the options) and whoever ends with most chips wins.',
      ],
    },
    {
      titulo: 'The sequences',
      texto: [
        'Whoever holds the 6 of coins starts, and must play it. A sequence per suit is formed on the table, always starting with the 6: on your turn you can play the 6 of a suit not yet on the table, or extend a sequence at one of its ends.',
        'Upwards go the 7 and, with the 48-card deck, the 8 and 9; then the Jack, the Knight and the King. Downwards, the 5, 4, 3, 2 and Ace. Always the very next card.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Play or pass',
      texto: [
        'If you have a card that can be played, you must play it. If you have none, you pass and put a chip in the pot.',
      ],
    },
    {
      titulo: 'The pot',
      texto: [
        'At the start of each hand, each player puts 1 chip in the pot, and every time someone passes they put in another. Whoever runs out of cards first takes them all. The cards the others have left don’t count.',
      ],
      ejemplo: 'fondo',
    },
    {
      titulo: 'At the table',
      texto: [
        'Your playable cards light up. Drag one to the table, or tap it and tap the table; a double tap also plays it. When you can’t play, press “Pass”.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'If you have sixes in your hand, don’t let go of them: while they are not on the table, nobody can play the cards of that suit. But beware of getting caught in your own net: if you also hold the Ace or the King of that suit, you won’t get rid of them until you play the 6.',
        'Also hold on to two consecutive cards that block the others, until you have no other way out. Every time they pass, they put a chip in the pot that you can take.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Núñez Elvira counts it among the “simple” games, without intricate plays, much played in families by those looking for entertainment rather than a headache. It is a close relative of Cinquillo, which starts with the fives, and of the games called “Domino” or “Sevens” in other countries. It was played with a plate in the middle of the table, where the pot went.',
      ],
    },
  ],

  cirulla: [
    {
      titulo: 'The goal',
      texto: [
        'It is the variant of Escoba typical of Liguria, in Italy. It is played by 2, by 3 each for themselves or by 4 in partnerships with the 40-card Spanish deck: each card is worth its number, the Jack 8, the Knight 9 and the King 10.',
        'You must take cards from the table. At the end of each hand points are counted, and the game is to 51; whoever takes all ten coins in one hand wins on the spot.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        '4 cards are placed face up on the table and 3 are given to each player; when everyone has played them, another 3, until the deck runs out. If two Aces come up on the table, the cards are dealt again.',
        'If the table cards add up to 15, the dealer takes them and scores a sweep; if they add up to 30, two. The 7 of cups is worth whatever is needed to get there.',
      ],
    },
    {
      titulo: 'How to capture',
      texto: [
        'As in Scopa, with your card you take one from the table of the same value or, if there is none, several that add up to the same. In Cirulla, you can also take the cards that, added to yours, make 15. If you can capture, you must.',
        'If you leave the table empty, it is a sweep, except on the last play of the hand. The cards left at the end go to the last player who captured.',
      ],
      ejemplo: 'quince',
    },
    {
      titulo: 'The Ace',
      texto: [
        'If there is no Ace on the table, an Ace takes the whole table and it is a sweep. If there is an Ace, yours captures like any other card.',
      ],
      ejemplo: 'as',
    },
    {
      titulo: 'The declarations',
      texto: [
        'When you receive your 3 cards, if they are equal you show them and score 10 sweeps; if they add up to less than 10, you score 3. The 7 of cups is worth whatever is needed. The cards shown stay in view of everyone until they are played, and the declaration is automatic.',
      ],
      ejemplo: 'acuses',
    },
    {
      titulo: 'The points of each hand',
      texto: [
        'As in Scopa: 1 point for most cards, 1 for most coins, 1 for the 7 of coins, 1 for the best primiera and 1 for each sweep.',
        'Besides, the big cirulla, the Jack, Knight and King of coins together, is worth 5 points, and the small one, the Ace, 2 and 3 of coins, is worth 3 plus one more for each consecutive coin, from the 4 to the 6.',
      ],
      ejemplo: 'pequena',
    },
    {
      titulo: 'At the table',
      texto: [
        'Drag a card to the table, or tap it and tap the table. If it can capture in several ways, you choose which; you can also tap the table cards you want to take and press “Capture”. The sum shows the value of your card and what it needs to make 15.',
      ],
    },
    {
      titulo: 'With 3 players',
      texto: [
        'Everyone plays for themselves, with the same rules: 4 cards on the table and 3 to each player, with their declarations.',
        'The points for cards, coins and primiera go to whoever has more than each of the others; with a tie at the top, nobody gets them. With 4 it is always played in partnerships.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep your Aces: with no Aces on the table, they take it all. And don’t leave cards on the table that make 15 with something, or a single card that can be matched.',
        'Coins are worth twice as much as in Scopa: the 7 of coins, the big cirulla and the small one. Take them as soon as you can.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Cirulla is the variant of Scopa typical of Liguria, in north-western Italy, although it is also played elsewhere. The book explains it with the French deck, in which the wild card is the 7 of hearts and the big cirulla is the Jack, Queen and King of diamonds; with the Spanish deck, they are the 7 of cups and the Jack, Knight and King of coins.',
      ],
    },
  ],

  rams: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 3 to 6, each on their own, with the 32-card French deck: Ace to 7 of each suit. Each starts with 5 chips and removes one for each trick they take.',
        'Whoever runs out of chips retires, because they have already won. The game ends when only one player keeps chips: that player loses. The first to run out of them wins.',
      ],
    },
    {
      titulo: 'The deal',
      texto: [
        'Only those who still have chips receive cards: 5 each or, if there are 6, 4. As many are set aside face down, the widow, and the next one is turned up: it is the pinte, and its suit is trumps.',
      ],
    },
    {
      titulo: 'Play or pass',
      texto: [
        'Starting with the player after the dealer, each says whether they play (“Rams!”) or pass. Whoever passes doesn’t play the hand and keeps their chips. While nobody has taken it, you can exchange your hand for the widow, and then you play.',
        'The dealer always plays: they let go of one card and keep the pinte, which everyone sees until it is played. If everyone passes, the dealer wins the hand without playing it and removes a chip for each trick.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'The cards go from strongest to weakest: Ace, King, Queen, Jack, 10, 9, 8 and 7. You must follow suit and beat the trick if you can. Without the suit, you must trump and, if someone has already trumped, overtrump; if you can’t, you still play a trump. Without trumps, anything.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The chips',
      texto: [
        'At the end of the hand, each player who played removes one chip per trick. Whoever played and took none is “ramsé”: they take 5 chips from the basket, which starts with 5 per player; once it is empty, nothing more is taken.',
      ],
      ejemplo: 'fichas',
    },
    {
      titulo: 'At the table',
      texto: [
        'To speak, use the “Rams!”, “Pass” or “Take the widow” buttons. If you deal, tap the card you let go of for the pinte. To play, drag the card to the table, or tap it and tap the table.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Play when you have Aces or high trumps: with a single trick you already remove a chip. With a hand with nothing, pass or take the widow.',
        'As in Tute, keep track of the trumps that have been played. Here the cards are worth no points: only taking tricks counts.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Núñez Elvira presents it as a game from France and Belgium, without fixed rules, that changes from one region to another; its name would come from “to gather”. It was played for money: each player put their chips in a basket and, at the end, the big winner collected from the big loser, or the pot was shared among those who had run out of chips.',
      ],
    },
  ],

  crapette: [
    {
      titulo: 'The goal',
      texto: [
        'It is a solitaire for two: each plays with their own deck on a shared table. The first to run out of cards in their crapette, their stock and their waste pile wins, and scores the cards their opponent has left.',
      ],
    },
    {
      titulo: 'The table',
      texto: [
        'Each has their crapette (11 cards, with the top one face up), their stock and their waste pile, and puts 4 cards on their side of the table: those are the eight spaces. In the centre there are eight foundations, shared by both.',
      ],
    },
    {
      titulo: 'Foundations and spaces',
      texto: [
        'On the foundations you start with an Ace and build up by suit to the King. On the spaces you build down in alternating colours: a red 8 on the 9 of spades. An empty space takes any card.',
      ],
      ejemplo: 'casillas',
    },
    {
      titulo: 'Loading your opponent',
      texto: [
        'On the top card of your opponent’s crapette or waste pile you can put a card of the same suit, one rank higher or lower. It is one more card they will have to place.',
      ],
      ejemplo: 'cargar',
    },
    {
      titulo: 'The turn',
      texto: [
        'You move the top card of your crapette, the top card of a space or the card you have just turned from your stock. When you can’t or don’t want to move any more, you turn a card from the stock: if you don’t place it, it goes to your waste pile and the turn passes to your opponent. Your waste pile isn’t played; when the stock runs out, the waste pile is turned over.',
        'There is an order: anything that can go up to a foundation goes up first, and you don’t turn from the stock while your crapette card has somewhere to go. If the game gets stuck (six passes through the waste pile without moving anything up), whoever has fewer cards wins.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap the card you want to move (it gets marked) and then its destination (the possible ones are marked with a dashed line). Tap your stock to turn a card and “To the waste pile” to leave it.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Your crapette weighs the most: play it whenever you can, also by loading your opponent. Leave spaces empty so you have somewhere to put their cards.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Crapette is the French version of “Russian Bank”, a two-player solitaire played since the 19th century. The book “Juegos de cartas” describes it with a penalty, the “stop”: whoever skips the order loses their turn if the opponent notices. Here the order is enforced automatically, because the table doesn’t allow plays that skip it.',
      ],
    },
  ],

  boston: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 4, each on their own, with the 52-card French deck. Each receives 13; the last one, the dealer’s, is turned up and sets trumps, and the dealer keeps it.',
        'In each hand someone commits to taking a number of tricks: if they make it, they take the pool of chips; if not, they double it and pay. Whoever ends the game with most chips wins.',
      ],
    },
    {
      titulo: 'The boston',
      texto: [
        'The Jack of diamonds, “the boston”, is the strongest card: it counts as one more trump, above even the Ace of trumps. If trumps are diamonds, the boston is the Jack of hearts. The rest go from Ace to 2.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Bidding',
      texto: [
        'Starting to the dealer’s left, each player speaks once. “Pass”: they don’t play the contract. “Propose”: they commit to taking 5 tricks on their own. “Support”: they join whoever proposed, and between them they must take 8. “Independence”: cancels what came before and commits to taking 8 on their own.',
        'If everyone passes, the same player deals again.',
      ],
    },
    {
      titulo: 'The tricks',
      texto: [
        'The player to the dealer’s left leads. You must follow suit if you can; if not, you play any card, with no obligation to trump. The highest trump wins or, without trumps, the highest card of the suit led.',
      ],
    },
    {
      titulo: 'The chips',
      texto: [
        'The pool starts with 20 chips: 8 from the dealer and 4 from each of the others. Whoever makes their contract takes it (two partners, half each) and collects from each player one chip per extra trick, or 10 with independence. Whoever fails doubles the pool and pays each player one chip per missing trick, or 10 with independence.',
        'Whoever takes all 13 tricks, the slam, collects 16 chips from each player.',
      ],
      ejemplo: 'fichas',
    },
    {
      titulo: 'At the table',
      texto: [
        'To speak, use the “Pass”, “Propose”, “Support” or “Independence” buttons. To play, drag the card to the table, or tap it and tap the table. At the top you see trumps, the contract, the pool and your chips.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Propose with about 5 near-certain tricks: the boston, the Ace and King of trumps, spare trumps and Aces. Supporting is easier: 3 or 4 tricks are enough.',
        'Against a contract, the other three are partners: don’t take tricks off each other.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Both books attribute it to the Bostonians during the siege of their city in the American War of Independence; the French, allies of the Americans, later took it to Europe. The version in this guide is the “Boston de Nantes” described in “Juegos de cartas”.',
      ],
    },
  ],

  escaleraCuarenta: [
    {
      titulo: 'The goal',
      texto: [
        'It is played by 2 to 4, each on their own, with two French decks and 4 jokers. Each receives 13 cards, and one is turned up to start the discard pile.',
        'In each hand you try to run out of cards by laying down melds. Whoever goes out scores −10, and the others add up the value of the cards they have left. Whoever goes over 101 is eliminated, and the last one left wins.',
      ],
    },
    {
      titulo: 'The melds',
      texto: [
        'There are two kinds: sets of 3 or 4 cards of the same rank and different suits, and runs of 3 or more consecutive cards of the same suit. The Ace goes before the 2 or after the King, but the run doesn’t wrap around.',
        'The joker takes the place of the missing card, one at most in each meld. Each card is worth its number, court cards 10 and the Ace 11, except at the start of a run (Ace, 2, 3), where it is worth 1. The joker is worth what the card it stands for is worth.',
      ],
      ejemplo: 'escaleras',
    },
    {
      titulo: 'Opening',
      texto: [
        'On your turn you draw a card, lay down what you like and discard one. The first time you lay down in a hand (“opening”), what you lay down that turn must add up to at least 40 points; until you reach it, you can take it back.',
        'Until you have opened, you only draw from the stock, unless the card on the pile lets you open: then you take it and open that same turn, using it in one of your melds.',
      ],
      ejemplo: 'tirar',
    },
    {
      titulo: 'After opening',
      texto: [
        'Now you can take the card from the pile as long as you put it on the table that turn, and add cards to any meld on the table, including the others’. If you hold the card a joker on the table stands for, you can put it in its place and keep the joker.',
      ],
    },
    {
      titulo: 'Going out and the points',
      texto: [
        'You always end your turn by discarding, so to go out you must lay down everything but one card and discard it. Whoever goes out scores 10 negative points; the others, the value of the cards they have left.',
      ],
      ejemplo: 'puntos',
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap the stock or the pile to draw. To lay down, choose the cards from your hand and press “Lay down”; until you have opened, the table shows how many of the 40 points you have, and “Take back” returns them. To add, choose the cards and tap the meld; to exchange a joker, choose its card and tap the meld. To discard, choose a card and press “Discard”.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Open as soon as possible: until you do, you can’t take the pile or add to the table, and high cards weigh a lot if someone else goes out.',
        'Keep jokers for your melds: in your hand they cost you 25.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'Escalera a cuarenta is the Italian Scala 40, one of the many versions of Ramino (rummy), and perhaps the most widespread in Italy. The book presents it as the typical summer game on the beach, also played in bars and clubs, where whoever is eliminated can re-enter by paying, with rules that change from place to place.',
      ],
    },
  ],

  corazones: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 52-card French deck, four players each on their own, against the computer. Each receives 13 cards.',
        'Here you don’t want to win tricks with points: each heart you take counts 1 point and the Queen of spades 13. When someone reaches 100 points, the game ends and whoever has fewest wins.',
      ],
      ejemplo: 'puntosCorazones',
    },
    {
      titulo: 'The pass',
      texto: [
        'Before playing, each chooses 3 cards to pass to another player: in the first hand, to the next player in turn; in the second, to the previous one; in the third, to the one opposite; and in the fourth there is no pass. Use it to get rid of dangerous cards.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'Whoever holds the 2 of clubs starts, and must play it. In turn, each plays a card and you must follow the suit led if you can. The highest card of that suit wins (the Ace is highest) and there are no trumps. Whoever wins leads the next.',
        'If you don’t have the suit, you can play any card: that is the moment to get rid of the Queen of spades or your hearts.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Restrictions',
      texto: [
        'On the first trick you can’t play hearts or the Queen of spades, unless you have nothing else.',
        'You can’t lead hearts until someone has played one (hearts are “broken”), unless you only have hearts left.',
      ],
    },
    {
      titulo: 'Shooting the moon',
      texto: [
        'If a player takes all the hearts and the Queen of spades (all 26 points), they have “shot the moon”: they score nothing and each of the others scores 26.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'To pass, tap 3 cards and press “Pass”. To play, drag the card to the table, or tap it and tap the table; a double tap also plays it. Only the cards you can play light up.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Pass the Queen of spades, and the Ace and King of spades if you have few spades: with them the Queen may land on you.',
        'Voiding a suit early lets you get rid of dangerous cards.',
        'Watch whether someone is taking all the hearts: they may be going for the moon!',
      ],
    },
    {
      titulo: 'With 3, 5 or 6 players (Black Lady)',
      texto: [
        'In the options you can play with 3 to 6. So that everyone has the same number of cards, some twos are removed: with 3, the 2 of diamonds (17 cards each); with 5, also the 2 of spades (10 each); and with 6, also the 3 of diamonds and the 3 of spades (8 each).',
        'With 3, 5 or 6 there is no pass. The 13 hearts and the Queen of spades are still there, so the moon is worth the same: 26 to each of the others.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It comes from a family of trick-avoidance games already played in the 18th century, such as “Reversis”. The modern version, with the hearts and the Queen of spades, became popular in the United States at the end of the 19th century and reached the whole world with Windows.',
      ],
    },
  ],

  burro: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the Spanish deck, for 3 to 5 players, against the computer. Each receives 4 cards, and between them there are exactly 4 of each rank in play (for example, the four Kings, the four sevens…).',
        'You must collect the 4 cards of one rank. But what matters most is not being the last to notice that someone has done it.',
        'In many places Burro is the name of another game, a trick-taking one in which you have to get rid of your cards: you also have it in the menu, as “Burro de Bazas”.',
      ],
    },
    {
      titulo: 'Passing cards',
      texto: [
        'Everyone at once chooses a card from their hand and, when everyone has chosen, each passes it to the next player and receives the previous player’s. It is repeated over and over, without turns: choose quickly.',
      ],
      ejemplo: 'pasar',
    },
    {
      titulo: 'Being done',
      texto: [
        'When you collect 4 equal cards, say you are done by pressing “I’m done!”. It is done silently: on the table it only shows that your cards are laid down.',
        'As soon as someone is done, all the others must be done too, as soon as possible. The last one to do it loses the hand and gets a letter.',
        'Watch your opponents’ hands: if you see cards laid down, say you are done right away!',
      ],
    },
    {
      titulo: 'The donkey',
      texto: [
        'Each lost hand adds a letter of B-U-R-R-O (“donkey” in Spanish). Whoever completes the word is the donkey and loses the game; everyone else wins.',
        'If nobody manages to be done in 50 exchanges, the hand is cancelled without letters and another is dealt.',
      ],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap the card you want to pass. The one you receive is highlighted for a moment. The “I’m done!” button is always in view: if you press it when you can’t be done, nothing happens.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Keep the rank you hold most cards of and pass the loose ones.',
        'Don’t just stare at your own hand: the danger is in the others’ hands.',
        'Watch what the others pass you: if someone lets go of Kings, they aren’t collecting them. And don’t keep cards of a rank someone else is already gathering.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a very widespread family game, about collecting four equal cards and keeping an eye on the table. Similar games are known in other countries under names such as “Spoons” or “Pig”, and in all of them the last to notice loses and is “the donkey”.',
      ],
    },
  ],
} as const;
