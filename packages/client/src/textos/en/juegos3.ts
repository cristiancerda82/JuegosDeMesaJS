import type { Textos } from '../../textos';
import { plural, TU, verbo } from './comun';

const SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};
const NOMBRE_PALO: Readonly<Record<string, string>> = {
  picas: 'spades',
  corazones: 'hearts',
  diamantes: 'diamonds',
  treboles: 'clubs',
};

/** Bezique declarations. */
const CANTES_BEZIQUE: Readonly<Record<string, string>> = {
  bezique: 'Bezique',
  dobleBezique: 'Double bezique',
  cuatroJ: 'Four Jacks',
  cuatroQ: 'Four Queens',
  cuatroK: 'Four Kings',
  cuatroA: 'Four Aces',
  escalera: 'Sequence',
  siete: 'The 7 of trumps',
  cambio: 'Exchange of the 7',
};

/** Go Fish ranks: on the card, in the plural and with the article. */
const VALOR_PESCA = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const VALORES_PESCA_PLURAL = [
  '',
  'aces',
  'twos',
  'threes',
  'fours',
  'fives',
  'sixes',
  'sevens',
  'eights',
  'nines',
  'tens',
  'jacks',
  'queens',
  'kings',
];
const VALORES_PESCA_SINGULAR = [
  '',
  'an ace',
  'a two',
  'a three',
  'a four',
  'a five',
  'a six',
  'a seven',
  'an eight',
  'a nine',
  'a ten',
  'a jack',
  'a queen',
  'a king',
];

const DENOMINACION_BRIDGE: Readonly<Record<string, string>> = {
  treboles: '♣',
  diamantes: '♦',
  corazones: '♥',
  picas: '♠',
  sinTriunfo: 'NT',
};
const DENOMINACION_LARGA_BRIDGE: Readonly<Record<string, string>> = {
  treboles: 'clubs',
  diamantes: 'diamonds',
  corazones: 'hearts',
  picas: 'spades',
  sinTriunfo: 'no trumps',
};

const PUJAS_BRISCOLA = ['Ace', '3', 'King', 'Knight', 'Jack', '7', '6', '5', '4', '2'];
const nombrePujaBriscola = (n: number) => (n < 10 ? PUJAS_BRISCOLA[n]! : `2 with ${n + 52}`);

/** English: French Tarot, Doppelkopf, Bezique, Kings in the Corner, Go Fish, Bridge, Twenty-Nine, Hand and Foot and Briscola Chiamata. */
export const JUEGOS3 = {
  tarot: {
    reparte: 'Dealer',
    preneur: 'Taker',
    pareja: 'With the taker',
    bazas: (n: number) => plural(n, 'trick', 'tricks'),
    contrato: {
      petite: 'Petite',
      garde: 'Garde',
      gardeSans: 'Garde sans',
      gardeContre: 'Garde contre',
    },
    dicho: {
      pasa: 'Pass',
      petite: 'Petite',
      garde: 'Garde',
      gardeSans: 'Garde sans',
      gardeContre: 'Garde contre',
    },
    pasar: 'Pass',
    subasta: 'Bidding',
    contratoDe: (contrato: 'petite' | 'garde' | 'gardeSans' | 'gardeContre', quien: string) =>
      `${{ petite: 'Petite', garde: 'Garde', gardeSans: 'Garde sans', gardeContre: 'Garde contre' }[contrato]} · ${quien}`,
    conPareja: (quien: string) => `with ${quien}`,
    llama: (carta: string) => `Calls: ${carta}`,
    llamando: (quien: string) => `${quien} is calling a King…`,
    descarta: (n: number) => (n === 1 ? 'Discard 1 card' : `Discard ${n} cards`),
    descartando: (quien: string) => `${quien} is discarding…`,
    perro: 'Dog:',
    poigneeDe: (quien: string, nivel: number, n: number) =>
      `${quien}: ${['single', 'double', 'triple'][nivel - 1]} poignée (${n} trumps)`,
    ensenarPoignee: (nivel: number) =>
      `Show a ${['single', 'double', 'triple'][nivel - 1]} poignée`,
    manoRonda: (n: number, total: number) => `Hand ${n} of ${total}`,
    tusPuntos: (n: number) => `Your points: ${n > 0 ? '+' : ''}${n}`,
    medios: (m: number) => (m % 2 === 0 ? `${m / 2}` : `${(m - 1) / 2}.5`),
    puntosAtaque: (puntos: string, oudlers: number, necesarios: number) =>
      `${puntos} points with ${plural(oudlers, 'oudler', 'oudlers')} (needs ${necesarios})`,
    ganaPor: (n: number) => `The taker wins by ${n}`,
    pierdePor: (n: number) => `The taker loses by ${n}`,
    petitAuBout: (bando: string) =>
      `Petit au bout for ${bando === 'ataque' ? 'the taker' : 'the defence'}`,
    poignees: (n: number) => `Poignées: ${n}`,
    nula: 'Everyone passes: the hand is void',
    finMano: (n: number) => `End of hand ${n}`,
    jugadorCol: 'Player',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  doppelkopf: {
    reparte: 'Dealer',
    bando: { re: 'Re', contra: 'Contra' },
    bazas: (n: number) => plural(n, 'trick', 'tricks'),
    reserva: {
      sano: 'Healthy',
      boda: 'Wedding',
      damas: 'Queen solo',
      jotas: 'Jack solo',
      triunfo: 'Trump solo',
    },
    reservas: 'Reservations',
    juegoNormal: 'Normal game',
    boda: (quien: string) => `${quien}’s wedding`,
    bodaCon: (quien: string, pareja: string) => `Wedding: ${quien} with ${pareja}`,
    bodaSola: (quien: string) =>
      `Wedding without a partner: ${quien === TU ? 'you play' : `${quien} plays`} alone`,
    solo: (tipo: string, quien: string) =>
      `${{ damas: 'Queen solo', jotas: 'Jack solo', triunfo: 'Trump solo' }[tipo] ?? tipo} by ${quien}`,
    manoRonda: (n: number, total: number) => `Hand ${n} of ${total}`,
    tuBando: (bando: string) => `Your side: ${bando === 're' ? 'Re' : 'Contra'}`,
    tusPuntos: (n: number) => `Your points: ${n > 0 ? '+' : ''}${n}`,
    anuncio: (bando: string, nivel: number) =>
      nivel === 1
        ? bando === 're'
          ? 'Re'
          : 'Contra'
        : ['No 90', 'No 60', 'No 30', 'Black'][nivel - 2]!,
    anunciar: (anuncio: string) => `Announce “${anuncio}”`,
    cartasDe: (bando: string, quienes: string, puntos: number) =>
      `${bando === 're' ? 'Re' : 'Contra'} (${quienes}): ${puntos} points`,
    ganaBando: (bando: string | null) =>
      bando === null ? 'Nobody wins the hand' : `${bando === 're' ? 'Re' : 'Contra'} wins`,
    concepto: {
      ganado: 'Won',
      menos90: 'Opponents under 90',
      menos60: 'Opponents under 60',
      menos30: 'Opponents under 30',
      sinBazas: 'Opponents without tricks',
      re: '“Re” announced',
      contra: '“Contra” announced',
      anunciadoNo90: '“No 90” announced',
      anunciadoNo60: '“No 60” announced',
      anunciadoNo30: '“No 30” announced',
      anunciadoNegro: '“Black” announced',
      contraNo90: '120 against “no 90”',
      contraNo60: '90 against “no 60”',
      contraNo30: '60 against “no 30”',
      contraNegro: '30 against “black”',
      contraLosViejos: 'Against the Queens',
      zorro: 'Fox',
      doppelkopf: 'Doppelkopf',
      carlitos: 'Charlie',
    } as Record<string, string>,
    finMano: (n: number) => `End of hand ${n}`,
    jugadorCol: 'Player',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  bezique: {
    reparte: 'Dealer',
    puntosMano: (n: number) => plural(n, 'point', 'points'),
    triunfo: (palo: string) => `Trumps: ${SIMBOLO[palo]!} ${NOMBRE_PALO[palo] ?? palo}`,
    marcador: (yo: number, rival: number) => `Game ${yo} – ${rival}`,
    ultimas: 'Last tricks',
    cantadasDe: (quien: string) => `Declared by ${quien}:`,
    nombreCante: (cante: string, palo: string | null) =>
      cante === 'matrimonio' ? `Marriage in ${SIMBOLO[palo!]!}` : CANTES_BEZIQUE[cante]!,
    cante: (cante: string, palo: string | null, puntos: number) =>
      `${cante === 'matrimonio' ? `Marriage in ${SIMBOLO[palo!]!}` : CANTES_BEZIQUE[cante]!} · ${puntos}`,
    canta: (quien: string, cante: string, palo: string | null, puntos: number) =>
      `${quien}: ${cante === 'matrimonio' ? `marriage in ${SIMBOLO[palo!]!}` : CANTES_BEZIQUE[cante]!.toLowerCase()} · ${puntos}`,
    cambiar: 'Exchange the 7 · 10',
    noCantar: 'Don’t declare',
    finMano: (n: number) => `End of hand ${n}`,
    jugadorCol: 'Player',
    cantesCol: 'Declarations',
    brisquesCol: 'Brisques',
    ultimaCol: 'Last',
    manoCol: 'Hand',
    totalCol: 'Total',
    siguienteMano: 'Next hand',
    clasificacion: 'Points',
  },

  kings: {
    mazo: (n: number) => `Stock: ${n}`,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    pasar: 'Pass',
    tuTurno: 'Your turn',
    turnoDe: (quien: string) => `${quien}’s turn`,
    eligeDestino: 'Choose where to put it',
    juega: (quien: string) => `${verbo(quien, 'play', 'plays')} a card`,
    mueve: (quien: string) => `${verbo(quien, 'move', 'moves')} a pile`,
    pasa: (quien: string) => verbo(quien, 'pass', 'passes'),
    pila: (i: number) =>
      [
        'Top',
        'Right',
        'Bottom',
        'Left',
        'Top-left corner',
        'Top-right corner',
        'Bottom-right corner',
        'Bottom-left corner',
      ][i]!,
    clasificacion: 'Cards in hand',
  },

  pesca: {
    valor: (v: number) => VALOR_PESCA[v]!,
    valores: (v: number) => VALORES_PESCA_PLURAL[v]!,
    cartas: (n: number) => plural(n, 'card', 'cards'),
    cuartetos: (n: number) => plural(n, 'book', 'books'),
    mar: (n: number) => `Pond: ${n}`,
    eligeValor: 'Choose a rank from your hand',
    eligeRival: (v: number) => `Who do you ask for ${VALORES_PESCA_PLURAL[v]!}?`,
    pide: (quien: string, a: string, v: number) =>
      quien === TU
        ? `You ask ${a} for ${VALORES_PESCA_PLURAL[v]!}`
        : a === TU
          ? `${quien} asks you for ${VALORES_PESCA_PLURAL[v]!}`
          : `${quien} asks ${a} for ${VALORES_PESCA_PLURAL[v]!}`,
    da: (a: string, n: number, v: number) => {
      const cartas = n === 1 ? VALORES_PESCA_SINGULAR[v]! : `${n} ${VALORES_PESCA_PLURAL[v]!}`;
      return a === TU ? `you give ${cartas}` : `${a} gives ${cartas}`;
    },
    aPescar: 'Go fish!',
    pesca: (quien: string, v: number) =>
      quien === TU
        ? `you draw ${VALORES_PESCA_SINGULAR[v]!}`
        : `draws ${VALORES_PESCA_SINGULAR[v]!}`,
    marVacio: 'the pond is empty',
    cuarteto: (quien: string, v: number) =>
      quien === TU
        ? `A book of ${VALORES_PESCA_PLURAL[v]!}!`
        : `${quien}: a book of ${VALORES_PESCA_PLURAL[v]!}`,
    roba: (quien: string) =>
      quien === TU
        ? 'No cards: you draw from the pond'
        : `${quien} runs out of cards and draws from the pond`,
    tuTurno: 'Your turn',
    turnoDe: (quien: string) => `${quien}’s turn`,
    clasificacion: 'Books',
  },

  bridge: {
    reparte: 'Dealer',
    declara: 'Declarer',
    muerto: 'Dummy',
    denominacion: (d: string) => DENOMINACION_BRIDGE[d]!,
    denominacionLarga: (d: string) => DENOMINACION_LARGA_BRIDGE[d]!,
    puja: (nivel: number, d: string) => `${nivel} ${DENOMINACION_BRIDGE[d]!}`,
    pasar: 'Pass',
    doblar: 'Double',
    redoblar: 'Redouble',
    doblado: (n: number) => (n === 2 ? ' XX' : n === 1 ? ' X' : ''),
    contrato: (texto: string, quien: string) => `Contract: ${texto} · declarer ${quien}`,
    subasta: 'Auction',
    tuPuja: 'Your call',
    vulnerables: (nosotros: boolean, ellos: boolean) =>
      nosotros && ellos
        ? 'Vulnerable: both'
        : nosotros
          ? 'Vulnerable: us'
          : ellos
            ? 'Vulnerable: them'
            : 'Vulnerable: none',
    bazasPareja: (lado: string, n: number) => `${lado}: ${plural(n, 'trick', 'tricks')}`,
    marcador: (nosotros: number, ellos: number) => `Score ${nosotros} – ${ellos}`,
    mano: (n: number, total: number) => `Deal ${n} of ${total}`,
    jugandoMuerto: 'You are playing dummy’s cards',
    repartoRepetido: 'All four pass: the cards are dealt again',
    finMano: (n: number) => `End of deal ${n}`,
    manoCol: 'Deal',
    contratoCol: 'Contract',
    resultadoCol: 'Result',
    resultado: (diferencia: number) =>
      diferencia === 0 ? 'Made' : diferencia > 0 ? `+${diferencia}` : `${diferencia}`,
    porQuien: (texto: string, quien: string) => `${texto} · ${quien}`,
    siguienteMano: 'Next deal',
    clasificacion: 'Points',
  },

  twentyNine: {
    reparte: 'Dealer',
    pujo: 'Bid',
    pareja: 'Partners',
    dicho: (p: number | 'paso') => (p === 'paso' ? 'Pass' : `Bid ${p}`),
    palo: (p: string) =>
      (
        ({
          picas: '♠ Spades',
          corazones: '♥ Hearts',
          diamantes: '♦ Diamonds',
          treboles: '♣ Clubs',
        }) as Record<string, string>
      )[p] ?? p,
    sinTriunfo: 'No trumps',
    oculto: 'hidden',
    secreto: 'secret',
    porElegir: 'to be chosen',
    triunfo: 'Trumps',
    sinPuja: 'Bidding',
    puja: (n: number, quien: string, x: number) =>
      `${quien === TU ? `Your bid: ${n}` : `${quien}’s bid: ${n}`}${x === 4 ? ' · redoubled' : x === 2 ? ' · doubled' : ''}`,
    puntosMano: (nos: number, ellos: number) => `Hand: ${nos} – ${ellos}`,
    marcador: (nos: number, ellos: number) => `Game: ${nos} – ${ellos}`,
    subasta: 'Bidding',
    pujando: (quien: string) => `${quien} is bidding`,
    eligeTriunfo: 'Choose trumps in secret',
    eligiendo: (quien: string) => `${quien} is choosing trumps`,
    doblarTu: 'Do you double the bid?',
    redoblarTu: 'You have been doubled: do you redouble?',
    doblando: (quien: string) => `${quien} is deciding whether to double`,
    acciones: {
      pasar: 'Pass',
      doblar: 'Double',
      noDoblar: 'No',
      redoblar: 'Redouble',
      noRedoblar: 'No',
      pedirTriunfo: 'Ask for trumps',
      cantarPareja: 'Declare the pair',
    } as Record<string, string>,
    pasada: 'Everyone passes: the cards are dealt again',
    cumplida: 'Made',
    fallada: 'Failed',
    nosotros: 'Your side',
    ellos: 'Opponents',
    parejaCol: 'Side',
    puntosCol: 'Points',
    cambioCol: 'Game',
    marcadorCol: 'Total',
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    clasificacion: 'Game points',
  },

  handAndFoot: {
    ronda: (n: number, de: number) => `Round ${n} of ${de}`,
    robar: 'Draw 2',
    cogerDescarte: 'Take the discard pile',
    acabar: 'End the round',
    faseRobar: 'Your turn: draw 2 from the stock',
    faseRobarDescarte: 'Your turn: draw 2 or take the discard pile',
    bloqueado: 'Discard pile frozen',
    sinBajar: 'To take the discard pile, your side must have laid down',
    roba: (quien: string) => `${verbo(quien, 'draw', 'draws')} 2 from the stock`,
    coge: (quien: string) => `${verbo(quien, 'take', 'takes')} the discard pile`,
    comodines: 'wild cards',
    libro: {
      limpio: 'clean book',
      sucio: 'dirty book',
      comodines: 'wild-card book',
    } as Record<string, string>,
    pie: (n: number) => `foot of ${n}`,
    enPie: 'playing the foot',
    juegasMano: (n: number) => `You are playing your hand · foot of ${n}`,
    juegasPie: 'You are playing your foot',
    puedesCerrar: 'Your side can go out now',
    faltan: (limpios: number, sucios: number) =>
      `To go out you still need ${[
        limpios > 0 ? plural(limpios, 'clean book', 'clean books') : '',
        sucios > 0 ? plural(sucios, 'dirty book', 'dirty books') : '',
      ]
        .filter(Boolean)
        .join(' and ')}`,
    libros: 'Books',
    enManoYPie: 'In hand and foot',
    totalRonda: 'Round total',
    detalleLibros: (limpios: number, sucios: number, deComodines: number) =>
      [
        limpios > 0 ? `${limpios} clean` : '',
        sucios > 0 ? `${sucios} dirty` : '',
        deComodines > 0 ? `${deComodines} wild` : '',
      ]
        .filter(Boolean)
        .join(', '),
    finRonda: (n: number) => `End of round ${n}`,
    siguienteRonda: 'Next round',
    clasificacion: 'Final score',
  },

  briscolaChiamata: {
    reparte: 'Dealer',
    llama: 'Caller',
    companero: 'Partner',
    /** A bid’s name: the card (0 to 9) or “2 with N”. */
    nombrePuja: (n: number) => nombrePujaBriscola(n),
    dicho: (p: number | 'paso') => (p === 'paso' ? 'Pass' : `Bid ${nombrePujaBriscola(p)}`),
    subasta: 'Bidding',
    sinPuja: 'Bidding',
    /** `puntos` only for card bids, whose name doesn’t say them. */
    puja: (puja: string, quien: string, puntos: number | null) =>
      `${quien === TU ? 'Your bid' : `${quien}’s bid`}: ${puja}${puntos === null ? '' : ` (${puntos} points)`}`,
    llamada: 'Called card',
    porLlamar: 'to be called',
    triunfo: (palo: string) => `trumps ${palo}`,
    companeroTu: 'Partner: you',
    companeroDe: (quien: string) => `Partner: ${quien}`,
    companeroOculto: 'Partner: not yet revealed',
    solo: 'Plays alone',
    puntosAsiento: (mano: number, partida: number) =>
      `${mano} pts · ${partida > 0 ? '+' : ''}${partida}`,
    pujando: (quien: string) => `${quien} is bidding`,
    llamaTu: 'Choose the card you call',
    llamando: (quien: string) => `${quien} is calling a card`,
    puntosMas: 'More points',
    puntosMenos: 'Fewer points',
    pujarPuntos: (n: number) => `Bid 2 with ${n}`,
    pasar: 'Pass',
    ganada: 'Won',
    perdida: 'Lost',
    jugadorCol: 'Player',
    puntosCol: 'Points',
    cambioCol: 'Hand',
    marcadorCol: 'Total',
    resumen: (puja: string, llamada: string, puntos: number, objetivo: number) =>
      `${puja} · ${llamada} · ${puntos} of ${objetivo} points`,
    finMano: (n: number) => `End of hand ${n}`,
    siguienteMano: 'Next hand',
    clasificacion: 'Game points',
  },
} satisfies Pick<
  Textos,
  | 'tarot'
  | 'doppelkopf'
  | 'bezique'
  | 'kings'
  | 'pesca'
  | 'bridge'
  | 'twentyNine'
  | 'handAndFoot'
  | 'briscolaChiamata'
>;
