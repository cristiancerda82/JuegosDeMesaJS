/** Texts of the guide examples (`ayuda/ejemplos/bazas-puntos.ts`), by game and example. */
export const BAZAS_PUNTOS = {
  brisca: {
    valores: {
      descripcion: 'The five cards that score points, from strongest to weakest.',
    },
    baza: {
      descripcion:
        'With cups as trumps, you play the Ace of coins and your opponent plays the 2 of cups: your opponent wins.',
      porque:
        'The 2 of cups is a trump: it wins even though it is the lowest card, and takes the Ace’s 11 points.',
    },
    alReves: {
      descripcion:
        'Upside-down Brisca with cups as trumps: the opponent leads the 3 of coins and you hold the Ace of coins, the Jack of cups and the 4 of swords. You play the 4.',
      porque:
        'The Ace of coins would beat the 3 and the Jack of cups is a trump: the 4 of swords is the only card that loses, and the opponent takes the 10 points of the 3.',
    },
  },
  tute: {
    valores: {
      descripcion: 'The five cards that score points, from strongest to weakest, as in Brisca.',
    },
    baza: {
      descripcion:
        'With clubs as trumps the 3 of swords is led, the King and the Ace of swords follow, and the last player plays the 7 of coins: your partner’s Ace wins.',
      porque:
        'Nobody played a trump: the strongest card of the suit led wins, the Ace of swords. The 7 of coins is not of that suit and doesn’t count.',
    },
    cante: {
      descripcion:
        'The King and the Knight of cups: a declaration of 20, or of 40 if cups are trumps.',
      resultado: '= 20 / 40',
    },
    capote: {
      descripcion:
        'Habanero with coins as trumps. When the stock runs out you hold these 8 cards, and from the cards already played you know your opponent has no coins and no cups: Aces, Threes, Kings and Knights of swords and clubs.',
      resultado:
        'A sure capote: you lead your coins and your cups, and your opponent cannot win a single trick.',
    },
  },
  guinote: {
    valoresGuinote: {
      descripcion:
        'The five cards that score points in Guiñote: Ace, Three, King, Jack and Knight.',
    },
    baza: {
      descripcion:
        'You play the Jack of coins and your opponent the Knight of coins: your Jack wins.',
      porque: 'In Guiñote the Jack is stronger than the Knight, the other way round from Tute.',
    },
    arrastrado: {
      descripcion:
        'Arrastrado with 3 and a coins pinte. You lead the Ace of swords; Right has no swords and trumps with the 2 of coins; Left has no swords either and holds the 4 of coins.',
      porque:
        'Without the suit led you must trump, and overtrump if you can: Left has to play the 4 of coins, and wins the trick.',
    },
    canteGuinote: {
      descripcion:
        'The King and the Jack of cups: a declaration of 20, or of 40 if cups are trumps.',
      resultado: '= 20 / 40',
    },
  },
  tressette: {
    orden: {
      descripcion:
        'The order of the cards, from highest to lowest: 3, 2, Ace, King, Knight, Jack, 7… The Ace is worth 1 point, and the 3, the 2 and the court cards a third.',
      cartas: [
        { etiqueta: '⅓' },
        { etiqueta: '⅓' },
        { etiqueta: '1' },
        { etiqueta: '⅓' },
        { etiqueta: '⅓' },
        { etiqueta: '⅓' },
        { etiqueta: '0' },
      ],
      nota: 'Under each card, what it is worth: thirds are grouped in threes to make a point.',
    },
    baza: {
      descripcion:
        'The Ace of cups is led, the 3 and the King of cups follow, and the last player plays the 3 of coins: the 3 of cups wins.',
      porque:
        'There are no trumps: the highest card of the suit led wins, and the 3 ranks above the Ace. The 3 of coins is not a cup and doesn’t win.',
    },
  },
  schnapsen: {
    valores: {
      descripcion: 'The Schnapsen cards, from highest to lowest, with their points.',
    },
    baza: {
      descripcion:
        'With spades as trumps, you play the 10 of hearts and your opponent the Ace of hearts: your opponent wins.',
      porque:
        'Both are of the suit led and the Ace is higher than the 10. Your opponent takes 21 points.',
    },
    cante: {
      descripcion: 'The K and Q of diamonds: a declaration of 20, or of 40 if diamonds are trumps.',
      resultado: '= 20 / 40',
    },
  },
  sixtySix: {
    valores: {
      descripcion: 'The Sixty-Six cards, from highest to lowest, with their points.',
    },
    baza: {
      descripcion:
        'With clubs as trumps, your opponent leads the K of diamonds and you play the 9 of clubs: you win.',
      porque:
        'While there is stock you can play any card, and a trump, even the 9, beats any card of another suit.',
    },
  },
  belote: {
    triunfo: {
      descripcion: 'In the trump suit the J and the 9 rule; then the Ace, 10, K, Q, 8 and 7.',
      nota: 'With hearts as trumps. In the other suits the J is worth 2 and the 9 nothing.',
    },
    baza: {
      descripcion:
        'With hearts as trumps the Ace, 10 and K of spades are played, and the last player trumps with the 7 of hearts: they win.',
      porque:
        'Whoever doesn’t have the suit led must trump, and the lowest trump beats any card of another suit.',
    },
    belote: {
      descripcion:
        'The K and Q of trumps in the same hand: “Belote” and “Rebelote”, 20 points for your side.',
      resultado: '= 20',
    },
  },
  klaverjas: {
    baza: {
      descripcion:
        'With spades as trumps the Ace and 10 of clubs are played; your partner trumps with the 9 of spades and the last player overtrumps with the Jack of spades: they win.',
      porque:
        'In trumps the Jack is highest and the 9 second. If there is already a trump in the trick, you must play a higher one if you can.',
    },
    roem: {
      descripcion: 'The roem scored for winning a trick with these cards, with hearts as trumps.',
      filas: [
        { nombre: 'Sequence of 3: 20' },
        { nombre: 'Sequence of 4: 50' },
        { nombre: 'Stuk (K and Q of trumps): 20' },
        { nombre: 'Four Kings: 100' },
      ],
      nota: 'With hearts as trumps.',
    },
  },
  jass: {
    triunfo: {
      descripcion: 'In the trump suit, the Jack (Buur) and the 9 (Nell) are the highest.',
      nota: 'With hearts as trumps, from highest to lowest. In the other suits the Jack is worth 2 and the 9 nothing.',
    },
    baza: {
      descripcion:
        'In Obenabe the K of diamonds is led, the Ace and 6 of diamonds follow and the last player plays the Ace of spades: the Ace of diamonds wins.',
      porque:
        'In Obenabe there are no trumps and the Ace is highest. The Ace of spades is not of the suit led and doesn’t win.',
    },
    weis: {
      descripcion: 'Declarations (Weis) scored at the end of the first trick.',
      filas: [
        { nombre: 'Three in a row: 20' },
        { nombre: 'Four in a row: 50' },
        { nombre: 'Four nines: 150' },
        { nombre: 'Four Jacks: 200' },
      ],
    },
  },
  sueca: {
    valores: {
      descripcion: 'The cards that score points, from highest to lowest: the 7 beats the King.',
    },
    baza: {
      descripcion:
        'With diamonds as trumps the K and 7 of spades are played, followed by the Q and 2 of spades: the 7 wins.',
      porque: 'In Sueca the 7 is the second-highest card, below only the Ace: it beats the King.',
    },
  },
  bezique: {
    cantes: {
      descripcion: 'Some Bezique declarations, with spades as trumps.',
      filas: [
        { nombre: 'Marriage: 20' },
        { nombre: 'Bezique: 40' },
        { nombre: 'Four Aces: 100' },
        { nombre: 'Trump sequence: 250' },
      ],
      nota: 'With spades as trumps. A marriage in trumps is worth 40.',
    },
    baza: {
      descripcion:
        'Your opponent leads the 10 of clubs and you play the other 10 of clubs: your opponent wins.',
      porque: 'There are two decks: if both cards are equal, the first one played wins.',
    },
  },
  skat: {
    jotas: {
      descripcion:
        'With hearts as trumps, the trumps from highest to lowest: the four Js (clubs, spades, hearts, diamonds) and then the Ace and 10 of hearts.',
      cartas: [
        { etiqueta: '1st' },
        { etiqueta: '2nd' },
        { etiqueta: '3rd' },
        { etiqueta: '4th' },
        { etiqueta: '5th' },
        { etiqueta: '6th' },
      ],
    },
    baza: {
      descripcion:
        'With clubs as trumps you play the Ace of hearts, the 10 of hearts follows and the last player plays the J of diamonds: the J wins.',
      porque:
        'Js are always trumps: the Jack of diamonds, the lowest of the four, beats the Ace of hearts.',
      textoTriunfo: 'Trumps: the four Js and the clubs',
    },
  },
  doppelkopf: {
    triunfos: {
      descripcion: 'The trumps of the normal game, from highest to lowest.',
      filas: [
        { nombre: 'The 10 of hearts' },
        { nombre: 'The Queens' },
        { nombre: 'The Jacks' },
        { nombre: 'The diamonds' },
      ],
    },
    baza: {
      descripcion:
        'The J of diamonds is led, the Q of clubs follows, then the 9 of diamonds and the other Q of clubs: the first Q wins.',
      porque:
        'The two Queens of clubs are equal: the first one played wins. Whoever played it is on the Re side.',
      textoTriunfo: 'Trumps: the 10 of hearts, the Queens, the Jacks and the diamonds',
    },
  },
  schafkopf: {
    triunfos: {
      descripcion:
        'The trumps of the Rufspiel, from highest to lowest: the Queens, the Jacks and the hearts.',
      filas: [
        { nombre: 'The Queens (Ober)' },
        { nombre: 'The Jacks (Unter)' },
        { nombre: 'The hearts' },
      ],
    },
    baza: {
      descripcion:
        'In a Rufspiel the Ace and King of spades are played, the third player plays the 7 of hearts and the last the 10 of spades: the 7 wins.',
      porque: 'In the Rufspiel hearts are trumps: even the 7 beats the Ace of spades.',
      textoTriunfo: 'Trumps: the Queens, the Jacks and the hearts',
    },
  },
  sheepshead: {
    triunfos: {
      descripcion: 'The 14 trumps, from highest to lowest: the Qs, the Js and the diamonds.',
      filas: [{ nombre: 'The Qs' }, { nombre: 'The Js' }, { nombre: 'The diamonds' }],
    },
    baza: {
      descripcion:
        'The Ace and 10 of clubs are played, the third player plays the 7 of diamonds, the fourth the K of clubs and the fifth the J of spades: the J wins.',
      porque:
        'The 7 of diamonds and the J of spades are trumps, and the J is higher. Clubs don’t beat a trump.',
      textoTriunfo: 'Trumps: the Qs, the Js and the diamonds',
    },
  },
  tysiacha: {
    valores: {
      descripcion: 'The cards, from highest to lowest, with their points.',
    },
    matrimonios: {
      descripcion: 'What declaring each marriage (the K and Q of a suit) is worth.',
      filas: [
        { nombre: 'Hearts: 100' },
        { nombre: 'Diamonds: 80' },
        { nombre: 'Clubs: 60' },
        { nombre: 'Spades: 40' },
      ],
      nota: 'When it is declared, its suit becomes trumps.',
    },
    baza: {
      descripcion:
        'Still without trumps, you lead the 10 of spades, the Ace of spades follows and the last player plays the Ace of hearts: the Ace of spades wins.',
      porque:
        'Without trumps the highest card of the suit led wins. The Ace of hearts is not a spade and doesn’t win.',
    },
  },
  piquet: {
    declaraciones: {
      descripcion: 'The three Piquet declarations, with what they are worth.',
      filas: [
        { nombre: 'Point of 5: 5' },
        { nombre: 'Sequence of 5: 15' },
        { nombre: 'Set of 4: 14' },
        { nombre: 'Set of 3: 3' },
      ],
    },
    baza: {
      descripcion:
        'You lead the K of diamonds and your opponent plays the Ace of diamonds: your opponent wins.',
      porque: 'There are no trumps, and the Ace is the highest card of each suit.',
    },
  },
  ecarte: {
    orden: {
      descripcion: 'The order of each suit, from highest to lowest: K, Q, J, Ace, 10, 9, 8 and 7.',
      cartas: [
        { etiqueta: '1st' },
        { etiqueta: '2nd' },
        { etiqueta: '3rd' },
        { etiqueta: '4th' },
        { etiqueta: '5th' },
        { etiqueta: '6th' },
      ],
    },
    baza: {
      descripcion:
        'With clubs as trumps, you lead the Ace of hearts and your opponent plays the J of hearts: your opponent wins.',
      porque: 'In Écarté the Ace ranks between the J and the 10: the J beats it.',
    },
  },
  butifarra: {
    valoresButifarra: {
      descripcion:
        'The cards that score points, from strongest to weakest: the manilla (the 9), the Ace, the King, the Knight and the Jack.',
    },
    baza: {
      descripcion:
        'With swords as trumps, you lead the Ace of clubs and the next player plays the 9 of clubs: the 9 wins.',
      porque: 'The manilla, the 9, is the strongest card of each suit: it beats the Ace.',
    },
  },
  manilla: {
    valoresManilla: {
      descripcion:
        'The cards that score points, from strongest to weakest: the manilla (the 9), the Ace, the King, the Knight and the Jack.',
    },
    baza: {
      descripcion:
        'The pinte is the 4 of cups. You lead the Ace of coins, Right plays the 9 of coins, your partner has no coins and trumps with the 2 of cups, and Left plays the 3 of coins: the 2 of cups wins.',
      porque:
        'The 2 of cups is a trump and beats the 9 of coins: your side takes the manilla and the Ace, 10 points with the trick.',
    },
    puntuacion: {
      descripcion:
        'Your side deals, turns up the 9 of coins and makes 40 points between cards and tricks: it scores 4 for going over 36 and 5 for the pinte, 9 in total.',
      titulo: 'Your side deals with the 9 of coins as pinte',
      filas: [
        ['Cards and tricks', '40'],
        ['Above 36', '4'],
        ['The pinte, the manilla', '5'],
        ['Scored', '9'],
      ],
    },
  },
  cuarentaYTres: {
    baza: {
      descripcion:
        'The turn-up is the 4 of swords. You lead the Ace of cups, Right has no cups and trumps with the 2 of swords, and Left, who can’t beat the trump, plays the Three of cups: the 2 of swords wins.',
      porque:
        'The 2 of swords is a trump and beats the cups: Right takes 21 points with the lowest card in the deck.',
    },
    cambio: {
      descripcion:
        'Which card exchanges for the turn-up: if it is higher than the 7, the 7 of its suit; if it is the 7 or lower, the 2.',
      titulo: 'The turn-up and the card it is exchanged for',
      filas: [
        ['Ace of coins', '7 of coins'],
        ['Jack of coins', '7 of coins'],
        ['7 of coins', '2 of coins'],
        ['5 of coins', '2 of coins'],
        ['2 of coins', 'Can’t be exchanged'],
      ],
    },
    liquidacion: {
      descripcion:
        'The book’s two examples: each collects what they score above 43 points and pays what they are short.',
      titulo: 'Points of the three and what each collects (+) or pays (−)',
      filas: [
        ['50, 55 and 24', '+7, +12 and −19'],
        ['100, 10 and 19', '+57, −33 and −24'],
      ],
    },
  },
} as const;
