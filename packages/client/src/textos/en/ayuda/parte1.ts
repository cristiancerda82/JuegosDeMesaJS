/** English guide, part 1: shared texts, titles, Klondike, Brisca, Tute, Escoba, Chinchón, Guiñote and Remigio. */
export const PARTE1 = {
  boton: 'How to play?',
  botonCorto: 'How to play',
  cerrar: 'Got it',
  antes: 'Before',
  despues: 'After',
  triunfo: (palo: string) => `Trumps: ${palo}`,
  sinTriunfo: 'No trumps',
  gana: 'Wins',
  titulo: {
    klondike: 'How to play Klondike',
    brisca: 'How to play Brisca',
    tute: 'How to play Tute',
    escoba: 'How to play Escoba',
    chinchon: 'How to play Chinchón',
    guinote: 'How to play Guiñote',
    sieteYMedia: 'How to play Seven and a Half',
    freecell: 'How to play FreeCell',
    cinquillo: 'How to play Cinquillo',
    cuatroSeises: 'How to play Four Sixes',
    cirulla: 'How to play Cirulla',
    rams: 'How to play Rams',
    escaleraCuarenta: 'How to play Escalera a Cuarenta',
    boston: 'How to play Boston',
    crapette: 'How to play Crapette',
    cuatroEnRaya: 'How to play Four in a Row',
    domino: 'How to play Dominoes',
    matador: 'How to play Matador',
    trenMexicano: 'How to play Mexican Train',
    garrafina: 'How to play Garrafina',
    generala: 'How to play Generala',
    poquerDados: 'How to play Poker dice',
    dudo: 'How to play Dudo',
    farkle: 'How to play Farkle',
    cerdo: 'How to play Pig',
    reversi: 'How to play Reversi',
    molino: 'How to play Nine Men’s Morris',
    damas: 'How to play Draughts',
    backgammon: 'How to play Backgammon',
    plakoto: 'How to play Plakoto',
    fevga: 'How to play Fevga',
    ajedrez: 'How to play Chess',
    continental: 'How to play Continental',
    tamalou: 'How to play Tamalou',
    eleusis: 'How to play Eleusis',
    giley: 'How to play Giley',
    pokerChino: 'How to play Chinese Poker',
    omaha: 'How to play Omaha',
    spider: 'How to play Spider',
    piramide: 'How to play Pyramid',
    golf: 'How to play Golf',
    tripeaks: 'How to play TriPeaks',
    yukon: 'How to play Yukon',
    canfield: 'How to play Canfield',
    cuarentaLadrones: 'How to play Forty Thieves',
    scorpion: 'How to play Scorpion',
    belleLucie: 'How to play La Belle Lucie',
    corazones: 'How to play Hearts',
    pocha: 'How to play Pocha',
    mus: 'How to play Mus',
    burro: 'How to play Donkey',
    burroBazas: 'How to play Burro de Bazas',
    manilla: 'How to play Manilla',
    tuteGanaPierde: 'How to play Tute Win-Lose',
    cuarentaYTres: 'How to play Forty-Three',
    pinacle: 'How to play Pinacle',
    butifarra: 'How to play Butifarra',
    truc: 'How to play Truc',
    julepe: 'How to play Julepe',
    tomate: 'How to play Tomate',
    tuteSubastado: 'How to play Auction Tute',
    cuatrola: 'How to play Cuatrola',
    mentiroso: 'How to play Cheat',
    ochoLoco: 'How to play Crazy Eights',
    picas: 'How to play Spades',
    blackjack: 'How to play Blackjack',
    ginRummy: 'How to play Gin Rummy',
    rummy500: 'How to play Rummy 500',
    holdem: 'How to play Texas Hold’em',
    pokerCinco: 'How to play Five-Card Draw',
    culo: 'How to play President',
    canasta: 'How to play Canasta',
    whist: 'How to play Whist',
    sevens: 'How to play Sevens',
    casino: 'How to play Casino',
    durak: 'How to play Durak',
    euchre: 'How to play Euchre',
    bigTwo: 'How to play Big Two',
    cribbage: 'How to play Cribbage',
    belote: 'How to play Belote',
    schnapsen: 'How to play Schnapsen',
    sixtySix: 'How to play Sixty-Six',
    skat: 'How to play Skat',
    ohHell: 'How to play Oh Hell',
    spiteMalice: 'How to play Spite and Malice',
    bridge: 'How to play Bridge',
    pesca: 'How to play Go Fish',
    kingsCorner: 'How to play Kings in the Corner',
    bezique: 'How to play Bezique',
    doppelkopf: 'How to play Doppelkopf',
    tarot: 'How to play French Tarot',
    sueca: 'How to play Sueca',
    piquet: 'How to play Piquet',
    jass: 'How to play Jass',
    klaverjas: 'How to play Klaverjas',
    barbu: 'How to play Barbu',
    fiveHundred: 'How to play Five Hundred',
    scopa: 'How to play Scopa',
    tressette: 'How to play Tressette',
    schafkopf: 'How to play Schafkopf',
    truco: 'How to play Truco',
    preference: 'How to play Preference',
    cuarenta: 'How to play Cuarenta',
    pishti: 'How to play Pishti',
    casitaRobada: 'How to play Casita Robada',
    ecarte: 'How to play Écarté',
    tysiacha: 'How to play Thousand',
    sheepshead: 'How to play Sheepshead',
    rentz: 'How to play Rentz',
    polignac: 'How to play Polignac',
    bourre: 'How to play Bourré',
    tresillo: 'How to play Tresillo',
    conquian: 'How to play Conquian',
    treintaYUno: 'How to play Thirty-One',
    twentyNine: 'How to play Twenty-Nine',
    briscolaChiamata: 'How to play Briscola Chiamata',
    handAndFoot: 'How to play Hand and Foot',
    remigio: 'How to play Remigio',
    red: 'How to play online',
  },
  puntos: (n: number) => (n === 1 ? '1 point' : `${n} points`),
  matadores: ['Espadilla', 'Malilla', 'Basto', 'Punto'],
  /** The seats in the trick examples, in playing order from yours. */
  asientos: {
    dos: ['You', 'Opponent'],
    tres: ['You', 'Right', 'Left'],
    parejas: ['You', 'Right', 'Partner', 'Left'],
    cuatro: ['You', 'Right', 'Opposite', 'Left'],
    cinco: ['You', 'Player 2', 'Player 3', 'Player 4', 'Player 5'],
  },
  /** A card’s place in the ranking: 1st, 2nd… */
  puesto: (n: number) =>
    `${n}${n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'}`,

  klondike: [
    {
      titulo: 'The goal',
      texto: [
        'It’s a solitaire: you play on your own. You win when you manage to move all 52 cards to the 4 piles at the top right, called foundations.',
        'Each foundation holds a single suit (♠ ♥ ♦ ♣) and is filled in order, starting with the Ace: Ace, 2, 3… up to the J, the Q and the K (King).',
      ],
    },
    {
      titulo: 'The columns',
      texto: [
        'At the bottom there are 7 columns. You can put a card on another one that is one higher and of the opposite colour: a red 6 on a black 7, a black Q on a red K…',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: '',
      texto: [
        'You can also move a group of face-up cards if it is already in order.',
        'When you remove the last face-up card from a column, the one below turns over by itself.',
        'Only a King (K), or a group starting with a King, can go in an empty column.',
      ],
    },
    {
      titulo: 'The stock',
      texto: [
        'The stock is at the top left. Tap it to turn over cards: the top card of the discard pile can be played like any other.',
        'When the stock runs out, tap it again to reuse the cards from the discard pile.',
      ],
    },
    {
      titulo: 'How to move the cards',
      texto: [
        'Drag the card to where you want to put it, or tap it and then tap the destination. Valid places light up in yellow.',
        'With a double tap, the card goes to its place by itself (usually a foundation).',
        'If you make a mistake, use Undo. When every card is face up, Auto-complete appears and finishes the game for you.',
      ],
    },
    {
      titulo: 'Tip',
      texto: [
        'Try first to uncover the face-down cards in the longest columns: that’s usually where the cards you need are.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It owes its name to the Klondike gold rush, in the Canadian Yukon, at the end of the 19th century: the story goes that gold prospectors played it to pass the nights. It became famous all over the world when Windows included it, under the name “Solitaire”, in 1990.',
      ],
    },
  ],

  brisca: [
    {
      titulo: 'The goal',
      texto: [
        'You play against the computer with the 40-card Spanish deck, which has 4 suits: coins, cups, swords and clubs.',
        'There are 120 points in the deck in total. You win if you have more than 60 at the end.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'Only five cards score points. From strongest to weakest: the Ace, the Three, the King (12), the Knight (11) and the Jack (10). The rest (7, 6, 5, 4 and 2) are worth no points, and the 2 is the weakest.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Trumps',
      texto: [
        'At the start a card is placed face up under the stock: it is the turn-up, and its suit is trumps. A trump card, even a 2, beats any card of another suit.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'Each player has 3 cards. In turn, each one puts a card on the table: that is a trick. You can play any card you like; you don’t have to follow suit.',
        'The highest trump wins the trick. If nobody played a trump, the strongest card of the suit led wins; cards of other suits don’t win.',
        'Whoever wins takes the cards of the trick with their points, draws first from the stock and leads the next trick. When the stock runs out, the cards left in hand are played.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Exchanging the turn-up',
      texto: [
        'If you have the 7 of the trump suit, on your turn you can exchange it for the turn-up (if the turn-up is low, it is exchanged with the 2). When you can, a button appears.',
      ],
    },
    {
      titulo: 'How to play a card',
      texto: [
        'Drag the card to the table, or tap it and tap the table. A double tap also plays it.',
      ],
    },
    {
      titulo: 'With 4 players',
      texto: [
        'It is played in partnerships: your partner is the one sitting opposite, and both players’ points are added together.',
      ],
    },
    {
      titulo: 'Variant: with signals',
      texto: [
        'With the “With signals” option, which only counts with 4 players, partners tell each other about their good trump cards without the opponents seeing.',
        'At a real table it is done with agreed gestures: twisting your mouth, winking, shrugging… Here you’ll see your partner’s signals next to the trump: their scoring trumps (Ace, Three, King, Knight and Jack), “none” if their trumps don’t score, or “no trumps” if they have none.',
        'Signals always tell the truth and are updated every time your partner draws. They help you know whether you can load points onto a trick they are going to win.',
      ],
    },
    {
      titulo: 'With 3 players',
      texto: [
        'Everyone plays for themselves. Before dealing, the 2 of coins is taken out: 39 cards are left and everyone plays the same number, 13 tricks.',
        'Whoever scores the most points wins the hand; if two tie at the top, it is a draw. There are no signals with 3.',
      ],
    },
    {
      titulo: 'Variants: upside down and blind',
      texto: [
        'Fournier describes them as whims that make for hilarious hands, and they can be combined. Upside down, the hand is won by whoever takes the fewest points: you give your high cards away to the opponent and avoid tricks. With two players, whoever scores under 60 wins.',
        'Blind, nobody sees their cards: your hand is face down and you tap one without knowing which; it is revealed as you play it. The turn-up, the table and the tricks are visible. Since you cannot choose, there is no turn-up exchange, no forced play and no signals.',
      ],
      ejemplo: 'alReves',
    },
    {
      titulo: 'Tips',
      texto: [
        'Don’t spend a trump on a trick with no points.',
        'If you can’t win a trick, play a card worth nothing.',
        'Keep your Aces and Threes: they give almost all the points.',
        'Keep track of the points played rather than the cards: there are 120 at stake, and knowing how many you still need tells you when it is worth spending a trump.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is one of the oldest card games still played in Spain and in Italy, where it is called “briscola”. It is thought to come from a French game, “brusquembille”, and to have arrived around the 17th century. Its simplicity made it popular in homes, taverns and barracks.',
      ],
    },
  ],

  tute: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck (coins, cups, swords and clubs), against the computer: with 2 players, with 3 each for themselves or with 4 in partnerships.',
        'Whoever has the most points at the end wins the hand, counting the tricks won, the declarations and the 10 for the last trick.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'Just as in Brisca: from strongest to weakest, the Ace, the Three, the King (12), the Knight (11) and the Jack (10) score points; the 7, 6, 5, 4 and 2 are worth nothing. Whoever wins the last trick scores 10 more points (the “10 for the last trick”).',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'Trumps',
      texto: [
        'With 2 players, each receives 8 cards and the next one is placed face up under the stock: it is the turn-up, and its suit is trumps.',
        'With 4 players all the cards are dealt (10 each); the last one, which goes to the dealer, sets trumps and everyone sees it until it is played.',
        'A trump card, even a 2, beats any card of another suit.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'In turn, each player puts a card on the table. The highest trump wins or, if nobody played a trump, the strongest card of the suit led. Whoever wins takes the trick and leads the next one.',
        'With 2 players, after each trick both draw from the stock (the winner first) until it runs out.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'The obligations',
      texto: [
        'With 4 players from the start, and with 2 as soon as the stock runs out, you must follow the suit led and win the trick if you can. If you don’t have that suit, you must play a trump, and beat any trump on the table if you can.',
        'With 4 players, if the trick is already your partner’s you don’t need to beat it (unless you turn on that option).',
        'Don’t worry: the table only lets you play the cards allowed.',
        'Variant (“Free undertrumping” option): if you don’t have the suit led and can’t beat the winning trump, you may play any card instead of a lower trump. That’s how the classic Tute books tell it.',
      ],
    },
    {
      titulo: 'Declarations',
      texto: [
        'If you have the King and the Knight of the same suit, you can declare them right after winning a trick, before leading: they are worth 20 points, or 40 if they are in the trump suit (the “forty”).',
        'You can only declare once for each trick won, and each suit once per hand. When you can declare, a button appears.',
      ],
      ejemplo: 'cante',
    },
    {
      titulo: 'The tute',
      texto: [
        'If you collect the 4 Kings or the 4 Knights, declare it after winning a trick: it is the tute, and you win the hand on the spot.',
      ],
    },
    {
      titulo: 'Exchanging the turn-up',
      texto: [
        'With 2 players, if you have the 7 of trumps you can exchange it for the turn-up (by default, after having won a trick).',
      ],
    },
    {
      titulo: 'How to play a card',
      texto: [
        'Drag the card to the table, or tap it and tap the table. A double tap also plays it.',
      ],
    },
    {
      titulo: 'With 3 players: Tute arrastrado',
      texto: [
        'Everyone plays for themselves. Each player gets 13 cards and there is no stock. The card left over goes face up on the table: its suit is trumps and nobody plays it.',
        'The rules for following apply from the first trick, and you must always beat the trick, because there is no partner. Whoever scores the most with their tricks, declarations and the 10 for the last trick wins the hand.',
        'During the first trick, before playing your card, you may exchange the spare trump card for the 7 of trumps (for the 2 if the spare card is a 7 or lower). The 7 stays on the table instead.',
        'If you can declare 40, it must come before any 20.',
        'In the books, arrastrado is played with free discards: if you can’t beat the winning trump, you play any card. Turn on the «Free discard» option for it.',
      ],
    },
    {
      titulo: 'Tute habanero',
      texto: [
        'The favourite variant for two players (option «Variant: Habanero»). It is played like the 2-player game, with three differences.',
        'While there is stock, if trumps are led you must play a trump if you have one, even if it doesn’t win. Any other lead lets you play whatever you like.',
        'The tute of Kings or Knights does not count.',
        'Capote: when the stock runs out, in the first of the 8 tricks left, you may declare capote before playing your card. If you win all 8 tricks you win the hand whatever the points; if your opponent wins just one, the hand is theirs. Since you know which cards they have left (the ones not yet played), you can tell whether it is safe.',
      ],
      ejemplo: 'capote',
    },
    {
      titulo: 'Tips',
      texto: [
        'Don’t play the King or the Knight of a pair you can still declare.',
        'Winning tricks doesn’t just give points: it also gives you the chance to declare.',
        'If you can’t win a trick, play a card worth nothing.',
        'Don’t draw trumps against the Ace of trumps: all you achieve is that your opponent keeps it and wins a good trick with it.',
        'If you are one card short of a declaration, go for it first with the Ace of its suit, and draw trumps afterwards.',
        'If your partner has shown the Ace of trumps, draw trumps as soon as you win a trick: you help them flush out the opponents’ trumps.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'The name comes from the Italian “tutti”, “all”, after the play of collecting the four Kings or the four Knights. It is thought to have arrived from Italy in the 19th century, and it is related to Brisca, with which it shares the card values. Today it is one of the most popular games in Spain, with many regional variants.',
      ],
    },
  ],

  escoba: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck, against the computer: with 2 or 3 players, or with 4 in partnerships or each for themselves.',
        'When you play a card, you try to capture cards from the table that, together with yours, add up to exactly 15. At the end of each hand points are given out, and the first to reach the game target (21 by default) wins.',
      ],
    },
    {
      titulo: 'What each card is worth for adding up',
      texto: ['The Ace is worth 1, 2 to 7 their number, the Jack 8, the Knight 9 and the King 10.'],
      ejemplo: 'sumas',
    },
    {
      titulo: 'How to play',
      texto: [
        'Each player receives 3 cards and 4 are placed face up on the table. In turn, each one plays a card from their hand.',
        'If your card adds up to 15 with one or more cards on the table, you take them together with yours. If you can’t (or don’t want to) capture, your card stays on the table.',
        'When everyone has run out of cards, 3 more are dealt, until the deck runs out.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'The sweep',
      texto: [
        'If you leave the table empty when capturing, you make a sweep (escoba): it is worth 1 point.',
        'At the end of the hand, the cards left on the table go to the last player who captured (that is not a sweep).',
      ],
      ejemplo: 'escoba',
    },
    {
      titulo: 'The points of each hand',
      texto: [
        '1 point for each sweep, 1 for whoever has most cards, 1 for whoever has most coins, 1 for whoever has the 7 of coins and 1 for whoever has most sevens. If there is a tie in cards, coins or sevens, that point goes to nobody.',
        'Variant (“Bonuses for coins and sevens” option): whoever takes all 10 coins scores 2 points for the coins, and whoever takes all 4 sevens, 3 for the sevens, instead of 1.',
        'Elsewhere the game is played to 31 points instead of 21: you can choose that, or a shorter game to 15, in the options.',
      ],
      ejemplo: 'premios',
    },
    {
      titulo: 'How to play a card',
      texto: [
        'Tap a card in your hand: the table cards you can capture with it light up. Tap the ones you want to take (you’ll see the sum) and press Capture, or press Leave on the table.',
        'You can also drag the card to the table or tap it twice: if there are several ways to capture, you’ll be asked which you prefer.',
      ],
    },
    {
      titulo: 'With 3 or 4, each for themselves',
      texto: [
        'With 3 players, or with 4 if you choose to play without partnerships, everyone captures and scores for themselves. The deal is the usual one: 3 cards each.',
        'The point for cards, the one for coins and the one for sevens go to whoever has more than each of the others. If two tie at the top, nobody gets that point.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Look after the 7 of coins and the sevens: they score points by themselves.',
        'If you don’t capture, try not to leave a sum between 5 and 14 on the table: your opponent would only need one card to sweep.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is related to the Italian Scopa (“scopa” also means broom), and its name comes from the play of “sweeping” all the cards off the table. It has been played for centuries in Spain and in several countries in the Americas, and the version of making 15 is the most widespread.',
      ],
    },
  ],

  chinchon: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the Spanish deck, against the computer, for 2 to 4 players, each on their own.',
        'You try to match your 7 cards into melds to go out before the others. Cards left unmatched count against you: whoever goes over 100 is eliminated, and the last one left wins.',
      ],
    },
    {
      titulo: 'The melds',
      texto: [
        'Run: 3 or more consecutive cards of the same suit (in the 40-card deck, the Jack comes after the 7). Set: 3 or 4 cards of the same rank.',
        'The joker stands for any card, but each meld can include one at most.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'How a turn is played',
      texto: [
        'First you draw a card: the top one of the stock (face down) or the top one of the discard pile (face up). Then you discard a card, to have 7 again.',
        'If you draw from the discard pile, you can’t discard that same card on the same turn.',
      ],
    },
    {
      titulo: 'Going out',
      texto: [
        'Instead of just discarding, you can go out if, after the discard, all your cards are matched or you only have one small loose card left (3 or less, by default). Going out ends the hand.',
        'If you go out with everything matched, you take 10 points off. If you go out with all 7 cards in a run of the same suit and no joker, you make chinchón and win the game.',
      ],
      ejemplo: 'cerrar',
    },
    {
      titulo: 'The points',
      texto: [
        'When someone goes out, the rest add up the value of their unmatched cards: the Ace 1, 2 to 9 their number, court cards 10 and the joker 25. The table groups your cards in the best possible way: you don’t have to declare anything.',
        'Variant (“Lay off loose cards” option): when someone goes out, each player lays their unmatched cards on the melds already in view (those of whoever goes out and of those who showed earlier), and those don’t count against them. They are laid off automatically; it doesn’t apply if whoever goes out has everything matched.',
        'Variant (“Re-entry” option): whoever goes over the limit re-enters just once, with the points of the player who has most among those still in.',
      ],
      ejemplos: ['puntos', 'colocar'],
    },
    {
      titulo: 'At the table',
      texto: [
        'Tap the stock or the discard pile to draw (or drag the card to your hand). To discard, drag a card to the discard pile, tap it twice, or choose it and press Discard or Go out.',
        'Your melds are marked in colours and you’ll see how many unmatched points you have left. With “Sort” you can group your hand by melds, by suit or by rank.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Get rid of loose court cards early: they count the most points.',
        'Watch what your opponents discard: it tells you which cards they don’t need.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a Spanish game of the Rummy family, born in the 20th century from card-matching games. Its name recalls the town of Chinchón, near Madrid; the story goes that it became popular there, although there is no firm proof. It is one of the most played games in Spain, Argentina and Uruguay.',
      ],
    },
  ],

  guinote: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with the 40-card Spanish deck against the computer: with 2 players, or with 4 in partnerships (your partner sits opposite and both players’ points are added together).',
        'The first to reach 101 points wins the game. If nobody reaches it at the end of a hand, another round is played and the points keep adding up.',
      ],
    },
    {
      titulo: 'What each card is worth',
      texto: [
        'From strongest to weakest: the Ace, the Three, the King (12), the Jack (10) and the Knight (11) score points; the 7, 6, 5, 4 and 2 are worth nothing. Note: unlike Tute, the Jack beats the Knight.',
        'Whoever wins the last trick scores 10 more points (the “10 for the last trick”). In total, each hand gives out 130 points plus the declarations.',
      ],
      ejemplo: 'valoresGuinote',
    },
    {
      titulo: 'Trumps',
      texto: [
        'Each player receives 6 cards and the next one is placed face up under the stock: it is the turn-up, and its suit is trumps. A trump card, even a 2, beats any card of another suit.',
      ],
    },
    {
      titulo: 'How a trick is played',
      texto: [
        'In turn, each player puts a card on the table. The highest trump wins or, if nobody played a trump, the strongest card of the suit led. Whoever wins takes the trick and leads the next one.',
        'After each trick both draw from the stock, the winner first. While there is stock left you can play any card you like.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Strict play',
      texto: [
        'When the stock runs out the strict play (arrastre) begins: you must follow the suit led and win the trick if you can. If you don’t have that suit, you must play a trump, and beat any trump on the table if you can.',
        'With 4 players, if the trick is already your partner’s you don’t need to beat it (unless you turn on that option). The table only lets you play the cards allowed.',
        'Variant (“Free undertrumping” option): in the strict play, if you don’t have the suit led and can’t beat the winning trump, you may play any card instead of a lower trump.',
      ],
    },
    {
      titulo: 'Declarations',
      texto: [
        'If you have the King and the Jack of the same suit, you can declare them right after winning a trick, before leading: they are worth 20 points, or 40 if they are in the trump suit (the “forty”).',
        'You can only declare while there is stock left, once for each trick won and each suit once per hand. When you can declare, a button appears.',
      ],
      ejemplo: 'canteGuinote',
    },
    {
      titulo: 'Exchanging the turn-up',
      texto: [
        'If you have the 7 of trumps you can exchange it for the turn-up while there is stock left (by default, after your side has won a trick). If the turn-up is a 7 or lower, it is exchanged with the 2.',
      ],
    },
    {
      titulo: 'Variant: Guiñote arrastrado',
      texto: [
        'In the arrastrado mode 3, 4 or 5 play, each on their own, and there is no stock. With 3, each player gets 13 cards and the one left over goes face up (the pinte): it sets trumps and nobody plays it. With 4 each gets 10 and with 5, 8: the dealer’s last card is shown, sets trumps and stays in their hand.',
        'From the first trick you must follow suit and beat the trick; without the suit you must trump, and overtrump someone else’s trump if you can. With the «Free discard» option, if you can’t overtrump you play any card. With 3, during the first trick, whoever holds the 7 of trumps may exchange it for the pinte (the 2 if the pinte is a 7 or lower).',
        'Whoever wins a trick may declare a King and Jack pair they hold: one declaration per trick won, and 40 before any 20. Whoever holds all four Kings or all four Jacks declares tute and wins the game.',
        'Everyone adds up their points hand after hand, and whoever reaches the target with more than anyone else wins; if there is a tie at the top, another hand is played.',
      ],
      ejemplo: 'arrastrado',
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
        'Don’t spend a trump on a trick with no points.',
        'Keep the King and the Jack of a suit until you can declare them.',
        'In the strict play, count the trumps that have been played: whoever holds the last one rules.',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is the typical game of Aragon, very widespread across the northern half of Spain. It is a cousin of Tute and Brisca, from which it takes the card values, the declarations and the strict play. It is often played in partnerships, and many towns hold championships during their festivals.',
      ],
    },
  ],

  remigio: [
    {
      titulo: 'The goal',
      texto: [
        'It is played with two 40-card Spanish decks and 4 jokers, for 2 to 5 players. Each receives 7 cards. Whoever runs out of cards first, laying them on the table in melds, wins the hand.',
        'The others add up the points of the cards they have left: each number its value, court cards 10 and the joker 25. Whoever goes over 100 is eliminated, and the last one left wins the game.',
      ],
    },
    {
      titulo: 'The melds',
      texto: [
        'Run: 3 or more consecutive cards of the same suit. The order is Ace, 2, 3, 4, 5, 6, 7, Jack, Knight and King: the 7 and the Jack are consecutive, and the Ace can only go at the bottom.',
        'Set: 3 or 4 cards of the same rank, all of different suits.',
        'The joker stands for any card, but each meld needs at least 2 real cards.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'Your turn',
      texto: [
        'Draw a card from the stock or the top one of the pile. Then you can lay down melds: choose the cards and press “Lay down”. Finally, discard a card onto the pile.',
        'Once you have laid down a meld in the hand, you can add cards to any player’s melds (choose the card and tap the meld) and exchange a joker on the table for the card it stands for: the joker goes to your hand.',
      ],
    },
    {
      titulo: 'Going out and remigio',
      texto: [
        'You go out when you run out of cards, laying down or discarding the last one. If you lay everything down in a single turn without having laid anything down before, it is “remigio”: the others pay double.',
      ],
    },
    {
      titulo: 'Tips',
      texto: [
        'Don’t rush to lay down if you are close to going out all at once: a remigio does a lot of damage.',
        'But if an opponent has few cards, lay down what you can: jokers and court cards in your hand cost a lot of points.',
      ],
    },
    {
      titulo: 'Variant: ten cards',
      texto: [
        'With the “Ten cards” option another version is played, the one some classic books describe: with two 52-card French decks and 4 jokers, and 10 cards each. Nobody lays down during the hand: on your turn you draw and discard.',
        'You go out instead of discarding when, by letting go of one card, the other ten are matched. Sets of 3 or more cards of the same rank and runs of 3 or more consecutive cards match, both in any suit. The Ace goes low (A-2-3) or high (Q-K-A). The joker stands for any card, and each meld has at least 2 real ones. Ten cards of the same suit or the same colour also match even if they don’t combine: it is a “flush”.',
        'The others count only the cards they can’t match: numbers their value, the J 10, the Q 11, the K 12 and the joker 25. Depending on how you go out, they pay more: double if you go out without jokers; ×3 with a flush (×4 without jokers); ×5 with a ten-card run (×6 without jokers), and ×8 with a straight flush (×10 without jokers).',
      ],
    },
    {
      titulo: 'A bit of history',
      plegada: true,
      texto: [
        'It is a matching game of the Rummy family, widely played in Spain during the 20th century, with the Spanish or the French deck. Its name is thought to come from “Rummy”, adapted to the Spanish ear, although that is not certain.',
      ],
    },
  ],
} as const;
