import type { Textos } from '../../textos';
import { plural, TU, verbo } from './comun';

const PALO: Readonly<Record<string, string>> = {
  picas: '♠ spades',
  corazones: '♥ hearts',
  diamantes: '♦ diamonds',
  treboles: '♣ clubs',
};
const PALO_CORTO: Readonly<Record<string, string>> = {
  picas: '♠ Spades',
  corazones: '♥ Hearts',
  diamantes: '♦ Diamonds',
  treboles: '♣ Clubs',
};
const SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};

/** English: Skat, Schnapsen, Belote, Cribbage, Big Two, Euchre, Durak, Casino and Sevens. */
export const JUEGOS2 = {
  skat: {
    solista: 'Declarer',
    reparte: 'Dealer',
    puntosPartida: (n: number) => `${n} pts`,
    juego: (juego: string) =>
      (({ ...PALO_CORTO, grand: 'Grand', nulo: 'Null' }) as Record<string, string>)[juego]!,
    subasta: (pujador: string, escucha: string, valor: number, tramo: number) =>
      tramo === 3
        ? `Nobody has bid: ${pujador === TU ? 'you may' : `${pujador} may`} play for 18`
        : `${verbo(pujador, 'bid', 'bids')} to ${escucha === TU ? 'you' : escucha}${valor > 0 ? ` · at ${valor}` : ''}`,
    eligiendo: (quien: string, puja: number) =>
      `${quien === TU ? 'You are the declarer' : `${quien} is the declarer`} at ${puja}`,
    juegaSolista: (quien: string, juego: string, mano: boolean, anuncio: string, puja: number) => {
      const extras = [
        mano ? 'hand' : '',
        anuncio === 'ninguno'
          ? ''
          : (
              {
                schneider: 'schneider announced',
                schwarz: 'schwarz announced',
                ouvert: 'ouvert',
              } as Record<string, string>
            )[anuncio]!,
      ].filter((x) => x !== '');
      return `${verbo(quien, 'play', 'plays')} ${juego}${extras.length > 0 ? ` (${extras.join(', ')})` : ''} · bid ${puja}`;
    },
    bandos: (solista: number, defensores: number) =>
      `Declarer ${solista} · Defenders ${defensores}`,
    cartasDe: (quien: string) => `${quien}’s cards:`,
    tuSkat: 'Your Skat:',
    elSkat: 'Skat:',
    jugarCon: (n: number) => `Play for ${n}`,
    si: (valor: number) => `Yes, ${valor}`,
    paso: 'Pass',
    cogerSkat: 'Pick up the Skat',
    deMano: 'Play hand',
    anuncio: 'Announcement',
    nombreAnuncio: (a: string) =>
      (
        ({
          ninguno: 'No announcement',
          schneider: 'Schneider',
          schwarz: 'Schwarz',
          ouvert: 'Ouvert',
        }) as Record<string, string>
      )[a]!,
    nuloOuvert: 'Null ouvert',
    descartate: 'Discard 2 cards: tap one and then the table',
    puja: (quien: string, valor: number) => `${verbo(quien, 'bid', 'bids')} ${valor}`,
    acepta: (quien: string, valor: number) => `${verbo(quien, 'accept', 'accepts')} ${valor}`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    cogeSkat: (quien: string) => `${verbo(quien, 'pick', 'picks')} up the Skat`,
    seDescarta: (quien: string) => verbo(quien, 'discard', 'discards'),
    declara: (quien: string, juego: string, mano: boolean, anuncio: string) =>
      `${verbo(quien, 'play', 'plays')} ${juego}${mano ? ' hand' : ''}${anuncio === 'ninguno' ? '' : ` (${anuncio})`}`,
    finMano: (n: number) => `End of hand ${n}`,
    puntosCartas: 'Declarer’s card points',
    multiplicador: 'Multiplier',
    conSin: (con: boolean, n: number) => `${con ? 'with' : 'without'} ${n}`,
    bazasSolista: 'Declarer’s tricks',
    valor: 'Value',
    resultado: (quien: string, gana: boolean, pasado: boolean, delta: number) =>
      `${quien === TU ? (gana ? 'You win' : 'You lose') : `${quien} ${gana ? 'wins' : 'loses'}`}${pasado ? ' (overbid)' : ''}: ${delta > 0 ? '+' : ''}${delta}`,
    siguienteMano: 'Next hand',
    clasificacion: 'Game points',
  },

  schnapsen: {
    reparte: 'Dealer',
    puntosYBazas: (puntos: number, bazas: number) =>
      `${puntos} points · ${plural(bazas, 'trick', 'tricks')}`,
    triunfo: (palo: string) => `Trumps: ${PALO[palo]}`,
    cerrado: 'Closed',
    cerradoPor: (quien: string) =>
      quien === TU ? 'You have closed the stock' : `${quien} has closed the stock`,
    marcador: (mios: number, suyos: number) => `Game: ${mios} to ${suyos} (to 7)`,
    cambiar: 'Exchange the Jack',
    cambiarNueve: 'Exchange the 9',
    cerrar: 'Close',
    cantar: (puntos: number, palo: string) => `Declare ${puntos} ${SIMBOLO[palo]}`,
    cambiaNueve: (quien: string) =>
      `${verbo(quien, 'exchange', 'exchanges')} the 9 for the turned-up card`,
    cambia: (quien: string) =>
      `${verbo(quien, 'exchange', 'exchanges')} the Jack for the turned-up card`,
    canta: (quien: string, puntos: number, palo: string) =>
      `${verbo(quien, 'declare', 'declares')} ${puntos} in ${PALO[palo]}`,
    cierra: (quien: string) => `${verbo(quien, 'close', 'closes')} the stock`,
    finMano: (n: number) => `End of hand ${n}`,
    gana: (quien: string, motivo: '66' | 'ultima' | 'cierre', cerro: string | null) => {
      const gana = quien === TU ? 'You win' : `${quien} wins`;
      if (motivo === '66') return `${gana}: reached 66${cerro ? ' with the stock closed' : ''}`;
      if (motivo === 'ultima') return `${gana}: nobody reached 66 and took the last trick`;
      return `${gana}: ${cerro === TU ? 'you' : cerro} closed the stock and didn’t reach 66`;
    },
    puntosCol: 'Points',
    bazasCol: 'Tricks',
    partidaCol: 'Game',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Game points (to 7)',
  },

  belote: {
    reparte: 'Dealer',
    tomo: 'Chose trumps',
    cartaVuelta: 'Turned-up card',
    sinTriunfo: 'Trumps are being chosen',
    triunfo: (palo: string) => `Trumps: ${PALO[palo]}`,
    paloCorto: (palo: string) => PALO_CORTO[palo]!,
    elige: (quien: string) => (quien === TU ? 'You choose' : `${quien} chooses`),
    pareja: (lado: string, bazas: number, puntos: number) =>
      `${lado}: ${bazas} in tricks · ${puntos} of 501`,
    tomar: 'Take',
    paso: 'Pass',
    toma: (quien: string) => `${verbo(quien, 'take', 'takes')} the turned-up card`,
    nombra: (quien: string, palo: string) => `${verbo(quien, 'name', 'names')} ${palo}`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    anuncia: (quien: string, tipo: 'belote' | 'rebelote') =>
      `${verbo(quien, 'say', 'says')} “${tipo === 'belote' ? 'Belote' : 'Rebelote'}”`,
    finMano: (n: number) => `End of hand ${n}`,
    eligio: (quien: string, palo: string) =>
      `${quien === TU ? 'You chose' : `${quien} chose`}: ${palo}`,
    dentro: 'Inside! The side that chose trumps scored less and the opponents take 162',
    capot: (lado: string) => `Capot! ${lado} take all 8 tricks and score 252`,
    parejaCol: 'Side',
    cartasCol: 'Cards',
    ultimasCol: 'Last trick',
    beloteCol: 'Belote',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (to 501)',
  },

  cribbage: {
    mesa: 'Table',
    cartas: (n: number) => plural(n, 'card', 'cards'),
    reparte: 'Dealer',
    crib: 'Crib',
    cribDe: (quien: string) => (quien === TU ? 'Your crib' : `${quien}’s crib`),
    starter: 'Starter',
    cuenta: (n: number) => `Count: ${n}`,
    alCrib: 'To the crib',
    go: 'Go',
    echa: 'Put 2 cards in the crib',
    tuTurno: 'Your turn: play a card',
    sinCarta: 'None of your cards fit: say “Go”',
    puntos: (n: number) => plural(n, 'point', 'points'),
    motivos: {
      quince: '15',
      treintaYUno: '31',
      pareja: 'pair',
      trio: 'pair royal',
      poker: 'double pair royal',
      escalera: 'run',
      go: 'go',
      ultima: 'last card',
      talones: 'his heels',
    } as Record<string, string>,
    anota: (quien: string, motivos: string, n: number) =>
      `${verbo(quien, 'score', 'scores')} ${n} (${motivos})`,
    juega: (quien: string, carta: string) => `${verbo(quien, 'play', 'plays')} ${carta}`,
    dice: (quien: string) => `${verbo(quien, 'say', 'says')} go`,
    echaAviso: (quien: string) => `${verbo(quien, 'discard', 'discards')} to the crib`,
    finMano: (n: number) => `Show of hand ${n}`,
    manoDe: (quien: string) => (quien === TU ? 'Your hand' : `${quien}’s hand`),
    quinces: 'Fifteens',
    parejas: 'Pairs',
    escaleras: 'Runs',
    color: 'Flush',
    nobs: 'Nobs',
    total: 'Total',
    juegoCartas: 'In the play',
    totales: 'Totals',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (to 121)',
  },

  bigTwo: {
    mesa: 'Table',
    cartas: (n: number) => plural(n, 'card', 'cards'),
    puntos: (n: number) => plural(n, 'point', 'points'),
    pasa: 'Passes',
    tipos: {
      suelta: 'Single',
      pareja: 'Pair',
      trio: 'Triple',
      escalera: 'Straight',
      color: 'Flush',
      full: 'Full house',
      poker: 'Four of a kind',
      escaleraColor: 'Straight flush',
    } as Record<string, string>,
    deQuien: (tipo: string, quien: string) => `${tipo} by ${quien === TU ? 'you' : quien}`,
    mesaVacia: 'Empty table: the leader plays',
    jugar: 'Play',
    paso: 'Pass',
    tuSalidaTres: 'You lead: your play must include the 3♦',
    tuSalida: 'You lead: play whatever you like',
    tuTurno: 'Beat the play on the table or pass',
    juega: (quien: string, tipo: string) =>
      quien === TU ? `You play: ${tipo.toLowerCase()}` : `${quien} plays: ${tipo.toLowerCase()}`,
    pasaAviso: (quien: string) => verbo(quien, 'pass', 'passes'),
    finMano: (n: number) => `End of hand ${n}`,
    ganaMano: (quien: string) =>
      quien === TU ? 'You have run out of cards!' : `${quien} wins the hand`,
    quedan: 'Cards left',
    puntosMano: 'Points',
    totalPartida: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (lower is better)',
  },

  euchre: {
    reparte: 'Dealer',
    deja: 'Sits out',
    cartaVuelta: 'Turned-up card',
    sinTriunfo: 'Trumps are being chosen',
    triunfo: (palo: string) => `Trumps: ${PALO[palo]}`,
    paloCorto: (palo: string) => PALO_CORTO[palo]!,
    elige: (quien: string, solo: boolean) =>
      `${quien === TU ? 'You choose' : `${quien} chooses`}${solo ? ' (alone)' : ''}`,
    pareja: (lado: string, bazas: number, puntos: number) =>
      `${lado}: ${plural(bazas, 'trick', 'tricks')} · ${puntos} of 10`,
    bazasDe: (n: number) => plural(n, 'trick', 'tricks'),
    pedir: 'Order up',
    pedirSolo: 'Go alone',
    soloSufijo: 'alone',
    paso: 'Pass',
    tuPrimera: 'Your turn: do you order up the turned-up card?',
    tuSegunda: 'Your turn: name a suit or pass',
    tuDescarte: 'Discard one card',
    pide: (quien: string, solo: boolean) =>
      `${verbo(quien, 'order', 'orders')} up trumps${solo ? (quien === TU ? ' and go alone' : ' and goes alone') : ''}`,
    nombra: (quien: string, palo: string, solo: boolean) =>
      `${verbo(quien, 'name', 'names')} ${palo}${solo ? (quien === TU ? ' and go alone' : ' and goes alone') : ''}`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    seDescarta: (quien: string) => verbo(quien, 'discard', 'discards'),
    finMano: (n: number) => `End of hand ${n}`,
    eligio: (quien: string, palo: string, solo: boolean) =>
      `${quien === TU ? 'You chose' : `${quien} chose`}: ${palo}${solo ? ', alone' : ''}`,
    euchre: 'Euchre! The side that chose trumps took fewer than 3 tricks',
    parejaCol: 'Side',
    bazasCol: 'Tricks',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (to 10)',
  },

  durak: {
    mesa: 'Table',
    cartas: (n: number) => plural(n, 'card', 'cards'),
    ataca: 'Attacking',
    defiende: 'Defending',
    salido: 'Out',
    triunfo: (palo: string) => `Trumps: ${PALO[palo]}`,
    enMazo: (n: number) => (n === 1 ? '1 card left in the stock' : `${n} cards left in the stock`),
    descarte: (n: number) => `Discarded: ${n}`,
    tomar: 'I’ll take them',
    paso: 'Pass',
    tuAtaque: 'You attack: play a card',
    tuDefensa: 'You defend: beat the card or take them',
    echar: 'You can add another card of the same rank',
    hasSalido: 'You’re out! You’re safe now',
    ataque: (quien: string, carta: string) => `${verbo(quien, 'attack', 'attacks')} with ${carta}`,
    defensa: (quien: string, carta: string) => `${verbo(quien, 'beat', 'beats')} it with ${carta}`,
    seLasLleva: (quien: string) => `${verbo(quien, 'take', 'takes')} them`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    esDurak: (quien: string) => (quien === TU ? 'You are the durak!' : `${quien} is the durak`),
    sinDurak: 'A draw: nobody is the durak',
    ordenSalida: 'Order of going out',
  },

  casino: {
    mesa: 'Table',
    recogidas: (n: number) => (n === 1 ? '1 card captured' : `${n} cards captured`),
    barridas: (n: number) => plural(n, 'sweep', 'sweeps'),
    cartas: (n: number) => plural(n, 'card', 'cards'),
    puntos: (n: number) => plural(n, 'point', 'points'),
    construccion: (valor: number) => `Build of ${valor}`,
    multiple: 'multiple',
    de: (quien: string) => (quien === TU ? 'yours' : `${quien}’s`),
    tuTurno: 'Your turn: tap a card',
    recoger: (n: number) => `Capture (${plural(n, 'card', 'cards')})`,
    construir: (valor: number) => `Build ${valor}`,
    subir: (valor: number) => `Raise to ${valor}`,
    hacerMultiple: (valor: number) => `Make a multiple build of ${valor}`,
    dejar: 'Leave on the table',
    recoge: (quien: string, n: number) =>
      `${verbo(quien, 'capture', 'captures')} ${plural(n, 'card', 'cards')}`,
    barrida: (quien: string) => (quien === TU ? 'Sweep!' : `Sweep for ${quien}!`),
    construye: (quien: string, valor: number) => `${verbo(quien, 'build', 'builds')} ${valor}`,
    deja: (quien: string, carta: string) => `${verbo(quien, 'trail', 'trails')} ${carta}`,
    finMano: (n: number) => `End of hand ${n}`,
    conceptoCartas: 'Most cards',
    conceptoPicas: 'Most spades',
    bigCasino: '10♦ (Big Casino)',
    littleCasino: '2♠ (Little Casino)',
    ases: 'Aces',
    barridasConcepto: 'Sweeps',
    totalMano: 'Hand',
    totalPartida: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (to 21)',
  },

  sevens: {
    mesa: 'Table',
    paso: 'Pass',
    cartas: (n: number) => plural(n, 'card', 'cards'),
    puntos: (n: number) => plural(n, 'point', 'points'),
    juega: (quien: string, carta: string) => `${verbo(quien, 'play', 'plays')} ${carta}`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    tuTurno: 'Your turn: play a card',
    sinJugada: 'You can’t play: pass',
    salida: 'The 7 of diamonds leads',
    finMano: (n: number) => `End of hand ${n}`,
    ganaMano: (quien: string) =>
      quien === TU ? 'You have run out of cards!' : `${quien} wins the hand`,
    quedan: 'Cards left',
    totalPartida: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points (lower is better)',
  },
} satisfies Pick<
  Textos,
  'skat' | 'schnapsen' | 'belote' | 'cribbage' | 'bigTwo' | 'euchre' | 'durak' | 'casino' | 'sevens'
>;
