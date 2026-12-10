import type { Textos } from '../../textos';
import { conSigno, fichasConSigno, PALOS_ESPANOLES, plural, TU, verbo } from './comun';

/** English: Brisca, Tute, Escoba, Chinchón, Guiñote, Remigio, Julepe, Auction Tute, Cheat, Spite and Malice and Oh Hell. */
export const JUEGOS1 = {
  brisca: {
    tu: TU,
    rival: 'Opponent',
    rivalN: (n: number) => `Opponent ${n}`,
    companero: 'Partner',
    triunfo: 'Trumps',
    muestra: 'Turn-up',
    enMazo: (n: number) => (n === 1 ? '1 card in the stock' : `${n} cards in the stock`),
    tuTurno: 'Your turn',
    turnoDe: (quien: string) => `${quien}’s turn`,
    pensando: 'Thinking…',
    bazas: (n: number) => plural(n, 'trick', 'tricks'),
    ganaBaza: (quien: string) => (quien === TU ? 'You win the trick' : `${quien} wins the trick`),
    cambiarMuestra: (carta: string) => `Exchange the turn-up for your ${carta}`,
    mesa: 'Table',
    manosGanadas: (manos: readonly number[]) => `Hands: ${manos.join(' – ')}`,
    finMano: (puntos: readonly number[]) => `End of the hand: ${puntos.join(' to ')}`,
    alReves: 'Upside down: fewest points wins',
    aCiegas: 'Blind',
    cartaCiega: (n: number) => `Play card ${n} without looking`,
    nosotros: 'Your side',
    ellos: 'Opponents',
    senas: 'Signals',
    senasNinguna: 'none',
    senasSinTriunfo: 'no trumps',
    cartaSena: { 1: 'Ace', 3: 'Three', 12: 'King', 11: 'Knight', 10: 'Jack' } as Record<
      number,
      string
    >,
    senasTitulo: 'What your partner tells you with signals',
  },

  tute: {
    cantar: (puntos: number, palo: string) => `Declare ${puntos} in ${palo}`,
    cantarTute: 'Declare the tute',
    cambiarSiete: (carta: string) => `Exchange the turn-up for your ${carta}`,
    canta: (quien: string, puntos: number, palo: string) =>
      `${verbo(quien, 'declare', 'declares')} ${puntos} in ${palo}`,
    tuteGana: (quien: string) => `Tute! ${quien === TU ? 'You win' : `${quien} wins`} the hand`,
    cantes: 'Declarations',
    cante: (quien: string, puntos: number, palo: string) => `${quien}: ${puntos} in ${palo}`,
    cartaTriunfo: 'Trump card',
    pinte: 'Spare trump card',
    cambiarPinte: (carta: string) => `Exchange the spare trump card for your ${carta}`,
    cantarCapote: 'Capote!',
    capoteDe: (quien: string) => `${verbo(quien, 'declare', 'declares')} capote`,
    capoteHecho: (quien: string) =>
      `Capote made! ${quien === TU ? 'You win' : `${quien} wins`} the hand`,
    capoteFallido: (quien: string) =>
      `Capote failed. ${quien === TU ? 'You win' : `${quien} wins`} the hand`,
  },

  escoba: {
    mesa: 'Table',
    recoger: 'Capture',
    dejar: 'Leave on the table',
    cancelar: 'Cancel',
    suma: (n: number) => `${n} / 15`,
    elegirCaptura: 'What do you want to do with this card?',
    recogerCartas: (n: number) => (n === 1 ? 'Capture 1 card' : `Capture ${n} cards`),
    escobaDe: (quien: string) => (quien === TU ? 'Sweep!' : `Sweep for ${quien}!`),
    recoge: (quien: string, n: number) => `${verbo(quien, 'capture', 'captures')} ${n} cards`,
    montonCartas: (n: number) => plural(n, 'card', 'cards'),
    montonEscobas: (n: number) => plural(n, 'sweep', 'sweeps'),
    puntos: (puntos: readonly number[], meta: number) =>
      `Points: ${puntos.join(' – ')} (to ${meta})`,
    finMano: 'End of the hand',
    siguienteMano: 'Next hand',
    concepto: 'Item',
    escobas: 'Sweeps',
    cartas: 'Most cards',
    oros: 'Most coins',
    sieteOros: '7 of coins',
    sietes: 'Most sevens',
    premio: (n: number) => `${n} (bonus)`,
    totalMano: 'Hand total',
    totalPartida: 'Game total',
  },

  chinchon: {
    mazo: 'Stock',
    descarte: 'Discard pile',
    robarMazo: 'Draw from the stock',
    robarDescarte: (carta: string) => `Draw from the discard pile: ${carta}`,
    faseRobar: 'Draw a card from the stock or the discard pile',
    faseDescartar: 'Discard a card or go out',
    descartar: 'Discard',
    cerrar: 'Go out',
    ordenar: 'Sort',
    porCombinaciones: 'By melds',
    porPalo: 'By suit',
    porValor: 'By rank',
    sueltas: (n: number) => (n === 0 ? 'All matched' : `Unmatched: ${n} points`),
    puntos: (n: number) => `${n} points`,
    eliminado: 'Eliminated',
    robaDe: (quien: string, desde: 'mazo' | 'descarte') =>
      `${verbo(quien, 'draw', 'draws')} from the ${desde === 'mazo' ? 'stock' : 'discard pile'}`,
    descarta: (quien: string, carta: string) => `${verbo(quien, 'discard', 'discards')} ${carta}`,
    finMano: 'End of the hand',
    cierra: (quien: string) => (quien === TU ? 'You went out' : `${quien} went out`),
    chinchon: (quien: string) => (quien === TU ? 'Chinchón!' : `Chinchón for ${quien}!`),
    puntosMano: 'Hand',
    total: 'Total',
    quedaEliminado: 'Is eliminated',
    colocadas: 'Laid off',
    seReengancha: (n: number) => `Re-enters with ${n} points`,
    siguienteMano: 'Next hand',
    clasificacion: 'Standings',
  },

  guinote: {
    marcador: (nuestros: number, suyos: number, meta: number) =>
      `${nuestros} – ${suyos} (to ${meta})`,
    puntos: 'Points',
    arrastre: 'Strict play',
    arrastreDesc: 'The stock has run out: you must follow suit and beat the trick.',
    canta: (quien: string, puntos: number, palo: string) =>
      `${verbo(quien, 'declare', 'declares')} ${puntos} in ${palo}`,
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    concepto: 'Item',
    bazas: 'Tricks',
    cantes: 'Declarations',
    ultimas: '10 for the last trick',
    totalMano: 'Hand total',
    totalPartida: 'Game total',
    deVueltas: (meta: number) => `Nobody reaches ${meta}: another round is played.`,
    siguienteMano: 'Next hand',
    tusTantos: (tantos: number, meta: number) => `Your points: ${tantos} (to ${meta})`,
    tuteGanaPartida: (quien: string) =>
      quien === TU ? 'Tute! You win the game' : `Tute! ${quien} wins the game`,
    manoCol: 'Hand',
    totalCol: 'Total',
    clasificacion: 'Standings by points',
  },

  remigio: {
    puntos: (n: number) => plural(n, 'point', 'points'),
    limite: 'Eliminated above 100',
    mano: (n: number) => `Hand ${n}`,
    detalle: (cartas: number, puntos: number) =>
      `${plural(cartas, 'card', 'cards')} · ${puntos} pts`,
    robarMazo: 'Draw from the stock',
    robarMonton: (carta: string) => `Draw from the pile (${carta})`,
    montonVacio: 'Empty pile',
    verMonton: (n: number) => `See the pile (${n})`,
    montonTitulo: 'Cards in the pile',
    cerrarPanel: 'Close',
    faseRobar: 'Draw from the stock or the pile',
    faseBajar: 'Choose cards to lay down, or one to discard',
    faseDescartarDiez: 'Choose the card you let go: discard it or, if the rest are matched, go out',
    cerrar: 'Go out',
    sinLigar: (n: number) => `Unmatched: ${n}`,
    cierraDiez: (quien: string) => `${verbo(quien, 'go', 'goes')} out`,
    jugadas: {
      normal: 'with all ten matched',
      color: 'with a flush',
      escalera: 'with a ten-card run',
      escaleraColor: 'with a straight flush',
    },
    cierreDiez: (quien: string, jugada: string, conComodines: boolean, multiplicador: number) =>
      `${quien === TU ? 'You went out' : `${quien} went out`} ${jugada}, ${
        conComodines ? 'with jokers' : 'without jokers'
      }: ${multiplicador === 1 ? 'the others pay their own' : `the others pay ×${multiplicador}`}`,
    sinLigarCol: 'Unmatched',
    bajar: 'Lay down',
    descartar: 'Discard',
    limpiar: 'Clear selection',
    cancelar: 'Cancel',
    eligeForma: 'How do you want to lay them down?',
    noEncaja: 'Those cards don’t fit that meld.',
    antesBaja: 'To add to the table, you must first lay down a meld of your own.',
    grupoDe: (numero: string, n: number) => `Set of ${numero} (${n} cards)`,
    escaleraDe: (desde: string, hasta: string, palo: string) =>
      `Run of ${palo} from ${desde} to ${hasta}`,
    ordenar: 'Sort',
    porPalo: 'By suit',
    porNumero: 'By rank',
    propias: 'Your melds',
    de: (quien: string) => `${quien}’s`,
    sinCombinaciones: 'None yet',
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} from the stock`,
    robaMonton: (quien: string, carta: string) =>
      `${verbo(quien, 'draw', 'draws')} ${carta} from the pile`,
    baja: (quien: string) => `${verbo(quien, 'lay', 'lays')} down a meld`,
    anade: (quien: string) => `${verbo(quien, 'add', 'adds')} a card`,
    cambia: (quien: string) => `${verbo(quien, 'exchange', 'exchanges')} a joker`,
    descarta: (quien: string, carta: string) => `${verbo(quien, 'discard', 'discards')} ${carta}`,
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    cierra: (quien: string) => (quien === TU ? 'You went out' : `${quien} went out`),
    remigio: (quien: string) =>
      quien === TU
        ? 'Remigio! You went out in one go: the others pay double'
        : `Remigio for ${quien}! The others pay double`,
    anulada: 'Nobody could go out: the hand is void and nobody scores',
    jugador: 'Player',
    lesQueda: 'Left over',
    manoCol: 'Hand',
    totalCol: 'Total',
    eliminado: 'eliminated',
    clasificacion: 'Points',
    siguienteMano: 'Next hand',
  },

  tomate: {
    plato: (n: number) => `Pot: ${n}`,
    aCiegas: 'You only see the turn-up: will you take it?',
    tomoMuestra: 'I’ll take the turn-up',
    tomaMuestra: (quien: string) => `${quien} ${verbo(quien, 'take', 'takes')} the turn-up`,
    marcaMuestra: (quien: string) =>
      quien === TU
        ? 'You took the turn-up: you need 2 tricks'
        : `${quien} took the turn-up: needs 2 tricks`,
    sueltaUna: 'You took the turn-up: tap the card you drop',
    bacetaPregunta: 'Only one is playing: will you take the stock hand?',
    tomoBaceta: 'I’ll take it',
    noLaTomo: 'I won’t',
    tomaBaceta: (quien: string) => `${quien} ${verbo(quien, 'take', 'takes')} the stock hand`,
    dejaBaceta: (quien: string) => `${quien} ${verbo(quien, 'leave', 'leaves')} the stock hand`,
    marcaBaceta: (quien: string) => `${quien} ${verbo(quien, 'play', 'plays')} with the stock hand`,
    detalle: (
      juega: boolean | null,
      baceta: boolean,
      bazas: number,
      fichas: number,
      eliminado: boolean,
    ) =>
      eliminado
        ? 'eliminated'
        : juega === false
          ? `passes · ${fichas}`
          : juega === null
            ? `${fichas} chips`
            : `${baceta ? 'stock' : 'plays'} · ${bazas === 1 ? '1 trick' : `${bazas} tricks`} · ${fichas}`,
    nadieJuega: 'Nobody plays: the pot stays for the next hand',
    sinBaceta: (quien: string, n: number) =>
      `Nobody takes the stock hand: ${quien} ${verbo(quien, 'take', 'takes')} the pot (${n})`,
    platoMano: (n: number, baza: number) => `Pot of ${n}: each trick is worth ${baza}`,
    tomateCol: 'Tomato',
    bacetaCelda: 'stock',
  },

  julepe: {
    rivalN: (n: number) => `Opponent ${n}`,
    triunfo: 'Trumps',
    bote: (n: number) => `Pot: ${n}`,
    mano: (n: number, total: number) => `Hand ${n} of ${total}`,
    fichas: (n: number) => plural(n, 'chip', 'chips'),
    juego: 'I play',
    paso: 'Pass',
    obligado: 'You must play',
    laBailo: 'I’ll dance it',
    miro: 'I’ll look at my cards',
    aCiegas: 'You only see the turn-up: will you dance it?',
    laBaila: (quien: string) => `${verbo(quien, 'dance', 'dances')} it`,
    mira: (quien: string) =>
      quien === TU ? 'You look at your cards' : `${quien} looks at their cards`,
    marcaBailada: (quien: string) =>
      quien === TU ? 'You dance it (double pay)' : `${quien} dances it (double pay)`,
    marcaDefiende: (quien: string) => `${verbo(quien, 'defend', 'defends')} the pot`,
    defiendeDescarte: 'You defend the pot: let go of one card',
    noRobas: 'You have 6 cards: let go of one and don’t draw',
    soltar: 'Let go of this one',
    eligeUna: 'Tap the card you let go',
    decidir: 'Will you play the hand?',
    marcaCambio: 'Tap the cards you want to exchange',
    cambiar: (n: number) => (n === 0 ? 'No exchange' : `Exchange ${n}`),
    mazo: (n: number) => (n === 1 ? '1 card left in the stock' : `${n} cards left in the stock`),
    detalle: (
      juega: boolean | null,
      bazas: number,
      fichas: number,
      cambios: number | null,
      eliminado: boolean,
    ) =>
      eliminado
        ? 'eliminated'
        : juega === false
          ? `passes · ${fichas}`
          : juega === null
            ? `${fichas} chips`
            : cambios !== null && bazas === 0
              ? `plays · exchanged ${cambios} · ${fichas}`
              : `plays · ${plural(bazas, 'trick', 'tricks')} · ${fichas}`,
    juega: (quien: string) => (quien === TU ? 'You play the hand' : `${quien} plays`),
    pasa: (quien: string) => `${verbo(quien, 'pass', 'passes')}`,
    cambia: (quien: string, n: number) =>
      quien === TU
        ? n === 0
          ? 'You don’t exchange any cards'
          : `You exchange ${n}`
        : n === 0
          ? `${quien} doesn’t exchange`
          : `${quien} exchanges ${n}`,
    nadieJuega: (quien: string) => `Nobody plays: the pot goes to ${quien}`,
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    jugador: 'Player',
    bazasCol: 'Tricks',
    cobraCol: 'Wins',
    julepeCol: 'Julepe',
    fichasCol: 'Chips',
    pasoCelda: 'passed',
    eliminado: 'eliminated',
    boteMano: (n: number, baza: number) => `Pot of ${n}: each trick is worth ${baza}`,
    clasificacion: 'Chips',
    siguienteMano: 'Next hand',
  },

  tuteSubastado: {
    rivalN: (n: number) => `Opponent ${n}`,
    triunfo: 'Trumps',
    sinTriunfo: 'to be chosen',
    palo: (palo: string) => PALOS_ESPANOLES[palo] ?? palo,
    mano: (n: number, total: number) => `Hand ${n} of ${total}`,
    numero: (n: number) => conSigno(n),
    fichas: (n: number) => fichasConSigno(n),
    puja: (puntos: number, quien: string) => `Bid: ${puntos} (${quien})`,
    sinPuja: 'No bids',
    lleva: (lleva: number, puja: number) => `Bidder: ${lleva} of ${puja}`,
    subasta: 'Bidding',
    tuTurno: (puja: number | null) =>
      puja === null
        ? 'Nobody has bid: how much do you bid?'
        : `The bid is ${puja}: will you raise?`,
    paso: 'Pass',
    eligeTriunfo: 'You won the bidding: choose trumps',
    detalle: (dicho: number | 'paso' | null, fichas: number) => {
      const saldo = fichasConSigno(fichas);
      return dicho === 'paso'
        ? `passes · ${saldo}`
        : dicho === null
          ? saldo
          : `bids ${dicho} · ${saldo}`;
    },
    detalleBazas: (pujador: boolean, bazas: number, fichas: number) =>
      `${pujador ? 'bidder · ' : ''}${plural(bazas, 'trick', 'tricks')} · ${conSigno(fichas)}`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    puja2: (quien: string, puntos: number) => `${verbo(quien, 'bid', 'bids')} ${puntos}`,
    gana: (quien: string, puntos: number) =>
      `${verbo(quien, 'win', 'wins')} the bidding with ${puntos}`,
    eligio: (quien: string, palo: string) =>
      quien === TU ? `Trumps: ${palo}` : `${quien} chooses ${palo} as trumps`,
    todosPasaron: 'Everyone passed: the cards are dealt again',
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    cumple: (quien: string, puja: number) =>
      quien === TU ? `You make your ${puja}` : `${quien} makes their ${puja}`,
    falla: (quien: string, puja: number) =>
      quien === TU ? `You fall short of your ${puja}` : `${quien} falls short of their ${puja}`,
    tuteDe: (quien: string) => (quien === TU ? 'You declare the tute!' : `Tute for ${quien}!`),
    puntosMano: (pujador: number, defensores: number) =>
      `Bidder ${pujador} · defenders ${defensores}`,
    jugador: 'Player',
    cambioCol: 'Hand',
    fichasCol: 'Chips',
    clasificacion: 'Chips',
    siguienteMano: 'Next hand',
  },

  mentiroso: {
    rivalN: (n: number) => `Opponent ${n}`,
    /** The rank’s name, singular or plural: “Ace”, “2 twos”, “3 queens”… */
    valor: (v: number, cuantas: number) => {
      const nombres: Record<number, [string, string]> = {
        1: ['Ace', 'Aces'],
        2: ['two', 'twos'],
        3: ['three', 'threes'],
        4: ['four', 'fours'],
        5: ['five', 'fives'],
        6: ['six', 'sixes'],
        7: ['seven', 'sevens'],
        8: ['eight', 'eights'],
        9: ['nine', 'nines'],
        10: ['ten', 'tens'],
        11: ['jack', 'jacks'],
        12: ['queen', 'queens'],
        13: ['king', 'kings'],
      };
      return nombres[v]![cuantas === 1 ? 0 : 1];
    },
    toca: (valor: string) => `Now: ${valor}`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    monton: (n: number) => (n === 1 ? '1 card in the pile' : `${n} cards in the pile`),
    bajada: (quien: string, n: number, valor: string) => `${quien}: ${n} ${valor}`,
    leToca: (quien: string) => `${quien}’s turn`,
    tuTurno: (valor: string) => `Your turn: mark 1 to 4 cards and play them as ${valor}`,
    ultimaBajada: (quien: string) => `${quien} has run out of cards: do you believe them?`,
    bajar: (n: number) => (n === 0 ? 'Play' : `Play ${n}`),
    desconfiar: 'Cheat!',
    creer: 'I believe it',
    pillado: (quien: string) => (quien === TU ? 'You’ve been caught!' : `${quien} was lying!`),
    eraVerdad: (quien: string) =>
      quien === TU ? 'You were telling the truth' : `${quien} was telling the truth`,
    seLleva: (quien: string, n: number) =>
      `${verbo(quien, 'take', 'takes')} the pile (${plural(n, 'card', 'cards')})`,
    sinCartas: (quien: string) =>
      quien === TU ? 'You have run out of cards' : `${quien} has run out of cards`,
    quedan: 'Cards they have left',
  },

  spite: {
    enMano: (n: number) => (n === 1 ? '1 card in hand' : `${n} cards in hand`),
    mazo: 'Stock',
    escalera: (n: number, valor: number) =>
      valor === 0 ? `Pile ${n}, empty` : `Pile ${n}, up to ${valor}`,
    va: (valor: number) => `${valor}`,
    completas: (n: number) => (n === 0 ? 'No completed piles' : `${n} cards in completed piles`),
    turnoDe: (quien: string) => `${quien}’s turn`,
    elige: 'Your turn: tap a card in your hand, your pile or a discard pile',
    destino: 'Now tap the pile where you play it',
    destinoMano: 'Now tap a pile, or one of your discard piles to finish',
    pasar: 'Pass',
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    descarta: (quien: string, carta: string) =>
      `${verbo(quien, 'discard', 'discards')} ${carta.toLowerCase()}`,
    juega: (quien: string, carta: string, monton: boolean) =>
      `${verbo(quien, 'play', 'plays')} ${carta.toLowerCase()}${monton ? (quien === TU ? ' from your pile' : ' from their pile') : ''}`,
    clasificacion: 'Cards left in the pile',
  },

  ohHell: {
    rivalN: (n: number) => `Opponent ${n}`,
    triunfo: (palo: string) =>
      `Trumps: ${({ picas: '♠ spades', corazones: '♥ hearts', diamantes: '♦ diamonds', treboles: '♣ clubs' } as Record<string, string>)[palo]}`,
    mano: (n: number, total: number, cartas: number) =>
      `Hand ${n} of ${total} · ${plural(cartas, 'card', 'cards')}`,
    detalle: (apuesta: number | null, bazas: number, puntos: number) =>
      apuesta === null ? `${puntos} pts` : `bid ${apuesta} · tricks ${bazas} · ${puntos} pts`,
    apuestaTitulo: 'How many tricks will you take?',
    noPuedes: (n: number) => `You are the dealer: you can’t bid ${n}`,
    apuesta: (quien: string, n: number) =>
      `${verbo(quien, 'bid', 'bids')} ${plural(n, 'trick', 'tricks')}`,
    sumaApuestas: (suma: number, cartas: number) => `Bids: ${suma} of ${cartas}`,
    reparte: (quien: string) => (quien === TU ? 'You deal' : `${quien} deals`),
    finMano: (n: number, total: number) => `End of hand ${n} of ${total}`,
    jugador: 'Player',
    apuestaCol: 'Bid',
    bazasCol: 'Tricks',
    puntosCol: 'Hand',
    totalCol: 'Total',
    acierto: 'Made it',
    fallo: 'Missed',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },
} satisfies Pick<
  Textos,
  | 'brisca'
  | 'tute'
  | 'escoba'
  | 'chinchon'
  | 'guinote'
  | 'remigio'
  | 'julepe'
  | 'tomate'
  | 'tuteSubastado'
  | 'mentiroso'
  | 'spite'
  | 'ohHell'
>;
