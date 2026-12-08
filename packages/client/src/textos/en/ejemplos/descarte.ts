/** Texts of the guide examples (`ayuda/ejemplos/descarte.ts`), by game and example. */
export const DESCARTE = {
  eleusis: {
    jugar: {
      descripcion:
        'With the rule “Alternate red and black”, after the 4 of spades the 7 of hearts is right and the 9 of clubs is not.',
      etiquetas: ['Previous', 'Right', 'Rejected'],
    },
    deducir: {
      descripcion:
        'After the 4 of spades, the 7 of hearts was right and the 9 of clubs was rejected. Of the simple rules, only two are still possible.',
      titulo: 'The simple rules',
      posible: 'Still possible',
      descartada: 'Ruled out',
    },
  },
  tamalou: {
    poderes: {
      descripcion:
        'What each card drawn from the stock and discarded without swapping lets you do.',
      poder: {
        mirar: 'Peek at yours',
        espiar: 'Spy on an opponent’s',
        intercambiar: 'Swap with an opponent',
        ninguno: 'No power',
      },
    },
    puntos: {
      descripcion: 'The caller has 8, but an opponent has 5: the caller takes a 10-point penalty.',
      titulo: 'What each player scores',
      jugadores: ['Caller', 'Opponent 1', 'Opponent 2', 'Opponent 3'],
      fila: (quien: string, suma: number) => `${quien} (total ${suma})`,
    },
  },
  ochoLoco: {
    jugar: {
      descripcion:
        'The 9 of hearts is on top: the 2 of hearts, the 9 of spades and any 8 are valid, but not the 5 of spades.',
      cartas: [
        { etiqueta: 'On top' },
        { etiqueta: 'Valid' },
        { etiqueta: 'Valid' },
        { etiqueta: 'Valid' },
        { etiqueta: 'Not valid' },
      ],
    },
    puntos: {
      descripcion:
        'What each card left in hand is worth: the 8 50, court cards 10, the Ace 1 and the rest their number.',
    },
  },
  culo: {
    orden: {
      descripcion:
        'Some cards from lowest to highest: the 3, the 7, the Jack, the King, the Ace and the 2.',
      nota: 'From lowest to highest: the 2 is the highest card.',
    },
    ronda: {
      descripcion: 'There is a pair of fives on the table and you beat it with a pair of Knights.',
      antes: [{ nombre: 'Table' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Table' }, { nombre: 'Your hand' }],
      explicacion:
        'You must play the same number of cards, of a higher rank. A single 3 doesn’t beat a pair.',
    },
  },
  bigTwo: {
    orden: {
      descripcion:
        'Some cards from lowest to highest: the 3 of diamonds, the K of clubs, the Ace of hearts, the 2 of diamonds and the 2 of spades.',
      nota: 'The 2 is the highest card and, between two twos, the spade wins.',
    },
    jugadas: {
      descripcion:
        'The five-card hands, from highest to lowest: straight flush, four of a kind, full house, flush and straight.',
      filas: [
        { nombre: 'Straight flush' },
        { nombre: 'Four of a kind' },
        { nombre: 'Full house' },
        { nombre: 'Flush' },
        { nombre: 'Straight' },
      ],
    },
  },
  durak: {
    defensa: {
      descripcion:
        'With spades as trumps, you are attacked with the 10 of diamonds and you beat it with the Ace of diamonds.',
      jugadas: [{ quien: 'Attack' }, { quien: 'Defence' }],
      porque: 'A higher card of the same suit beats the attack.',
    },
    triunfo: {
      descripcion:
        'With spades as trumps, you are attacked with the Ace of hearts and you beat it with the 6 of spades.',
      jugadas: [{ quien: 'Attack' }, { quien: 'Defence' }],
      porque: 'Any trump beats a card of another suit, even the Ace.',
    },
  },
  cinquillo: {
    escalera: {
      descripcion: 'The cup sequence goes from 4 to 7: you play the Jack of cups at the top.',
      antes: [{ nombre: 'Cups' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Cups' }, { nombre: 'Your hand' }],
      explicacion:
        'The Jack comes after the 7. The 2 of cups can’t go yet (the 3 is missing), and the Knight of coins waits for the 5 of coins.',
    },
  },
  cuatroSeises: {
    escalera: {
      descripcion:
        'With the 48-card deck, the coin sequence goes from 5 to 7: you play the 8 of coins at the top.',
      antes: [{ nombre: 'Coins' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Coins' }, { nombre: 'Your hand' }],
      explicacion:
        'With the 48-card deck, the 8 and 9 come after the 7, and then the Jack: the Jack of coins waits for the 9. The 3 of cups can’t go until someone opens cups with their 6.',
    },
    fondo: {
      descripcion:
        'A hand of 4: each put in 1 chip at the start and another every time they passed. You run out of cards without having passed and take the 9 chips in the pot.',
      titulo: 'How many times each passed and what they win or pay',
      filas: [
        ['You: no cards, no passes', '+8'],
        ['Right: 2 passes', '−3'],
        ['Opposite: no passes', '−1'],
        ['Left: 3 passes', '−4'],
      ],
    },
  },
  sevens: {
    escalera: {
      descripcion: 'The heart sequence goes from 6 to 8: you play the 9 of hearts at the top.',
      antes: [{ nombre: 'Hearts' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Hearts' }, { nombre: 'Your hand' }],
      explicacion:
        'Always the very next card: the 4 of hearts waits for the 5, and the 5 of spades for the 7 of spades.',
    },
  },
  mentiroso: {
    bajar: {
      descripcion:
        'It is Kings’ turn and you say you are playing three: two are Kings and the third is a 4.',
      cartas: [{ etiqueta: 'King' }, { etiqueta: 'King' }, { etiqueta: 'Lie' }],
      nota: 'If someone calls “Cheat!”, they are revealed: the 4 is not a King and you take the pile.',
    },
  },
  burro: {
    pasar: {
      descripcion:
        'You pass the 2 of clubs and receive the 7 of clubs: you now have all four sevens.',
      antes: [{ nombre: 'Your hand' }, { nombre: 'Passed to you' }],
      despues: [{ nombre: 'Your hand' }, { nombre: 'You pass' }],
      explicacion: 'With 4 equal cards, say you’re done!',
    },
  },
  burroBazas: {
    baza: {
      descripcion:
        'You lead the 9 of cups; the player on your right plays the Ace of cups, the one opposite the King of cups and the one on your left the 4 of cups: the King wins.',
      porque:
        'There are no trumps: the King wins, the highest of the suit led. The Ace is the lowest card.',
    },
    robar: {
      descripcion:
        'The 5 of coins is led and you have no coins: you draw the 2 of clubs, the Jack of cups and the Knight of coins, and play the Knight.',
      antes: [{ nombre: 'Table' }, { nombre: 'Your hand' }, { nombre: 'Stock' }],
      despues: [{ nombre: 'Table' }, { nombre: 'Your hand' }, { nombre: 'Stock' }],
      explicacion:
        'You draw until you get a card of the suit led and play it; the others you drew stay in your hand.',
    },
  },
  kingsCorner: {
    pilas: {
      descripcion:
        'You put the 6 of clubs on the 7 of hearts and the K of spades in an empty corner; the 6 of diamonds doesn’t fit.',
      antes: [{ nombre: 'Pile' }, { nombre: 'Corner' }, { nombre: 'Your hand' }],
      despues: [{ nombre: 'Pile' }, { nombre: 'Corner' }, { nombre: 'Your hand' }],
      explicacion:
        'A black 6 goes on the red 7. The 6 of diamonds is red, like the 7. Corners can only be started with a K.',
    },
  },
  crapette: {
    casillas: {
      descripcion:
        'On the 9 of spades in a space you play the 8 of hearts from your crapette: different colour and one rank lower.',
      antes: [{ nombre: 'Space' }, { nombre: 'Your crapette' }],
      despues: [{ nombre: 'Space' }, { nombre: 'Your crapette' }],
      explicacion: 'When you move it, the next card of your crapette is revealed.',
    },
    cargar: {
      descripcion:
        'Your opponent’s crapette has the 8 of diamonds on top: you load it with the 9 of diamonds you have just turned.',
      antes: [{ nombre: 'Opponent’s crapette' }, { nombre: 'Your turned card' }],
      despues: [{ nombre: 'Opponent’s crapette' }, { nombre: 'Your turned card' }],
      explicacion: 'Same suit and one rank up or down: one more card they will have to place.',
    },
  },
  spiteMalice: {
    escaleras: {
      descripcion:
        'The centre pile goes from Ace to 3: you play the K of spades as a 4 and then the 5 from your pile.',
      antes: [{ nombre: 'Centre pile' }, { nombre: 'Your hand' }, { nombre: 'Your pile' }],
      despues: [{ nombre: 'Centre pile' }, { nombre: 'Your hand' }, { nombre: 'Your pile' }],
      explicacion:
        'The K counts as whatever card is needed. When you play the one from your pile, the next is revealed.',
    },
  },
} as const;
