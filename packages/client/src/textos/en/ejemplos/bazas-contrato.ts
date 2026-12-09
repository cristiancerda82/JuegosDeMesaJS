/** Texts of the guide examples (`ayuda/ejemplos/bazas-contrato.ts`), by game and example. */
const ordinales7 = [
  { etiqueta: '1st' },
  { etiqueta: '2nd' },
  { etiqueta: '3rd' },
  { etiqueta: '4th' },
  { etiqueta: '5th' },
  { etiqueta: '6th' },
  { etiqueta: '7th' },
] as const;

export const BAZAS_CONTRATO = {
  bridge: {
    baza: {
      descripcion:
        'In no trumps the K of hearts is led, the Ace of hearts follows, your partner plays the 2 of spades and the last player the 3 of hearts: the Ace wins.',
      porque:
        'In no trumps the highest card of the suit led always wins. The 2 of spades is not a heart and doesn’t win.',
    },
    puntos: {
      descripcion: 'What some made contracts and one failed one score.',
      titulo: 'Contract and result → points',
      filas: [
        ['4♥ just made, not vulnerable (game)', '4 × 30 + 300 = 420'],
        ['3 NT just made, vulnerable (game)', '40 + 30 + 30 + 500 = 600'],
        ['2♣ with one overtrick (part score)', '2 × 20 + 20 + 50 = 110'],
        ['4♠ two down, not vulnerable', '100 to the opponents'],
      ],
    },
  },
  whist: {
    baza: {
      descripcion:
        'With diamonds as trumps the Q and Ace of clubs are played; your partner, with no clubs, plays the 2 of diamonds, and the last player the 5 of clubs: your partner wins.',
      porque:
        'Whoever doesn’t have the suit led can play a trump, and the lowest one beats an Ace of another suit.',
    },
  },
  boston: {
    baza: {
      descripcion:
        'The book’s example, with spades as trumps: the 5 and 7 of spades are played, the third player plays the Queen of trumps and the fourth the Jack of diamonds.',
      porque: 'The Jack of diamonds is the boston: one more trump, above even the Ace of trumps.',
    },
    fichas: {
      descripcion:
        'What whoever proposed alone (5 tricks) wins or loses, with 20 chips in the pool: with 7 they take the pool and collect 2 from each player; with 3 they double the pool (put in 20) and pay 2 to each player.',
      titulo: 'Tricks taken → chips',
      filas: [
        ['Takes 5', '+20'],
        ['Takes 7', '+26'],
        ['Takes 3', '−26'],
      ],
    },
  },
  picas: {
    baza: {
      descripcion:
        'The Ace and K of hearts are played; your partner, with no hearts, plays the 2 of spades, and the last player the 10 of hearts: the 2 of spades wins.',
      porque: 'Spades are always trumps: the lowest one beats any card of another suit.',
    },
    puntos: {
      descripcion:
        'What a partnership with a 5-trick contract scores, depending on the tricks taken.',
      titulo: 'Contract 5 → tricks taken → points',
      filas: [
        ['Takes 5', '+50'],
        ['Takes 7 (2 bags)', '+52'],
        ['Takes 4', '−50'],
      ],
    },
  },
  ohHell: {
    baza: {
      descripcion:
        'With clubs as trumps the 10 of hearts is led, the J of hearts and the 3 of clubs follow: the 3 wins.',
      porque:
        'Whoever doesn’t have the suit led can play a trump, and any trump beats cards of another suit.',
    },
  },
  pocha: {
    baza: {
      descripcion:
        'With cups as trumps the 3 of coins is led, the next player plays the Ace of coins, the third trumps with the 2 of cups and the last plays the King of coins: the 2 of cups wins.',
      porque: 'Without coins you must play a trump: the 2 of cups beats the Ace of coins.',
    },
    puntosPocha: {
      descripcion: 'Scoring examples: hits and misses according to the bid and the tricks taken.',
      filas: [['2 / 2'], ['0 / 0'], ['1 / 3']],
    },
  },
  fiveHundred: {
    triunfos: {
      descripcion:
        'With hearts as trumps, the highest trumps: the joker, the J of hearts, the J of diamonds (same colour) and then the Ace, K and Q of hearts.',
      cartas: [
        { etiqueta: '1st' },
        { etiqueta: '2nd' },
        { etiqueta: '3rd' },
        { etiqueta: '4th' },
        { etiqueta: '5th' },
        { etiqueta: '6th' },
      ],
      nota: 'The J of diamonds counts as a heart, not as a diamond.',
    },
    pujas: {
      descripcion: 'What some bids are worth.',
      titulo: 'Bid → value',
      filas: [
        ['6 spades', '40'],
        ['7 hearts', '200'],
        ['8 no trumps', '320'],
        ['Misère', '250'],
        ['10 no trumps', '520'],
      ],
    },
  },
  tresillo: {
    matadores: {
      descripcion:
        'With coins as trumps, the three matadores and the punto: the espadilla, the malilla (the 7 of coins), the basto and the Ace of coins.',
      nota: 'With coins as trumps. With swords or clubs, the malilla is the 2.',
    },
    baza: {
      descripcion:
        'With cups as trumps the King of coins is led, the Knight of coins follows and the last player plays the basto: the basto wins.',
      porque:
        'The basto (the Ace of clubs) is always a trump, whatever the suit: it beats the King of coins.',
    },
  },
  twentyNine: {
    orden: {
      descripcion:
        'The order of each suit and what each card is worth: J, 9, Ace, 10, K, Q, 8 and 7.',
    },
    baza: {
      descripcion:
        'With spades already revealed as trumps the Ace and J of diamonds are played, your partner plays the 9 of diamonds and the last player the 7 of spades: the 7 wins.',
      porque:
        'With trumps revealed, the 7 of spades beats the J of diamonds. While trumps were hidden it wouldn’t have won.',
    },
  },
  briscolaChiamata: {
    valores: {
      descripcion: 'The five cards that score points, from strongest to weakest.',
    },
    baza: {
      descripcion:
        'With coins as trumps the 3 and the Ace of cups are played, the third player plays the 2 of coins, the fourth the King of cups and the fifth the 7 of coins: the 7 of coins wins.',
      porque:
        'You don’t have to follow suit. Both coins are trumps, and the 7 is stronger than the 2.',
    },
  },
  preference: {
    baza: {
      descripcion:
        'With spades as trumps, you lead the Ace of hearts, the 7 of hearts follows and the last player, with no hearts, plays the 7 of spades: the 7 of spades wins.',
      porque: 'Without the suit led you must play a trump, and the lowest trump beats the Ace.',
    },
    contratos: {
      descripcion: 'What each contract is worth.',
      titulo: 'Contract → value',
      filas: [
        ['6 tricks', '2'],
        ['7 tricks', '4'],
        ['8 tricks', '6'],
        ['9 tricks', '8'],
        ['10 tricks', '10'],
        ['Misère', '10'],
      ],
    },
  },
  tuteSubastado: {
    valores: {
      descripcion: 'The five cards that score points, from strongest to weakest, as in Tute.',
    },
    cante: {
      descripcion:
        'The King and the Knight of cups: a declaration of 20, or of 40 if cups are trumps.',
      resultado: '= 20 / 40',
    },
    baza: {
      descripcion:
        'With coins as trumps the King of cups is led, the Ace, the 3 and the Knight of cups follow: the Ace wins.',
      porque:
        'You must beat the winning card if you can, even if it is a partner’s; the Ace is the strongest.',
    },
  },
  cuatrola: {
    matadores: {
      descripcion:
        'With coins as trumps, the four matadores from highest to lowest: the espadilla, the malilla (the 7 of coins), the basto and the punto (the Ace of coins).',
      nota: 'With coins as trumps. They are trumps even though they belong to another suit.',
    },
    baza: {
      descripcion:
        'With coins as trumps the King and the 2 of cups are played, the third player plays the basto and the last the Ace of cups: the basto wins.',
      porque: 'The basto is a matador: it is a trump, whatever its suit, and beats all the cups.',
    },
  },
  tomate: {
    baza: {
      descripcion:
        'With clubs as trumps the King of cups is led, Right has no cups and plays the 4 of clubs, and Left the Ace of cups: the 4 of clubs wins.',
      porque: 'Without cups you must trump, and the lowest trump beats all the cups.',
    },
    cobro: {
      descripcion:
        'With a pot of 9, three play: each trick is worth 3. Whoever takes none gets the tomato and pays 9 into the next hand’s pot.',
      titulo: 'Tricks and chips',
      filas: [
        ['You: 2 tricks', 'you collect 6'],
        ['Right: 1 trick', 'collects 3'],
        ['Left: none', 'tomato: pays 9'],
      ],
    },
  },
  julepe: {
    baza: {
      descripcion:
        'With swords as trumps the King and the Ace of coins are played, the third player trumps with the 2 of swords and the last plays the 3 of coins: the 2 of swords wins.',
      porque:
        'Without coins you must play a trump: the 2 of swords, even though it is the lowest card, beats the coins.',
    },
  },
  euchre: {
    jotas: {
      descripcion:
        'With hearts as trumps, the trumps from highest to lowest: the J of hearts, the J of diamonds, the Ace, K, Q, 10 and 9 of hearts.',
      cartas: ordinales7,
    },
    baza: {
      descripcion:
        'With hearts as trumps the Ace and K of diamonds are played, your partner plays the J of diamonds and the last player the 9 of diamonds: the J wins.',
      porque:
        'With hearts as trumps, the J of diamonds is a heart: it wins as a trump, above the Ace of diamonds.',
    },
  },
  bourre: {
    baza: {
      descripcion:
        'With spades as trumps the K and Ace of clubs are played, the third player plays the 2 of spades, the fourth the 5 of clubs and the fifth the 10 of spades: the 10 of spades wins.',
      porque:
        'Without the suit you must play a trump and beat the highest trump if you can: the 10 of spades beats the 2.',
    },
  },
  tarot: {
    puntos: {
      descripcion:
        'What each card is worth: the oudlers and the Kings 4.5; the Queens 3.5; the Knights 2.5…',
      cartas: [
        { etiqueta: '4.5' },
        { etiqueta: '4.5' },
        { etiqueta: '4.5' },
        { etiqueta: '4.5' },
        { etiqueta: '3.5' },
        { etiqueta: '2.5' },
        { etiqueta: '1.5' },
        { etiqueta: '0.5' },
      ],
    },
    baza: {
      descripcion:
        'The 5 of hearts is led, the King of hearts follows, the third player plays trump 2 and the last trump 15: the 15 wins.',
      porque:
        'Without hearts you must play a trump, higher than those already played if you can. The highest trump wins the trick.',
      textoTriunfo: 'Trumps: the 21 trumps, from 1 to 21',
    },
  },
} as const;
