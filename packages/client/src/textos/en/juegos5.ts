import type { Textos } from '../../textos';
import { PALOS_FRANCESES, plural, TU, verbo } from './comun';

/** Un número con separador de miles: «10.000». */
const milesFarkle = (n: number, separador: string) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separador);

type Puja = { tipo: string; bazas?: number; palo?: string };

const SIMBOLO_PUJA: Readonly<Record<string, string>> = {
  picas: '♠',
  treboles: '♣',
  diamantes: '♦',
  corazones: '♥',
  sin: 'NT',
};
const SIMBOLO_PUJA_LARGO: Readonly<Record<string, string>> = {
  ...SIMBOLO_PUJA,
  sin: 'no trumps',
};
const PALO_PUJA: Readonly<Record<string, string>> = {
  ...PALOS_FRANCESES,
  sin: 'no trumps',
};
const SIMBOLO: Readonly<Record<string, string>> = {
  treboles: '♣',
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
};

const malasBuenas = (p: number) => (p <= 15 ? `${p} malas` : `${p - 15} buenas`);

/** “Misère”, “3 ♠”, “4 no trumps”… for Five Hundred. */
const puja500 = (
  p: Puja,
  palos: Readonly<Record<string, string>>,
  misere: string,
  abierto: string,
) => (p.tipo === 'bazas' ? `${p.bazas} ${palos[p.palo!]}` : p.tipo === 'misere' ? misere : abierto);

/** English: Preference, Truco, Schafkopf, Tressette, Scopa, Cirulla, Rams, Crapette, Boston, Escalera a Cuarenta and Five Hundred. */
export const JUEGOS5 = {
  preference: {
    reparte: 'Dealer',
    juega: 'Declarer',
    haceWhist: 'Whist',
    paso: 'Pass',
    pasar: 'Pass',
    whist: 'Whist',
    miseria: 'Misère',
    raspasy: 'Raspasy: every player for themselves',
    subasta: 'Bidding',
    bazasPuja: 'Tricks bid',
    viuda: 'Widow:',
    pujaCorta: (p: Puja) =>
      p.tipo === 'miseria' ? 'Misère' : `${p.bazas} ${SIMBOLO_PUJA[p.palo!]}`,
    pujaLarga: (p: Puja) => {
      if (p.tipo === 'miseria') return 'misère';
      const palos: Record<string, string> = {
        picas: 'in ♠ spades',
        treboles: 'in ♣ clubs',
        diamantes: 'in ♦ diamonds',
        corazones: 'in ♥ hearts',
        sin: 'no trumps',
      };
      return `${p.bazas} ${palos[p.palo!]}`;
    },
    contrato: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    mejor: (quien: string, puja: string) => `Highest bid: ${puja} (${quien})`,
    cuenta: (pulka: number, montana: number, meta: number) =>
      `Pulka ${pulka}/${meta} · Mountain ${montana}`,
    tuPuja: 'Your turn to bid',
    pujando: (quien: string) => `${quien} is bidding`,
    descarta: (n: number) => (n === 1 ? 'Discard 1 card' : `Discard ${n} cards`),
    descartando: (quien: string) => `${quien} is discarding`,
    declara: 'Declare your contract',
    declarando: (quien: string) => `${quien} is declaring their contract`,
    decideWhist: 'Will you whist?',
    decidiendoWhist: (quien: string) => `${quien} is deciding whether to whist`,
    cumple: 'makes it',
    falla: 'fails',
    sinWhist: 'nobody whists',
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    jugadorCol: 'Player',
    bazasCol: 'Tricks',
    pulkaCol: 'Pulka',
    montanaCol: 'Mountain',
    whistsCol: 'Whists',
    saldoCol: 'Balance',
  },

  truco: {
    malasBuenas,
    marcador: (nuestros: number, suyos: number) =>
      `Points: ${malasBuenas(nuestros)} – ${malasBuenas(suyos)}`,
    valeMano: (n: number) => `The hand is worth ${n}`,
    pendiente: (que: string) => `${que} unanswered`,
    cantos: { envido: 'Envido', real: 'Real envido', falta: 'Falta envido' } as Record<
      'envido' | 'real' | 'falta',
      string
    >,
    trucos: ['Truco', 'Retruco', 'Vale cuatro'] as readonly string[],
    quiero: 'Quiero',
    noQuiero: 'No quiero',
    meVoy: 'I fold',
    parda: 'Tied trick',
    envidoQuerido: (valor: number) => `Envido accepted (${valor})`,
    envidoNoQuerido: 'Envido refused',
    puntosEnvido: (quien: string, puntos: number) => `${quien} ${puntos}`,
    detalleEnvido: (puntos: number) => `envido ${puntos}`,
    /** What a player calls. `quien` is “You” for the player. */
    dice: (quien: string, que: string) =>
      quien === TU ? `You call “${que}”` : `${quien}: “${que}”`,
    seVa: (quien: string) => `${verbo(quien, 'fold', 'folds')}`,
    finMano: (n: number) => (n === 1 ? 'End of the first hand' : `End of hand ${n}`),
    concepto: 'Item',
    filaEnvido: 'Envido',
    filaTruco: 'Truco',
    totalMano: 'Hand total',
    puntosPartida: 'Game points',
    sinEnvido: 'Nobody called envido.',
    envidoResumen: (cantos: string, querido: boolean, gana: string) =>
      querido
        ? `${cantos}: accepted · won by: ${gana}`
        : `${cantos}: refused · collected by: ${gana}`,
    trucoResumen: (nivel: string | null, gana: string) =>
      `${nivel ?? 'No truco'} · hand won by: ${gana}`,
    seFueResumen: (quien: string, gana: string) =>
      `${quien === TU ? 'You folded' : `${quien} folded`} · collected by: ${gana}`,
    siguienteMano: 'Next hand',
  },

  schafkopf: {
    reparte: 'Dealer',
    bazas: (n: number) => plural(n, 'trick', 'tricks'),
    puntos: (n: number) => `${n} pts`,
    anunciando: 'Choosing the game',
    paso: 'Pass',
    pasar: 'Pass',
    contrato: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'rufspiel') return `Rufspiel with the Ace of ${PALOS_FRANCESES[c.palo!]}`;
      if (c.tipo === 'wenz') return 'Wenz';
      return `Solo in ${PALOS_FRANCESES[c.palo!]}`;
    },
    boton: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'rufspiel') return `Ace ${SIMBOLO[c.palo!]}`;
      if (c.tipo === 'wenz') return 'Wenz';
      return `Solo ${SIMBOLO[c.palo!]}`;
    },
    juega: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    triunfo: (c: { tipo: string; palo?: string }) => {
      if (c.tipo === 'wenz') return 'Trumps: the Jacks';
      return `Trumps: Queens, Jacks and ${SIMBOLO[c.tipo === 'solo' ? c.palo! : 'corazones']}`;
    },
    juegaCorto: 'Player',
    companeroCorto: 'Partner',
    companero: (quien: string) => `Partner: ${quien}`,
    eresCompanero: 'You have the Ace: you are the partner',
    manoDe: (n: number, total: number) => `Hand ${n} of ${total}`,
    tusFichas: (n: number) => `Your chips: ${n > 0 ? '+' : ''}${n}`,
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    nadieJuega: 'Everyone passes: nobody plays this hand',
    puntosLados: (jugador: number, otros: number) => `${jugador} to ${otros}`,
    gana: 'the player wins',
    pierde: 'the player loses',
    schneider: 'Schneider',
    schwarz: 'Schwarz',
    laufende: (n: number) => `${n} Laufende`,
    tarifa: (n: number) => `Rate: ${n}`,
    jugadorCol: 'Player',
    manoCol: 'Hand',
    totalCol: 'Total',
    clasificacion: 'Chips',
  },

  tressette: {
    reparte: 'Dealer',
    bazasDe: (n: number) => plural(n, 'trick', 'tricks'),
    puntos: (lado: string, mano: string, partida: number) => `${lado}: ${mano} · total ${partida}`,
    finMano: (n: number) => `End of hand ${n}`,
    parejaCol: 'Side',
    cartasCol: 'Cards',
    anotaCol: 'Scores',
    totalCol: 'Total',
    ultima: (lado: string) => `Last trick: ${lado}`,
    siguienteMano: 'Next hand',
  },

  scopa: {
    mesa: 'Table',
    recoger: 'Capture',
    dejar: 'Leave on the table',
    cancelar: 'Cancel',
    suma: (n: number, objetivo: number) => `${n} / ${objetivo}`,
    elegirCaptura: 'What do you take with this card?',
    recogerCartas: (n: number) => (n === 1 ? 'Take 1 card' : `Take ${n} cards`),
    scopaDe: (quien: string) => (quien === TU ? 'Scopa!' : `Scopa for ${quien}!`),
    recoge: (quien: string, n: number) => `${verbo(quien, 'capture', 'captures')} ${n} cards`,
    montonCartas: (n: number) => plural(n, 'card', 'cards'),
    montonScopas: (n: number) => plural(n, 'scopa', 'scopas'),
    puntos: (puntos: readonly number[], meta: number) =>
      `Points: ${puntos.join(' – ')} (to ${meta})`,
    finMano: 'End of the hand',
    siguienteMano: 'Next hand',
    concepto: 'Item',
    scopas: 'Scopas',
    cartas: 'Most cards',
    oros: 'Most coins',
    settebello: 'Settebello (7 of coins)',
    primiera: 'Primiera',
    totalMano: 'Hand total',
    totalPartida: 'Game total',
  },

  cirulla: {
    escobas: 'Sweeps',
    escobaDe: (quien: string) => (quien === TU ? 'Sweep!' : `Sweep for ${quien}!`),
    montonEscobas: (n: number) => plural(n, 'sweep', 'sweeps'),
    suma: (n: number, valor: number) => `${n} / ${valor} or ${15 - valor}`,
    acuse: (quien: string, escobas: number, iguales: boolean) =>
      `${quien}: ${iguales ? 'three of a kind' : 'under 10'}, ${escobas} sweeps`,
    mesaInicial: (quien: string, suma: number, escobas: number) =>
      `The table adds up to ${suma}: ${plural(escobas, 'sweep', 'sweeps')} for ${quien === TU ? 'you' : quien}`,
    grande: 'Big cirulla',
    pequena: 'Small cirulla',
    todosLosOros: (lado: string) => `${lado}: all ten coins win the game.`,
  },

  rams: {
    triunfo: 'Trumps',
    pinte: 'Pinte',
    fichas: (n: number) => plural(n, 'chip', 'chips'),
    tusFichas: (n: number) => (n === 1 ? 'You have 1 chip' : `You have ${n} chips`),
    canasta: (n: number) => `Basket: ${n}`,
    manoN: (n: number) => `Hand ${n}`,
    sinFichas: 'No chips',
    reparte: 'Dealer',
    juega: 'Plays',
    pasa: 'Passes',
    nina: 'Widow',
    bazas: (n: number) => plural(n, 'trick', 'tricks'),
    rams: 'Rams!',
    paso: 'Pass',
    cogerNina: 'Take the widow',
    habla: 'Your turn: will you play this hand?',
    descarta: 'You deal: leave one card and keep the pinte',
    dice: (quien: string, dicho: string) =>
      dicho === 'nina'
        ? `${verbo(quien, 'take', 'takes')} the widow`
        : dicho === 'rams'
          ? verbo(quien, 'play', 'plays')
          : verbo(quien, 'pass', 'passes'),
    sinJugar: (quien: string) =>
      quien === TU
        ? 'Everyone passes: you win the hand without playing it'
        : `Everyone passes: ${quien} wins the hand without playing it`,
    ramse: (quienes: readonly string[]) =>
      quienes.length === 1 && quienes[0] === TU
        ? 'You are ramsé: you take chips from the basket'
        : `Ramsé: ${quienes.join(', ')}`,
    retira: (quienes: readonly string[]) => `No chips: ${quienes.join(', ')}`,
    bazasCol: 'Tricks',
    fichasCol: 'Chips',
    dichoCol: 'Said',
    clasificacion: 'Ran out of chips',
    manoFin: (n: number | null) => (n === null ? 'Loses' : `In hand ${n}`),
  },

  crapette: {
    crapette: 'Crapette',
    mazo: 'Stock',
    pozo: 'Waste pile',
    vuelta: 'Turned card',
    volver: 'Turn a card from the stock',
    alPozo: 'To the waste pile',
    pasar: 'Pass',
    turnoDe: (quien: string) => `${quien}’s turn`,
    elige: 'Choose a card to move, or turn one from the stock',
    destino: 'Choose where to put it',
    colocaVuelta: 'Place the turned card or leave it on the waste pile',
    casilla: (n: number, cartas: number) => `Space ${n}: ${plural(cartas, 'card', 'cards')}`,
    base: (cartas: number) =>
      cartas === 0 ? 'Empty foundation' : `Foundation with ${cartas} cards`,
    destinos: {
      base: 'on a foundation',
      casilla: 'on a space',
      crapetteRival: 'onto your crapette',
      pozoRival: 'onto your waste pile',
    } as Record<string, string>,
    mueve: (quien: string, carta: string, destino: string) =>
      `${verbo(quien, 'put', 'puts')} ${carta} ${destino}`,
    vuelve: (quien: string, carta: string) => `${verbo(quien, 'turn', 'turns')} ${carta}`,
    alPozoDe: (quien: string, carta: string) =>
      `${verbo(quien, 'leave', 'leaves')} ${carta} on ${quien === TU ? 'your' : 'their'} waste pile`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    quedan: (n: number) => plural(n, 'card', 'cards'),
    bloqueada: 'The game is blocked: whoever has fewer cards wins.',
    clasificacion: 'Cards left',
  },

  boston: {
    triunfo: 'Trumps',
    cartaTriunfo: 'Trumps',
    elBoston: (carta: string) => `Boston: ${carta}`,
    reparte: 'Dealer',
    enBando: 'Contract',
    bazas: (n: number) => plural(n, 'trick', 'tricks'),
    dichos: {
      paso: 'Pass',
      pido: 'Propose',
      sostengo: 'Support',
      independencia: 'Independence',
    } as Record<string, string>,
    sinContrato: 'Bidding…',
    /** The names of the side that makes it or not: “Ana and Luis”. */
    juntar: (nombres: readonly string[]) => nombres.join(' and '),
    contratoPido: (quien: string) => `${verbo(quien, 'propose', 'proposes')} 5 tricks`,
    contratoSosten: (quien: string, sosten: string, bazas: number) =>
      `${quien} and ${sosten}: ${bazas} tricks`,
    contratoIndependencia: (quien: string) =>
      quien === TU ? 'Independence: 8 tricks' : `${quien}: independence, 8 tricks`,
    plato: (n: number) => `Pool: ${n}`,
    tusFichas: (n: number) => `Your chips: ${n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'}`,
    manoDe: (n: number, total: number) => `Hand ${n} of ${total}`,
    todosPasan: 'Everyone passed: the cards are dealt again',
    saldo: (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0'),
    cumple: (quien: string, hechas: number, pedidas: number) =>
      `${quien === TU ? 'You make it' : `${quien} ${quien.includes(' and ') ? 'make' : 'makes'} it`}: ${hechas} tricks of ${pedidas}`,
    noCumple: (quien: string, hechas: number, pedidas: number) =>
      `${quien === TU ? 'You fail' : `${quien} ${quien.includes(' and ') ? 'fail' : 'fails'}`}: ${hechas} tricks of ${pedidas}`,
    capote: (quien: string) => `Slam for ${quien}! All 13 tricks`,
    bazasCol: 'Tricks',
    manoCol: 'Hand',
    fichasCol: 'Chips',
    platoTras: (n: number) =>
      n === 0 ? 'The pool is empty.' : `${plural(n, 'chip', 'chips')} left in the pool.`,
    clasificacion: 'Chips',
  },

  escaleraCuarenta: {
    limite: 'Eliminated above 101',
    paraTirar: (llevas: number, minimo: number) => `To open: ${llevas} of ${minimo}`,
    haTirado: 'has opened',
    faseRobarSinTirar: 'Draw from the stock: take the pile only if it lets you open',
    faseRobarParaTirar: 'Draw from the stock, or take the pile to open',
    faseTirar: 'Lay down 40 points to open, or choose a card to discard',
    debeTirar: 'You took the pile: open using that card',
    ponObligada: 'Put the card you took from the pile on the table',
    retirar: 'Take back',
    retira: (quien: string) =>
      `${verbo(quien, 'take', 'takes')} back ${quien === TU ? 'your' : 'their'} melds`,
    antesTira: 'To add to the table or exchange a joker, you must open first.',
    eligePunta: 'Which end do you put it on?',
    abajo: 'Bottom',
    arriba: 'Top',
  },

  fiveHundred: {
    reparte: 'Dealer',
    juega: 'Declarer',
    pasar: 'Pass',
    pujaCorta: (p: Puja) =>
      p.tipo === 'misere'
        ? 'Misère'
        : p.tipo === 'misereAbierto'
          ? 'Open misère'
          : `${p.bazas}${SIMBOLO_PUJA[p.palo!]}`,
    puja: (p: Puja | 'paso') =>
      p === 'paso' ? 'Pass' : puja500(p, SIMBOLO_PUJA_LARGO, 'Misère', 'Open misère'),
    contrato: (p: Puja, quien: string) =>
      `${puja500(p, PALO_PUJA, 'Misère', 'Open misère')} · ${quien === TU ? 'you play' : `${quien} plays`}`,
    mejor: (p: Puja, quien: string) =>
      `Highest: ${puja500(p, SIMBOLO_PUJA_LARGO, 'misère', 'open misère')} (${quien})`,
    jugo: (quien: string, p: Puja) => `${quien}: ${puja500(p, PALO_PUJA, 'misère', 'open misère')}`,
    palo: (palo: string) =>
      (
        ({
          picas: '♠ Spades',
          corazones: '♥ Hearts',
          diamantes: '♦ Diamonds',
          treboles: '♣ Clubs',
        }) as Record<string, string>
      )[palo]!,
    puntos: (lado: string, bazas: number, partida: number) =>
      `${lado}: ${plural(bazas, 'trick', 'tricks')} · ${partida}`,
    abiertas: (quien: string) => `${quien}:`,
    tuPuja: 'Bid or pass',
    bazasPuja: 'Tricks bid',
    pujando: (quien: string) => `${quien} is bidding…`,
    descarta: (n: number) => `Tap ${plural(n, 'card', 'cards')} to discard`,
    descartando: (quien: string) => `${quien} is discarding…`,
    nombraPalo: 'Name the suit to be followed',
    nombrado: (palo: string) => `Joker: ${PALOS_FRANCESES[palo]} must be followed`,
    finMano: (n: number) => `End of hand ${n}`,
    sinContrato: 'Everyone passed: another hand is dealt',
    parejaCol: 'Side',
    bazasCol: 'Tricks',
    sumaCol: 'Score',
    partidaCol: 'Game',
    cumple: 'Contract made',
    noCumple: 'Contract failed',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },
  farkle: {
    numero: (n: number) => milesFarkle(n, ','),
    puntos: (n: number) => `${milesFarkle(n, ',')} points`,
    aMeta: (m: number) => `Game to ${milesFarkle(m, ',')}`,
    conRobar: 'With the pot',
    marcador: 'Scores',
    sinEntrar: 'not on the board',
    farklesN: (n: number) => (n === 1 ? '1 farkle' : `${n} farkles`),
    apartados: 'Set aside this turn',
    puntosTurno: (n: number) => `Turn: ${milesFarkle(n, ',')}`,
    tirada: 'The roll',
    dado: (valor: number, elegido: boolean) => `Die: ${valor}${elegido ? ', chosen' : ''}`,
    tuTurnoTirar: 'Your turn: roll the six dice',
    tuTurnoElegir: 'Your turn: tap the dice you set aside',
    turnoDe: (q: string) => `${q}’s turn`,
    elige: 'Choose at least one scoring die',
    noPuntua: 'One of the chosen dice doesn’t score',
    eleccion: (n: number) => `Your choice is worth ${milesFarkle(n, ',')}`,
    faltaEntrada: 'To bank for the first time you need 500 in the turn',
    tirar: (n: number) => (n === 1 ? 'Roll 1 die' : `Roll ${n} dice`),
    plantarse: (n: number) => `Bank (+${milesFarkle(n, ',')})`,
    planta: (q: string, n: number) => `${q} banks ${milesFarkle(n, ',')}`,
    plantas: (n: number) => `You bank ${milesFarkle(n, ',')}`,
    farkle: (q: string, n: number) =>
      n > 0
        ? `Farkle! ${q} loses the turn’s ${milesFarkle(n, ',')}`
        : `Farkle! ${q} scores nothing`,
    farkleTuyo: (n: number) =>
      n > 0 ? `Farkle! You lose the turn’s ${milesFarkle(n, ',')}` : 'Farkle! You score nothing',
    penalizacion: (q: string) => `Three farkles in a row: ${q} loses 1,000 points`,
    penalizacionTuya: 'Three farkles in a row: you lose 1,000 points',
    boteDe: (q: string, n: number) =>
      `If ${q}’s first roll scores, they keep those ${milesFarkle(n, ',')}`,
    boteTuyo: (n: number) => `If your first roll scores, you keep those ${milesFarkle(n, ',')}`,
    cobra: (q: string, n: number) => `${q} keeps the ${milesFarkle(n, ',')} in the pot`,
    cobras: (n: number) => `You keep the ${milesFarkle(n, ',')} in the pot`,
    dadosCalientes: 'Every die scored! All six are rolled again',
    clasificacion: 'Points',
  },
  cerdo: {
    aMeta: (m: number) => `Game to ${m}`,
    conDosDados: 'With two dice',
    marcador: 'Scores',
    enMeta: 'reached the target',
    turnoActual: 'This turn',
    puntosTurno: (n: number) => `Turn: ${n}`,
    tendria: (n: number) => `If banked: ${n}`,
    tirada: 'The roll',
    dado: (valor: number) => `Die: ${valor}`,
    tuTurnoTirar: 'Your turn: start by rolling',
    tuTurnoSeguir: 'Your turn: roll again or bank',
    turnoDe: (q: string) => `${q}’s turn`,
    tirar: 'Roll',
    plantarse: (n: number) => `Bank (+${n})`,
    planta: (q: string, n: number) => `${q} banks ${n}`,
    plantas: (n: number) => `You bank ${n}`,
    uno: (q: string, n: number) =>
      n > 0 ? `A 1! ${q} loses the turn’s ${n}` : `A 1! ${q} scores nothing`,
    unoTuyo: (n: number) => (n > 0 ? `A 1! You lose the turn’s ${n}` : 'A 1! You score nothing'),
    dosUnos: (q: string) => `Snake eyes! ${q} goes back to 0`,
    dosUnosTuyo: 'Snake eyes! You go back to 0',
    ultimaRonda: (q: string) =>
      `${q} reached the target: the rest of the round take their last turn`,
    ultimaRondaTuya: 'You reached the target: the rest of the round take their last turn',
    puntos: (n: number) => `${n} points`,
    clasificacion: 'Points',
  },
  dudo: {
    numeros: ['aces', 'twos', 'threes', 'fours', 'fives', 'sixes'],
    numero: ['ace', 'two', 'three', 'four', 'five', 'six'],
    apuesta: (cantidad: number, cara: number) =>
      `${cantidad} ${(cantidad === 1 ? ['ace', 'two', 'three', 'four', 'five', 'six'] : ['aces', 'twos', 'threes', 'fours', 'fives', 'sixes'])[cara - 1] ?? ''}`,
    tuTurnoAbres: 'Your turn: open the round with a bid',
    tuTurno: 'Your turn: raise the bid or call dudo',
    tuTurnoCalzar: 'Your turn: raise the bid, call dudo or call it exact',
    turnoDe: (q: string) => `${q}’s turn`,
    ronda: (k: number) => `Round ${k}`,
    enLaMesa: (n: number) => `${n} dice on the table`,
    abre: (q: string) => `${q} opens`,
    abresTu: 'You open',
    palafico: (q: string) =>
      `Palafico round for ${q}: aces aren’t wild and nobody changes the number`,
    palaficoTuyo:
      'Your palafico round: you may open with aces, they aren’t wild and nobody changes the number',
    jugadores: 'The players',
    dadosN: (n: number) => (n === 1 ? '1 die' : `${n} dice`),
    fuera: 'Out',
    apuestaActual: 'Current bid',
    sinApuesta: 'No bid yet',
    apuestaDe: (a: string, q: string) => `${a}, by ${q}`,
    apuestasRonda: 'Bids this round',
    tusDados: 'Your dice',
    dado: (numero: string) => `Die: ${numero}`,
    selector: 'Your bid',
    cantidad: 'Quantity',
    menos: 'One fewer',
    mas: 'One more',
    aNumero: (numeros: string) => `Bid on ${numeros}`,
    apostar: (a: string) => `Bid ${a}`,
    dudar: 'Dudo!',
    calzar: 'Exact',
    apuestaRival: (q: string, a: string) => `${q} bids ${a}`,
    duda: (q: string) => `${q} calls dudo`,
    calza: (q: string) => `${q} calls it exact`,
    finRonda: (k: number) => `End of round ${k}`,
    dudaDe: (q: string, a: string, de: string) => `${q} doubts ${a}, the bid by ${de}`,
    dudasDe: (a: string, de: string) => `You doubt ${a}, the bid by ${de}`,
    calzaA: (q: string, a: string, de: string) => `${q} calls ${a} exact, the bid by ${de}`,
    calzasA: (a: string, de: string) => `You call ${a} exact, the bid by ${de}`,
    hay: (a: string) => `There were ${a}`,
    noHay: 'There were none',
    conAses: 'counting the aces',
    sinAses: 'not counting the aces',
    pierdeDado: (q: string) => `${q} loses a die`,
    pierdesDado: 'You lose a die',
    aciertaCalzar: (q: string) => `${q} is right and wins back a die`,
    aciertasCalzar: 'You’re right and win back a die',
    quedaFuera: (q: string) => `${q} is out`,
    quedasFuera: 'You’re out',
    siguienteRonda: 'Next round',
    clasificacion: 'Standings',
  },
  cuatroEnRaya: {
    tablero: 'Four in a Row board',
    colores: ['red', 'yellow'],
    fichaColor: (asiento: number) => `${asiento === 0 ? 'red' : 'yellow'} disc`,
    casilla: (columna: number, fila: number, contenido: string) =>
      `Column ${columna}, row ${fila}: ${contenido}`,
    vacia: 'empty',
    tuTurno: 'Your turn: tap a column to drop your disc',
    turnoDe: (quien: string) => `${quien}’s turn`,
    juega: (quien: string, columna: number) =>
      `${verbo(quien, 'drop', 'drops')} a disc in column ${columna}`,
    rondas: 'Rounds',
    aRondas: (n: number) => (n === 1 ? 'One round' : `First to ${n} rounds`),
    finRonda: (n: number) => `End of round ${n}`,
    ganaRonda: (quien: string, yo: boolean) =>
      yo ? 'You win the round' : `${quien} wins the round`,
    tablas: 'Draw: the board filled up without any line.',
    siguienteRonda: 'Next round',
    clasificacion: 'Rounds won',
    rondasN: (n: number) => plural(n, 'round', 'rounds'),
  },
  domino: {
    fichas: (n: number) => plural(n, 'tile', 'tiles'),
    puntos: (n: number) => plural(n, 'point', 'points'),
    aPuntos: (n: number) => `To ${n}`,
    pozo: (n: number) => `Boneyard: ${n}`,
    linea: (extremos: readonly number[] | null) =>
      extremos ? `Line of tiles, ends ${extremos[0]} and ${extremos[1]}` : 'Line of tiles, empty',
    lineaVacia: 'No tiles on the table yet',
    ficha: (f: string) => `Tile ${f.replace('-', ' and ')}`,
    turnoDe: (quien: string) => `${quien}’s turn`,
    tuTurno: 'Your turn: tap a highlighted tile',
    sales: 'You lead: tap the tile to start with',
    eligeExtremo: 'Choose which end to play it on',
    debesRobar: 'No tile matches: draw from the boneyard',
    debesPasar: 'No tile matches: pass',
    junto: (lado: string, n: number) =>
      lado === 'izq' ? `◀ Next to the ${n}` : `Next to the ${n} ▶`,
    robar: 'Draw',
    pasar: 'Pass',
    pone: (quien: string, f: string) => `${verbo(quien, 'play', 'plays')} the ${f}`,
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} from the boneyard`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    finMano: (n: number) => `End of hand ${n}`,
    ganaDomino: (quien: string, puntos: number) =>
      `${quien} went out: ${plural(puntos, 'point', 'points')}`,
    ganaCierre: (quien: string, puntos: number) =>
      `Blocked: ${quien} wins, with ${plural(puntos, 'point', 'points')}`,
    cierreEmpatado: 'Blocked and tied: nobody scores',
    dominoDe: (quien: string) => `${quien} went out`,
    cierre: 'Blocked',
    ganaPeor: (fin: string, quien: string, puntos: number) =>
      `Win-lose (${fin}): ${quien} wins, left with the most points, and scores ${plural(puntos, 'point', 'points')}`,
    peorEmpatado: (fin: string) => `Win-lose (${fin}): the highest are tied and nobody scores`,
    capicua: 'Capicúa! The points count double',
    debesPonerRobada: 'The tile you drew matches: play it',
    haceN: (n: number) => `Scores ${plural(n, 'point', 'points')}`,
    duranteMano: 'During the hand',
    alFinal: 'At the end',
    sinFichas: 'None',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },
  matador: {
    tuTurno: (n: number) => `Your turn: play a tile that adds up to ${n} with an end`,
    eligePuesta: 'Choose where and how to play it',
    debesRobar: (n: number) => `No tile adds up to ${n}: draw from the boneyard`,
    debesPasar: (n: number) => `No tile adds up to ${n} and you can’t draw: pass`,
    juntoDeja: (lado: string, extremo: number, abierto: number) =>
      lado === 'izq'
        ? `◀ Next to the ${extremo}, leave the ${abierto}`
        : `Next to the ${extremo}, leave the ${abierto} ▶`,
    poneMatadora: (quien: string, f: string, abierto: number) =>
      `${verbo(quien, 'play', 'plays')} the matador ${f}, leaving the ${abierto}`,
    fichaMatadora: (f: string) => `Tile ${f.replace('-', ' and ')}, matador`,
  },
  trenMexicano: {
    mexicano: 'Mexican train',
    tuTren: 'Your train',
    trenDe: (q: string) => `${q}’s train`,
    enMexicano: 'on the Mexican train',
    enSuTren: 'on their own train',
    enTuTren: 'on your train',
    enTrenDe: (q: string) => `on ${q}’s train`,
    tuTurno: 'Your turn: play a tile on your train, the Mexican train or an open one',
    eligeTren: 'Choose which train to play it on',
    debesRobar: 'No tile matches: draw from the boneyard',
    debesPasar: 'You can’t play: pass, and your train is left open',
    cubreTu: (f: string) => `Your turn: cover the ${f}`,
    hayQueCubrir: (f: string) => `The ${f} must be covered`,
    pone: (q: string, f: string, donde: string) => `${verbo(q, 'play', 'plays')} the ${f} ${donde}`,
    pasa: (q: string) => `${verbo(q, 'pass', 'passes')} and leaves their train open`,
    estacion: (n: number) => `Station: double ${n}`,
    manoDe: (k: number, t: number) => `Hand ${k} of ${t}`,
    trenes: 'Trains',
    filaTren: (t: string, n: number, extremo: number, abierto: boolean) =>
      `${t}: ${n === 1 ? '1 tile' : `${n} tiles`}, end ${extremo}${abierto ? ', open' : ''}`,
    abierto: 'Open: anyone can play on it',
    sale: (n: number) => `Starts from ${n}`,
    dominoTuyo: 'Domino! You’re out of tiles',
    dominoDe: (q: string) => `Domino for ${q}: out of tiles`,
    cierre: 'No one can play: the hand is blocked',
    finMano: (k: number, t: number) => `End of hand ${k} of ${t}`,
  },
  garrafina: {
    tuBrazo: 'Your arm',
    brazoDe: (q: string) => `${q}’s arm`,
    enSuBrazo: 'on their own arm',
    enTuBrazo: 'on your arm',
    enBrazoDe: (q: string) => `on ${q}’s arm`,
    tuTurno: 'Your turn: play a tile on your arm',
    tuTurnoVecino: 'Your turn: play on your arm or on your neighbour’s free arm',
    puedesPasar: 'You can only play on your neighbour’s free arm: play or pass',
    debesPasar: 'You can’t play on your arm: pass, and your arm is left free',
    sales: 'You lead: tap the double you lead with',
    eligeBrazo: 'Choose which arm to play it on',
    trueque:
      'You can swap your tiles for the stock: if you swap and don’t win the hand, it counts double',
    cambiar: 'Swap for the stock',
    quedarse: 'Keep mine',
    sale: (q: string, f: string) => `${verbo(q, 'lead', 'leads')} with the ${f}`,
    pone: (q: string, f: string, donde: string) => `${verbo(q, 'play', 'plays')} the ${f} ${donde}`,
    pasa: (q: string) => `${verbo(q, 'pass', 'passes')} and leaves their arm free`,
    cambia: (q: string) => `${verbo(q, 'swap', 'swaps')} their tiles for the stock`,
    seQueda: (q: string) => `${verbo(q, 'keep', 'keeps')} their tiles`,
    centro: (n: number) => `Centre: double ${n}`,
    sinSalir: 'No one has led yet',
    brazos: 'Arms',
    filaBrazo: (b: string, n: number, extremo: number, libre: boolean) =>
      `${b}: ${n === 1 ? '1 tile' : `${n} tiles`}, end ${extremo}${libre ? ', free' : ''}`,
    libre: 'Free: the player to their right can play on it',
    vacio: (n: number) => `Starts from ${n}`,
    monton: (n: number) => `Stock: ${n}`,
    aPuntos: (p: number) => `To ${p}`,
    dominoTuyo: 'Domino! You win the hand',
    dominoDe: (q: string) => `Domino for ${q}: they win the hand`,
    cierreGana: (q: string) => `Blocked cross: ${q} wins, with the fewest points`,
    cierreGanas: 'Blocked cross: you win, with the fewest points',
    cierreEmpate: 'Blocked cross and tied: nobody scores',
    doble: (q: string) => `${q} swapped and didn’t win: the hand counts double`,
    dobleTuyo: 'You swapped and didn’t win: the hand counts double',
    puntosMano: (p: number) => `The hand is worth ${plural(p, 'point', 'points')}`,
    finMano: (k: number) => `End of hand ${k}`,
  },
  poquerDados: {
    figuras: ['9', '10', 'J', 'Q', 'K', 'A'],
    jugadas: {
      nada: 'Nothing',
      pareja: 'One pair',
      doblePareja: 'Two pair',
      trio: 'Three of a kind',
      full: 'Full house',
      escalera: 'Straight',
      poker: 'Four of a kind',
      repoker: 'Five of a kind',
    } as Record<string, string>,
    jugada: (j: string, a: string, b: string) =>
      ({
        nada: `Nothing, ${a} high`,
        pareja: `Pair of ${a}s`,
        doblePareja: `Two pair, ${a}s and ${b}s`,
        trio: `Three ${a}s`,
        full: `Full house, ${a}s over ${b}s`,
        escalera: `Straight to the ${a}`,
        poker: `Four ${a}s`,
        repoker: `Five ${a}s`,
      })[j] ?? j,
    tuTurno: 'Your turn: roll the five dice',
    guarda: 'Tap the dice you keep and roll again, or stand',
    tuTurnoDesempate: 'Tiebreak: roll the five dice once',
    turnoDe: (q: string) => `${q}’s turn`,
    tirarPrimera: 'Roll the dice',
    quedan: (n: number) => `Roll (${n} left)`,
    plantarse: 'Stand',
    abre: (q: string) => `${q} opens`,
    abresTu: 'You open',
    limite: (n: number) => (n === 1 ? 'One roll' : `Up to ${n} rolls`),
    aRondas: (n: number) => `First to ${n} rounds`,
    ronda: (k: number) => `Round ${k}`,
    desempate: (quienes: string) => `Tiebreak between ${quienes}: one roll each`,
    y: ' and ',
    tira: (q: string) => `${q} rolls the dice`,
    sePlanta: (q: string, j: string) => `${q} stands with ${j}`,
    termina: (q: string, j: string) => `${q} ends with ${j}`,
    tuJugada: (j: string) => `You have ${j}`,
    jugadores: 'This round',
    sinJugar: 'Not rolled yet',
    vaGanando: 'Leading',
    dado: (figura: string, guardado: boolean) =>
      `Die${figura ? `: ${figura}` : ' not rolled'}${guardado ? ', kept' : ''}`,
    finRonda: (k: number) => `End of round ${k}`,
    ganasRonda: 'You win the round!',
    ganaRonda: (q: string) => `${q} wins the round`,
    trasDesempate: 'after the tiebreak',
    vuelta: 'Round',
    vueltaDesempate: (k: number) => (k === 1 ? 'Tiebreak' : `Tiebreak ${k}`),
    siguienteRonda: 'Next round',
    clasificacion: 'Rounds won',
    rondasN: (n: number) => plural(n, 'round', 'rounds'),
  },
  generala: {
    categorias: {
      n1: 'Ones',
      n2: 'Twos',
      n3: 'Threes',
      n4: 'Fours',
      n5: 'Fives',
      n6: 'Sixes',
      escalera: 'Straight',
      full: 'Full house',
      poker: 'Four of a kind',
      generala: 'Generala',
      dobleGenerala: 'Double generala',
      escaleraMenor: 'Little straight',
      escaleraMayor: 'Big straight',
      eleccion: 'Choice',
      yacht: 'Yacht',
    } as Record<string, string>,
    yacht: 'Yacht rules',
    tirarPrimera: 'Roll the dice',
    quedan: (n: number) => `Roll (${n} left)`,
    turnoDe: (quien: string) => `${quien}’s turn`,
    tuTurno: 'Your turn: roll the dice',
    guarda: 'Tap the dice to keep and roll again, or score in a box',
    apuntaYa: 'No rolls left: score in a box',
    dado: (valor: number, guardado: boolean) =>
      valor === 0 ? 'Die not rolled' : `Die: ${valor}${guardado ? ', kept' : ''}`,
    casilla: (categoria: string, puntos: number) => `Score ${puntos} in ${categoria}`,
    gana: 'Wins!',
    total: 'Total',
    tira: (quien: string) => `${verbo(quien, 'roll', 'rolls')} the dice`,
    apunta: (quien: string, puntos: number, categoria: string) =>
      puntos === 0
        ? `${verbo(quien, 'cross', 'crosses')} out ${categoria}`
        : `${verbo(quien, 'score', 'scores')} ${puntos} in ${categoria}`,
    ganoServida: (quien: string) => `${quien} rolled a natural generala`,
    puntos: (n: number) => plural(n, 'point', 'points'),
    clasificacion: 'Points',
  },
  reversi: {
    tablero: 'Reversi board',
    fichaColor: (color: string) => (color === 'negra' ? 'black disc' : 'white disc'),
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'empty',
    tuTurno: 'Your turn: tap a marked square',
    debesPasar: 'You can’t play anywhere: pass',
    turnoDe: (quien: string) => `${quien}’s turn`,
    pasar: 'Pass',
    pasa: (quien: string) => `${verbo(quien, 'pass', 'passes')}: no move`,
    juega: (quien: string, casilla: string, volteadas: number) =>
      `${verbo(quien, 'play', 'plays')} ${casilla}, flipping ${plural(volteadas, 'disc', 'discs')}`,
    fichas: (n: number) => plural(n, 'disc', 'discs'),
    clasificacion: 'Discs',
  },
  molino: {
    tablero: 'Nine Men’s Morris board',
    punto: (n: number, contenido: string) => `Point ${n}: ${contenido}`,
    vacio: 'free',
    fichaDe: (quien: string) => (quien === TU ? 'your piece' : `${quien}’s piece`),
    turnoDe: (quien: string) => `${quien}’s turn`,
    pon: (n: number) => `Your turn: place a piece (${n} left)`,
    mueve: 'Your turn: tap one of your pieces and then where to move it',
    vuela: 'You have three pieces left: you can move one to any free point',
    destino: 'Choose where to move it',
    quita: 'Mill! Tap one of your opponent’s pieces to remove it',
    haceMolino: (quien: string, yo: boolean) => (yo ? 'You make a mill!' : `${quien} makes a mill`),
    quitaUna: (quien: string) => `${quien} removes one of your pieces`,
    porPoner: (n: number) => `${n} to place`,
    quitadas: (n: number) => `${n} lost`,
    fichas: (n: number) => plural(n, 'piece', 'pieces'),
    clasificacion: 'Pieces',
  },
  damas: {
    tablero: 'Draughts board',
    pieza: (color: string, dama: boolean) =>
      `${color === 'blanca' ? 'white' : 'black'} ${dama ? 'king' : 'man'}`,
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'empty',
    tuTurno: 'Your turn: tap a marked piece and then its destination',
    debesCapturar: 'You must capture: tap the piece and then the final square',
    destino: 'Choose the destination',
    turnoDe: (quien: string) => `${quien}’s turn`,
    juega: (quien: string, desde: string, hasta: string, capturadas: number, corona: boolean) =>
      `${verbo(quien, 'play', 'plays')} ${desde}–${hasta}${capturadas > 0 ? `, capturing ${plural(capturadas, 'piece', 'pieces')}` : ''}${corona ? ' and crowns' : ''}`,
    piezas: (n: number) => plural(n, 'piece', 'pieces'),
    clasificacion: 'Pieces',
    variantes: {
      internacional: 'International draughts',
      brasilena: 'Brazilian draughts',
      rusa: 'Russian draughts',
    },
    eligeRecorrido: 'Several captures end on that square: choose the route',
    recorrido: (casillas: string, capturadas: number) =>
      `${casillas} (${plural(capturadas, 'piece', 'pieces')})`,
    cancelar: 'Cancel',
  },
  backgammon: {
    tablero: 'Backgammon board',
    nackgammon: 'Nackgammon',
    punto: (p: number, n: number, de: 'tuyas' | 'rival' | null) =>
      `point ${p}: ${de === null ? 'empty' : `${plural(n, 'checker', 'checkers')} ${de === 'tuyas' ? 'of yours' : 'of your opponent’s'}`}`,
    barra: (n: number) => `your bar: ${plural(n, 'checker', 'checkers')}`,
    fuera: (n: number) => `checkers borne off: ${n}`,
    tuTurnoTirar: 'Your turn: roll the dice or double',
    tuTurno: 'Your turn: tap a marked checker and then its destination',
    destino: 'Choose the destination',
    turnoDe: (quien: string) => `${quien}’s turn`,
    decideDoble: (quien: string, valor: number) =>
      `${verbo(quien, 'double', 'doubles')} to ${valor}: do you accept?`,
    esperaDoble: 'You doubled: waiting for the answer',
    tirar: 'Roll',
    doblar: (valor: number) => `Double to ${valor}`,
    aceptar: 'Accept',
    rechazar: 'Decline',
    deshacer: 'Undo',
    mueve: (quien: string, jugada: string) => `${verbo(quien, 'move', 'moves')} ${jugada}`,
    sinJugada: (quien: string, propio: boolean, a: number, b: number) =>
      `${propio ? 'You can’t' : `${quien} can’t`} move with ${a} and ${b}`,
    acepta: (quien: string, propio: boolean, valor: number) =>
      `${propio ? 'You accept' : `${quien} accepts`}: the cube is worth ${valor}`,
    notaBarra: 'bar',
    notaFuera: 'off',
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = plural(puntos, 'point', 'points');
      if (tipo === 'rechazo') {
        return propio
          ? `You win the game: your opponent declines the double (${p})`
          : `${quien} wins the game: you decline the double (${p})`;
      }
      const como =
        tipo === 'gammon' ? 'a gammon' : tipo === 'backgammon' ? 'a backgammon' : 'the game';
      return `${propio ? 'You win' : `${quien} wins`} ${como}: ${p}`;
    },
    siguientePartida: 'Next game',
    aPuntos: (n: number) => (n === 1 ? 'Single game' : `${n}-point match`),
    crawford: 'Crawford game: no doubling',
    pips: (n: number) => `${n} pips`,
    puntos: (n: number) => plural(n, 'point', 'points'),
    clasificacion: 'Match points',
  },
  plakoto: {
    tablero: 'Plakoto board',
    punto: (
      p: number,
      n: number,
      de: 'tuyas' | 'rival' | null,
      atrapada: 'tuya' | 'rival' | null,
      madre: boolean,
    ) => {
      let texto = `point ${p}: ${de === null ? 'empty' : `${plural(n, 'checker', 'checkers')} ${de === 'tuyas' ? 'of yours' : 'of your opponent’s'}`}`;
      if (atrapada !== null)
        texto += `, pinning one ${atrapada === 'tuya' ? 'of yours' : 'of your opponent’s'}`;
      if (madre) texto += ' (the mother)';
      return texto;
    },
    tuTurnoTirar: 'Your turn: roll the dice',
    atrapa: (quien: string, propio: boolean, n: number) =>
      `${propio ? 'You pin' : `${quien} pins`} ${plural(n, 'checker', 'checkers')}`,
    suelta: (quien: string, propio: boolean, n: number) =>
      `${propio ? 'You release' : `${quien} releases`} ${plural(n, 'checker', 'checkers')}`,
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = plural(puntos, 'point', 'points');
      if (tipo === 'madre') {
        return propio
          ? `You pin your opponent’s mother and win the game: ${p}`
          : `${quien} pins your mother and wins the game: ${p}`;
      }
      if (tipo === 'doble') {
        return `${propio ? 'You win' : `${quien} wins`} double: ${propio ? 'your opponent hasn’t' : 'you haven’t'} borne off any checker (${p})`;
      }
      return `${propio ? 'You win' : `${quien} wins`} the game: ${p}`;
    },
  },
  fevga: {
    tablero: 'Fevga board',
    punto: (p: number, n: number, de: 'tuyas' | 'rival' | null) =>
      `point ${p}: ${de === null ? 'empty' : `${plural(n, 'checker', 'checkers')} ${de === 'tuyas' ? 'of yours' : 'of your opponent’s'}`}`,
    tuTurnoTirar: 'Your turn: roll the dice',
    ganaPartida: (quien: string, propio: boolean, tipo: string, puntos: number) => {
      const p = plural(puntos, 'point', 'points');
      if (tipo === 'doble') {
        return `${propio ? 'You win' : `${quien} wins`} double: ${propio ? 'your opponent hasn’t' : 'you haven’t'} borne off any checker (${p})`;
      }
      return `${propio ? 'You win' : `${quien} wins`} the game: ${p}`;
    },
  },
  ajedrez: {
    tablero: 'Chessboard',
    letras: { R: 'K', D: 'Q', T: 'R', A: 'B', C: 'N' },
    pieza: (tipo: number, blanca: boolean) =>
      `${blanca ? 'white' : 'black'} ${['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'][tipo] ?? ''}`,
    casilla: (coordenada: string, contenido: string) => `${coordenada}: ${contenido}`,
    vacia: 'empty',
    decimal: '.',
    tuTurno: 'Your turn: tap a piece and then its destination',
    destino: 'Choose the destination',
    promocion: 'Choose the piece for the promoting pawn',
    variante960: (n: number) => `Chess960 · no. ${n}`,
    dudaEnroque: 'Castle, or move the king without castling?',
    enrocar: 'Castle',
    moverRey: 'Move the king',
    turnoDe: (quien: string) => `${quien}’s turn`,
    juega: (quien: string, jugada: string) => `${verbo(quien, 'play', 'plays')} ${jugada}`,
    jaque: 'Check!',
    ofrecerTablas: 'Offer a draw',
    ofreceTablas: (quien: string) => `${verbo(quien, 'offer', 'offers')} a draw`,
    esperaTablas: 'You offered a draw: waiting for the answer',
    rechazaTablas: (quien: string) => `${verbo(quien, 'decline', 'declines')} the draw`,
    aceptarTablas: 'Accept the draw',
    rechazarTablas: 'Decline',
    rendirse: 'Resign',
    confirmarRendirse: 'Are you sure you want to resign?',
    si: 'Yes, resign',
    no: 'No',
    deshacer: 'Undo',
    jugadas: 'Moves of the game',
    motivo: (motivo: string) =>
      ({
        mate: 'Checkmate',
        ahogado: 'Stalemate: draw',
        repeticion: 'Draw by threefold repetition',
        cincuenta: 'Draw by the 50-move rule',
        material: 'Draw by insufficient material',
        rendicion: 'Resignation',
        tiempo: 'Out of time',
        acuerdo: 'Draw by agreement',
      })[motivo] ?? '',
  },
  continental: {
    contrato: (codigo: string) => {
      const t = [...codigo].filter((x) => x === 'T').length;
      const e = codigo.length - t;
      const sets = ['', 'one set', 'two sets', 'three sets', 'four sets'][t] ?? '';
      const runs = ['', 'one run', 'two runs', 'three runs'][e] ?? '';
      return [sets, runs].filter(Boolean).join(' and ');
    },
    mano: (n: number, total: number) => `Hand ${n} of ${total}`,
    manoCorta: 'Contract',
    total: 'Total',
    comprasQuedan: (n: number) => (n === 1 ? '1 buy left' : `${n} buys left`),
    bajado: 'laid down',
    faseBajarse: 'Choose the cards of the whole contract and lay down, or discard',
    faseColocar: 'Add cards to the table, swap jokers or discard',
    antesBajate: 'You must lay down your contract first',
    unaCarta: 'Choose a single card to add it',
    puedesComprar: 'You can buy the discard out of turn',
    preguntaCompra: (carta: string) => `Buy ${carta}? You also take a card from the stock`,
    comprar: 'Buy',
    dejar: 'Leave it',
    decideCompra: (quien: string) => `${quien} is deciding whether to buy the discard`,
    compra: (quien: string, carta: string) => `${verbo(quien, 'buy', 'buys')} ${carta} out of turn`,
    bajarse: 'Lay down',
    deGolpe: (quien: string) => `${verbo(quien, 'lay', 'lays')} down and go out at once: −10`,
  },
  tamalou: {
    ronda: (n: number, total: number) => `Round ${n} of ${total}`,
    rondaCorta: 'Round',
    faseTurno: 'Draw from the stock, take the discard or call “Tamalou!”',
    eligePozo: 'Tap the card in your row you swap for the discard',
    faseRobada: 'Tap a card in your row to swap it, or discard the card you drew',
    poderMirar: 'Tap one of your face-down cards to peek at it',
    poderEspiar: 'Tap an opponent’s face-down card to spy on it',
    poderCambiar: 'Tap one of your cards and then an opponent’s to swap them',
    faseIgualar: (carta: string) =>
      `Match ${carta}? Tap a card in your row of the same number, or pass`,
    decideIgualar: (quien: string) => `${quien} is deciding whether to match`,
    cantar: 'Tamalou!',
    descartar: 'Discard',
    noUsar: 'Don’t use the power',
    pasar: 'Pass',
    cancelar: 'Cancel',
    robada: 'The card you drew',
    pozo: 'Discard pile',
    mazo: 'Stock',
    carta: (n: number) => `Card ${n}`,
    vacio: 'Empty spot',
    canto: (quien: string, quedan: number) =>
      `${verbo(quien, 'have', 'has')} called “Tamalou!”: ${quedan === 1 ? '1 turn left' : `${quedan} turns left`}`,
    cantoTu: (quedan: number) =>
      `You called “Tamalou!”: ${quedan === 1 ? '1 turn left' : `${quedan} turns left`}`,
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} from the stock`,
    coge: (quien: string, carta: string) =>
      `${verbo(quien, 'take', 'takes')} the discard, dropping ${carta}`,
    cambia: (quien: string, carta: string) =>
      `${verbo(quien, 'keep', 'keeps')} the drawn card, throwing away ${carta}`,
    descarta: (quien: string, carta: string) => `${verbo(quien, 'discard', 'discards')} ${carta}`,
    mira: (quien: string, n: number) =>
      `${verbo(quien, 'peek', 'peeks')} at card ${n} of their row`,
    espia: (quien: string, de: string, n: number) =>
      `${verbo(quien, 'spy', 'spies')} on card ${n} of ${de}`,
    espiaTe: (quien: string, n: number) => `${verbo(quien, 'spy', 'spies')} on your card ${n}`,
    intercambia: (quien: string, de: string) =>
      `${verbo(quien, 'swap', 'swaps')} a card with ${de}`,
    intercambiaTe: (quien: string, n: number, suya: number) =>
      `${verbo(quien, 'swap', 'swaps')} their card ${suya} for your card ${n}`,
    sinPoder: (quien: string) => `${verbo(quien, 'skip', 'skips')} the power`,
    iguala: (quien: string, carta: string) => `${verbo(quien, 'match', 'matches')} with ${carta}`,
    fallaIgualar: (quien: string, carta: string) =>
      `${verbo(quien, 'miss', 'misses')} a match with ${carta}, drawing a penalty card`,
    finRonda: (n: number) => `End of round ${n}`,
    sinCantar: 'The stock ran out without anyone calling',
    cantoQuien: (quien: string) => `Called by ${quien}`,
    suma: (n: number) => `Total ${n}`,
    apunta: (n: number) => `Scores ${n}`,
    siguienteRonda: 'Next round',
  },
  omaha: {
    limiteBote: 'Pot limit',
  },

  pokerChino: {
    mano: (n: number, total: number) => `Hand ${n} of ${total}`,
    tusPuntos: (n: number) => `Your points: ${n}`,
    puntos: (n: number) => (n === 1 || n === -1 ? `${n} point` : `${n} points`),
    filas: { arriba: 'Top', medio: 'Middle', abajo: 'Bottom' },
    listo: 'Ready',
    colocando: 'Arranging…',
    confirmar: 'Confirm',
    esperando: 'Waiting for the others',
    tocaCarta: 'Tap a card and then the row it goes in',
    eligeFila: 'Now tap the row',
    sinColocar: 'You have a natural: no need to arrange, just confirm',
    avisoFalta:
      'Foul: the bottom must be worth at least the middle, and the middle at least the top',
    tienesNatural: (nombre: string) => `You have a natural: ${nombre}`,
    falta: 'Foul',
    naturales: {
      dragon: 'Dragon',
      seisParejas: 'Six pairs',
      tresEscaleras: 'Three straights',
      tresColores: 'Three flushes',
    },
    conTigo: (puntos: string) => `You ${puntos}`,
    clasificacion: 'Points',
  },

  giley: {
    postura: (n: number) => `Ante: ${n}`,
    da: 'D',
    daTitulo: 'Dealer',
    fase: (fase: string) =>
      fase === 'envite1'
        ? 'First betting round'
        : fase === 'envite2'
          ? 'Second betting round'
          : fase === 'descarte'
            ? 'Discard'
            : 'Final betting round',
    puntos: (n: number, giley: boolean) =>
      giley ? `${n} points: giley!` : plural(n, 'point', 'points'),
    envite: (n: number) => `bet ${n}`,
    cambia: (n: number) => (n === 0 ? 'Keeps all' : `Draws ${n}`),
    descartar: (n: number) =>
      n === 0 ? 'Keep all' : n === 1 ? 'Discard 1 card' : `Discard ${n} cards`,
    marca: 'Tap the cards you want to discard',
    tuTurno: 'Your turn',
    paso: 'Pass',
    noQuiero: 'Fold',
    acepto: (n: number) => `Call ${n}`,
    envido: (n: number) => `Bet ${n}`,
    reenvido: (n: number) => `Raise to ${n}`,
    conTodo: 'All in',
    fuera: 'Folded',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'cambiar') {
        return cantidad === 0
          ? `${quien} ${verbo(quien, 'keep', 'keeps')} all`
          : `${quien} ${verbo(quien, 'draw', 'draws')} ${cantidad}`;
      }
      if (tipo === 'retirarse') return `${quien} ${verbo(quien, 'fold', 'folds')}`;
      if (tipo === 'pasar') return `${quien} ${verbo(quien, 'pass', 'passes')}`;
      if (tipo === 'igualar') return `${quien} ${verbo(quien, 'call', 'calls')}`;
      return `${quien} ${verbo(quien, 'bet', 'bets')} up to ${cantidad}`;
    },
  },

  eleusis: {
    ronda: (n: number, total: number) => `Round ${n} of ${total}`,
    regla: 'Rule',
    reglas: {
      alternarColor: 'Alternate red and black',
      mismoColor: 'Same colour as the previous card',
      mismoPalo: 'Same suit as the previous card',
      paloONumero: 'Same suit or same number as the previous card',
      alternarParidad: 'Alternate even and odd',
      mismaParidad: 'Same parity as the previous card',
      alternarAltoBajo: 'Alternate high (8 to K) and low (ace to 7)',
      siguientePalo: 'The next suit: spades, hearts, diamonds, clubs',
      cerca: '1 to 3 away from the previous card, wrapping round',
      subir: '1 to 6 above the previous card, wrapping round',
      colorDiceParidad: 'After a red card, even; after a black one, odd',
      paridadDiceColor: 'After an even card, red; after an odd one, black',
      colorDicePalo: 'After a black card, red; after a red one, the same suit',
      mismoColorOtroNumero: 'Same colour and a different number from the previous card',
      alternarPrimo: 'Alternate prime (2, 3, 5, 7, J, K) and not prime',
      otroPaloMismaParidad: 'Different suit and same parity as the previous card',
    },
    faseJugar: 'Tap a card to play it, say “No play” or guess the rule',
    sinJugada: 'No play',
    adivinar: 'Guess the rule',
    eligeRegla: 'Which is the rule?',
    cancelar: 'Cancel',
    fila: 'The line',
    rechazadas: (n: number) => (n === 1 ? '1 rejected' : `${n} rejected`),
    descartadas: 'Rules ruled out',
    mazo: (n: number) => `Stock: ${n}`,
    cartas: (n: number) => (n === 1 ? '1 card' : `${n} cards`),
    juega: (quien: string, carta: string, correcta: boolean) =>
      correcta
        ? `${verbo(quien, 'play', 'plays')} ${carta}: right`
        : `${verbo(quien, 'play', 'plays')} ${carta}: wrong, penalty cards`,
    jugaste: (carta: string, correcta: boolean) =>
      correcta ? `${carta}: right` : `${carta}: wrong, you draw`,
    sinJugadaRazon: (quien: string) => `${quien} had no play: 4 cards fewer`,
    sinJugadaError: (quien: string, carta: string) =>
      `${quien} did have a play (${carta}) and draws 3`,
    adivina: (quien: string, regla: string, acierto: boolean) =>
      acierto
        ? `${verbo(quien, 'guess', 'guesses')} the rule: “${regla}”`
        : `${verbo(quien, 'say', 'says')} “${regla}”, and that’s not it`,
    finRonda: (n: number) => `End of round ${n}`,
    laRegla: (regla: string) => `The rule was: “${regla}”`,
    terminaSinCartas: (quien: string) => `${quien} ran out of cards`,
    terminaAdivino: (quien: string) => `${quien} guessed the rule`,
    terminaMazo: 'The stock ran out',
    apunta: (n: number) => `Scores ${n}`,
    siguienteRonda: 'Next round',
  },
} satisfies Pick<
  Textos,
  | 'preference'
  | 'truco'
  | 'schafkopf'
  | 'tressette'
  | 'scopa'
  | 'cirulla'
  | 'rams'
  | 'crapette'
  | 'cuatroEnRaya'
  | 'domino'
  | 'matador'
  | 'trenMexicano'
  | 'garrafina'
  | 'poquerDados'
  | 'dudo'
  | 'farkle'
  | 'cerdo'
  | 'generala'
  | 'reversi'
  | 'molino'
  | 'damas'
  | 'backgammon'
  | 'plakoto'
  | 'fevga'
  | 'ajedrez'
  | 'continental'
  | 'tamalou'
  | 'eleusis'
  | 'giley'
  | 'pokerChino'
  | 'omaha'
  | 'boston'
  | 'escaleraCuarenta'
  | 'fiveHundred'
>;
