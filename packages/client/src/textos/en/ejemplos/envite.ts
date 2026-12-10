/** Texts of the guide examples (`ayuda/ejemplos/envite.ts`), by game and example. */
export const ENVITE = {
  comun: {
    MANOS_POKER: {
      descripcion: 'The nine poker hands, from best to worst, with an example of each.',
      nota: 'The straight from Ace to 5 is the lowest: here the Ace is low.',
    },
  },
  mus: {
    ochoReyes: {
      descripcion: 'With eight Kings, the 3 counts as a King and the 2 as an Ace.',
      cartas: [
        { etiqueta: 'King' },
        { etiqueta: 'King' },
        { etiqueta: 'Ace' },
        { etiqueta: 'Ace' },
      ],
    },
    jugadas: {
      descripcion:
        'A 31 (King, Knight, Jack and Ace), duples (King and 3, which is another King, and two fives), medias of sevens and a pair of Knights.',
      filas: [
        { nombre: 'Game: the 31' },
        { nombre: 'Duples' },
        { nombre: 'Medias' },
        { nombre: 'Pair' },
      ],
    },
    tresJugadores: {
      descripcion: 'Mus with 3, on Big: you bet 2, Opponent 1 accepts and Opponent 2 refuses.',
      filas: [
        {
          nombre: 'You: bet 2',
        },
        {
          nombre: 'Opponent 1: accepts',
        },
        {
          nombre: 'Opponent 2: refuses',
        },
      ],
      nota: 'Opponent 2 has the best Big (the King), but has dropped out: of those still in, your Knight wins, and the 2 stones are yours.',
    },
  },
  truco: {
    jerarquia: {
      descripcion:
        'The strongest cards, from highest to lowest: the Ace of swords, the Ace of clubs, the 7 of swords, the 7 of coins and a 3.',
      nota: 'The four threes tie with each other, and the same goes for the other cards of the same rank.',
    },
    envido: {
      descripcion: 'The 7 and 5 of cups and the King of coins: 20 + 7 + 5 = 32 envido.',
      resultado: '= 32',
      nota: 'Two of the same suit: 20 plus their values. The King is of another suit and doesn’t count.',
    },
  },
  truc: {
    jerarquia: {
      descripcion:
        'The four strongest cards: the Ace of swords, the Ace of clubs, the 7 of swords and the 7 of coins.',
    },
    envit: {
      descripcion: 'The 7 and 6 of cups and the King of coins: 20 + 7 + 6 = 33 envit.',
      resultado: '= 33',
      nota: 'The King doesn’t count: it is of another suit, and court cards are worth 0.',
    },
  },
  omaha: {
    color: {
      descripcion: 'You have four hearts, but there is only one on the board.',
      filas: ['Your cards', 'The board'],
      nota: 'A flush would need three hearts on the board: only two of your cards count. Your hand is high card.',
    },
    limite: {
      descripcion: 'On the flop there are 100 in the pot, a rival bets 100 and it is your turn.',
      titulo: 'Your maximum raise',
      filas: [
        ['To call', '100'],
        ['On the table after calling', '100 + 100 + 100 = 300'],
        ['Maximum raise', 'up to 400 in total'],
      ],
    },
  },
  pokerChino: {
    filas: {
      descripcion: 'A valid arrangement: each row is worth at least as much as the one above.',
      filas: ['Top: pair', 'Middle: two pair', 'Bottom: straight'],
      nota: 'With the straight in the middle and two pair at the bottom it would be a foul, and you would pay 6 to each rival.',
    },
    puntos: {
      descripcion:
        'Your rows from before against a rival with high card on top, a pair in the middle and two pair at the bottom.',
      titulo: 'Row by row',
      filas: [
        ['Top: pair against high card', 'you win'],
        ['Middle: two pair against a pair', 'you win'],
        ['Bottom: straight against two pair', 'you win'],
        ['All three rows', 'scoop: +6'],
      ],
    },
  },
  giley: {
    puntos: {
      descripcion: 'The points of some four-card hands: only the suit that adds up most counts.',
      filas: ['41: giley', '40: giley', '38: giley', '37: giley', '31', '28'],
      nota: 'With 31 and 28 the fourth card is of another suit and doesn’t count.',
    },
    desempate: {
      descripcion: 'You deal, so Rival 1 speaks first. Rival 1 and Rival 2 both show 40 points.',
      filas: ['Rival 1: 40', 'Rival 2: 40'],
      nota: 'Rival 1 wins, being first after the dealer: in Giley the pot is never split.',
    },
  },
  pokerCinco: {
    descarte: {
      descripcion:
        'With a pair of eights, the other three cards are exchanged and a third 8 arrives: from a pair to three of a kind.',
      antes: [{ nombre: 'Your hand' }],
      despues: [{ nombre: 'Your hand' }],
      explicacion:
        'You exchange up to 3 cards, or 4 if you keep an Ace. The new ones come from the stock.',
    },
  },
  blackjack: {
    valores: {
      descripcion:
        'What each card is worth: the Ace 11 or 1, court cards 10 and the rest their number.',
      cartas: [{ etiqueta: '11 or 1' }, { etiqueta: '10' }, { etiqueta: '10' }, { etiqueta: '7' }],
    },
    blackjack: {
      descripcion: 'An Ace and a Q as your first two cards: 21, a blackjack.',
      resultado: '= 21',
      nota: 'It is a blackjack: it pays 3 for every 2 bet.',
    },
    blanda: {
      descripcion:
        'An Ace, a 6 and a 9: the Ace counts as 1 so you don’t go over, and you have 16.',
      resultado: '= 16',
      nota: 'With the Ace as 11 you would have 26 and go over.',
    },
  },
  sieteYMedia: {
    valores: {
      descripcion: 'What each card is worth: Ace to 7 their number, and court cards half a point.',
    },
    natural: {
      descripcion: 'A 7 and a Knight as your first two cards: a natural seven and a half.',
      resultado: '= 7.5',
      nota: 'With your first two cards, you collect double.',
    },
  },
  treintaYUno: {
    manos: {
      descripcion:
        'Three hands from highest to lowest: Ace, K and 10 of hearts (31), three sevens (30.5), and Ace and 9 of spades with the K of diamonds (20).',
      filas: [{ nombre: '31' }, { nombre: '30.5' }, { nombre: '20' }],
      nota: 'Only the suit that adds up most counts: the K of diamonds isn’t added to the spades.',
    },
    viuda: {
      descripcion:
        'With a widow: you have the K and 9 of hearts and the 2 of spades, and the widow has the Ace of hearts. You swap the 2 of spades for the Ace and your hand goes from 19 to 30.',
      antes: [{ nombre: 'Your hand' }, { nombre: 'Widow' }],
      despues: [{ nombre: 'Your hand' }, { nombre: 'Widow' }],
      explicacion: 'The card you leave stays in the widow, in view of everyone.',
    },
  },
  rams: {
    baza: {
      descripcion:
        'Spades are trumps. You lead the Jack of hearts, Right has no hearts and trumps with the King of spades, and Opposite has no hearts either: they only have the 8 of spades and diamonds, so they must play the 8 of spades even though it doesn’t beat the King. Left goes higher with the Queen of hearts.',
      porque:
        'The King of spades wins, the highest trump. In Rams, without the suit and unable to overtrump, you must still play a trump.',
    },
    fichas: {
      descripcion:
        'A hand of 4 with the basket full: each starts with 3 chips. Left passes and doesn’t play the hand.',
      titulo: 'Tricks and chips',
      filas: [
        ['You: 3 tricks', '0 chips: you retire'],
        ['Right: 2 tricks', '1 chip'],
        ['Opposite: no tricks', '8 chips: ramsé'],
        ['Left: passes', '3 chips'],
      ],
    },
  },
} as const;
