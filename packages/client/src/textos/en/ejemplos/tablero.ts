/** Texts of the guide examples (`ayuda/ejemplos/tablero.ts`), by game and example. */
export const TABLERO = {
  ajedrez: {
    valores: {
      descripcion:
        'What each piece is worth, in pawns, to know whether a trade suits you. The king is priceless.',
      titulo: 'Piece values',
      piezas: ['Pawn', 'Knight', 'Bishop', 'Rook', 'Queen'],
      peones: (n: number) => (n === 1 ? '1 pawn' : `${n} pawns`),
    },
    pastor: {
      descripcion:
        'Scholar’s mate: the queen and the bishop attack f7, defended only by the king, and the queen captures it with checkmate.',
      titulo: 'Scholar’s mate',
    },
    enroques960: {
      descripcion:
        'In Chess960 the king and the rook end up where they do in classic chess, wherever they start. These castles were played with the game engine.',
      titulo: 'Castling in Chess960',
      antes: (enroque: string, rey: string, torre: string) =>
        `${enroque} with the king on ${rey} and the rook on ${torre}`,
      despues: (rey: string, torre: string) => `King on ${rey}, rook on ${torre}`,
    },
  },
  backgammon: {
    valor: {
      descripcion:
        'What a game is worth depending on how it is won and the value of the cube; if a double is declined, the game is lost at its value before the double.',
      titulo: 'Game value',
      simple: 'Single game, cube at 1',
      gammon: 'Gammon, cube at 2',
      backgammon: 'Backgammon, cube at 4',
      rechazo: 'Declining a double with the cube at 2',
    },
    salidas: {
      descripcion:
        'Each player’s start, in their own numbering: how many checkers are on each point.',
      titulo: 'The two starts',
      punto: (p: number) => `Point ${p}`,
      clasica: 'Classic',
      nackgammon: 'Nackgammon',
    },
  },
  plakoto: {
    atrapar: {
      descripcion:
        'A checker of yours on the 10-point lands with a 3 on a single checker of your opponent’s on your 7-point, and later leaves with another 3. This was played with the engine.',
      titulo: 'Pinning and releasing',
      atrapa: 'It pins your opponent’s checker: the point is yours',
      suelta: 'Your opponent’s checker is free again',
    },
    valor: {
      descripcion: 'What each game is worth depending on how it is won.',
      titulo: 'Value of a game',
      simple: 'Bearing off all, with your opponent having borne off some',
      doble: 'Bearing off all before your opponent bears off any',
      madre: 'Pinning your opponent’s mother',
    },
  },
  fevga: {
    primera: {
      descripcion:
        'At the start you roll a 5 and a 3, with all 15 checkers on your 24-point. These moves were checked with the engine.',
      titulo: 'The first checker',
      vale: 'Allowed: a single checker plays both dice',
      noVale: 'Not allowed: a second checker would leave the 24',
    },
    barrera: {
      descripcion:
        'You have two checkers on each of your points 18 to 22, one on the 24 and the rest at home, and you roll a 1: 24/23 would make six points in a row on your opponent’s path. Checked with the engine.',
      titulo: 'The six-point block',
      sinRival: 'All your opponent’s checkers behind the block',
      conRival: 'One of your opponent’s checkers ahead, on your 15-point',
      vale: '24/23 is allowed',
      noVale: '24/23 is not allowed',
    },
    valor: {
      descripcion: 'What each game is worth depending on how it is won.',
      titulo: 'Value of a game',
      simple: 'Bearing off all, with your opponent having borne off some',
      doble: 'Bearing off all before your opponent bears off any',
    },
  },
  damas: {
    mayoria: {
      descripcion:
        'One white man can capture one piece and another can capture two in a row: only the two-piece capture is allowed.',
      titulo: 'The majority rule',
      uno: 'Capture 1 piece',
      dos: 'Capture 2 pieces in a chain',
      noVale: 'Not allowed',
      obligatoria: 'Compulsory',
    },
    alPaso: {
      descripcion:
        'A white man on c6 and two black men on d7 and g6: white jumps d7 and reaches the last row on e8. What happens next depends on the variant. This move was played with the engine.',
      titulo: 'Crowning in the middle of a capture',
      brasilenas: 'Brazilian',
      rusas: 'Russian',
      jugada: (recorrido: string, capturadas: number, corona: boolean) =>
        `${recorrido}: captures ${capturadas === 1 ? '1 piece' : `${capturadas} pieces`}${corona ? ' and ends up a king' : ''}`,
    },
  },
  molino: {
    molino: {
      descripcion:
        'Red places their third piece on the top side of the outer square and makes a mill.',
      explicacion: 'With the mill, red removes a yellow piece.',
    },
  },
  reversi: {
    voltear: {
      descripcion: 'Black plays f3 and traps two white discs: e3 horizontally and e4 diagonally.',
      explicacion: 'Both trapped white discs flip at once.',
    },
  },
  poquerDados: {
    jugadas: {
      descripcion: 'One hand of each kind, from lowest to highest.',
      titulo: 'The hands',
    },
    desempate: {
      descripcion:
        'With the same hand, the figure decides, then the second figure and then the loose dice; if all are equal, they roll again.',
      titulo: 'Tiebreaks',
      contra: (a: string, b: string) => `${a} against ${b}`,
      ganaPrimero: (j: string) => `The first wins (${j})`,
      ganaSegundo: (j: string) => `The second wins (${j})`,
      empate: 'Tie: a tiebreak roll',
    },
  },
  farkle: {
    puntuacion: {
      descripcion: 'What some dice set aside from the same roll are worth.',
      titulo: 'Scoring',
      no: 'Can’t be set aside: the 3 doesn’t score',
    },
    turno: {
      descripcion: 'A turn that ends in a farkle.',
      titulo: 'A turn',
      fila: (k: number, dados: string) => `Roll ${k}: ${dados}`,
      aparta: (dados: string, total: string) => `Sets aside ${dados}: ${total} this turn`,
      farkle: (total: string) => `Farkle! Loses the turn’s ${total}`,
    },
  },
  cerdo: {
    turno: {
      descripcion: 'A turn with one die that ends in a 1.',
      titulo: 'A turn',
      fila: (k: number, dado: number) => `Roll ${k}: ${dado}`,
      suma: (total: number) => `${total} this turn`,
      uno: (total: number) => `A 1! Loses the turn’s ${total}`,
    },
    final: {
      descripcion: 'The last round of a game to 100 between three players.',
      titulo: 'The end',
      jugador: (n: number) => `Player ${n}`,
      fila: (antes: number, apunta: number, total: number, llega: boolean) =>
        `Had ${antes} and banks ${apunta}: ${total}${llega ? ', reaches the target' : ''}`,
      gana: 'Winner',
    },
  },
  dudo: {
    subidas: {
      descripcion: 'Whether one bid can raise another, in a normal round with 20 dice.',
      titulo: 'Raising',
      fila: (a: string, b: string) => `From ${a} to ${b}`,
      si: 'Allowed',
      no: 'Not allowed',
    },
    contar: {
      descripcion: (mesa: string) => `Two players lift their cups: ${mesa}.`,
      titulo: 'Counting the dice',
      y: ' and ',
      fila: (numeros: string, comodin: boolean) =>
        comodin ? `The ${numeros}, with the aces` : `The ${numeros} in a palafico round`,
    },
    dudar: {
      descripcion: (a: string) => `The bid is ${a}, counting the aces.`,
      titulo: 'Doubting and calling it exact',
      caso: (calza: boolean, hay: number) =>
        `${calza ? 'Calls it exact' : 'Doubts'} and there are ${hay}`,
      pierdeDuda: 'Whoever doubted loses a die',
      pierdeApuesta: 'Whoever bid loses a die',
      calzaBien: 'Whoever called it wins back a die',
      calzaMal: 'Whoever called it loses a die',
    },
  },
  generala: {
    jugadas: {
      descripcion: 'What each combination is worth in its box.',
      titulo: 'Combinations and points',
      etiquetas: [
        'Three fours in the fours',
        'Straight',
        'Full house',
        'Four of a kind',
        'Generala',
      ],
    },
    servida: {
      descripcion: 'A full house on the first roll is worth 5 more than on the second or third.',
      titulo: 'The full house, natural or not',
      etiquetas: ['Full house on the second roll', 'Natural full house'],
    },
    yacht: {
      descripcion: 'What each roll is worth in the Yacht boxes.',
      titulo: 'The Yacht boxes',
    },
  },
  domino: {
    puntos: {
      descripcion: 'A tile is worth the sum of its two numbers.',
      titulo: 'Points of each tile',
    },
    cierre: {
      descripcion:
        'A blocked hand in pairs: the side with fewer points in hand wins and takes the other side’s points.',
      titulo: 'Blocked: points in hand',
      nosotros: 'Us: 1-1 and 0-2',
      ellos: 'Them: 5-5, 4-4, 2-2 and 3-3',
      ganan: 'Winners',
      nosotrosSuman: (n: number) => `Us, scoring ${n}`,
    },
    ganaPierde: {
      descripcion:
        'A Win-lose hand among three where opponent 1 went out: whoever is left with the most points in hand wins and scores everyone else’s.',
      titulo: 'Win-lose: who wins the hand',
      tu: 'You: 6-6 and 5-4',
      rival1: 'Opponent 1: went out, no tiles',
      rival2: 'Opponent 2: 3-1',
      ganas: 'You win and score',
    },
  },
  matador: {
    suma: {
      descripcion:
        'With double six, the tile you play must add up to 7 with the end it touches; the matadors (0-0, 6-1, 5-2 and 4-3) always fit. With the hand 2-4, 3-3, 6-1 and 0-0:',
      titulo: 'Which tiles can be played',
      extremo: (n: number) => `End ${n}`,
    },
    cierre: {
      descripcion:
        'A blocked hand among three: whoever has the fewest points in hand wins and scores what each opponent has over them.',
      titulo: 'Blocked: the differences',
      tu: 'You: 1-2',
      rival1: 'Opponent 1: 5-5',
      rival2: 'Opponent 2: 6-4 and 3-3',
      ganas: 'You win and score',
    },
  },
  trenMexicano: {
    donde: {
      descripcion:
        'With the 12 as the station, your train ends in 5 and the Mexican train in 9; opponent 1’s train is open and ends in 3, and opponent 2’s is closed and ends in 7. With the hand 5-8, 9-1, 3-6, 7-2 and 4-4:',
      titulo: 'Where you can play',
      propio: (n: number) => `Your train (${n})`,
      mexicano: (n: number) => `Mexican train (${n})`,
      abierto: (n: number) => `Opponent 1, open (${n})`,
      cerrado: (n: number) => `Opponent 2, closed (${n})`,
      ninguna: 'None',
    },
    doble: {
      descripcion:
        'You play the 7-7 on your train: it must be covered with a 7 before anyone plays on another train.',
      titulo: 'Covering a double',
      filas: [
        ['You play the 7-7', 'You play again'],
        ['You have the 7-2', 'You play it on your train and cover the double'],
        [
          'You have no 7',
          'You draw; if you still can’t play, you pass and your train is left open',
        ],
        ['Until it is covered', 'The others can only play a 7 on your train'],
      ],
    },
  },
  garrafina: {
    donde: {
      descripcion:
        'With 4 players and the 6-6 in the centre: your arm ends in 2; opponent 3, who plays before you, passed and their free arm ends in 5; opponent 1 also passed and theirs ends in 4, and opponent 2’s is not free and ends in 1. With the hand 2-3, 5-0, 4-0 and 1-3:',
      titulo: 'Where you can play',
      propio: (n: number) => `Your arm (${n})`,
      vecino: (n: number) => `Opponent 3, on your left, free (${n})`,
      derecha: (n: number) => `Opponent 1, on your right, free (${n})`,
      cerrado: (n: number) => `Opponent 2, not free (${n})`,
      ninguna: 'None',
    },
    cierre: {
      descripcion:
        'A blocked cross among three: everyone passes in a row, and whoever has the fewest points in hand wins and scores everyone else’s.',
      titulo: 'The blocked cross',
      tu: 'You: 1-2',
      rival1: 'Opponent 1: 5-5',
      rival2: 'Opponent 2: 6-4 and 3-3',
      ganas: 'You win and score',
    },
  },
  cuatroEnRaya: {
    linea: {
      descripcion:
        'Red has three discs in a row on the bottom row: dropping into column 5 lines up four and wins the round.',
      explicacion: 'Four red discs in a row: red wins the round.',
    },
    bloquear: {
      descripcion:
        'Yellow has three discs in column 7: if red doesn’t drop there, yellow wins on their turn.',
      explicacion: 'Blocking column 7 cuts off yellow’s line.',
    },
  },
};
