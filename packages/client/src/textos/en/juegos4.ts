import type { Textos } from '../../textos';
import { PALOS_ESPANOLES, PALOS_FRANCESES, plural, TU, verbo } from './comun';

/** 1st, 2nd, 3rd, 4th… */
const ordinal = (n: number) =>
  `${n}${n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'}`;

const capital = (s: string) => `${s[0]!.toUpperCase()}${s.slice(1)}`;

/** English: Thirty-One, Conquian, Tresillo, Bourré, Rentz, Polignac, Sheepshead, Thousand, Écarté, Pishti and Cuarenta. */
export const JUEGOS4 = {
  treinta: {
    ronda: (n: number) => `Round ${n}`,
    tusVidas: (n: number) => (n === 1 ? 'You have 1 life left' : `You have ${n} lives left`),
    vidas: (n: number) => plural(n, 'life', 'lives'),
    fuera: 'Out',
    plantado: 'Knocked',
    valor: (v: number) => `Your hand: ${v}`,
    faseRobar: 'Draw from the stock or the discard pile, or knock',
    faseDescartar: 'Tap the card you discard',
    faseViuda: 'Tap one of your cards and one from the widow to swap them',
    marcaMesa: 'Now tap the widow card you want',
    marcaMia: 'Now tap the card of yours that you leave',
    viuda: 'Widow',
    mazo: (n: number) => (n === 1 ? '1 left in the stock' : `${n} left in the stock`),
    cambiarTodas: 'Swap all three',
    pasar: 'Pass',
    jugada: (quien: string, tipo: string, deja: string, coge: string) => {
      const tu = quien === TU;
      if (tipo === 'cambiar')
        return tu ? `You swap ${deja} for ${coge}` : `${quien} swaps ${deja} for ${coge}`;
      if (tipo === 'cambiarTodas') return tu ? 'You swap all three' : `${quien} swaps all three`;
      if (tipo === 'pasar') return tu ? 'You pass' : `${quien} passes`;
      return '';
    },
    viudaNueva: 'Everyone passed: a new widow',
    plantarse: 'Knock',
    robarMazo: 'Draw from the stock',
    robarDescarte: 'Take the card from the discard pile',
    sePlanta: (quien: string, quedan: number) =>
      `${quien === TU ? 'You have knocked' : `${quien} has knocked`}: ${quedan === 1 ? '1 turn left' : `${quedan} turns left`}`,
    sinPlantar: 'The rounds have run out',
    seHaPlantado: (quien: string) => (quien === TU ? 'You knocked' : `${quien} knocked`),
    pierden: (quienes: string) => `Lose a life: ${quienes}`,
    finRonda: (n: number) => `End of round ${n}`,
    siguienteRonda: 'Next round',
    jugadorCol: 'Player',
    manoCol: 'Hand',
    valorCol: 'Value',
    vidasCol: 'Lives',
    clasificacion: 'Lives',
  },

  conquian: {
    mano: (n: number) => `Hand ${n}`,
    ganadas: (tu: number, rival: number) => `Hands: ${tu} – ${rival}`,
    objetivo: (n: number) => `First to win ${n} wins`,
    detalle: (cartas: number, bajadas: number) =>
      `${plural(cartas, 'card', 'cards')} · ${bajadas} laid down`,
    combinacionesDe: (quien: string) => `${quien}’s melds`,
    tusCombinaciones: 'Your melds',
    sinCombinaciones: 'No melds',
    bajadas: (n: number) => `${n}/11 laid down`,
    mazo: (n: number) => `Stock: ${n}`,
    delMazo: 'From the stock',
    descarteDe: (quien: string) => (quien === TU ? 'Your discard' : `${quien}’s discard`),
    paraTi: 'for you',
    para: (quien: string) => `for ${quien}`,
    muertas: (n: number) => plural(n, 'dead card', 'dead cards'),
    faseDecidir: 'Choose cards and lay down with the face-up card, tap one of your melds or pass',
    faseDescartar: 'Choose the card you discard',
    bajar: 'Lay down',
    pasar: 'Pass',
    descartar: 'Discard',
    tablas: 'A draw: the stock has run out',
    gana: (quien: string) => `${verbo(quien, 'win', 'wins')} the hand`,
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    bajadasCol: 'Laid down',
    ganadasCol: 'Hands',
    clasificacion: 'Hands won',
  },

  tresillo: {
    reparte: 'Dealer',
    hombre: 'Hombre',
    puja: (p: string) => (p === 'paso' ? 'Pass' : capital(p)),
    nombreContrato: (c: string) => capital(c),
    contrato: (c: string, palo: string | null) =>
      `${capital(c)}${palo === null ? '' : ` in ${palo}`}`,
    palo: (p: string) => PALOS_ESPANOLES[p] ?? capital(p),
    cambio: (n: number) => `Exchanged ${n}`,
    fichasCortas: (n: number) => `${n} 🪙`,
    mano: (n: number, total: number) => `Hand ${n}/${total}`,
    subasta: 'Bidding',
    monte: (n: number) => `Talon: ${n}`,
    bote: (n: number) => `Pot: ${n}`,
    fichas: (n: number) => `Your chips: ${n}`,
    puja_tu: 'Bid a contract or pass',
    pujando: (quien: string) => `${quien} is bidding`,
    eligeTriunfo: 'Choose trumps',
    eligiendo: (quien: string) => `${quien} is choosing trumps`,
    cambia: (n: number) =>
      n === 0 ? 'Tap the cards you exchange' : `You exchange ${plural(n, 'card', 'cards')}`,
    debeDescartar: 'In the vuelta, discard at least one card',
    cambiando: (quien: string) => `${quien} is exchanging cards`,
    paso: 'Pass',
    cambiar: (n: number) => `Exchange ${n}`,
    noCambiar: 'No exchange',
    pasada: (n: number) => `Everyone passes: the pot (${n}) stays`,
    desenlace: { sacada: 'Made', puesta: 'Set' } as Record<string, string>,
    codillo: (quien: string) => `Codillo for ${quien}`,
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    bazasCol: 'Tricks',
    cambioCol: 'Chips',
    fichasCol: 'Total',
    clasificacion: 'Chips',
  },

  bourre: {
    reparte: 'Dealer',
    juega: 'Plays',
    pasa: 'Passes',
    fuera: 'No chips',
    cambio: (n: number) => `Exchanged ${n}`,
    fichasCortas: (n: number) => `${n} 🪙`,
    mano: (n: number, total: number) => `Hand ${n}/${total}`,
    triunfo: (palo: string) => `Trumps: ${PALOS_FRANCESES[palo]}`,
    bote: (n: number) => `Pot: ${n}`,
    fichas: (n: number) => `Your chips: ${n}`,
    decide: 'Will you play this hand?',
    decidiendo: (quien: string) => `${quien} is deciding whether to play`,
    cambia: (n: number) =>
      n === 0 ? 'Tap the cards you exchange' : `You exchange ${plural(n, 'card', 'cards')}`,
    cambiando: (quien: string) => `${quien} is exchanging cards`,
    jugar: 'Play',
    pasar: 'Pass',
    cambiar: (n: number) => `Exchange ${n}`,
    noCambiar: 'No exchange',
    seLleva: (quien: string, n: number) => `${verbo(quien, 'take', 'takes')} the pot: ${n}`,
    seQueda: (n: number) => `The pot (${n}) stays`,
    bourre: (quienes: string) => `Bourré: ${quienes}`,
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    bazasCol: 'Tricks',
    cambioCol: 'Chips',
    fichasCol: 'Total',
    clasificacion: 'Chips',
  },

  rentz: {
    reparte: 'Dealer',
    enMano: (n: number) => `${n}`,
    nombreContrato: (c: string) =>
      (
        ({
          bazas: 'No tricks',
          corazones: 'No hearts',
          damas: 'No Queens',
          rey: 'No K ♥',
          ultima: 'No last trick',
          domino: 'Dominoes',
          positivo: 'Tricks',
        }) as Record<string, string>
      )[c]!,
    contrato: (c: string) =>
      (
        ({
          bazas: 'No tricks',
          corazones: 'No hearts',
          damas: 'No Queens',
          rey: 'No King of hearts',
          ultima: 'No last trick',
          domino: 'Dominoes',
          positivo: 'Tricks (+5 each)',
        }) as Record<string, string>
      )[c]!,
    eligeContrato: 'Choose your contract',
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

  polignac: {
    reparte: 'Dealer',
    pasa: 'Passes',
    general: 'General',
    enMano: (n: number) => `${n}`,
    anunciar: 'Announce general',
    pasar: 'Pass',
    decide: 'Will you announce the general?',
    decidiendo: (quien: string) => `${quien} is deciding whether to announce the general…`,
    juegaGeneral: (quien: string) => `${verbo(quien, 'play', 'plays')} the general`,
    manoN: (n: number) => `Hand ${n}`,
    tusPuntos: (mano: number, total: number, limite: number) =>
      `You: ${mano} this hand · ${total} (to −${limite})`,
    generalCumplido: (quien: string) =>
      quien === TU ? 'You make the general!' : `${quien} makes the general`,
    generalFallido: (quien: string) => `${verbo(quien, 'fail', 'fails')} the general`,
    finMano: (n: number) => `End of hand ${n}`,
    jugadorCol: 'Player',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  sheepshead: {
    reparte: 'Dealer',
    pasa: 'Passes',
    picker: 'Picker',
    companero: 'Partner',
    coger: 'Pick',
    pasar: 'Pass',
    leaster: 'Leaster: whoever scores fewest points wins',
    blind: 'Blind:',
    pickerDe: (quien: string) => `Picker: ${quien}`,
    companeroDe: (quien: string) => `Partner: ${quien}`,
    solo: 'The picker plays alone',
    companeroOculto: 'Partner: J♦',
    mano: (n: number, total: number) => `Hand ${n}/${total}`,
    marcador: (n: number) => `You: ${n}`,
    puntosMano: (n: number) => `${n} pts`,
    tuTurnoCoger: 'Do you pick up the blind?',
    decidiendo: (quien: string) => `${quien} is deciding whether to pick`,
    entierra: (n: number) => (n === 1 ? 'Tap 1 card to bury' : `Tap ${n} cards to bury`),
    enterrando: (quien: string) => `${quien} is burying`,
    gana: (puntos: number) => `${puntos} points: the picker wins`,
    pierde: (puntos: number) => `${puntos} points: the picker loses`,
    ganaLeaster: (quien: string) => `Leaster: ${quien} wins`,
    leasterSinGanador: 'Leaster without a winner',
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    puntosCol: 'Points',
    anotaCol: 'Scores',
    marcadorCol: 'Total',
    clasificacion: 'Score',
  },

  tysiacha: {
    reparte: 'Dealer',
    declara: 'Declarer',
    paso: 'Pass',
    pasar: 'Pass',
    pujar: (n: number) => `Bid ${n}`,
    puja: (n: number) => `${n}`,
    subasta: (puja: number, quien: string) => `Bid: ${puja} (${quien})`,
    contrato: (quien: string, n: number) => `${quien}: ${n}`,
    prikup: 'Prikup:',
    sinTriunfo: 'No trumps',
    triunfo: (palo: string) => `Trumps: ${PALOS_FRANCESES[palo]}`,
    marcador: (n: number) => `You: ${n}`,
    barril: (manos: number) => `on the barrel (${manos}/3)`,
    puntosMano: (n: number) => `${n} pts`,
    tuPuja: 'Your turn to bid',
    pujando: (quien: string) => `${quien} is bidding`,
    daA: (quien: string) => `Tap the card for ${quien}`,
    dando: (quien: string) => `${quien} gives a card to each opponent`,
    fijaContrato: 'Set your contract',
    fijando: (quien: string) => `${quien} is setting their contract`,
    fijar: (n: number) => `Set ${n}`,
    contratoCol: 'Contract',
    canta: (quien: string, palo: string, puntos: number) => {
      const p = (
        { picas: '♠', corazones: '♥', diamantes: '♦', treboles: '♣' } as Record<string, string>
      )[palo];
      return `${verbo(quien, 'declare', 'declares')} ${p}: +${puntos}`;
    },
    cumple: 'makes it',
    falla: 'fails',
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    cartasCol: 'Cards',
    matrimoniosCol: 'Marr.',
    anotaCol: 'Scores',
    marcadorCol: 'Total',
    enBarril: '🛢',
    clasificacion: 'Score',
  },

  ecarte: {
    reparte: 'Dealer',
    mano: 'Elder',
    montonVuelta: (n: number) => `Turn-up · ${n} in the talon`,
    marcador: (yo: number, rival: number, meta: number) => `Game ${yo} – ${rival} (to ${meta})`,
    triunfo: (palo: string) => `Trumps: ${PALOS_FRANCESES[palo]}`,
    reyVuelto: (quien: string) => `King turned up: +1 for ${quien}`,
    rey: (quien: string) => (quien === TU ? 'You have the King: +1' : `${quien} has the King: +1`),
    autoridad: (quien: string) => `${verbo(quien, 'play', 'plays')} on`,
    vole: (quien: string) => (quien === TU ? 'Vole! +2' : `Vole for ${quien}! +2`),
    aMedias: 'The game ended before all the tricks were played.',
    piensa: (quien: string) => `${quien} is thinking…`,
    proponerOJugar: 'Do you propose an exchange or play?',
    teProponen: (quien: string) => `${quien} proposes an exchange`,
    descarta: (n: number, maximo: number, esMano: boolean) =>
      n === 0
        ? esMano
          ? `Tap the cards you exchange (1 to ${maximo})`
          : `Tap the cards you exchange (up to ${maximo})`
        : `You exchange ${n} of ${maximo}`,
    proponer: 'Propose',
    jugar: 'Play',
    aceptar: 'Accept',
    rehusar: 'Refuse',
    cambiar: (n: number) => `Exchange ${n}`,
    noCambiar: 'No exchange',
    finMano: 'End of the hand',
    jugadorCol: 'Player',
    bazasCol: 'Tricks',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  pishti: {
    monton: 'Pile',
    tapadas: (n: number) => plural(n, 'face down', 'face down'),
    enMonton: (n: number) => (n === 1 ? '1 card in the pile' : `${n} cards in the pile`),
    pishtiDe: (quien: string, puntos: number) =>
      quien === TU ? `Pishti! +${puntos}` : `Pishti for ${quien}! +${puntos}`,
    seLleva: (quien: string, n: number) => `${verbo(quien, 'take', 'takes')} ${n} cards`,
    montonCartas: (n: number) => plural(n, 'card', 'cards'),
    montonPishtis: (n: number) => plural(n, 'pishti', 'pishtis'),
    puntos: (tuyos: number, suyos: number, meta: number) =>
      `Points: ${tuyos} – ${suyos} (to ${meta})`,
    finMano: 'End of the hand',
    siguienteMano: 'Next hand',
    concepto: 'Item',
    cartas: 'Most cards',
    asesYJotas: 'Aces and Jacks',
    dosTreboles: '2 of clubs',
    diezDiamantes: '10 of diamonds',
    pishtis: 'Pishtis',
    totalMano: 'Hand total',
    totalPartida: 'Game total',
  },

  cuarenta: {
    mesa: 'Table',
    recoger: 'Capture',
    dejar: 'Leave on the table',
    cancelar: 'Cancel',
    suma: (n: number, objetivo: number) => `${n} / ${objetivo}`,
    elegirCaptura: 'What do you take with this card?',
    recogerCartas: (n: number) => (n === 1 ? 'Take 1 card' : `Take ${n} cards`),
    escalera: (n: number) => `+${n} in sequence`,
    caida: (quien: string) => (quien === TU ? 'Caída!' : `Caída for ${quien}!`),
    limpia: (quien: string) => (quien === TU ? 'Limpia!' : `Limpia for ${quien}!`),
    caidaYLimpia: (quien: string) =>
      quien === TU ? 'Caída and limpia!' : `Caída and limpia for ${quien}!`,
    recoge: (quien: string, n: number) => `${verbo(quien, 'capture', 'captures')} ${n} cards`,
    montonCartas: (n: number) => plural(n, 'card', 'cards'),
    puntos: (tuyos: number, suyos: number, meta: number) =>
      `Points: ${tuyos} – ${suyos} (to ${meta})`,
    ronda: (quien: string, numero: string) =>
      quien === TU ? `You have a ronda of ${numero}` : `${quien}: ronda of ${numero}`,
    numeros: [
      '',
      'aces',
      'twos',
      'threes',
      'fours',
      'fives',
      'sixes',
      'sevens',
      'jacks',
      'queens',
      'kings',
    ],
    caible: 'Gives a caída',
    finMano: 'End of the hand',
    siguienteMano: 'Next hand',
    concepto: 'Item',
    rondas: 'Rondas',
    caidas: 'Caídas',
    limpias: 'Limpias',
    cartones: 'Cartones',
    totalMano: 'Hand total',
    totalPartida: 'Game total',
    aMedias: 'The game ended in the middle of the hand: the cartones are not counted.',
  },
} satisfies Pick<
  Textos,
  | 'treinta'
  | 'conquian'
  | 'tresillo'
  | 'bourre'
  | 'rentz'
  | 'polignac'
  | 'sheepshead'
  | 'tysiacha'
  | 'ecarte'
  | 'pishti'
  | 'cuarenta'
>;
