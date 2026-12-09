import type { Textos } from '../../textos';
import { plural, TU, verbo } from './comun';

const saldo = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

/** A Seven and a Half value in half points, with a decimal point: 15 → “7.5”. */
const formatoValor = (medios: number) =>
  medios % 2 === 0 ? `${medios / 2}` : `${(medios - 1) / 2}.5`;

/** English: the solitaires’ extras, Hearts, Pinacle, Donkey, Manilla, the Tute variants, Burro de Bazas, Cinquillo, Four Sixes and Seven and a Half. */
export const JUEGOS8 = {
  belleLucie: {
    rebarajar: (n: number) => `Redeal (${n})`,
    merci: 'Merci',
    eligeMerci: 'Tap a card under the top of a fan to move it to the top',
    fundacion: (palo: string) => `Foundation of ${palo}`,
  },

  scorpion: {
    reserva: (n: number) => (n === 0 ? 'Reserve dealt' : `Reserve: ${n} cards`),
    repartirReserva: 'Deal the reserve',
  },

  canfield: {
    base: 'Base',
    reserva: (n: number) => (n === 0 ? 'Empty reserve' : `Reserve: ${n} cards`),
    reservaRotulo: 'Reserve',
  },

  yukon: {
    porColores: 'Alternating colours',
    porPalo: 'Same suit',
  },

  tripeaks: {
    puntos: 'Points',
    racha: (n: number) => (n === 0 ? 'No streak' : `Streak ×${n}`),
    bocaAbajo: 'Face-down card',
    puntosFin: (n: number) => plural(n, 'point', 'points'),
  },

  corazones: {
    rivalN: (n: number) => `Opponent ${n}`,
    detalle: (mano: number, total: number) => `${mano} pts · total ${total}`,
    mano: (n: number) => `Hand ${n}`,
    pasasA: (quien: string) => `You pass to ${quien}`,
    sinPase: 'No pass',
    rotos: 'Hearts broken',
    elige: (quien: string) => `Choose 3 cards to pass to ${quien}`,
    pasar: (n: number, quien: string) => (n === 3 ? `Pass to ${quien}` : `Choose ${3 - n} more`),
    esperando: 'Waiting for the others to pass…',
    recibes: (quien: string) => `You receive from ${quien}:`,
    finMano: (n: number) => `End of hand ${n}`,
    jugador: 'Player',
    puntosMano: 'Hand',
    total: 'Total',
    luna: (quien: string) =>
      quien === TU
        ? 'You shot the moon! The others score 26.'
        : `${quien} shot the moon: the others score 26.`,
    finPartida: (n: number) => `The game ends when someone reaches ${n} points.`,
    siguienteMano: 'Next hand',
    clasificacion: 'Points (lower is better)',
  },

  pinacle: {
    mazo: 'Stock',
    monton: 'Pile',
    robarMazo: 'Draw from the stock',
    llevarseMonton: (carta: string, n: number) =>
      `Take the pile (${plural(n, 'card', 'cards')}, ${carta} on top)`,
    montonVacio: 'Empty pile',
    verMonton: (n: number) => `See the pile (${n})`,
    montonTitulo: 'Cards in the pile',
    cerrarPanel: 'Close',
    noMonton: 'You can’t take the pile: you couldn’t meld its top card.',
    faseRobar: 'Draw from the stock or take the pile',
    faseBajar: 'Choose cards to meld, or one to discard',
    debeBajar: (carta: string) => `The first thing you meld must include ${carta}`,
    bajar: 'Meld',
    descartar: 'Discard',
    limpiar: 'Clear selection',
    eligeForma: 'How do you want to meld them?',
    noEncaja: 'Those cards don’t fit that meld.',
    eligeExtremo: 'Which end does the joker move to?',
    abajo: 'Bottom',
    arriba: 'Top',
    cancelar: 'Cancel',
    grupoDe: (numero: string, n: number) => `Set of ${numero} (${n} cards)`,
    escaleraDe: (desde: string, hasta: string, palo: string) =>
      `Run of ${palo} from ${desde} to ${hasta}`,
    ordenar: 'Sort',
    porPalo: 'By suit',
    porNumero: 'By rank',
    propias: (parejas: boolean) => (parejas ? 'Your side’s melds' : 'Your melds'),
    ajenas: (parejas: boolean) => (parejas ? 'Opponents’ melds' : 'Opponent’s melds'),
    sinCombinaciones: 'None yet',
    conocidas: 'Took from the pile:',
    barbele: 'Barbelé',
    barbeleDesc: 'Their first meld of the hand must add up to 70 or more.',
    avisoBarbele: (puntos: number) =>
      `You are in barbelé and your meld adds up to ${puntos}: if you discard now, the cards go back to your hand and your side loses 50 points.`,
    descartarIgual: 'Discard anyway',
    seguirBajando: 'Keep melding',
    objetivo: 'to 1500',
    puntos: (n: number) => `${n} points`,
    mano: (n: number) => `Hand ${n}`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} from the stock`,
    seLleva: (quien: string) => `${verbo(quien, 'take', 'takes')} the pile`,
    baja: (quien: string) => `${verbo(quien, 'lay', 'lays')} down a meld`,
    anade: (quien: string) => `${verbo(quien, 'add', 'adds')} a card`,
    cambia: (quien: string) => `${verbo(quien, 'exchange', 'exchanges')} a joker`,
    descarta: (quien: string, carta: string) => `${verbo(quien, 'discard', 'discards')} ${carta}`,
    finMano: (n: number) => `End of hand ${n}`,
    cierra: (quien: string) => (quien === TU ? 'You went out' : `${quien} went out`),
    mazoAgotado: 'The stock has run out: nobody goes out',
    enMesa: 'On the table',
    premioCerrar: 'For going out',
    premioSinComodin: 'Going out without a joker',
    premioDeGolpe: 'Going out in one go',
    premioCambios: 'Joker exchanges',
    enMano: 'Cards in hand',
    penalizacion: 'Barbelé',
    totalMano: 'Hand total',
    acumulado: 'Running total',
    siguienteMano: 'Next hand',
    premios: {
      'pinacle-golpe': 'Pinacle in one go',
      pinacle: 'Pinacle',
      'ocho-limpias': '8 naturals',
      'siete-limpias': '7 naturals',
      'seis-limpias': '6 naturals',
      'ocho-iguales': '8 of a kind',
      'seis-con-comodin': '6 with a joker',
      'escalera-limpia': 'Natural run',
      'escalera-un-comodin': 'Run with one joker',
      'escalera-dos-comodines': 'Run with two jokers',
      'escalera-sucia': 'Mixed run',
    } as Record<string, string>,
    clasificacion: 'Points',
  },

  burro: {
    palabra: 'BURRO',
    /** The letters they have, with dots for the missing ones: 2 → “BU···”. */
    letras: (n: number) => [...'BURRO'].map((l, i) => (i < n ? l : '·')).join(''),
    letrasDe: (n: number) => (n === 0 ? 'no letters' : plural(n, 'letter', 'letters')),
    mano: (n: number) => `Hand ${n}`,
    pasasA: (quien: string) => `You pass to ${quien}`,
    eligeCarta: (quien: string) => `Tap a card to pass it to ${quien}`,
    esperando: 'Waiting for the others…',
    mePlanto: 'I’m done!',
    plantado: 'Done',
    teHasPlantado: 'You’re done: wait for the others',
    recibida: 'Received',
    finMano: (n: number) => `End of hand ${n}`,
    nula: 'Void hand: nobody was done after 50 exchanges. No letters.',
    primero: (quien: string) =>
      quien === TU ? 'You were done first with:' : `${quien} was done first with:`,
    orden: 'Order in which they were done',
    llevaLetra: (quien: string) =>
      quien === TU ? 'You are last: you get a letter' : `${quien} is last and gets a letter`,
    letrasCol: 'Letters',
    siguienteMano: 'Next hand',
    librado: 'You got away with it!',
    eresBurro: 'You are the donkey!',
    esBurro: (quien: string) => `${quien} is the donkey.`,
  },

  manilla: {
    triunfo: 'Trumps',
    pinte: (carta: string) => `pinte: ${carta}`,
    mano: (nuestros: number, suyos: number) => `Hand: ${nuestros} – ${suyos}`,
    pinteFila: 'Pinte',
    pinteAnotado: (carta: string, valor: number, pareja: string) =>
      `The pinte, ${carta}, is worth ${valor} to ${pareja}.`,
    pinteSinValor: (carta: string) => `The pinte, ${carta}, is worth nothing.`,
    pinteDecisivo: (carta: string, pareja: string) =>
      `The pinte, ${carta}, is not scored: it would give the game to ${pareja}, who haven’t reached 36.`,
  },

  tuteGanaPierde: {
    triunfo: 'Trumps',
    sinTriunfo: 'No trumps',
    tantosCortos: (n: number) => `${n} pts`,
    cantaCuarenta: (quien: string, palo: string) =>
      `${verbo(quien, 'declare', 'declares')} forty in ${palo}: they are trumps now`,
    cantaVeinte: (quien: string, palo: string) =>
      `${verbo(quien, 'declare', 'declares')} twenty in ${palo}`,
    penalizados: (quienes: readonly string[]) => {
      if (quienes.length === 0) return 'Three-way tie: nobody takes the penalty';
      if (quienes.length === 1) {
        return quienes[0] === TU
          ? 'You end up in the middle: you take the penalty'
          : `${quienes[0]} ends up in the middle: takes the penalty`;
      }
      return `${quienes.join(' and ')} don’t reach the minimum: they take the penalty`;
    },
    penalizadosCabron: (
      quienes: readonly string[],
      motivo: 'sinBazas' | 'masDeCien' | 'enMedio',
    ) => {
      if (quienes.length === 0) return 'Nobody takes the penalty';
      const tu = quienes.length === 1 && quienes[0] === TU;
      const uno = quienes.length === 1;
      const lista = quienes.join(' and ');
      if (motivo === 'sinBazas') {
        if (tu) return 'You took no tricks: you take the penalty';
        return uno
          ? `${lista} took no tricks: takes the penalty`
          : `${lista} took no tricks: they take the penalty`;
      }
      if (motivo === 'masDeCien') {
        if (tu) return 'You go over 100 points: you take the penalty';
        return uno
          ? `${lista} goes over 100 points: takes the penalty`
          : `${lista} go over 100 points: they take the penalty`;
      }
      if (tu) return 'You end up in the middle: you take the penalty';
      return uno
        ? `${lista} ends up in the middle: takes the penalty`
        : `${lista} end up in the middle: they take the penalty`;
    },
    bazasCortas: (n: number) => (n === 1 ? '1 trick' : `${n} tricks`),
    bazasCol: 'Tricks',
    cartasCol: 'Cards',
    cantesCol: 'Decl.',
    ultimasCol: 'Last',
    tantosCol: 'Points',
    penasCol: 'Pen.',
  },

  cuarentaYTres: {
    triunfo: 'Trumps',
    muestra: 'Turn-up',
    tantosCortos: (n: number) => `${n} pts`,
    saldo,
    manoDe: (n: number, total: number) => `Hand ${n} of ${total}`,
    saldoCorto: (n: number) => `balance ${n > 0 ? `+${n}` : `−${-n}`}`,
    manosJugadas: (n: number) => `All ${n} hands of the game have been played.`,
    tuSaldo: (n: number) => `Your balance: ${saldo(n)}`,
    cambiar: (carta: string) => `Exchange the turn-up for your ${carta}`,
    cambia: (quien: string, muestra: string, entregada: string) =>
      quien === TU
        ? `You exchange the turn-up: you take ${muestra} and leave ${entregada}`
        : `${quien} exchanges the turn-up: takes ${muestra} and leaves ${entregada}`,
    muestraSinCambiar: (carta: string) => `The turn-up, ${carta}, was not exchanged.`,
    muestraCambiada: (carta: string, quien: string) =>
      quien === TU
        ? `You exchanged the turn-up, ${carta}.`
        : `${quien} exchanged the turn-up, ${carta}.`,
    tantosCol: 'Points',
    ultimasCol: 'Last',
    cobraCol: '± 43',
    saldoCol: 'Balance',
    clasificacion: 'Balance',
  },

  burroBazas: {
    reparte: 'Dealer',
    sinCartas: 'No cards',
    robo: (n: number) => `Drew ${n}`,
    pasa: 'Passes',
    penalizacionesCortas: (n: number) => `Pen. ${n}`,
    manoN: (n: number) => `Hand ${n}`,
    tusPenalizaciones: (n: number, limite: number) =>
      `You: ${plural(n, 'penalty', 'penalties')} (to ${limite})`,
    robar: 'Draw',
    pasar: 'Pass',
    debesRobar: 'You don’t have the suit: draw until you get a card of that suit',
    debesPasar: 'You don’t have the suit and the stock is empty: you pass',
    teHasLibrado: 'You have run out of cards: wait for the hand to end',
    finMano: (n: number) => `End of hand ${n}`,
    esBurro: (quien: string, cartas: number) => {
      const resto = plural(cartas, 'card', 'cards');
      return quien === TU
        ? `You are the donkey: you are left with ${resto}`
        : `${quien} is the donkey: left with ${resto}`;
    },
    sinBurro: 'The last players run out of cards at the same time: no donkey',
    orden: 'Ran out of cards, in order',
    jugadorCol: 'Player',
    penalizacionesCol: 'Penalties',
    siguienteMano: 'Next hand',
    clasificacion: 'Penalties',
  },

  cinquillo: {
    mesa: 'Table',
    paso: 'Pass',
    cartas: (n: number) => plural(n, 'card', 'cards'),
    puntos: (n: number) => plural(n, 'point', 'points'),
    juega: (quien: string, carta: string) => `${verbo(quien, 'play', 'plays')} ${carta}`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    tuTurno: 'Your turn: play a card',
    sinJugada: 'You can’t play: pass',
    salidaOros: 'The 5 of coins leads',
    finMano: (n: number) => `End of hand ${n}`,
    ganaMano: (quien: string) =>
      quien === TU ? 'You have run out of cards!' : `${quien} wins the hand`,
    quedan: 'Cards left',
    totalPartida: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (lower is better)',
  },

  cuatroSeises: {
    salidaOros: 'The 6 of coins leads',
    pasa: (quien: string) =>
      quien === TU ? 'You pass and put in a chip' : `${quien} passes and puts in a chip`,
    signo: saldo,
    fondo: (n: number) => `Pot: ${n} chips`,
    manoDe: (n: number, total: number) => `Hand ${n} of ${total}`,
    tusFichas: (n: number) => `Your chips: ${saldo(n)}`,
    fichasDe: (n: number) => `${saldo(n)} chips`,
    seLleva: (quien: string, fondo: number) =>
      quien === TU
        ? `You run out of cards and take the pot: ${fondo} chips!`
        : `${quien} runs out of cards and takes the pot: ${fondo} chips`,
    pasesCol: 'Passes',
    manoCol: 'Hand',
    saldoCol: 'Chips',
    clasificacion: 'Chips',
    manosJugadas: (n: number) =>
      n === 1
        ? 'The only hand of the game has been played.'
        : `All ${n} hands of the game have been played.`,
  },

  sieteYMedia: {
    banca: 'Dealer',
    fichas: (n: number) => plural(n, 'chip', 'chips'),
    apuesta: (n: number) => `bet ${n}`,
    valor: (medios: number) => formatoValor(medios),
    tuApuesta: 'Your bet',
    menos: 'Less',
    mas: 'More',
    apostar: (n: number) => `Bet ${n}`,
    pedir: 'Draw a card',
    pedirDestapada: 'Draw face up',
    pedirTapada: 'Draw face down',
    tapada: 'Face down',
    pideTapada: (quien: string) => `${verbo(quien, 'draw', 'draws')} a card face down`,
    plantarse: 'Stand',
    faseApostar: 'Place your bet',
    faseJugar: 'Draw a card or stand',
    eresBanca: 'You are the dealer: you play last',
    esperaApuestas: 'The players are betting',
    apuesta1: (quien: string, n: number) => `${verbo(quien, 'bet', 'bets')} ${n}`,
    pide: (quien: string) => `${verbo(quien, 'draw', 'draws')} a card`,
    planta: (quien: string) => verbo(quien, 'stand', 'stands'),
    sePasa: (quien: string) => (quien === TU ? 'You went over!' : `${quien} goes over`),
    pasado: 'Over',
    plantado: 'Stood',
    finMano: (n: number) => `End of hand ${n}`,
    bancaEs: (quien: string) => (quien === TU ? 'You were the dealer' : `Dealer: ${quien}`),
    variacion: (n: number) => (n > 0 ? `+${n}` : `${n}`),
    siguienteMano: 'Next hand',
    clasificacion: 'Final chips',
    mazo: (n: number) => plural(n, 'card', 'cards'),
  },
} satisfies Pick<
  Textos,
  | 'belleLucie'
  | 'scorpion'
  | 'canfield'
  | 'yukon'
  | 'tripeaks'
  | 'corazones'
  | 'pinacle'
  | 'burro'
  | 'manilla'
  | 'tuteGanaPierde'
  | 'cuarentaYTres'
  | 'burroBazas'
  | 'cinquillo'
  | 'cuatroSeises'
  | 'sieteYMedia'
>;
