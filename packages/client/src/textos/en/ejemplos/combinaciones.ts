/** Texts of the guide examples (`ayuda/ejemplos/combinaciones.ts`), by game and example. */
export const COMBINACIONES = {
  continental: {
    contratos: {
      descripcion: 'The seven hands of Continental, with their contract and the cards dealt.',
      titulo: 'The contracts',
      cartas: (n: number) => `${n} cards`,
    },
    puntos: {
      descripcion: 'What each card left in your hand scores when someone else goes out.',
      titulo: 'Card values in hand',
      etiquetas: ['Joker', 'Ace', 'Face card (J, Q, K)', 'A 7'],
    },
  },
  chinchon: {
    combinaciones: {
      descripcion:
        'Three melds: a run of cups from 6 to Knight, a set of fours with a joker and a set of four Kings.',
      filas: [{ nombre: 'Run' }, { nombre: 'Set with joker' }, { nombre: 'Four of a kind' }],
      nota: 'In the run, the Jack comes after the 7.',
    },
    cerrar: {
      descripcion:
        'A hand that can go out: a run of coins from 3 to 5, a set of sevens and the 2 of clubs loose.',
      filas: [{ nombre: 'Run' }, { nombre: 'Set' }, { nombre: 'Loose' }],
      nota: 'Only the 2 is left loose, worth less than 3: you can go out.',
    },
    puntos: {
      descripcion:
        'What each unmatched card counts: the Ace 1, numbers their value, court cards 10 and the joker 25.',
    },
    colocar: {
      descripcion:
        'With the option to lay off loose cards: whoever goes out shows a run of cups from 4 to 6, and you lay off your loose 7 of cups on it.',
      antes: [{ nombre: 'Going out' }, { nombre: 'Your loose cards' }],
      despues: [{ nombre: 'Going out' }, { nombre: 'Counts against you' }],
      explicacion:
        'The 7 of cups continues the run: you lay it off and it no longer counts against you. You only count the 2 points of the 2 of clubs.',
    },
  },
  remigio: {
    combinaciones: {
      descripcion:
        'A run of cups from 7 to Knight, a set of fives with a joker, and three fours that don’t count because two are coins.',
      filas: [{ nombre: 'Run' }, { nombre: 'Set with joker' }, { nombre: 'Not valid: two coins' }],
      nota: 'With two decks there can be two equal cards, but a set can’t repeat a suit.',
    },
  },
  ginRummy: {
    combinaciones: {
      descripcion:
        'A set of sevens and a run of hearts from Ace to 3; the Q, K and Ace of spades don’t form a run.',
      filas: [{ nombre: 'Set' }, { nombre: 'Run' }, { nombre: 'Not valid: Q-K-A' }],
    },
    cerrar: {
      descripcion:
        'A 10-card hand with a run of diamonds from 4 to 8, a set of nines, and the 2 of spades and the 3 of clubs loose: 5 points.',
      filas: [{ nombre: 'Run' }, { nombre: 'Set' }, { nombre: 'Deadwood' }],
      nota: 'You have 5 loose points, 10 or fewer: you can knock.',
    },
  },
  rummy500: {
    combinaciones: {
      descripcion:
        'The Ace can go high (Q-K-A of hearts) or low (A-2-3 of spades), but K-A-2 of diamonds doesn’t count.',
      filas: [{ nombre: 'High run' }, { nombre: 'Low run' }, { nombre: 'Not valid: K-A-2' }],
    },
    descarte: {
      descripcion:
        'You take the 5 of clubs from the discard pile with the two cards on top of it, and immediately lay down the run of clubs from 5 to 7.',
      antes: [{ nombre: 'Discard pile' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Discard pile' }, { nombre: 'Your meld' }, { nombre: 'Your hand' }],
      explicacion:
        'You take the card you choose and all those on top of it, and you must lay down the bottom one that turn.',
    },
  },
  canasta: {
    combinaciones: {
      descripcion:
        'A natural canasta of sevens, a mixed canasta of Kings with a joker and a 2, a meld of nines with a 2, and three fives that don’t count.',
      filas: [
        { nombre: 'Natural canasta (500)' },
        { nombre: 'Mixed canasta (300)' },
        { nombre: 'Meld' },
        { nombre: 'Not valid: only one natural' },
      ],
    },
    pozo: {
      descripcion:
        'The 8 of clubs is on top of the pile and you have two eights: you lay down all three and take the rest of the pile.',
      antes: [{ nombre: 'Pile' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Pile' }, { nombre: 'Your meld' }, { nombre: 'Your hand' }],
      explicacion:
        'To take the pile, the top card must go on the table right then with cards from your hand.',
    },
  },
  handAndFoot: {
    libros: {
      descripcion:
        'A clean book of nines, a dirty book of Queens with two wild cards, a wild-card book, and seven Jacks with four wild cards, which don’t count.',
      filas: [
        { nombre: 'Clean book (500)' },
        { nombre: 'Dirty book (300)' },
        { nombre: 'Wild-card book (1500)' },
        { nombre: 'Not valid: 4 wild cards' },
      ],
    },
    descarte: {
      descripcion:
        'The 10 of hearts is on top of the discard pile and you have two tens: you lay down all three and take the next 6 cards.',
      antes: [{ nombre: 'Discard pile' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Discard pile' }, { nombre: 'Your meld' }, { nombre: 'Your hand' }],
      explicacion: 'You can only take the discard pile if your side has already laid down.',
    },
  },
  conquian: {
    combinaciones: {
      descripcion:
        'A run of coins from 6 to Jack, a set of Kings, and the Knight, King and Ace of clubs, which don’t form a run.',
      filas: [{ nombre: 'Run' }, { nombre: 'Set' }, { nombre: 'Not valid: King to Ace' }],
    },
    descubierta: {
      descripcion:
        'The 5 of cups is turned up and you have the 3 and 4 of cups: you lay it down with them in a run.',
      antes: [{ nombre: 'Face-up card' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Face-up card' }, { nombre: 'Your meld' }, { nombre: 'Your hand' }],
      explicacion: 'After using it, you discard a card, and your opponent can use your discard.',
    },
  },
  pinacle: {
    valores: {
      descripcion:
        'What each card is worth: the joker 30, the 2 20, the Ace 15, 8 to K 10 and 3 to 7 5.',
    },
    combinaciones: {
      descripcion:
        'A set of nines, a run of diamonds from 5 to 7 with a 2 in place of the 6, and a 10 with two wild cards, which doesn’t count.',
      filas: [
        { nombre: 'Set' },
        { nombre: 'Run with wild card' },
        { nombre: 'Not valid: two wild cards' },
      ],
      nota: 'Each meld has at least 2 normal cards.',
    },
  },
  escaleraCuarenta: {
    escaleras: {
      descripcion:
        'The Ace goes high (Queen, King and Ace of hearts) or low (Ace, 2 and 3 of spades), and the joker takes a card’s place; but the King, Ace and 2 of diamonds are not a run.',
      filas: [
        { nombre: 'High run: 31' },
        { nombre: 'Low run: 6' },
        { nombre: 'With joker: 24' },
        { nombre: 'Not valid: K-A-2' },
      ],
      nota: 'One joker at most in each meld.',
    },
    tirar: {
      descripcion:
        'The book’s example: you have three 5s and two Jacks, and the player on your right discards the Jack of diamonds. You take it and open with both sets.',
      filas: [{ nombre: 'Set of 5s: 15' }, { nombre: 'Set of Jacks: 30' }],
      nota: 'They add up to 45, more than 40: you have opened.',
    },
    puntos: {
      descripcion:
        'What each card left in your hand counts when someone else goes out: the Ace 11, court cards 10, the rest their number and the joker 25.',
    },
  },
  cribbage: {
    jugar: {
      descripcion:
        'The 4 of hearts, the 6 of spades and the 5 of diamonds are played: the count reaches 15 and the three cards form a run.',
      cartas: [{ etiqueta: '4' }, { etiqueta: '10' }, { etiqueta: '15' }],
      resultado: '+5',
      nota: 'Whoever plays the 5 scores 2 for reaching 15 and 3 for the run from 4 to 6, even out of order.',
    },
    recuento: {
      descripcion:
        'A hand with the 5 of spades, the 5 of hearts, the 10 of diamonds and the J of clubs, with the 4 of clubs as starter: 11 points.',
      cartas: [null, null, null, null, { etiqueta: 'Starter' }],
      resultado: '= 11',
      nota: 'Four combinations of 15 (8), the pair of fives (2) and the J of the starter’s suit (1).',
    },
  },
} as const;
