/** Texts of the guide examples (`ayuda/ejemplos/bazas-evitar.ts`), by game and example. */
export const BAZAS_EVITAR = {
  corazones: {
    puntosCorazones: {
      descripcion: 'The scoring cards: each heart 1 point and the Queen of spades 13.',
    },
    baza: {
      descripcion:
        'The 10 of clubs is led, the K of clubs follows, the third player, with no clubs, discards the Queen of spades and the last plays the 4 of clubs: the K takes the Queen.',
      porque:
        'The highest card of the suit led wins, and whoever wins takes whatever is in the trick: 13 points they didn’t want.',
    },
  },
  barbu: {
    baza: {
      descripcion:
        'In “No Queens” the Q of diamonds is led, the Ace of diamonds follows, the third player discards the Q of hearts and the last plays the 5 of diamonds: the Ace takes two Queens.',
      porque: 'The Ace wins, the highest of the suit led, and takes both Queens: −12 points.',
    },
    domino: {
      descripcion:
        'In dominoes, the spade row goes from 10 to Q: the 9 of spades fits at the bottom.',
      antes: [{ nombre: 'Spade row' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Spade row' }, { nombre: 'Your hand' }],
      explicacion:
        'Each row grows one at a time at the top and the bottom: here the 9 or the K of spades would fit. The 4 of hearts doesn’t fit until its row is opened with the J.',
    },
  },
  rentz: {
    baza: {
      descripcion:
        'In “No King of hearts” the 8 of hearts is led, the Ace of hearts follows, the third player plays the K of hearts and the last the 7 of spades: the Ace takes the K.',
      porque:
        'There are no trumps: the highest card of the suit led wins, the Ace, and whoever wins it takes the K of hearts: −40.',
    },
    domino: {
      descripcion:
        'In dominoes, the diamond row goes from J to Q: the K of diamonds fits at the top.',
      antes: [{ nombre: 'Diamond row' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Diamond row' }, { nombre: 'Your hand' }],
      explicacion: 'Each suit starts with its J and grows one at a time up and down.',
    },
  },
  polignac: {
    baza: {
      descripcion:
        'The 10 of diamonds is led, the J of diamonds follows, the third player plays the Ace of diamonds and the last, with no diamonds, discards the J of spades: the Ace takes both Js.',
      porque:
        'There are no trumps: the Ace wins, the highest of the suit led, and whoever wins it loses 1 for the J of diamonds and 2 for the J of spades: −3.',
    },
    sotas: {
      descripcion:
        'What each J costs: the Jack of spades, the “Polignac”, 2 points, and the others 1.',
      cartas: [{ etiqueta: '−2' }, { etiqueta: '−1' }, { etiqueta: '−1' }, { etiqueta: '−1' }],
      resultado: '= −5',
      nota: 'The other cards cost nothing.',
    },
  },
  tuteGanaPierde: {
    cuarenta: {
      descripcion:
        'There are no trumps yet. You lead the King of swords, Right plays the Knight of swords and Left the Ace of swords: the Ace wins and Left declares forty.',
      porque:
        'The Ace wins, the strongest card of the suit. With the King and the Knight in their trick, Left declares forty: 18 card points and 40 for the declaration. From now on, swords are trumps.',
    },
    penalizacion: {
      descripcion:
        'Who takes the penalty according to the three players’ points: the one in the middle or, with ties, those who don’t have the minimum.',
      titulo: 'Points of the three and who takes the penalty',
      filas: [
        ['120, 10 and 0', 'The one with 10'],
        ['100, 15 and 15', 'The one with 100'],
        ['10, 60 and 60', 'Both with 60'],
        ['130, 0 and 0', 'The one with 130'],
      ],
    },
    cabron: {
      descripcion:
        'In Tute cabrón for 4, who takes the penalty according to each player’s points and, in brackets, tricks.',
      titulo: 'Points (tricks) of the four and who takes the penalty',
      filas: [
        ['60 (3), 60 (4), 10 (2) and 0 (1)', 'The one with 10'],
        ['70 (4), 40 (3), 20 (3) and 0 (0)', 'The one with 0'],
        ['105 (6), 15 (2), 10 (1) and 0 (1)', 'The one with 105'],
        ['50 (3), 40 (3), 40 (2) and 0 (2)', 'Both with 40'],
      ],
    },
  },
} as const;
