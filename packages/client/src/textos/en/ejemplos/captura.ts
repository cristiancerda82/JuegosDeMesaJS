/** Texts of the guide examples (`ayuda/ejemplos/captura.ts`), by game and example. */
const capturaZonas = {
  antes: [{ nombre: 'Your card' }, { nombre: 'Table' }],
  despues: [{ nombre: 'Table' }, { nombre: 'Your cards' }],
} as const;

export const CAPTURA = {
  escoba: {
    sumas: {
      descripcion:
        'What each card is worth for adding up: the Ace 1, numbers their value, the Jack 8, the Knight 9 and the King 10.',
      cartas: [
        { etiqueta: '1' },
        { etiqueta: '5' },
        { etiqueta: '7' },
        { etiqueta: '8' },
        { etiqueta: '9' },
        { etiqueta: '10' },
      ],
    },
    captura: {
      descripcion: 'You play the Knight of coins (9) and capture the 6 of cups: 9 + 6 = 15.',
      ...capturaZonas,
      explicacion: 'The Knight is worth 9 and the 6 makes 15. The 3 and the 2 stay on the table.',
    },
    escoba: {
      descripcion:
        'You play the 7 of cups and capture the 5 of coins and the 3 of clubs: 7 + 5 + 3 = 15 and the table is left empty.',
      ...capturaZonas,
      explicacion: 'They add up to 15 and nothing is left on the table: it’s a sweep, 1 point.',
    },
    premios: {
      descripcion:
        'What the coins and sevens are worth if you take all 10 coins and all 4 sevens, without and with the bonus option.',
      titulo: 'You take the 10 coins and the 4 sevens → points',
      filas: [
        ['Coins, no bonuses', '1'],
        ['Coins, with bonuses', '2'],
        ['Sevens, no bonuses', '1'],
        ['Sevens, with bonuses', '3'],
      ],
    },
  },
  scopa: {
    captura: {
      descripcion:
        'You play the 7 of coins: there is a 7 of cups on the table, so you must take that 7 and not the 3 and the 4.',
      ...capturaZonas,
      explicacion:
        'If there is a matching card, you must take it rather than a sum. And you take the settebello, the 7 of coins.',
    },
  },
  cirulla: {
    quince: {
      descripcion:
        'You play the Knight of swords, worth 9: you take the 6 of cups, because the two add up to 15.',
      ...capturaZonas,
      explicacion:
        'There is no 9 on the table or cards adding up to 9, so the only capture is the one making 15.',
    },
    as: {
      descripcion:
        'There is no Ace on the table: you play the Ace of clubs and take the whole table.',
      ...capturaZonas,
      explicacion:
        'You leave the table empty, so it is a sweep. If there were an Ace on the table, you could only take that Ace (or make 15).',
    },
    acuses: {
      descripcion:
        'The three cards you receive and the sweeps you score by showing them. The 7 of cups is worth whatever is needed.',
      titulo: 'Declarations',
      filas: [
        ['5 of coins, 5 of cups, 5 of clubs', '10 sweeps'],
        ['7 of cups, Jack of coins, Jack of clubs', '10 sweeps'],
        ['Ace of clubs, 2 of cups, 4 of coins', '3 sweeps'],
        ['7 of cups, 2 of coins, 6 of clubs', '3 sweeps'],
        ['Ace of clubs, 2 of cups, 7 of coins', 'None'],
      ],
    },
    pequena: {
      descripcion:
        'What the small cirulla is worth depending on the low coins you have taken: you need the Ace, the 2 and the 3.',
      titulo: 'Small cirulla',
      filas: [
        ['Ace, 2 and 3 of coins', '3 points'],
        ['Ace, 2, 3 and 4 of coins', '4 points'],
        ['Ace, 2, 3, 4, 5 and 6 of coins', '6 points'],
        ['Ace, 3, 4 and 5 of coins', '0 points'],
      ],
    },
  },
  casino: {
    captura: {
      descripcion:
        'You play the 8 of clubs and capture the 5 of hearts and the 3 of spades, which add up to 8.',
      ...capturaZonas,
      explicacion: 'An 8 captures cards adding up to 8. The Q can only be captured by another Q.',
    },
  },
  cuarenta: {
    captura: {
      descripcion:
        'You play the 5 of spades: you take the 5 of hearts and, in sequence, the 6, the 7 and the J. The table is left empty: it’s a limpia.',
      ...capturaZonas,
      explicacion: 'The J comes after the 7. Leaving the table empty is a limpia: 2 points.',
    },
  },
  pishti: {
    pishti: {
      descripcion:
        'The pile has only the 7 of hearts and you play the 7 of spades: you take it and it’s pishti.',
      antes: [{ nombre: 'Your card' }, { nombre: 'Pile' }],
      despues: [{ nombre: 'Pile' }, { nombre: 'Your cards' }],
      explicacion: 'Taking a single card with another of the same rank is pishti: 10 points.',
    },
  },
  casitaRobada: {
    captura: {
      descripcion:
        'There are two fives and a 7 on the table; you play the 5 of swords and take both fives to your house.',
      antes: [{ nombre: 'Your card' }, { nombre: 'Table' }],
      despues: [{ nombre: 'Table' }, { nombre: 'Your house' }],
      explicacion: 'You take all those of the same rank, and your card stays on top of your house.',
    },
    robo: {
      descripcion:
        'An opponent’s house has the King of cups on top; you play the King of coins and steal the whole house.',
      antes: [{ nombre: 'Your card' }, { nombre: 'Opponent’s house' }, { nombre: 'Your house' }],
      despues: [{ nombre: 'Opponent’s house' }, { nombre: 'Your house' }],
      explicacion: 'The stolen house goes entirely onto yours, with your card on top.',
    },
  },
  pesca: {
    pedir: {
      descripcion:
        'You ask your opponent for eights, they give you the two they have and you lay down the book of eights.',
      antes: [{ nombre: 'Your hand' }, { nombre: 'Opponent’s hand' }],
      despues: [{ nombre: 'Your hand' }, { nombre: 'Opponent’s hand' }, { nombre: 'Your book' }],
      explicacion:
        'Since they gave them to you, you ask again. The opponent’s cards are shown here only for the example.',
    },
  },
} as const;
