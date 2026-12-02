import type { Textos } from '../../textos';
import { PALOS_FRANCESES, PALOS_FRANCESES_SIMBOLO, plural, TU, verbo } from './comun';

const SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};

const CONTRATOS_BARBU: Readonly<Record<string, string>> = {
  bazas: 'No tricks',
  corazones: 'No hearts',
  damas: 'No Queens',
  rey: 'No King of hearts',
  ultimas: 'No last two',
  triunfo: 'Trumps',
  domino: 'Dominoes',
};

const MODOS_JASS: Readonly<Record<string, string>> = {
  ...PALOS_FRANCESES,
  obenabe: 'Obenabe',
  undenufe: 'Undenufe',
};

/** 1st, 2nd, 3rd, 4th… */
const ordinal = (n: number) =>
  `${n}${n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'}`;

/** English: Barbu, Klaverjas, Jass, Piquet, Sueca, Whist, Canasta, President, Hold’em, Five-Card Draw and Casita Robada. */
export const JUEGOS6 = {
  barbu: {
    reparte: 'Dealer',
    enMano: (n: number) => `${n}`,
    nombreContrato: (c: string) =>
      (({ ...CONTRATOS_BARBU, rey: 'No King ♥' }) as Record<string, string>)[c]!,
    contrato: (c: string, triunfo: string | null) =>
      `${CONTRATOS_BARBU[c]}${triunfo ? ` in ${PALOS_FRANCESES[triunfo]}` : ''}`,
    palo: (palo: string) => PALOS_FRANCESES_SIMBOLO[palo]!,
    eligeContrato: 'Choose the contract',
    eligeTriunfo: 'Choose the trump suit',
    eligeInicio: 'Choose the starting rank',
    /** The name of a domino rank: 2 to 10, J, Q, K and A (the Ace is 14). */
    rango: (r: number) =>
      (({ 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }) as Record<number, string>)[r] ?? `${r}`,
    dominoDesde: (r: string) => `Dominoes · starting rank: ${r}`,
    eligiendo: (quien: string) => `${quien} is choosing…`,
    eligio: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    manoRonda: (n: number, total: number) => `Hand ${n} of ${total}`,
    tusPuntos: (mano: number, total: number) => `You: ${mano} this hand · ${total}`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    acabo: (puesto: number) => `Finished ${ordinal(puesto)}`,
    total: (n: number) => `${n} points`,
    mesaDomino: 'Domino rows',
    sinJugada: 'You have no card that fits',
    tuTurnoDomino: 'Your turn: play a card that fits',
    paso: 'Pass',
    finMano: (n: number) => `End of hand ${n}`,
    jugadorCol: 'Player',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  klaverjas: {
    reparte: 'Dealer',
    pasa: 'Passes',
    pasar: 'Pass',
    jugar: (palo: string) => `Play ${SIMBOLO[palo]}`,
    palo: (palo: string) => PALOS_FRANCESES_SIMBOLO[palo]!,
    propuesto: (palo: string) => `Proposed: ${PALOS_FRANCESES[palo]}`,
    triunfo: (palo: string, quien: string) =>
      `Trumps ${PALOS_FRANCESES[palo]} · ${quien === TU ? 'you play' : `${quien} plays`}`,
    manoRonda: (n: number, total: number) => `Hand ${n} of ${total}`,
    puntos: (lado: string, cartas: number, roem: number, partida: number) =>
      `${lado}: ${cartas}${roem > 0 ? ` + ${roem}` : ''} · ${partida}`,
    roem: (quien: string, n: number) => `${quien}’s roem: ${n}`,
    dices: 'Will you play with this trump?',
    eligeTu: 'Everyone passed: choose trumps',
    diciendo: (quien: string) => `${quien} is deciding…`,
    eligiendo: (quien: string) => `${quien} is choosing trumps…`,
    finMano: (n: number) => `End of hand ${n}`,
    parejaCol: 'Side',
    cartasCol: 'Cards',
    roemCol: 'Roem',
    anotaCol: 'Scores',
    partidaCol: 'Game',
    nat: (lado: string) => `Nat! ${lado} didn’t win: the other side takes everything`,
    pit: (lado: string) => `Pit for ${lado.toLowerCase()}! All 8 tricks: +100`,
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  jass: {
    reparte: 'Dealer',
    eligio: 'Chose',
    pasar: 'Schieben',
    modoBoton: (modo: string) =>
      `${({ ...SIMBOLO, obenabe: 'Obenabe', undenufe: 'Undenufe' } as Record<string, string>)[modo]} ×${({ picas: 2, corazones: 2, diamantes: 1, treboles: 1, obenabe: 3, undenufe: 3 } as Record<string, number>)[modo]}`,
    modo: (modo: string, mult: number) =>
      `${modo === 'obenabe' || modo === 'undenufe' ? MODOS_JASS[modo] : `Trumps ${MODOS_JASS[modo]}`} ×${mult}`,
    modoDe: (quien: string, modo: string, mult: number) => `${quien}: ${MODOS_JASS[modo]} ×${mult}`,
    puntos: (lado: string, mano: number, partida: number, meta: number) =>
      `${lado}: ${mano} · ${partida}/${meta}`,
    eligeTu: 'Choose the mode or pass it on',
    tePasan: 'Your partner passes it to you: choose',
    eligiendo: (quien: string) => `${quien} is choosing…`,
    pasa: (quien: string, compa: string) =>
      `${quien} passes: ${compa === TU ? 'you choose' : `${compa} chooses`}`,
    misWeis: (puntos: number) => `Your Weis: ${puntos}`,
    unWeis: (w: { tipo: string; cartas: readonly unknown[]; puntos: number }) =>
      w.tipo === 'escalera'
        ? `sequence of ${w.cartas.length} (${w.puntos})`
        : `four of a kind (${w.puntos})`,
    weis: (lado: string, lista: string) => `${lado}’s Weis: ${lista}`,
    stock: (quien: string) => `Stöck for ${quien}`,
    finMano: (n: number) => `End of hand ${n}`,
    parejaCol: 'Side',
    weisCol: 'Weis',
    stockCol: 'Stöck',
    bazasCol: 'Tricks',
    manoCol: 'Hand',
    partidaCol: 'Game',
    match: (lado: string) => `Match for ${lado}! All 9 tricks`,
    incompleta: 'The game ended in the middle of the hand',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  piquet: {
    mayor: 'Elder',
    puntosMano: (n: number) => plural(n, 'point', 'points'),
    manoRonda: (n: number, total: number) => `Hand ${n} of ${total}`,
    marcador: (yo: number, rival: number) => `Game ${yo} – ${rival}`,
    cambiando: (quien: string) => `${quien} is exchanging…`,
    cambiaMayor: (n: number) => (n === 0 ? 'Discard 1 to 5 cards' : `Discarded: ${n} of 5`),
    cambiaMenor: (n: number, monton: number) => `Exchange up to ${monton}: ${n} so far`,
    robar: (n: number) => `Draw ${n}`,
    noCambiar: 'No exchange',
    declaracion: (tipo: string, quien: string, largo: number, puntos: number) =>
      tipo === 'punto'
        ? `Point: ${quien}, ${largo} · ${puntos}`
        : tipo === 'secuencia'
          ? `Sequence: ${quien}, ${({ 3: 'tierce', 4: 'quart', 5: 'quint', 6: 'sixième', 7: 'septième', 8: 'huitième' } as Record<number, string>)[largo]} · ${puntos}`
          : `Set: ${quien}, ${largo === 4 ? 'quatorze' : 'trio'} · ${puntos}`,
    declaracionNadie: (tipo: string) =>
      `${({ punto: 'Point', secuencia: 'Sequence', conjunto: 'Set' } as Record<string, string>)[tipo]}: nobody`,
    repique: (quien: string) => `Repique for ${quien}! +60`,
    pique: (quien: string) => `Pique for ${quien}! +30`,
    capote: 'Capot! +40',
    finMano: (n: number) => `End of hand ${n}`,
    jugadorCol: 'Player',
    declaracionesCol: 'Decl.',
    primasCol: 'Bonuses',
    bazasCol: 'Tricks',
    cartasCol: 'Cards',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
    valorPartida: (n: number) => `The game is worth ${n}`,
  },

  sueca: {
    reparte: 'Dealer',
    cartaTriunfo: 'Trump card',
    bazasDe: (n: number) => plural(n, 'trick', 'tricks'),
    triunfo: (palo: string) => `Trumps: ${PALOS_FRANCESES[palo]}`,
    puntos: (lado: string, puntos: number, juegos: number) =>
      `${lado}: ${puntos} points · ${plural(juegos, 'game', 'games')}`,
    finMano: (n: number) => `End of hand ${n}`,
    parejaCol: 'Side',
    puntosCol: 'Points',
    juegosCol: 'Games',
    ganan: (lado: string, n: number) => `${lado}: ${plural(n, 'game', 'games')} more`,
    empate: '60 to 60: nobody wins games',
    juegos: (n: number) => plural(n, 'game', 'games'),
    siguienteMano: 'Next hand',
    clasificacion: 'Games won',
  },

  whist: {
    reparte: 'Dealer',
    cartaTriunfo: 'Trump card',
    bazasDe: (n: number) => plural(n, 'trick', 'tricks'),
    triunfo: (palo: string) => `Trumps: ${PALOS_FRANCESES[palo]}`,
    bazasPareja: (lado: string, n: number) => `${lado}: ${plural(n, 'trick', 'tricks')}`,
    puntos: (lado: string, puntos: number, juegos: number) =>
      `${lado}: ${puntos} of 5 · ${plural(juegos, 'game', 'games')}`,
    finMano: (n: number) => `End of hand ${n}`,
    parejaCol: 'Side',
    bazasCol: 'Tricks',
    manoCol: 'Hand',
    juegoCol: 'Game',
    juegosCol: 'Games',
    ganaJuego: (lado: string) => `${lado}: game won!`,
    juegos: (n: number) => plural(n, 'game', 'games'),
    siguienteMano: 'Next hand',
    clasificacion: 'Games won',
  },

  canasta: {
    puntos: (n: number) => plural(n, 'point', 'points'),
    mano: (n: number) => `Hand ${n} · to 5,000`,
    minimo: (n: number) => `Initial meld: ${n}`,
    faltaMinimo: (n: number) => `You need ${n} more for your initial meld`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    robar: 'Draw',
    cogerPozo: 'Take the pile',
    acabar: 'End the hand',
    bajar: 'Meld',
    descartar: 'Discard',
    deshacer: 'Undo',
    limpiar: 'Clear selection',
    faseRobar: 'Your turn: draw from the stock',
    faseRobarPozo: 'Your turn: draw, or mark the cards to take the pile',
    faseBajar: 'Meld or add cards, and discard',
    tapado: 'Pile blocked',
    congelado: 'Pile frozen',
    congeladoParaTi: 'Frozen until your initial meld',
    treses: (n: number) => plural(n, 'red three', 'red threes'),
    sinCombinaciones: 'No melds',
    combinacion: (valor: string, n: number) => `${n} × ${valor}`,
    limpia: 'natural',
    sucia: 'mixed',
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} from the stock`,
    seLleva: (quien: string) => `${verbo(quien, 'take', 'takes')} the pile`,
    baja: (quien: string) => verbo(quien, 'meld', 'melds'),
    anade: (quien: string) => verbo(quien, 'add', 'adds'),
    deshace: (quien: string) =>
      `${verbo(quien, 'undo', 'undoes')} ${quien === TU ? 'your' : 'their'} meld`,
    acaba: (quien: string) => `${verbo(quien, 'end', 'ends')} the hand`,
    descarta: (quien: string, carta: string) => `${verbo(quien, 'discard', 'discards')} ${carta}`,
    finMano: (n: number) => `End of hand ${n}`,
    mazoAgotado: 'The stock has run out',
    cierra: (quien: string) => (quien === TU ? 'You went out' : `${quien} goes out`),
    enMesa: 'Cards melded',
    canastas: 'Canastas',
    tresesRojos: 'Red threes',
    premioCierre: 'Going out',
    enMano: 'In hand',
    totalMano: 'Hand total',
    acumulado: 'Score',
    detalleCanastas: (limpias: number, sucias: number) =>
      [limpias > 0 ? `${limpias} natural` : '', sucias > 0 ? `${sucias} mixed` : '']
        .filter(Boolean)
        .join(' and '),
    siguienteMano: 'Next hand',
    clasificacion: 'Final score',
  },

  culo: {
    mano: (n: number, de: number) => `Hand ${n} of ${de}`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    cargos: {
      presidente: 'President',
      vicepresidente: 'Vice-president',
      neutral: 'Neutral',
      viceculo: 'Vice-scum',
      culo: 'Scum',
    } as Record<string, string>,
    pasa: 'Passes',
    puesto: (p: number) => ordinal(p),
    rondaLimpia: 'Clean round: whoever played last leads',
    abre: (quien: string) => (quien === TU ? 'You lead' : `${quien} leads`),
    deQuien: (quien: string) => (quien === TU ? 'Your play' : `${quien}’s`),
    tuTurno: 'Your turn',
    tuTurnoAbrir: 'Your turn: lead with cards of the same rank',
    tuTurnoSuperar: (n: number) =>
      n === 1
        ? 'Your turn: beat it with a higher card'
        : `Your turn: beat it with ${n} higher cards of the same rank`,
    jugar: 'Play',
    pasar: 'Pass',
    devolver: (n: number) => (n === 1 ? 'Return 1 card' : `Return ${n} cards`),
    eligeDevolver: (n: number) =>
      n === 1 ? 'Choose the card you return' : `Choose the ${n} cards you return`,
    esperaDevolver: (quien: string) => `${quien} is choosing which cards to return`,
    hasRecibido: 'You received',
    hasDado: 'You gave',
    teDevuelven: 'You were given back',
    hasDevuelto: 'You returned',
    accion: (quien: string, tipo: string, cuantas: number, corta: boolean) => {
      if (tipo === 'pasar') return verbo(quien, 'pass', 'passes');
      if (tipo === 'devolver') return quien === TU ? 'You returned' : `${quien} returned`;
      const que = cuantas === 1 ? 'a card' : `${cuantas} cards`;
      return corta
        ? `${verbo(quien, 'cut', 'cuts')} with ${que}`
        : `${verbo(quien, 'play', 'plays')} ${que}`;
    },
    finMano: (n: number) => `End of hand ${n}`,
    puntos: (n: number) => plural(n, 'point', 'points'),
    masPuntos: (n: number) => `+${n}`,
    colPuesto: 'Place',
    colCargo: 'Rank',
    colMano: 'Hand',
    colTotal: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Standings',
  },

  holdem: {
    mano: (n: number) => `Hand ${n}`,
    ciegas: (p: number, g: number) => `Blinds ${p}/${g}`,
    fichas: (n: number) => plural(n, 'chip', 'chips'),
    apuesta: (n: number) => `bet ${n}`,
    botonTitulo: 'Button',
    eliminado: 'Eliminated',
    retirado: 'Folded',
    allIn: 'All-in',
    bote: (n: number) => `Pot: ${n}`,
    boteN: (i: number, n: number) => `Pot ${i}: ${n}`,
    tuTurno: 'Your turn',
    retirarse: 'Fold',
    pasar: 'Check',
    igualar: (n: number) => `Call ${n}`,
    apostar: (n: number) => `Bet ${n}`,
    subir: (n: number) => `Raise to ${n}`,
    cantidad: 'Amount',
    minimo: 'Min.',
    medioBote: '½ pot',
    boteAtajo: 'Pot',
    allInAtajo: 'All-in',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'retirarse') return verbo(quien, 'fold', 'folds');
      if (tipo === 'pasar') return verbo(quien, 'check', 'checks');
      if (tipo === 'igualar') return verbo(quien, 'call', 'calls');
      return `${verbo(quien, 'raise', 'raises')} to ${cantidad}`;
    },
    finMano: (n: number) => `End of hand ${n}`,
    sinShowdown: (quien: string, n: number) =>
      `${verbo(quien, 'take', 'takes')} the pot (${n}) without showing`,
    siguienteMano: 'Next hand',
    clasificacion: 'Standings',
  },

  pokerCinco: {
    cambia: (n: number) => (n === 0 ? 'Stands pat' : `Draws ${n}`),
    cambiar: (n: number) => (n === 0 ? 'Stand pat' : n === 1 ? 'Draw 1 card' : `Draw ${n} cards`),
    marca: 'Tap the cards you want to exchange: up to 3, or 4 if you keep an Ace',
    ensena: 'Shows their Ace',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'cambiar') {
        return cantidad === 0
          ? `${verbo(quien, 'stand', 'stands')} pat`
          : `${verbo(quien, 'draw', 'draws')} ${cantidad}`;
      }
      if (tipo === 'retirarse') return verbo(quien, 'fold', 'folds');
      if (tipo === 'pasar') return verbo(quien, 'check', 'checks');
      if (tipo === 'igualar') return verbo(quien, 'call', 'calls');
      return `${verbo(quien, 'raise', 'raises')} to ${cantidad}`;
    },
    fase: (fase: string) =>
      fase === 'antes' ? 'Before the draw' : fase === 'descarte' ? 'Draw' : 'After the draw',
  },

  casitaRobada: {
    mesa: 'Table',
    mazo: (n: number) => (n === 1 ? '1 left in the stock' : `${n} left in the stock`),
    casita: 'House',
    cartas: (n: number) => plural(n, 'card', 'cards'),
    vacia: 'Empty',
    tuTurno: 'Your turn: play a card',
    robarA: (quien: string, n: number) => `Steal from ${quien} (${n})`,
    noRobar: 'Don’t steal',
    cancelar: 'Cancel',
    preguntaRobo: 'Do you steal a house with this card?',
    jugada: (quien: string, llevadas: number, robadoA: string | null, robadas: number) => {
      const tu = quien === TU;
      if (robadoA !== null) {
        const a = robadoA === TU ? 'steals your house' : `steals ${robadoA}’s house`;
        return tu ? `You steal ${robadoA}’s house (${robadas})` : `${quien} ${a} (${robadas})`;
      }
      if (llevadas > 0) return tu ? `You take ${llevadas}` : `${quien} takes ${llevadas}`;
      return tu ? 'You leave your card on the table' : `${quien} leaves their card on the table`;
    },
    finalMesa: (quien: string, n: number) =>
      `${verbo(quien, 'take', 'takes')} the ${n} on the table`,
    clasificacion: 'Cards in each house',
  },
} satisfies Pick<
  Textos,
  | 'barbu'
  | 'klaverjas'
  | 'jass'
  | 'piquet'
  | 'sueca'
  | 'whist'
  | 'canasta'
  | 'culo'
  | 'holdem'
  | 'pokerCinco'
  | 'casitaRobada'
>;
