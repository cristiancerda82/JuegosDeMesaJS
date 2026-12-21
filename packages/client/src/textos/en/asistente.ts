import type { CodigoComentario, CodigoMotivo, IdCarta } from '@juegos/engine';
// Import cycle (dibujo reads `T` from `textos.ts`): only used when called, never on load.
import { nombreCarta } from '../../cartas/dibujo';
import type { IdJuego } from '../../sesion/juegos';

/** Assisted mode texts in English (spec modo-asistido); used as `T.asistente`. */

type Datos = Readonly<Record<string, string | number>>;

/** Names of the most common actions; the rest are written from their type. */
const ACCIONES: Readonly<Record<string, string>> = {
  jugar: 'play',
  pasar: 'pass',
  paso: 'pass',
  robar: 'draw',
  robarMazo: 'draw from the stock',
  robarDescarte: 'draw from the discard pile',
  robarMonton: 'take the pile',
  tomarPozo: 'take the pile',
  descartar: 'discard',
  descarte: 'discard',
  pujar: 'bid',
  apostar: 'bet',
  subir: 'raise',
  igualar: 'call',
  retirarse: 'fold',
  pedir: 'take a card',
  plantarse: 'stand',
  doblar: 'double',
  separar: 'split',
  bajar: 'lay down your melds',
  anadir: 'add to a meld',
  cerrar: 'go out',
  cantar: 'declare',
  cantarTute: 'declare the tute',
  cantarCapote: 'declare capote',
  cambiarSiete: 'exchange the seven of trumps',
  cambiarMuestra: 'exchange the turn-up',
  jugarCiega: 'play a card without looking',
  cambiar: 'exchange cards',
  envidar: 'bet',
  envido: 'call envido',
  realEnvido: 'call real envido',
  faltaEnvido: 'call falta envido',
  truco: 'call truco',
  trucar: 'call truc',
  quiero: 'say “quiero”',
  noQuiero: 'say “no quiero”',
  ordago: 'go all in with an órdago',
  mus: 'ask for mus',
  triunfo: 'choose trumps',
  elegir: 'choose',
  contrato: 'choose the contract',
  declarar: 'declare',
  anunciar: 'announce',
  aceptar: 'accept',
  rehusar: 'refuse',
  contro: 'say contro',
  redoblar: 'redouble',
  recoger: 'capture',
  construir: 'build',
  atacar: 'attack',
  defender: 'defend',
  tomar: 'take the cards',
  coger: 'pick up',
  devolver: 'return cards',
  desconfiar: 'call “cheat!”',
  creer: 'believe the play',
  meVoy: 'fold',
  dar: 'give cards',
  llamar: 'call',
  cortar: 'cut the mus',
  desmarcar: 'unmark',
  go: 'say “go”',
  gin: 'go gin',
  dejar: 'leave a card on the table',
  echar: 'put in the crib',
  marcar: 'mark',
  vull: 'say “vull”',
  noVull: 'say “no vull”',
  reservar: 'make a reservation',
  whist: 'say “whist”',
};

/** Actions that mean something else in a particular game. */
const ACCIONES_JUEGO: Partial<Record<IdJuego, Readonly<Record<string, string>>>> = {
  tomate: {
    tomarMuestra: 'take the turn-up',
    mirar: 'look at your cards',
    descartar: 'drop the highlighted card',
    jugar: 'play the hand',
    tomarBaceta: 'take the stock hand',
    dejarBaceta: 'leave the stock hand',
  },
  pokerChino: {
    poner: 'put the highlighted card in its row',
    quitar: 'take the highlighted card out of its row',
    confirmar: 'confirm your rows',
  },
  giley: {
    subir: 'bet',
    igualar: 'call the bet',
    retirarse: 'fold',
    cambiar: 'discard the highlighted cards',
  },
  eleusis: {
    jugar: 'play the highlighted card',
    sinJugada: 'say “No play”',
    adivinar: 'guess the rule',
  },
  tamalou: {
    robarMazo: 'draw from the stock',
    cogerPozo: 'take the discard',
    cantar: 'call “Tamalou!”',
    cambiar: 'swap the drawn card for the highlighted one',
    descartar: 'discard the drawn card',
    mirar: 'peek at the highlighted card',
    espiar: 'spy on the highlighted card',
    intercambiar: 'swap the highlighted cards',
    sinPoder: 'don’t use the power',
    igualar: 'match with the highlighted card',
    pasar: 'pass',
  },
  continental: {
    robarMazo: 'draw from the stock',
    robarPozo: 'take the discard',
    comprar: 'buy the discard out of turn',
    pasar: 'leave the discard',
    bajar: 'lay down your contract',
    colocar: 'add the card to the table',
    cambiar: 'swap the joker on the table',
    descartar: 'discard the highlighted card',
  },
  ajedrez: {
    mover: 'play the suggested move',
    aceptarTablas: 'accept the draw',
    rechazarTablas: 'decline the draw',
  },
  backgammon: {
    tirar: 'roll the dice',
    doblar: 'double the stakes',
    aceptar: 'accept the double',
    rechazar: 'decline the double',
    mover: 'move the highlighted checkers',
  },
  plakoto: { tirar: 'roll the dice', mover: 'move the highlighted checkers' },
  fevga: { tirar: 'roll the dice', mover: 'move the highlighted checkers' },
  damas: { mover: 'play the highlighted piece' },
  molino: {
    poner: 'place on the highlighted point',
    mover: 'move the highlighted piece',
    quitar: 'remove the highlighted piece',
  },
  reversi: { poner: 'play the highlighted square' },
  poquerDados: { tirar: 'keep the dice of your hand and roll again', plantarse: 'stand' },
  dudo: {
    apostar: 'make the highlighted bid',
    dudar: 'doubt the bid',
    calzar: 'call the bid exact',
  },
  farkle: {
    tirar: 'roll the six dice',
    seguir: 'set aside what scores and keep rolling',
    plantarse: 'set aside what scores and bank',
  },
  cerdo: { tirar: 'roll', plantarse: 'bank' },
  generala: { tirar: 'roll again', anotar: 'score in the highlighted box' },
  domino: { poner: 'play the highlighted tile', robar: 'draw from the boneyard' },
  matador: { poner: 'play the highlighted tile', robar: 'draw from the boneyard' },
  trenMexicano: { poner: 'play the highlighted tile', robar: 'draw from the boneyard' },
  garrafina: {
    salir: 'lead with the highlighted double',
    poner: 'play the highlighted tile',
    cambiar: 'swap your tiles for the stock',
    quedarse: 'keep your tiles',
  },
  cuatroEnRaya: { soltar: 'drop your disc in the highlighted column' },
  euchre: { pedir: 'order the dealer to pick up the top card' },
  pesca: { pedir: 'ask another player for cards' },
};

/**
 * Why each action usually pays off, said to the player: it is their hand, so it can be talked
 * about. Used when there is no more specific measured fact (or alongside the simulation).
 */
const RAZONES: Readonly<Record<string, string>> = {
  pasar: 'with your hand it doesn’t pay to go further',
  paso: 'with your hand it doesn’t pay to go further',
  robarMazo: 'the card on the discard pile doesn’t help any meld',
  robarDescarte: 'that card helps you form a meld',
  robarMonton: 'the top cards help your melds',
  tomarPozo: 'the top cards help your melds',
  descartar: 'it’s the card that helps your melds the least',
  descarte: 'it’s the card that helps your melds the least',
  pujar: 'your hand can make this bid',
  apostar: 'it’s what your hand can make without overreaching',
  subir: 'your hand is stronger than an average opponent’s',
  igualar: 'your hand deserves to see the play, but not enough to raise',
  retirarse: 'your hand has little chance of winning and this way you lose no more',
  pedir: 'you are still far off and unlikely to go over',
  plantarse: 'with what you have, another card risks going over too much',
  doblar: 'your hand is so good it is worth doubling the bet',
  separar: 'two hands with those cards have better chances than one',
  bajar: 'you get points out of your hand before someone goes out',
  anadir: 'you get cards out of your hand without waiting to form another meld',
  cerrar: 'with what you have left, going out now gives you the edge',
  cantar: 'you score the declaration',
  cantarTute: 'you score the tute, which wins the game',
  cantarCapote: 'you take every trick left whatever your opponent plays',
  cambiarSiete: 'you keep the turn-up card, which is worth more',
  cambiarMuestra: 'you keep the turn-up card, which is worth more',
  cambiar: 'with those cards gone you have better chances of improving your hand',
  envidar: 'your hand is good enough to bet on',
  envido: 'you have a good envido',
  realEnvido: 'you have a very good envido',
  faltaEnvido: 'your envido is hard to beat',
  truco: 'your cards are high enough to win the tricks',
  trucar: 'your cards are high enough to win the tricks',
  quiero: 'your cards have good chances of winning',
  noQuiero: 'your cards have little chance and this way you lose little',
  vull: 'your cards have good chances of winning',
  noVull: 'your cards have little chance and this way you lose little',
  ordago: 'your hand is almost impossible to beat',
  mus: 'by exchanging cards your hand can improve a lot',
  triunfo: 'it’s the suit you are strongest in',
  contrato: 'it’s the one that best fits your hand',
  aceptar: 'it fits your hand',
  rehusar: 'it doesn’t fit your hand',
  contro: 'the contract is likely to fail',
  redoblar: 'you are very likely to make it',
  construir: 'on your next turn you can capture those cards together',
  dejar: 'you can’t capture or build anything worthwhile',
  echar: 'they are the cards that help your hand the least',
  tomar: 'defending would cost you better cards',
  desconfiar: 'they are unlikely to have the cards they claim',
  creer: 'they are probably telling the truth',
  meVoy: 'with your hand it doesn’t pay to carry on',
  go: 'you can’t play without going over 31',
  gin: 'you have no loose cards left',
  whist: 'the contract is likely to fail',
  marcar: 'it’s one of the cards you should lay down now',
  desmarcar: 'you should keep it for later',
  cortar: 'your hand is already good, and this way the opponents can’t improve theirs',
  atacar: 'it forces the opponent to spend cards to defend',
  robar: 'exchanging cards gives you chances to improve your hand',
  recoger: 'you add cards and points for the count',
  reservar: 'your hand isn’t strong enough to play alone',
  anunciar: 'your hand is strong and the announcement scores if you win',
  elegir: 'it’s the option you are strongest in',
  dar: 'it’s the card you need the least',
  fijar: 'it’s what your hand can make',
};

/** Reasons that change in a particular game. */
const RAZONES_JUEGO: Partial<Record<IdJuego, Readonly<Record<string, string>>>> = {
  eleusis: {
    jugar: 'it fits the most possible rules',
    sinJugada: 'no card fits any possible rule',
    adivinar: 'very few possible rules are left',
  },
  tamalou: {
    robarMazo: 'the discard doesn’t improve your row',
    cogerPozo: 'it’s low and improves your worst card',
    cantar: 'your total is low and below the others',
    cambiar: 'it’s worth less than your worst card',
    descartar: 'it doesn’t improve any card',
    mirar: 'you don’t know that card',
    espiar: 'it belongs to whoever seems to be doing best',
    intercambiar: 'you get rid of a high card',
    sinPoder: 'using it gains you nothing',
    igualar: 'you know it’s the same number',
    pasar: 'you don’t know of any matching card of yours',
  },
  continental: {
    robarMazo: 'the discard doesn’t bring you closer to the contract',
    robarPozo: 'it brings you closer to the contract',
    comprar: 'it brings you closer to the contract',
    pasar: 'it doesn’t help and would leave you more cards',
    bajar: 'you already have the contract',
    colocar: 'it takes points out of your hand',
    cambiar: 'you get a joker',
    descartar: 'it helps you least and weighs most',
  },
  ajedrez: {
    mover: 'it leaves you best placed, looking several moves ahead',
    aceptarTablas: 'you are worse and a draw saves you',
    rechazarTablas: 'you can still win',
  },
  backgammon: {
    tirar: 'you are not far enough ahead to double yet',
    doblar: 'you are far enough ahead to double',
    aceptar: 'you still have chances to win',
    rechazar: 'you would lose more playing it doubled',
    mover: 'it leaves you best placed against your opponent’s rolls',
  },
  plakoto: { mover: 'it leaves you best placed against your opponent’s rolls' },
  fevga: { mover: 'it leaves you best placed against your opponent’s rolls' },
  damas: { mover: 'it leaves you best placed, looking several moves ahead' },
  molino: {
    poner: 'it leaves you best placed, looking several moves ahead',
    mover: 'it leaves you best placed, looking several moves ahead',
    quitar: 'it is the piece that helps your opponent most',
  },
  reversi: { poner: 'it leaves you best placed, looking several moves ahead' },
  poquerDados: {
    tirar: 'you can still improve your hand',
    plantarse: 'your hand is already enough',
  },
  dudo: {
    apostar: 'it’s the likeliest bid with your dice',
    dudar: 'the bid is more likely to be false',
    calzar: 'there are likely to be exactly that many',
  },
  farkle: {
    tirar: 'you have to start by rolling',
    seguir: 'you have plenty of dice left to add more',
    plantarse: 'with the dice left, a farkle is very likely',
  },
  cerdo: {
    tirar: 'you still have few points this turn',
    plantarse: 'you already have enough not to risk it on a 1',
  },
  generala: {
    tirar: 'you can still improve the roll',
    anotar: 'it is the box that pays most right now',
  },
  domino: { poner: 'you shed points and keep numbers to answer with' },
  matador: { poner: 'you shed points, keep your matadors and make it hard for the next player' },
  trenMexicano: { poner: 'you shed points and grow your train while you can' },
  garrafina: {
    salir: 'it is your heaviest double',
    poner: 'you shed points and keep tiles to follow your arm',
    cambiar: 'you have nothing to start your arm with',
    quedarse: 'you can start your arm with your tiles',
  },
  cuatroEnRaya: { soltar: 'it leaves you best placed, looking several moves ahead' },
  euchre: { pedir: 'that trump leaves you with good tricks', pasar: 'that trump doesn’t suit you' },
  pesca: { pedir: 'they probably have cards of that rank and you complete a book' },
  corazones: { pasar: 'you get rid of a dangerous or awkward card' },
  burro: { pasar: 'it doesn’t help you collect four of a kind' },
  burroBazas: {
    robar: 'you don’t have the suit: you must draw until you get a card of that suit',
    pasar: 'you don’t have the suit and the stock is empty',
  },
  cinquillo: { jugar: 'it opens the way for your cards of that suit before the opponents’' },
  sevens: { jugar: 'it opens the way for your cards of that suit before the opponents’' },
  spiteMalice: { jugar: 'it brings you closer to emptying your pile, which wins the game' },
};

/** La razón de una acción cuando una variante de reglas la cambia (como el Gana-pierde del Dominó). */
const RAZONES_VARIANTE: readonly {
  readonly juego: IdJuego;
  readonly activa: (config: Record<string, unknown>) => boolean;
  readonly razones: Readonly<Record<string, string>>;
}[] = [
  {
    juego: 'domino',
    activa: (c) => c.puntuacion === 'ganaPierde',
    razones: {
      poner: 'you keep your heavy tiles: in Gana-pierde whoever is left with the most points wins',
    },
  },
];

/** La razón de una acción por su tipo, si la hay. */
function razonDe(d: Datos, juego?: IdJuego, config?: unknown): string | null {
  const { tipo } = tipoYDetalle(d);
  const variante =
    juego && typeof config === 'object' && config !== null
      ? RAZONES_VARIANTE.find(
          (v) => v.juego === juego && v.activa(config as Record<string, unknown>),
        )?.razones[tipo]
      : undefined;
  return variante ?? (juego && RAZONES_JUEGO[juego]?.[tipo]) ?? RAZONES[tipo] ?? null;
}

/** The action in the imperative; types without a name are written as they are (“noQuiero” → “no quiero”). */
const palabras = (tipo: string) => tipo.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();

const nombreAccion = (tipo: string, juego?: IdJuego) =>
  (juego && ACCIONES_JUEGO[juego]?.[tipo]) ?? ACCIONES[tipo] ?? palabras(tipo);

/** In two-deck games the cards carry their copy (“picas-10#1”): it is not named. */
const carta = (d: Datos) =>
  typeof d['carta'] === 'string'
    ? `the ${nombreCarta(d['carta'].replace(/#\d+$/, '') as IdCarta)}`
    : '';
const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const puntos = (n: unknown) => `${String(n)} ${Number(n) === 1 ? 'point' : 'points'}`;
const cartas = (n: unknown) => `${String(n)} ${Number(n) === 1 ? 'card' : 'cards'}`;

/** “Draw” with where from in the detail. */
const ROBAR_DE: Readonly<Record<string, string>> = {
  mazo: 'robarMazo',
  descarte: 'robarDescarte',
  monton: 'robarMonton',
  pozo: 'tomarPozo',
};
/** Actions whose detail (the bid, the suit…) says something; in the rest it is usually an index. */
const CON_DETALLE: ReadonlySet<string> = new Set([
  'pujar',
  'apostar',
  'subir',
  'envidar',
  'triunfo',
  'elegir',
  'contrato',
  'cantar',
  'declarar',
  'anunciar',
  'reservar',
]);

/** The action type and the detail worth naming. */
function tipoYDetalle(d: Datos): { tipo: string; detalle: string } {
  let tipo = typeof d['tipo'] === 'string' ? d['tipo'] : 'jugar';
  let detalle = d['detalle'] !== undefined ? String(d['detalle']) : '';
  const desde = ROBAR_DE[detalle];
  if (tipo === 'robar' && desde) {
    tipo = desde;
    detalle = '';
  }
  if (!CON_DETALLE.has(tipo) && /^\d+$/.test(detalle)) detalle = '';
  // A card with its copy, which the action stores as text.
  if (/^[a-z]+-\d+#\d+$/.test(detalle))
    detalle = nombreCarta(detalle.replace(/#\d+$/, '') as IdCarta);
  return { tipo, detalle };
}

/** The suggested move, to start the sentence: “Play the Ace of cups”, “Stand”… */
function jugada(d: Datos, juego?: IdJuego): string {
  const { tipo, detalle } = tipoYDetalle(d);
  const c = carta(d);
  // “Play” without a card means deciding to play the hand (Julepe, Bourré, Écarté, Klaverjas).
  if (tipo === 'jugar' || tipo === 'jugarCarta') return c ? `Play ${c}` : 'Play this hand';
  const accion = mayuscula(nombreAccion(tipo, juego));
  const entre = [c, detalle].filter(Boolean).join(', ');
  return entre ? `${accion} (${entre})` : accion;
}

/** The suggestion: what to play and why. */
function fraseMotivo(codigo: CodigoMotivo, d: Datos, juego?: IdJuego, config?: unknown): string {
  const c = carta(d);
  switch (codigo) {
    case 'unica':
      return `${jugada(d, juego)}: it’s your only possible move.`;
    case 'gana-baza-puntos':
      return `Play ${c}: you win the trick and take ${puntos(d['puntos'])}${
        d['sinTriunfo'] ? ' without spending a trump' : ''
      }.`;
    case 'gana-baza':
      return `Play ${c}: you win the trick${d['sinTriunfo'] ? ' without spending a trump' : ''}.`;
    case 'entrega-poco':
      return `Play ${c}: you can’t win this trick, so you give away the card worth least${
        Number(d['puntos']) > 0 ? ` (the trick is worth ${puntos(d['puntos'])})` : ''
      }.`;
    case 'guarda-carta':
      return `Play ${c}: you could win the trick, but it’s better to keep your good card for later.`;
    case 'opciones-baza':
      return `Play ${c}: nobody is sure of the trick, but it’s your card with the best chance of winning it (in ${d['porcentaje']} out of 100 possible deals of the cards you can’t see).`;
    case 'arriesga-poco':
      return `Play ${c}: this trick is hard to win, and it’s the card that risks the fewest points${
        Number(d['puntos']) > 0
          ? ` (on average, the trick is worth about ${puntos(d['puntos'])})`
          : ''
      }.`;
    case 'evita-baza':
      return `Play ${c}: this way you don’t take the trick.`;
    case 'evita-baza-probable':
      return `Play ${c}: it’s your card least likely to take the trick (you escape in ${d['porcentaje']} out of 100 possible deals).`;
    case 'gana-sin-castigo':
      return `Play ${c}: you take the trick, but it carries no penalty.`;
    case 'escoba':
      return `Play ${c}: you take ${Number(d['n']) === 1 ? 'the card' : `the ${cartas(d['n'])}`} on the table and sweep it.`;
    case 'captura-siete-oros':
      return `Play ${c}: you take the 7 of coins, worth a point on its own.`;
    case 'captura':
      return `Play ${c}: you capture ${cartas(d['n'])} from the table.`;
    case 'sin-captura':
      return `Play ${c}: you can’t capture anything worthwhile, and it’s the card that risks least on the table.`;
    case 'mejor-media': {
      const razon = razonDe(d, juego, config);
      return `${jugada(d, juego)}: ${razon ? `${razon}. Also, ` : ''}I tried it in ${d['total']} possible deals of the cards you can’t see and it does best on average.`;
    }
    case 'mejor-simulada': {
      const razon = razonDe(d, juego, config);
      return `${jugada(d, juego)}: ${razon ? `${razon}. Also, ` : ''}I tried it in ${d['total']} possible deals of the cards you can’t see, and it beats the others in ${d['ganadas']}.`;
    }
    case 'accion':
    case 'jugada': {
      const razon = razonDe(d, juego, config);
      if (razon) return `${jugada(d, juego)}: ${razon}.`;
      return c
        ? `Play ${c}: no card clearly wins this play, and this one leaves you best placed for the rest of the hand.`
        : `${jugada(d, juego)}: it leaves you best placed for the rest of the hand.`;
    }
  }
}

/** The comment when the move made costs something compared with the suggestion. */
function fraseComentario(codigo: CodigoComentario, d: Datos): string {
  const c = carta(d);
  switch (codigo) {
    case 'puntos-regalados':
      return `You gave the opponent ${puntos(d['puntos'])} more: with ${c} you lost less.`;
    case 'baza-perdida':
      return `You lost a trick you won with ${c}${
        Number(d['puntos']) > 0 ? ` (${puntos(d['puntos'])})` : ''
      }.`;
    case 'triunfo-gastado':
      return `You spent a trump: with ${c} you won the trick anyway and kept it.`;
    case 'castigo-evitable':
      return `You took ${puntos(d['puntos'])} of penalty: with ${c} you escaped.`;
    case 'escoba-perdida':
      return `With ${c} you swept the table.`;
    case 'captura-menor':
      return `With ${c} you captured ${cartas(d['n'])} more.`;
    case 'peor-simulada':
      return `In ${d['peores']} out of ${d['total']} possible deals of the cards you can’t see, your move does worse than the one I suggested.`;
  }
}

// ── Reading the opponents’ moves ─────────────────────────────────────────────

/**
 * An opponent’s move in the third person and, when it can be said without seeing their cards,
 * what it usually means. Written as someone watching the table would read them: they never claim
 * which cards they hold.
 */
const ACCIONES_RIVAL: Readonly<Record<string, readonly [string, string?]>> = {
  pasar: ['passes', 'they can’t or it doesn’t pay to go further'],
  paso: ['passes', 'they can’t or it doesn’t pay to go further'],
  robar: ['draws'],
  robarMazo: ['draws from the stock', 'what’s on the discard pile doesn’t help them'],
  robarDescarte: ['draws from the discard pile', 'that card helps them with a meld'],
  robarMonton: ['takes the pile', 'the top cards help them'],
  tomarPozo: ['takes the pile', 'the top cards help them'],
  descartar: ['discards', 'it’s the card that helps them least'],
  descarte: ['discards', 'it’s the card that helps them least'],
  pujar: ['bids', 'they trust their hand'],
  apostar: ['bets', 'they trust their hand or want it to look that way'],
  subir: ['raises', 'they trust their hand or want it to look that way'],
  igualar: ['calls', 'they think they can win, but without risking more'],
  retirarse: ['folds', 'it doesn’t pay to go on with their hand'],
  pedir: ['takes a card', 'they think they can still get closer without going over'],
  plantarse: ['stands', 'they prefer not to risk going over'],
  doblar: ['doubles', 'they see their hand as very good'],
  separar: ['splits'],
  bajar: ['lays down their melds', 'that gets points out of their hand'],
  anadir: ['adds to a meld', 'that gets cards out of their hand'],
  cerrar: ['goes out', 'they think the hand is already won'],
  cantar: ['declares', 'they score the declaration'],
  cantarTute: ['declares the tute'],
  cantarCapote: ['declares capote', 'they think they will take every trick left'],
  cambiarSiete: [
    'exchanges the seven of trumps',
    'they keep the turn-up card, which is worth more',
  ],
  cambiarMuestra: ['exchanges the turn-up', 'they keep the turn-up card, which is worth more'],
  jugarCiega: ['plays a card without looking'],
  cambiar: ['exchanges cards', 'they are trying to improve their hand'],
  envidar: ['bets', 'they have a good hand or are bluffing'],
  envido: ['calls envido', 'they have a good envido or are bluffing'],
  realEnvido: ['calls real envido', 'they have a good envido or are bluffing'],
  faltaEnvido: ['calls falta envido', 'they have a very good envido or are bluffing'],
  truco: ['calls truco', 'they have high cards or are bluffing'],
  trucar: ['calls truc', 'they have high cards or are bluffing'],
  quiero: ['says “quiero”', 'they think they can win'],
  noQuiero: ['says “no quiero”', 'they are not sure and prefer to lose little'],
  ordago: ['goes all in with an órdago', 'all or nothing: either a very good hand or a bluff'],
  mus: ['asks for mus', 'they want to exchange cards to improve'],
  triunfo: ['chooses trumps', 'probably the suit they hold most of'],
  elegir: ['chooses'],
  contrato: ['chooses the contract', 'it’s the one that best fits their hand'],
  declarar: ['declares'],
  anunciar: ['announces'],
  aceptar: ['accepts', 'it fits their hand'],
  rehusar: ['refuses', 'it doesn’t fit their hand'],
  contro: ['says contro', 'they think the contract will fail'],
  redoblar: ['redoubles', 'they are sure to make it'],
  recoger: ['captures'],
  construir: ['builds', 'they are getting ready to capture on their next turn'],
  atacar: ['attacks'],
  defender: ['defends'],
  tomar: ['takes the cards', 'they can’t or it doesn’t pay to defend'],
  coger: ['picks up'],
  devolver: ['returns cards'],
  desconfiar: ['calls “cheat!”', 'they don’t believe the play'],
  creer: ['believes the play'],
  meVoy: ['folds', 'it doesn’t pay them to carry on'],
  dar: ['gives cards'],
  llamar: ['calls'],
  go: ['says “go”', 'they can’t play without going over 31'],
  gin: ['goes gin', 'they have no loose cards left'],
  dejar: ['leaves a card on the table', 'they can’t capture or build anything worthwhile'],
  echar: ['puts cards in the crib', 'they are the cards that help their hand least'],
  marcar: ['marks'],
  vull: ['says “vull”', 'they think they can win'],
  noVull: ['says “no vull”', 'they are not sure and prefer to lose little'],
  reservar: ['makes a reservation'],
  whist: ['says “whist”', 'they think the contract will fail'],
};

/** Opponents’ actions that mean something else in a particular game. */
const ACCIONES_RIVAL_JUEGO: Partial<
  Record<IdJuego, Readonly<Record<string, readonly [string, string?]>>>
> = {
  tomate: {
    tomarMuestra: ['takes the turn-up', 'it is a high trump'],
    jugar: ['plays the hand', 'thinks they will take a trick'],
    tomarBaceta: ['takes the stock hand'],
    dejarBaceta: ['leaves the stock hand'],
  },
  pokerChino: {
    poner: ['places a card'],
    quitar: ['moves a card'],
    confirmar: ['confirms their rows'],
  },
  giley: {
    subir: ['bets', 'thinks their hand is good'],
    igualar: ['calls the bet'],
    retirarse: ['folds', 'their hand is not worth going on'],
    cambiar: ['discards'],
  },
  eleusis: {
    jugar: ['plays a card'],
    sinJugada: ['says “No play”', 'they think none of their cards fits'],
    adivinar: ['tries to guess the rule', 'they have few possible rules left'],
  },
  tamalou: {
    cogerPozo: ['takes the discard', 'it improves their row'],
    cantar: ['calls “Tamalou!”', 'they think their total is the lowest'],
    cambiar: ['keeps the drawn card', 'it improves their row'],
    intercambiar: ['swaps a card with someone', 'they get rid of a high card'],
    igualar: ['matches', 'they had a card of the same number'],
  },
  continental: {
    robarPozo: ['takes the discard', 'it brings them closer to the contract'],
    comprar: ['buys out of turn', 'it brings them closer to the contract'],
    bajar: ['lays down', 'they have the contract'],
    colocar: ['adds a card', 'they shed points'],
    descartar: ['discards', 'it doesn’t help them'],
  },
  ajedrez: {
    mover: ['moves a piece', 'they are after material, an attack or king safety'],
    ofrecerTablas: ['offers a draw'],
    aceptarTablas: ['accepts the draw', 'they are worse'],
    rechazarTablas: ['declines the draw', 'they think they can still win'],
  },
  backgammon: {
    tirar: ['rolls the dice'],
    doblar: ['doubles', 'they think they are ahead'],
    aceptar: ['accepts the double', 'they think they can still win'],
    rechazar: ['declines the double', 'they think they are lost'],
    mover: ['moves their checkers', 'they want to make points and avoid single checkers'],
  },
  plakoto: {
    tirar: ['rolls the dice'],
    mover: ['moves their checkers', 'they want to pin yours and avoid single checkers'],
  },
  fevga: {
    tirar: ['rolls the dice'],
    mover: ['moves their checkers', 'they want to block your path and get ahead in the race'],
  },
  damas: { mover: ['moves a piece', 'they are after a capture or a crown'] },
  molino: {
    poner: ['places a piece', 'they are after a mill or blocking one of yours'],
    mover: ['moves a piece', 'they are after a mill or blocking one of yours'],
    quitar: ['removes one of your pieces', 'it was the one bothering them most'],
  },
  reversi: { poner: ['places a disc', 'they are after corners and leaving you few moves'] },
  poquerDados: {
    tirar: ['rolls the dice', 'looking for a better hand'],
    plantarse: ['stands', 'their hand is enough'],
  },
  dudo: {
    apostar: ['bids', 'thinks there are at least that many'],
    dudar: ['doubts the bid', 'thinks there aren’t that many'],
    calzar: ['calls the bid exact', 'thinks there are exactly that many'],
  },
  farkle: {
    tirar: ['rolls the dice', 'starts their turn'],
    seguir: ['keeps rolling', 'thinks they can add more'],
    plantarse: ['banks', 'doesn’t want to risk the turn’s points'],
  },
  cerdo: {
    tirar: ['rolls', 'thinks they can add more'],
    plantarse: ['banks', 'doesn’t want to risk the turn’s points'],
  },
  generala: {
    tirar: ['rolls again', 'they are after a better combination'],
    anotar: ['scores on their sheet', 'it pays them most'],
  },
  domino: { poner: ['plays a tile', 'they shed points or block one of your numbers'] },
  matador: { poner: ['plays a tile', 'they shed points or leave you a hard number'] },
  trenMexicano: { poner: ['plays a tile', 'they shed points or grow their train'] },
  garrafina: {
    salir: ['leads with a double'],
    poner: ['plays a tile', 'they shed points or grow their arm'],
    cambiar: ['swaps their tiles for the stock', 'they couldn’t start their arm'],
    quedarse: ['keeps their tiles'],
  },
  cuatroEnRaya: { soltar: ['drops a disc', 'they are building their line or blocking yours'] },
  euchre: {
    pedir: ['orders the dealer to pick up the top card', 'that trump suits them'],
  },
  pesca: { pedir: ['asks another player for cards', 'they are trying to complete a book'] },
  corazones: { pasar: ['passes', 'they get rid of a dangerous or awkward card'] },
  burro: { pasar: ['passes', 'it doesn’t help them collect four of a kind'] },
  burroBazas: {
    robar: ['draws until they get a card of the suit', 'they didn’t have the suit'],
    pasar: ['passes', 'they don’t have the suit and the stock is empty'],
  },
};

/** “Opponent 1 plays the Ace of cups”, “Opponent stands (prefers…)”. */
function jugadaRival(
  nombre: string,
  d: Datos,
  juego?: IdJuego,
): { frase: string; razon: string | null } {
  const { tipo, detalle } = tipoYDetalle(d);
  const c = carta(d);
  if (tipo === 'jugar' || tipo === 'jugarCarta') {
    return c
      ? { frase: `${nombre} plays ${c}`, razon: null }
      : { frase: `${nombre} decides to play this hand`, razon: 'they trust their cards' };
  }
  const [verbo, razon] = (juego && ACCIONES_RIVAL_JUEGO[juego]?.[tipo]) ??
    ACCIONES_RIVAL[tipo] ?? [`does “${palabras(tipo)}”`];
  // Passing a card (Hearts, Donkey) is not passing the turn.
  if ((tipo === 'pasar' || tipo === 'paso') && c) {
    return { frase: `${nombre} passes ${c}`, razon: razon ?? 'they don’t want to keep it' };
  }
  const entre = [c, detalle].filter(Boolean).join(', ');
  return { frase: `${nombre} ${verbo}${entre ? ` (${entre})` : ''}`, razon: razon ?? null };
}

/** Why an opponent made their move, with their name as seen by the player. */
function fraseLectura(codigo: CodigoMotivo, d: Datos, nombre: string, juego?: IdJuego): string {
  const c = carta(d);
  switch (codigo) {
    case 'gana-baza-puntos':
      return `${nombre} plays ${c} to take the trick, which is worth ${puntos(d['puntos'])}.`;
    case 'gana-baza':
      return `${nombre} plays ${c} to take the trick.`;
    case 'entrega-poco':
      return `${nombre} plays ${c}, which gives little away: this trick isn’t worth fighting for.`;
    case 'guarda-carta':
      return `${nombre} plays ${c} without fighting for the trick: they prefer to save their cards for later.`;
    case 'opciones-baza':
      return `${nombre} plays ${c} to try to take the trick.`;
    case 'arriesga-poco':
      return `${nombre} plays ${c}, which risks few points: the trick is hard to win.`;
    case 'evita-baza':
    case 'evita-baza-probable':
      return `${nombre} plays ${c} so as not to take the trick.`;
    case 'gana-sin-castigo':
      return `${nombre} takes the trick with ${c}: it carries no penalty.`;
    case 'escoba':
      return `${nombre} sweeps with ${c}: they take ${Number(d['n']) === 1 ? 'the card' : `the ${cartas(d['n'])}`} on the table.`;
    case 'captura-siete-oros':
      return `${nombre} takes the 7 of coins with ${c}: it’s worth a point on its own.`;
    case 'captura':
      return `${nombre} captures ${cartas(d['n'])} with ${c}.`;
    case 'sin-captura':
      return `${nombre} leaves ${c} on the table: they don’t capture anything worthwhile.`;
    case 'unica':
    case 'mejor-simulada':
    case 'mejor-media':
    case 'accion':
    case 'jugada': {
      const { frase, razon } = jugadaRival(nombre, d, juego);
      return razon ? `${frase}: ${razon}.` : `${frase}.`;
    }
  }
}

/**
 * Tips for the phases many games share. The key is the phase name in the game’s view; each game’s
 * main phase uses its own tip (`CONSEJOS_JUEGO`).
 */
const CONSEJOS_FASE: Readonly<Record<string, string>> = {
  subasta:
    'Bidding: each player says how much they think they can win with their hand. Count your high cards and possible trumps before bidding, and don’t ask for more than you can make: if you fall short, you lose what you bid.',
  pujar:
    'Bidding: each player says how much they think they can win with their hand. Count your high cards and possible trumps before bidding, and don’t ask for more than you can make.',
  apuesta:
    'Bid: say how many tricks you think you will win. Count the cards that are sure winners (Aces, guarded Kings, high trumps) and be careful with the doubtful ones.',
  triunfo:
    'Choosing trumps: choose the suit you hold most and highest cards in. With many trumps you control the tricks.',
  contrato:
    'Contract: choose the one that best fits your hand. With low cards, the contracts of avoiding tricks or cards; with long, high suits, those of winning tricks.',
  descarte:
    'Discard: get rid of the cards that don’t make anything and won’t, starting with those that cost you most points if left in your hand.',
  descartar:
    'Discard: get rid of the cards that don’t make anything and won’t, starting with those that cost you most points if left in your hand.',
  cambio:
    'Exchanging cards: let go of the cards you don’t need to keep a strong suit or melds. Think too about what you are giving your opponent.',
  intercambio:
    'Exchange: the cards you give and receive depend on the places in the last hand. If you return cards, give your worst.',
  pase: 'Passing: pass the cards that can hurt you most (the high ones in the dangerous suit) and keep the low ones, which help you avoid tricks.',
  robar:
    'Drawing: take the card from the discard pile only if it makes or brings you closer to a meld; if not, draw from the stock and give your opponents no clues.',
  bajar:
    'Laying down: lay down your melds when they bring you closer to going out or when you risk being left with many points in your hand.',
  enterrar:
    'Burying: bury the point cards you won’t be able to defend and get rid of short suits so you can trump.',
  eleccion:
    'Choosing: decide whether to play the hand or pass according to how many tricks you can surely win.',
  decidir:
    'Deciding: enter the hand only if your cards give you sure tricks; if not, passing is cheaper.',
};

/** Tip for each AI game’s main play: what is being decided and what to bear in mind. */
const CONSEJOS_JUEGO: Readonly<Partial<Record<IdJuego, string>>> = {
  brisca:
    'Brisca: win tricks with points (Aces and threes are worth a lot) and, if you can’t win, give away cards without points. Keep your trumps to catch your opponent’s big cards.',
  tute: 'Tute: win tricks with Aces and threes and declare forty or twenty as soon as you win a trick. Once the stock is gone, follow suit and beat the trick if you can.',
  guinote:
    'Guiñote: as in Brisca, go for tricks with points and declare as soon as you win a trick. At the end, follow suit and beat the trick: count the trumps that have been played.',
  escoba:
    'Escoba: make 15 with your card and those on the table. Go for sweeps, sevens and coins, and don’t leave sums on the table that your opponent can complete.',
  chinchon:
    'Chinchón: form sets and runs in the same suit. Discard high loose cards and go out as soon as your loose points are low.',
  sieteYMedia:
    'Seven and a Half: get close to 7.5 without going over. Court cards are worth half a point; stand when the risk of going over outweighs what you gain by drawing.',
  cinquillo:
    'Cinquillo: build the sequences from the fives. Play first the cards that block your opponents and keep those only you can continue.',
  cuatroSeises:
    'Four Sixes: hold on to the sixes you don’t need, because they block the others and every pass of theirs is another chip in the pot. Play first the cards that open the way for you.',
  pocha:
    'Pocha: hit exactly the tricks you bid. Count the cards that are sure winners and, once you have made it, avoid winning extra tricks.',
  mus: 'Mus: each round (big, small, pairs and game) is bet separately. Bet in the rounds where your hand is good and don’t be afraid to pass in the rest.',
  corazones:
    'Hearts: avoid taking hearts and the Queen of spades. Get rid of high cards early and void a suit so you can discard what you don’t want.',
  burro:
    'Donkey: collect four of a kind by passing the cards you don’t need. When someone is done, be quick so you are not the last.',
  pinacle:
    'Pinacle: form melds and take the pile when it gives you something good. Don’t discard cards that help the next player.',
  butifarra:
    'Butifarra: whoever chooses trumps can pass the choice to their partner. In the tricks, nines and Aces are worth a lot: secure them and play with your partner.',
  truc: 'Truc: win two of three tricks. Bet with a good hand, bluff now and then and keep your strongest card for the deciding trick.',
  tomate:
    'Tomate: play only if you expect to take at least one trick; with the Ace or Three of trumps, play. The stock hand for the table risks nothing.',
  julepe:
    'Julepe: play only if you can win at least two tricks. If you enter, count the trumps as they are played and don’t fall short of tricks.',
  rummy500:
    'Rummy 500: lay down melds to score and take from the discard pile when you can use the card straight away. The cards left in your hand count against you.',
  remigio:
    'Remigio: form melds to run out of cards. Draw from the pile only if it helps and discard what brings you least closer to going out.',
  tuteSubastado:
    'Auction Tute: bid according to your Aces, threes and possible declarations. If you win the bidding, choose your longest suit as trumps and declare as soon as you can.',
  cuatrola:
    'Cuatrola: the bidding winner calls a partner with a card. Bid with strength and, in the tricks, look for your secret partner.',
  mentiroso:
    'Cheat: tell the truth when you can and lie carefully. Call “cheat!” when you know, from the cards you have seen, that it can’t be true.',
  ochoLoco:
    'Crazy Eights: play a card of the same suit or rank. Keep your eights for when you have no other play and switch to the suit you hold most of.',
  picas:
    'Spades: bid the tricks you will win with your partner. Spades are always trumps; don’t lead them until they have been broken.',
  blackjack:
    'Blackjack: get close to 21 without going over. Look at the dealer’s face-up card: with 12 to 16 against a 7 or higher, it usually pays to hit.',
  ginRummy:
    'Gin Rummy: form melds and knock when your deadwood is low. Discard high cards that don’t match early.',
  holdem:
    "Texas Hold'em: play few hands, and strong ones. Call only when what you can win is worth what it costs, and fold without fear.",
  culo: 'President: get rid of your cards by playing higher than the table. Keep your twos to cut and lead with your low cards.',
  canasta:
    'Canasta: make canastas of seven cards and take the pile when you can. Be careful not to discard cards that help your opponent.',
  whist:
    'Whist: win tricks with your partner. Lead your long suit, always follow suit and use trumps to ruff the suits you are short in.',
  sevens:
    'Sevens: build the sequences from the sevens. Play the cards that open the suits you hold and hold back those that keep the others blocked.',
  casino:
    'Casino: capture cards that add up to or match yours. Go for spades, Aces and the 10 of diamonds, and build only if you can capture it later.',
  durak:
    'Durak: defend with higher cards of the same suit or with trumps. Attack with your low cards and keep high trumps for the end.',
  euchre:
    'Euchre: you and your partner must win three of five tricks. The Jacks of the trump colour are the highest: count them before ordering up trumps.',
  bigTwo:
    'Big Two: get rid of your cards by playing higher than the table. Lead with your low plays and keep your twos and strong plays.',
  escaleraCuarenta:
    'Escalera a Cuarenta: open as soon as you have 40 points in melds, even if you have to take the discard. Then lay down and add to the table everything you can: whoever goes out scores −10 and the others pay for their cards.',
  cribbage:
    'Cribbage: score 15s, pairs and runs as you play. Keep the cards that combine for your hand and don’t give your opponent fifteens.',
  belote:
    'Belote: win tricks with your partner. The Jack and the nine of trumps are the strongest: don’t waste them.',
  schnapsen:
    'Schnapsen: reach 66 points. Declare King and Queen when you can and close the stock when you are close to winning.',
  skat: 'Skat: the declarer plays alone against two. Bid according to your Jacks and your long suit; Aces and tens are the points.',
  ohHell:
    'Oh Hell: hit your tricks exactly. Count what you surely win and, once you have made your contract, get rid of the cards that win.',
  spiteMalice:
    'Spite and Malice: empty your own pile. Play from it first and use Kings as wild cards so as not to give your opponent an opening.',
  bridge:
    'Bridge: with your partner you contract to take a number of tricks. Count your high-card points to bid and plan how to win the tricks before playing.',
  pesca:
    'Go Fish: ask your opponents for the cards you need to complete books of four. Remember what they have asked for.',
  kingsCorner:
    'Kings in the Corner: build down in alternating colours. Put the Kings in the corners and empty your hand before the others.',
  bezique:
    'Bezique: declare melds when you win tricks. Keep the cards that make bezique, and the Aces and tens for the end.',
  doppelkopf:
    'Doppelkopf: Queens and Jacks are trumps. Work out early who your partner is and take tricks with foxes and tens.',
  tarot:
    'French Tarot: the taker plays alone against the rest. The oudlers (the 1, the 21 and the Excuse) lower the points you need; protect them.',
  sueca:
    'Sueca: win tricks with your partner. Aces and sevens are worth a lot: secure them and don’t give them away.',
  piquet:
    'Piquet: declare your point, sequences and sets, and win tricks. Discard with an eye on the combinations you can make.',
  jass: 'Jass: the Jack and the nine of trumps are the highest. Win tricks with your partner and declare your combinations.',
  klaverjas:
    'Klaverjas: the Jack and the nine of trumps rule. If you choose trumps, your side must take more than half the points.',
  barbu:
    'Barbu: each hand has a contract. In the negative ones avoid the tricks or cards that are penalised; in the trump one, win as many as you can.',
  fiveHundred:
    'Five Hundred: bid a number of tricks with a trump suit. The joker and the Jacks are the strongest cards: count them before bidding.',
  scopa:
    'Scopa: capture cards that add up to your card. Go for scopas, sevens (above all the 7 of coins) and coins.',
  cirulla:
    'Cirulla: besides what adds up to your card, you can take what makes 15 with it. Keep your Aces to sweep a table without Aces, and don’t leave cards on the table that make 15 with something.',
  tressette:
    'Tressette: threes, twos and Aces are the strongest cards. Win tricks with your partner and signal your suits.',
  schafkopf:
    'Schafkopf: Queens and Jacks are trumps. If you play, find your partner with the called Ace and count the points in the tricks.',
  truco:
    'Truco: win two of three tricks. Call envido with a good total in one suit and call truco when you have high cards or want to bluff.',
  preference:
    'Preference: whoever wins the bidding plays alone. Bid according to your sure tricks and defend carefully if you play against.',
  cuarenta:
    'Cuarenta: capture the matching card or the ones that follow in sequence. Go for caídas and limpias, and don’t leave easy cards for your opponent.',
  manilla:
    'Manilla: the 9 is the strongest card and is worth 5. Lead with the manilla of a suit that is not trumps and, when the trick is already your partner’s, load it with points. Against opponents you must beat and trump; if your partner is winning, just follow suit.',
  tuteGanaPierde:
    'Tute Win-Lose: score more than anyone or less than anyone, never in the middle. If you go for the minimum, load your Aces and threes onto other players’ tricks and don’t lead a King; if you have many points, switch and win them with points.',
  cuarentaYTres:
    'Forty-Three: exchange the turn-up as soon as you can, draw trumps if you have many and lead the Aces of the other suits to scrape points. Playing last, take the tricks with points.',
  burroBazas:
    'Burro de Bazas: keep track of what has been played and lead your highest cards in each suit. Lead a suit the others are out of, so they have to draw, and don’t run out of a suit that still has cards out.',
  casitaRobada:
    'Casita Robada: take the cards of the same rank and, if you can, steal the biggest house. Watch the card you leave on top: if an opponent has a matching one, they steal it.',
  pishti:
    'Pishti: take the pile with a matching card or a Jack. If the pile has a single card and you match it, you make pishti.',
  ecarte:
    'Écarté: win three of five tricks. Exchange cards if your hand is weak and keep the King of trumps.',
  sixtySix:
    'Sixty-Six: reach 66 points. Declare King and Queen when you can and close the stock when you are close to winning.',
  tysiacha:
    'Thousand: reach a thousand points. Declare marriages (King and Queen of the same suit) to change trumps and score.',
  sheepshead:
    'Sheepshead: Queens and Jacks are trumps. If you pick up the blind, you play against the rest with your secret partner.',
  rentz:
    'Rentz: each player chooses contracts in turn. In the negative ones avoid what is penalised; in the positive one and dominoes, be first.',
  pokerCinco:
    'Five-Card Draw: exchange the cards that don’t make your hand and notice how many each opponent draws; whoever stands pat usually has something good.',
  polignac:
    'Polignac: don’t take the Jacks, above all the Jack of spades. When void, throw them away; announce the general only with the highest cards of each suit.',
  boston:
    'Boston: propose with about 5 sure tricks (the boston, high trumps, Aces) and support a proposal if you hold 3 or 4. Independence only with 8 almost made: failing it costs the pool and 10 chips to each player.',
  crapette:
    'Crapette: move everything you can to the foundations, play your crapette first and load your opponent’s crapette and waste pile. Clear spaces to make room and turn from the stock only when nothing better is left.',
  cuatroEnRaya:
    'Four in a Row: play in the centre, block your opponent’s three in a row and watch the space you leave above yours. The best move creates two threats at once.',
  domino:
    'Dominoes: get rid of doubles and heavy tiles early, keep a variety of numbers and watch what each player passes on to block your opponents and not your partner.',
  matador:
    'Matador: get rid of heavy tiles early and save the matadors for when you have nothing else; a blank on an end can only be covered with a matador.',
  trenMexicano:
    'Mexican Train: play on your own train whenever you can so you don’t have to open it, get rid of heavy tiles and the doubles you can cover early, and make use of the other players’ open trains.',
  garrafina:
    'Garrafina: play on your arm whenever you can, shed heavy tiles early and keep tiles that follow your arm; if your neighbour passes, their free arm gives you another way out.',
  poquerDados:
    'Poker dice: keep your highest group and roll the rest again. If you are not opening, stand as soon as you beat the best hand on the table; if you open, standing early with a good hand leaves the others fewer rolls.',
  farkle:
    'Farkle: set aside the 1s, the 5s and three of a kind; with many dice left to roll, it sometimes pays to set aside a single 1. With one or two dice, bank if you already have a few hundred, and remember you need 500 in one turn to get on the board.',
  cerdo:
    'Pig: bank when you have about 20 this turn (about 15 with two dice) and take more risks if you are behind. If a rival is close to the target, keep rolling, and in the last round don’t stop until you pass the leader.',
  dudo: 'Dudo: count your dice of the number and your aces, and expect a third of the hidden dice; doubt when the bid goes well beyond that. When you raise, bid on the number you have most of, and watch what the others bid: they usually have some of what they say.',
  generala:
    'Generala: keep the dice of the number that repeats most and don’t cross out the generala or four of a kind too early. If you must cross out, start with the ones.',
  reversi:
    'Reversi: go for the corners, avoid the squares next to an empty corner and, early on, aim for many moves rather than many discs.',
  molino:
    'Nine Men’s Morris: while placing, take the junctions and leave room to move; aim for two mills that share pieces and block the ones your opponent has half made.',
  damas:
    'Draughts: don’t leave loose pieces, remember that capturing is compulsory and, except in Russian draughts, you must take the biggest capture; keep the men on your back row so your opponent can’t crown.',
  backgammon:
    'Backgammon: make points in a row in your home board, don’t leave single checkers within your opponent’s reach, and run when you are ahead in the race. Double with a clear advantage and accept if you still have one chance in four.',
  plakoto:
    'Plakoto: pin your opponent’s checkers near their starting point, don’t leave single checkers within their reach and don’t leave your mother alone on the 24-point while your opponent can get there.',
  fevga:
    'Fevga: get your first checker to your opponent’s starting quarter early, hold points in a row in front of their checkers to slow them down (not six unless one of theirs is ahead of it) and don’t fall behind in the race.',
  ajedrez:
    'Chess: take the centre, develop your minor pieces and castle early. Before moving, check what your opponent threatens and don’t leave pieces undefended.',
  continental:
    'Continental: keep your jokers, only buy out of turn what brings you closer to the contract and, once someone has laid down, get rid of high cards you don’t need.',
  tamalou:
    'Tamalou: get rid of the high cards you know, use 7s and 8s to learn your own and only call when you’re sure your total is the lowest.',
  omaha:
    'Omaha: your hand uses exactly two of your four cards and three from the board. Play cards that work together and don’t trust a pair: winning hands are higher here.',
  pokerChino:
    'Chinese Poker: put your best five-card hand at the bottom, the next in the middle and what is left on top, without fouling: the bottom must beat the middle, and the middle the top.',
  giley:
    'Giley: add up the points of one suit. Bet with two cards of the same suit, keep your best suit when discarding and watch how many cards each rival draws.',
  eleusis:
    'Eleusis: look at what the cards in the line share with the previous one, play cards that rule out rules and guess when only a few are left.',
  bourre:
    'Bourré: win tricks to take the pot. If you don’t have good cards, it’s better not to enter the hand.',
  tresillo:
    'Tresillo: whoever wins the bidding plays alone against two. The three highest cards (espadilla, malilla and basto) decide many tricks.',
  conquian:
    'Conquian: form melds with the cards on the table. Take a card only if you can lay it down, and give the next player nothing.',
  twentyNine:
    'Twenty-Nine: the Jack and the nine are the highest and highest-scoring cards. Bid with your partner in mind and ask for trumps when the trick has points.',
  handAndFoot:
    'Hand and Foot: play your hand to get to your foot as soon as possible, and complete books of 7. To go out, your side needs 2 clean and 2 dirty books.',
  briscolaChiamata:
    'Briscola Chiamata: bid with a long suit and call a card you don’t have. Until the called card appears nobody knows who is with whom: load points only when you know the trick belongs to your side.',
  treintaYUno:
    'Thirty-One: get close to 31 with cards of the same suit. Knock when your hand is good and don’t wait too long.',
  rams: 'Rams: play the hand only if you expect to take at least one trick (an Ace, high trumps); if not, pass or take the widow. Each trick removes a chip, and playing without taking any gives you five.',
};

/** What is added to a game’s tip when a rule variant is active. */
const CONSEJOS_VARIANTE: readonly {
  readonly juego: IdJuego;
  readonly activa: (config: Record<string, unknown>) => boolean;
  readonly frase: string;
}[] = [
  {
    juego: 'domino',
    activa: (c) => c.puntuacion === 'ganaPierde',
    frase:
      'In Gana-pierde it is the other way round: shed light tiles, keep doubles and heavy tiles, and leave numbers you cannot cover so that you pass without playing.',
  },
  {
    juego: 'ochoLoco',
    activa: (c) => c.cartasEspeciales === true,
    frase:
      'With special cards, keep an Ace or a 6 to pass the penalty on, and use the 7 or the Ace when the next player has few cards left.',
  },
];

/**
 * Tip for a game phase, or `null` if there is none. With the configuration, the main play’s tip
 * adds what an active variant changes.
 */
function consejoDe(juego: IdJuego, clave: string, config?: unknown): string | null {
  if (clave !== 'juego') return CONSEJOS_FASE[clave] ?? null;
  const base = CONSEJOS_JUEGO[juego] ?? null;
  if (base === null || typeof config !== 'object' || config === null) return base;
  const extras = CONSEJOS_VARIANTE.filter(
    (v) => v.juego === juego && v.activa(config as Record<string, unknown>),
  ).map((v) => v.frase);
  return [base, ...extras].join(' ');
}

/** A phase’s tip key: the shared phases’, or the main play. */
const claveConsejo = (fase: string) => (fase in CONSEJOS_FASE ? fase : 'juego');

export const ASISTENTE = {
  nombreAccion,
  fraseMotivo,
  fraseComentario,
  fraseLectura,
  consejoDe,
  claveConsejo,
  /** The games with their own tip. */
  juegosConConsejo: Object.keys(CONSEJOS_JUEGO) as IdJuego[],
  opcion: 'Assisted mode',
  opcionDesc: 'Suggests your move, explains why and comments on yours, so you learn to play.',
  activo: 'Assisted',
  activar: 'Turn on assisted mode',
  desactivar: 'Turn off assisted mode',
  pensando: 'Thinking of a suggestion…',
  sugerencia: 'Suggestion',
  verRegla: 'Rule',
  verReglaDe: (mensaje: string) => `See the rule: ${mensaje}`,
  guiaCompleta: 'See the whole guide',
  comentario: 'Your move',
  lecturas: 'The opponents',
  consejo: 'Tip',
  cerrar: 'Close',
};
