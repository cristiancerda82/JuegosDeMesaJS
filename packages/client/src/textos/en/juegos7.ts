import type { Textos } from '../../textos';
import { conSigno, fichasConSigno, PALOS_ESPANOLES, plural, TU, verbo } from './comun';

/** “with a King” / “alone” for Cuatrola. */
const modalidad = (m: 'rey' | 'solo') => (m === 'rey' ? 'with a King' : 'alone');

/** English: Rummy 500, Gin Rummy, Blackjack, Spades, Crazy Eights, Cuatrola, Pyramid, Truc, Butifarra, Mus and Pocha. */
export const JUEGOS7 = {
  rummy500: {
    puntos: (n: number) => (n === 1 || n === -1 ? `${n} point` : `${n} points`),
    objetivo: 'To 500',
    mano: (n: number) => `Hand ${n}`,
    detalle: (cartas: number, puntos: number) =>
      `${plural(cartas, 'card', 'cards')} · ${puntos} pts`,
    robarMazo: 'Draw from the stock',
    descarte: 'Open discard pile',
    descarteVacio: 'Empty discard pile',
    cogerDesde: (carta: string, cuantas: number) =>
      cuantas === 1 ? `Take ${carta}` : `Take from ${carta} (${cuantas} cards)`,
    mesa: 'Melds on the table',
    sinCombinaciones: 'No melds on the table yet',
    faseRobar: 'Draw from the stock or take from the discard pile',
    faseBajar: 'Meld, lay off or discard',
    usaObligada: (carta: string) => `You must meld or lay off ${carta}`,
    noEncaja: 'That card doesn’t fit that meld',
    dondeAs: 'Where does the Ace go?',
    arriba: 'High (after the K)',
    abajo: 'Low (before the 2)',
    bajar: 'Meld',
    descartar: 'Discard',
    limpiar: 'Clear selection',
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} from the stock`,
    coge: (quien: string, n: number) =>
      n === 1
        ? `${verbo(quien, 'take', 'takes')} the card from the discard pile`
        : `${verbo(quien, 'take', 'takes')} ${n} cards from the discard pile`,
    baja: (quien: string) => `${verbo(quien, 'lay', 'lays')} down a meld`,
    anade: (quien: string, carta: string) => `${verbo(quien, 'lay', 'lays')} off ${carta}`,
    descarta: (quien: string, carta: string) => `${verbo(quien, 'discard', 'discards')} ${carta}`,
    finMano: (n: number) => `End of hand ${n}`,
    sinMazo: 'The stock has run out',
    cierra: (quien: string) => (quien === TU ? 'You went out' : `${quien} went out`),
    bajado: 'Melded',
    enMano: 'In hand',
    manoCol: 'Hand',
    total: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  ginRummy: {
    marcador: (puntos: number, manos: number) =>
      `${puntos} points · ${plural(manos, 'hand', 'hands')}`,
    fasePrimera: 'Take the card from the discard pile or pass',
    faseRobarMazo: 'Draw a card from the stock',
    pasar: 'Pass',
    gin: 'Gin!',
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    coge: (quien: string, carta: string) =>
      `${verbo(quien, 'take', 'takes')} ${carta} from the discard pile`,
    cogidas: 'Took from the discard pile:',
    nula: 'Void hand: the stock ran out and nobody scores',
    titular: (
      tipo: 'gin' | 'cierre' | 'undercut',
      cierra: string,
      gana: string,
      puntos: number,
    ) => {
      if (tipo === 'gin') {
        return cierra === TU
          ? `Gin! You win ${puntos} points`
          : `Gin for ${cierra}! Wins ${puntos} points`;
      }
      if (tipo === 'cierre') {
        return cierra === TU
          ? `You knock and win ${puntos} points`
          : `${cierra} knocks and wins ${puntos} points`;
      }
      return gana === TU
        ? `Undercut! You win ${puntos} points`
        : `Undercut by ${gana}! Wins ${puntos} points`;
    },
    sueltos: 'Deadwood',
    colocadas: 'Laid off on the opponent’s melds',
    colocaN: (n: number) => (n === 1 ? 'Lays off 1 card' : `Lays off ${n} cards`),
    marcadorFinal: 'Final score',
    colPuntos: 'Points',
    colManos: 'Hands',
    colPartida: 'Game',
    colTotal: 'Total',
    doble: '(double)',
  },

  blackjack: {
    banca: 'Dealer',
    mano: (n: number, total: number) => `Hand ${n} of ${total}`,
    fichas: (n: number) => plural(n, 'chip', 'chips'),
    apuesta: (n: number) => `bet ${n}`,
    blanda: (n: number) => `${n - 10}/${n}`,
    doblada: 'doubled',
    leToca: (quien: string) => `${quien}’s turn`,
    tuApuesta: 'Your turn: how many chips do you bet?',
    tuTurno: 'Your turn: hit or stand',
    pedir: 'Hit',
    plantarse: 'Stand',
    doblar: 'Double',
    separar: 'Split',
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    manosCol: 'Hands',
    ganaCol: 'Wins',
    fichasCol: 'Chips',
    resultado: {
      gana: 'wins',
      blackjack: 'blackjack!',
      empata: 'push',
      pierde: 'loses',
      pasa: 'busts',
    },
    clasificacion: 'Chips',
  },

  picas: {
    rivalN: (n: number) => `Opponent ${n}`,
    nil: 'Nil',
    detalle: (apuesta: number | null, bazas: number) =>
      apuesta === null
        ? `${bazas} tricks`
        : apuesta === 0
          ? `Nil · ${bazas}`
          : `${apuesta} / ${bazas}`,
    contrato: (lado: string, contrato: number, bazas: number) => `${lado} ${bazas} of ${contrato}`,
    puntos: (lado: string, puntos: number, sacos: number) =>
      `${lado}: ${puntos} (${plural(sacos, 'bag', 'bags')})`,
    rotas: 'Spades broken',
    apostar: 'How many tricks will you take?',
    apostarNota: 'Nil: take none (±100). Your partner adds your bid to theirs.',
    esperando: 'Waiting for the bids…',
    yaApostaron: 'Bids',
    sinApostar: '—',
    apuesta: (n: number) => (n === 0 ? 'Nil' : String(n)),
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    apuestaCol: 'Bid',
    bazasCol: 'Tricks',
    parejaCol: 'Side',
    contratoCol: 'Contract',
    manoCol: 'Hand',
    sacosCol: 'Bags',
    totalCol: 'Total',
    penalizacion: (lado: string) => `${lado}: 10 bags, −100`,
    finPartida: 'The first side to reach 500 points wins.',
    clasificacion: 'Points',
  },

  ochoLoco: {
    rivalN: (n: number) => `Opponent ${n}`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    puntos: (n: number) => plural(n, 'point', 'points'),
    mazo: (n: number) => (n === 1 ? '1 card in the stock' : `${n} cards in the stock`),
    toca: (palo: string) => `Now: ${palo}`,
    eligePalo: 'Choose the next suit',
    robar: 'Draw',
    pasar: 'Pass',
    leToca: (quien: string) => `${quien}’s turn`,
    tuTurno: 'Your turn: play a card of the same suit or rank, or an 8',
    tuTurnoRobar: 'You have no card that matches: draw one',
    tuRobada: 'You can play the card you drew or pass',
    robadaNoCasa: 'The card you drew doesn’t match: pass',
    nadaQueRobar: 'There is nothing left to draw: pass',
    jugo: (carta: string, palo: string | null) => (palo === null ? carta : `${carta} → ${palo}`),
    robo: 'Draws',
    roboN: (n: number) => `Draws ${n}`,
    paso: 'Passes',
    castigo: (numero: number, robar: number) =>
      `Play ${numero === 1 ? 'an Ace' : numero === 8 ? 'an 8' : `a ${numero}`} or draw ${robar}`,
    trasNueve: 'After the 9 you have no card to play: draw one and lose your turn',
    sentido: (s: 1 | -1) => (s === 1 ? 'Direction: ↻ normal' : 'Direction: ↺ reversed'),
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    ganaMano: (quien: string, puntos: number) =>
      `${verbo(quien, 'win', 'wins')} the hand: ${plural(puntos, 'point', 'points')}`,
    bloqueada: 'Blocked hand: nobody could play or draw',
    empate: 'Tie for fewest points: nobody scores',
    jugadorCol: 'Player',
    enManoCol: 'In hand',
    ganaCol: 'Wins',
    totalCol: 'Total',
    clasificacion: 'Points',
  },

  cuatrola: {
    rivalN: (n: number) => `Opponent ${n}`,
    triunfo: 'Trumps',
    sinTriunfo: 'to be chosen',
    palo: (palo: string) => PALOS_ESPANOLES[palo] ?? palo,
    mano: (n: number, total: number) => `Hand ${n} of ${total}`,
    fichas: (n: number) => fichasConSigno(n),
    numero: (n: number) => conSigno(n),
    modalidad,
    conRey: 'With a King',
    solo: 'Alone',
    paso: 'Pass',
    sinPuja: 'No bids',
    juega: (quien: string, m: 'rey' | 'solo') => `${verbo(quien, 'play', 'plays')} ${modalidad(m)}`,
    llama: (carta: string) => `Calls the ${carta}`,
    companero: (quien: string) => `Partner: ${quien}`,
    eresCompanero: 'You are the partner',
    bazasBando: (jugador: number, defensores: number) => `Tricks ${jugador} – ${defensores}`,
    subasta: 'Bidding',
    tuTurno: (m: 'rey' | 'solo' | null) =>
      m === null ? 'Nobody has bid: will you play?' : 'Someone plays with a King: go alone?',
    eligeTriunfo: 'You won the bidding: choose trumps',
    eligeLlamada: 'Choose the King you call',
    detalle: (dicho: 'rey' | 'solo' | 'paso' | null, fichas: number) => {
      const saldo = fichasConSigno(fichas);
      return dicho === 'paso'
        ? `passes · ${saldo}`
        : dicho === null
          ? saldo
          : `${modalidad(dicho)} · ${saldo}`;
    },
    detalleBazas: (papel: string, bazas: number, fichas: number) =>
      `${papel}${plural(bazas, 'trick', 'tricks')} · ${conSigno(fichas)}`,
    papelJugador: 'player · ',
    papelCompanero: 'partner · ',
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    pujaAviso: (quien: string, m: 'rey' | 'solo') =>
      `${verbo(quien, 'bid', 'bids')} ${modalidad(m)}`,
    eligio: (quien: string, palo: string, carta: string | null) =>
      `${quien === TU ? 'Trumps' : `${quien}: trumps`} ${palo}${carta === null ? '' : `, calls the ${carta}`}`,
    descubre: (quien: string) =>
      quien === TU ? 'You are the partner!' : `${quien} is the partner`,
    todosPasaron: 'Everyone passed: the cards are dealt again',
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    resultado: (quien: string, gana: boolean, bola: boolean) =>
      `${quien === TU ? (gana ? 'You win' : 'You lose') : `${quien} ${gana ? 'wins' : 'loses'}`}${bola ? ' with a slam' : ''}`,
    bazasMano: (jugador: number, defensores: number) =>
      `Tricks: player ${jugador} · defenders ${defensores}`,
    jugadorCol: 'Player',
    cambioCol: 'Hand',
    fichasCol: 'Chips',
    clasificacion: 'Chips',
    siguienteMano: 'Next hand',
  },

  piramide: {
    sinLimite: 'Unlimited passes',
  },

  truc: {
    piedras: 'Stones',
    marcador: (nuestras: number, suyas: number) => `${nuestras} – ${suyas} (to 12)`,
    cames: (nuestras: number, suyas: number) => `Cames ${nuestras} – ${suyas}`,
    camesTitulo: 'Cames',
    valeMano: (n: number) => `The hand is worth ${n}`,
    pendiente: (que: string) => `${que} unanswered`,
    envit: 'Envit',
    torne: 'Torne',
    falta: 'Falta',
    trucs: ['Truc', 'Retruc', 'Quatre val', 'Joc fora'] as readonly string[],
    nivelesEnvit: ['', 'Envit', 'Torne', 'Falta'] as readonly string[],
    vull: 'Vull',
    noVull: 'No vull',
    meVoy: "Me'n vaig",
    parda: 'Tied trick',
    envitQuerido: (valor: number) => `Envit accepted (${valor})`,
    envitNoQuerido: 'Envit refused',
    puntosEnvit: (quien: string, puntos: number) => `${quien} ${puntos}`,
    bazas: (nuestras: number, suyas: number, pardas: number) =>
      pardas > 0
        ? `Tricks ${nuestras} – ${suyas} · ${plural(pardas, 'tied', 'tied')}`
        : `Tricks ${nuestras} – ${suyas}`,
    detalleEnvit: (puntos: number) => `envit ${puntos}`,
    /** What a player says. `quien` is “You” for the player. */
    dice: (quien: string, que: string) =>
      quien === TU ? `You say “${que}”` : `${quien}: “${que}”`,
    seVa: (quien: string) => `${verbo(quien, 'leave', 'leaves')} the hand`,
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    concepto: 'Item',
    filaEnvit: 'Envit',
    filaTruc: 'Truc',
    totalMano: 'Hand total',
    piedrasCame: 'Stones in the came',
    sinEnvit: 'Nobody called envit.',
    envitResumen: (nivel: string, querido: boolean, gana: string) =>
      querido ? `${nivel} accepted · won by: ${gana}` : `${nivel} refused · collected by: ${gana}`,
    trucResumen: (nivel: string | null, gana: string) =>
      `${nivel ?? 'No truc'} · hand won by: ${gana}`,
    seFueResumen: (quien: string, gana: string) =>
      `${quien === TU ? 'You left' : `${quien} left`} the hand · collected by: ${gana}`,
    cameCerrada: (quien: string) => `Came closed · won by: ${quien}`,
    siguienteMano: 'Next hand',
  },

  butifarra: {
    marcador: (nuestros: number, suyos: number, objetivo: number) =>
      `${nuestros} – ${suyos} (to ${objetivo})`,
    puntos: 'Points',
    triunfo: 'Trumps',
    sinTriunfo: 'Butifarra',
    palo: (palo: string) => PALOS_ESPANOLES[palo] ?? palo,
    elige: (quien: string, delegada: boolean) =>
      delegada ? `chosen by ${quien} (delegated)` : `chosen by ${quien}`,
    eligiendo: (quien: string) =>
      quien === TU ? 'Your turn to choose' : `${quien} is choosing trumps`,
    reparte: (quien: string) => (quien === TU ? 'You deal' : `${quien} deals`),
    multiplicador: (n: number) => `×${n}`,
    eligeTitulo: 'Choose trumps',
    butifarra: 'Butifarra',
    delegar: 'Delegate',
    contros: ['Contro', 'Recontro', 'Sant Vicenç'] as readonly string[],
    paso: 'Pass',
    /** What a player announces. `quien` is “You” for the player. */
    eligio: (quien: string, triunfo: string | null) =>
      triunfo === null
        ? `${verbo(quien, 'play', 'plays')} butifarra`
        : `${verbo(quien, 'choose', 'chooses')} ${triunfo}`,
    delego: (quien: string) =>
      quien === TU ? 'You delegate to your partner' : `${quien} delegates`,
    dijo: (quien: string, contro: string) =>
      quien === TU ? `You say ${contro.toLowerCase()}` : `${quien}: “${contro}”`,
    paso_: (quien: string) => verbo(quien, 'pass', 'passes'),
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    concepto: 'Item',
    cartas: 'Card points',
    bazas: 'Tricks',
    totalMano: 'Hand total',
    anotados: 'Scored',
    totalPartida: 'Game total',
    empate36: 'Tied at 36: nobody scores.',
    siguienteMano: 'Next hand',
  },

  mus: {
    nosotros: 'Your side',
    ellos: 'Opponents',
    /** The partnerships inside a sentence. */
    nosotrosEn: 'your side',
    ellosEn: 'the opponents',
    marcador: (nuestras: number, suyas: number, puntos: number) =>
      `${nuestras} – ${suyas} (to ${puntos})`,
    juegos: (nuestros: number, suyos: number) => `Games ${nuestros} – ${suyos}`,
    juegosLista: (valores: readonly number[]) => `Games ${valores.join(' – ')}`,
    mano: 'Lead',
    lances: { grande: 'Big', chica: 'Small', pares: 'Pairs', juego: 'Game', punto: 'Point' },
    faseMus: 'Mus or cut?',
    faseDescarte: 'Discards',
    pideMus: 'Mus',
    corta: 'Cuts',
    descarta: (n: number) => `Discards ${n}`,
    paso: 'Pass',
    envida: (n: number) => `Bets ${n}`,
    sube: (n: number) => `Raises ${n}`,
    ordago: 'Órdago!',
    quiero: 'I accept',
    noQuiero: 'I refuse',
    botonMus: 'Mus',
    botonCortar: 'Cut',
    botonDescartar: (n: number) => (n === 0 ? 'Choose cards' : `Discard ${n}`),
    eligeDescarte: 'Tap the cards you want to exchange',
    botonEnvidar: (n: number) => `Bet ${n}`,
    botonSubir: (n: number) => `Raise ${n}`,
    botonOrdago: 'Órdago',
    botonPaso: 'Pass',
    estadoLance: {
      paso: 'Passed',
      querido: (n: number) => `${n} accepted`,
      noQuerido: (n: number, quien: string) =>
        quien === TU ? `Refused: ${n} for you` : `Refused: ${n} for ${quien}`,
      ordago: 'Órdago accepted',
      sinApuesta: (quien: string) => (quien === TU ? 'Only you' : `Only ${quien}`),
      noSeJuega: 'Nobody has it',
    },
    envite: (quien: string, n: number) =>
      quien === TU ? `Your bet: ${n}` : `${quien}’s bet: ${n}`,
    enviteOrdago: (quien: string) => (quien === TU ? 'Órdago by you' : `Órdago by ${quien}`),
    seRetira: 'Drops out',
    tienen: (quienes: string) => `Have it: ${quienes}`,
    nadie: 'nobody',
    dice: (quien: string, que: string) => (quien === TU ? `You say: ${que}` : `${quien}: ${que}`),
    conteo: (n: number) => `Count of hand ${n}`,
    porOrdago: (lance: string) => `The hand ended with an órdago on ${lance}.`,
    lance: 'Round',
    gana: 'Wins',
    ganaJuego: (quien: string) =>
      quien === 'Your side' ? 'Your side wins the game!' : 'The opponents win the game',
    ganaJuegoJugador: (quien: string) =>
      quien === TU ? 'You win the game!' : `${quien} wins the game`,
    siguienteMano: 'Next hand',
    total: 'Total',
    clasificacion: 'Games won',
  },

  pocha: {
    rivalN: (n: number) => `Opponent ${n}`,
    mano: (n: number, total: number, cartas: number) =>
      `Hand ${n} of ${total} · ${plural(cartas, 'card', 'cards')}`,
    detalle: (apuesta: number | null, bazas: number, puntos: number) =>
      apuesta === null ? `${puntos} pts` : `bid ${apuesta} · tricks ${bazas} · ${puntos} pts`,
    apuestaTitulo: 'How many tricks will you take?',
    apostar: (n: number) => plural(n, 'trick', 'tricks'),
    noPuedes: (n: number) => `You are the dealer: you can’t bid ${n}`,
    apuesta: (quien: string, n: number) =>
      `${verbo(quien, 'bid', 'bids')} ${plural(n, 'trick', 'tricks')}`,
    apostando: 'Bids',
    sumaApuestas: (suma: number, cartas: number) => `Bids: ${suma} of ${cartas}`,
    reparte: 'deals',
    finMano: (n: number, total: number) => `End of hand ${n} of ${total}`,
    jugador: 'Player',
    apuestaCol: 'Bid',
    bazasCol: 'Tricks',
    puntosCol: 'Hand',
    totalCol: 'Total',
    acierto: 'Made it',
    fallo: 'Missed',
    puntos: (n: number) => (n > 0 ? `+${n}` : `${n}`),
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
    ejemplo: 'Bid / tricks taken → points',
  },
} satisfies Pick<
  Textos,
  | 'rummy500'
  | 'ginRummy'
  | 'blackjack'
  | 'picas'
  | 'ochoLoco'
  | 'cuatrola'
  | 'piramide'
  | 'truc'
  | 'butifarra'
  | 'mus'
  | 'pocha'
>;
