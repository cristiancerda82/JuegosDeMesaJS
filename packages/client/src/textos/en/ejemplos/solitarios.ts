/** Texts of the guide examples (`ayuda/ejemplos/solitarios.ts`), by game and example. */
const col2 = [{ nombre: 'Column 1' }, { nombre: 'Column 2' }] as const;

export const SOLITARIOS = {
  klondike: {
    escalera: {
      descripcion:
        'The 10 of clubs moves onto the J of diamonds: one rank lower and of the opposite colour. The face-down card underneath turns over.',
      antes: col2,
      despues: col2,
      explicacion:
        'The black 10 goes on the red J. The face-down card left at the end of the column turns over by itself.',
    },
  },
  freecell: {
    escalera: {
      descripcion:
        'The 9 of spades moves onto the 10 of hearts: one rank lower and of the opposite colour.',
      antes: col2,
      despues: col2,
      explicacion: 'Only the last card of each column moves: the black 9 goes on the red 10.',
    },
  },
  spider: {
    escaleraSpider: {
      descripcion:
        'The sequence 8, 7 and 6 of spades moves as a whole onto the 9 of hearts, because it is all one suit.',
      antes: col2,
      despues: col2,
      explicacion:
        'The 8 goes on any 9, whatever its suit; and the 8, 7 and 6 of spades move together because they are the same suit.',
    },
  },
  belleLucie: {
    mover: {
      descripcion: 'The 6 of spades, on top of one fan, moves onto the 7 of spades of another fan.',
      antes: [{ nombre: 'Fan 1' }, { nombre: 'Fan 2' }],
      despues: [{ nombre: 'Fan 1' }, { nombre: 'Fan 2' }],
      explicacion:
        'On a card goes the next lower card of its own suit. Now the 4 of clubs is on top.',
    },
  },
  scorpion: {
    mover: {
      descripcion:
        'The 6 of spades moves onto the 7 of spades taking the two cards on top of it, even though they are out of order.',
      antes: col2,
      despues: col2,
      explicacion:
        'What matters is the card you move: the 6 of spades goes on the 7 of spades, and whatever is on top travels with it.',
    },
  },
  cuarentaLadrones: {
    mover: {
      descripcion:
        'The 7 of spades moves onto the 8 of spades: one rank lower and of the same suit.',
      antes: col2,
      despues: col2,
      explicacion: 'Opposite colour doesn’t count here: it has to be the same suit.',
    },
  },
  canfield: {
    fundacion: {
      descripcion:
        'If the base is the 7, the diamond foundation continues after the King with the Ace and the 2.',
      cartas: [{ etiqueta: 'Base' }],
      nota: 'With base 7: 7, 8, 9… Q, K, Ace, 2… up to the 6. The other foundations also start with a 7.',
    },
    vuelta: {
      descripcion:
        'The K of spades from the discard pile moves onto the Ace of hearts in a column.',
      antes: [{ nombre: 'Column' }, { nombre: 'Discard pile' }],
      despues: [{ nombre: 'Column' }, { nombre: 'Discard pile' }],
      explicacion:
        'In the columns you build down in alternating colours, wrapping around: the black K goes on the red Ace.',
    },
  },
  yukon: {
    mover: {
      descripcion:
        'The 9 of clubs moves onto the 10 of hearts with all the cards on top of it, even though they are not in order.',
      antes: col2,
      despues: col2,
      explicacion:
        'Only the card you move has to fit: the black 9 on the red 10. The ones on top go with it, and the face-down card turns over.',
    },
  },
  tripeaks: {
    racha: {
      descripcion:
        'On the 8 of spades in the discard pile, the 9 of diamonds, the 10 of clubs and the 9 of hearts are removed in a row: a streak of 3 scoring 1 + 2 + 3 points.',
      cartas: [{ etiqueta: 'Discard' }, { etiqueta: '+1' }, { etiqueta: '+2' }, { etiqueta: '+3' }],
      resultado: '= 6',
      nota: 'Each card is one higher or one lower than the previous one, whatever the suit: 8, 9, 10 and back to 9.',
    },
  },
  golf: {
    mover: {
      descripcion:
        'The 6 of hearts, at the end of a column, moves to the discard pile onto the 7 of clubs.',
      antes: [{ nombre: 'Column' }, { nombre: 'Discard pile' }],
      despues: [{ nombre: 'Column' }, { nombre: 'Discard pile' }],
      explicacion: 'A 6 or an 8 goes on a 7, of any suit. Now the next one would be a 5 or a 7.',
    },
  },
  piramide: {
    parejas: {
      descripcion:
        'Pairs adding up to 13: an 8 and a 5, a Q and an Ace. The K is removed on its own.',
      filas: [
        { nombre: '8 + 5 = 13' },
        { nombre: 'Q (12) + Ace (1) = 13' },
        { nombre: 'K (13), on its own' },
      ],
    },
  },
} as const;
