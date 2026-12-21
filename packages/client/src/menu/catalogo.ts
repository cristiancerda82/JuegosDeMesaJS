import type { IdCarta } from '@juegos/engine';
import type { IdJuego } from '../sesion/juegos';
import type { IdJuegoTablero } from '../tablero/miniaturas';
import { T } from '../textos';
import { ES } from '../textos/es';

/**
 * Lo que el menú sabe de cada juego (spec menu-juegos; design, decisión 1): su familia, la
 * baraja con la que se juega, la descripción y su muestra (las tres cartas del abanico o la
 * miniatura de su tablero). Al ser un `Record<IdJuego, …>`, un juego nuevo sin clasificar no
 * compila.
 */

export type IdFamilia =
  | 'solitarios'
  | 'bazasPuntos'
  | 'bazasContrato'
  | 'bazasEvitar'
  | 'combinaciones'
  | 'captura'
  | 'descarte'
  | 'envite'
  | 'tablero'
  | 'dados'
  | 'magia';

export type Baraja = 'espanola' | 'francesa';

export interface Familia {
  readonly id: IdFamilia;
  readonly nombre: string;
}

/** Lo que enseña la tarjeta de un juego: tres cartas o, en los de tablero, una miniatura. */
export type Muestra =
  | { readonly tipo: 'cartas'; readonly cartas: readonly [IdCarta, IdCarta, IdCarta] }
  | { readonly tipo: 'tablero'; readonly juego: IdJuegoTablero };

export interface EntradaCatalogo {
  readonly familia: IdFamilia;
  /**
   * Barajas con las que se juega; el Tarot cuenta como francesa. Vacía en los juegos sin
   * baraja, que solo pasan el filtro «Todas» (spec menu-juegos, «Filtro por baraja»).
   */
  readonly barajas: readonly Baraja[];
  readonly desc: string;
  readonly muestra: Muestra;
}

/**
 * Las familias de juegos, en el orden del menú. La familia «Magia» va aparte, después de todas
 * (`FAMILIA_MAGIA`): sus trucos no son juegos (change trucos-magia, design, decisión 6).
 */
export const FAMILIAS: readonly Familia[] = (
  [
    'solitarios',
    'bazasPuntos',
    'bazasContrato',
    'bazasEvitar',
    'combinaciones',
    'captura',
    'descarte',
    'envite',
    'tablero',
    'dados',
  ] as const
).map((id) => ({ id, nombre: T.menu.familias[id] }));

/** La familia de los trucos de magia, la última del menú. */
export const FAMILIA_MAGIA: Familia = { id: 'magia', nombre: T.menu.familias.magia };

const E: readonly Baraja[] = ['espanola'];
const F: readonly Baraja[] = ['francesa'];
/** Juegos con las dos barajas, como el Remigio (francesa con la opción «Diez cartas»). */
const EF: readonly Baraja[] = ['espanola', 'francesa'];

const entrada = (
  familia: IdFamilia,
  barajas: readonly Baraja[],
  desc: string,
  cartas: readonly [IdCarta, IdCarta, IdCarta],
): EntradaCatalogo => ({ familia, barajas, desc, muestra: { tipo: 'cartas', cartas } });

/** Un juego de tablero: sin baraja y con la miniatura de su tablero. */
const entradaTablero = (
  familia: IdFamilia,
  desc: string,
  juego: IdJuegoTablero,
): EntradaCatalogo => ({
  familia,
  barajas: [],
  desc,
  muestra: { tipo: 'tablero', juego },
});

// El orden de las claves es el orden de los juegos dentro de cada familia.
export const CATALOGO: Readonly<Record<IdJuego, EntradaCatalogo>> = {
  // ── Solitarios ──
  klondike: entrada('solitarios', F, T.menu.klondikeDesc, [
    'picas-1',
    'corazones-13',
    'diamantes-12',
  ]),
  freecell: entrada('solitarios', F, T.menu.freecellDesc, [
    'treboles-1',
    'corazones-2',
    'picas-13',
  ]),
  spider: entrada('solitarios', F, T.menu.spiderDesc, ['picas-13', 'picas-12', 'picas-11']),
  belleLucie: entrada('solitarios', F, T.menu.belleLucieDesc, [
    'corazones-1',
    'corazones-2',
    'corazones-3',
  ]),
  scorpion: entrada('solitarios', F, T.menu.scorpionDesc, ['picas-13', 'corazones-2', 'picas-12']),
  cuarentaLadrones: entrada('solitarios', F, T.menu.cuarentaLadronesDesc, [
    'picas-7',
    'picas-6',
    'picas-5',
  ]),
  canfield: entrada('solitarios', F, T.menu.canfieldDesc, ['picas-9', 'corazones-8', 'treboles-7']),
  yukon: entrada('solitarios', F, T.menu.yukonDesc, ['treboles-13', 'corazones-4', 'picas-9']),
  tripeaks: entrada('solitarios', F, T.menu.tripeaksDesc, [
    'corazones-9',
    'picas-10',
    'diamantes-11',
  ]),
  golf: entrada('solitarios', F, T.menu.golfDesc, ['treboles-7', 'corazones-8', 'picas-9']),
  piramide: entrada('solitarios', F, T.menu.piramideDesc, [
    'corazones-6',
    'picas-7',
    'diamantes-13',
  ]),

  // ── Bazas por puntos ──
  brisca: entrada('bazasPuntos', E, T.menu.briscaDesc, ['oros-1', 'copas-3', 'espadas-12']),
  tute: entrada('bazasPuntos', E, T.menu.tuteDesc, ['bastos-12', 'oros-11', 'copas-12']),
  guinote: entrada('bazasPuntos', E, T.menu.guinoteDesc, ['espadas-12', 'espadas-10', 'oros-7']),
  tressette: entrada('bazasPuntos', E, T.menu.tressetteDesc, ['oros-3', 'oros-2', 'oros-1']),
  schnapsen: entrada('bazasPuntos', F, T.menu.schnapsenDesc, [
    'corazones-13',
    'corazones-12',
    'corazones-1',
  ]),
  sixtySix: entrada('bazasPuntos', F, T.menu.sixtySixDesc, ['picas-9', 'picas-13', 'picas-12']),
  belote: entrada('bazasPuntos', F, T.menu.beloteDesc, [
    'corazones-11',
    'corazones-9',
    'corazones-13',
  ]),
  klaverjas: entrada('bazasPuntos', F, T.menu.klaverjasDesc, [
    'picas-11',
    'picas-9',
    'corazones-10',
  ]),
  jass: entrada('bazasPuntos', F, T.menu.jassDesc, ['treboles-11', 'treboles-9', 'treboles-1']),
  sueca: entrada('bazasPuntos', F, T.menu.suecaDesc, ['picas-1', 'picas-7', 'corazones-13']),
  bezique: entrada('bazasPuntos', F, T.menu.beziqueDesc, [
    'picas-12',
    'diamantes-11',
    'corazones-1',
  ]),
  skat: entrada('bazasPuntos', F, T.menu.skatDesc, ['treboles-11', 'picas-11', 'corazones-1']),
  doppelkopf: entrada('bazasPuntos', F, T.menu.doppelkopfDesc, [
    'treboles-12',
    'corazones-10',
    'diamantes-1',
  ]),
  schafkopf: entrada('bazasPuntos', F, T.menu.schafkopfDesc, [
    'treboles-12',
    'picas-12',
    'corazones-1',
  ]),
  sheepshead: entrada('bazasPuntos', F, T.menu.sheepsheadDesc, [
    'treboles-12',
    'diamantes-11',
    'diamantes-1',
  ]),
  tysiacha: entrada('bazasPuntos', F, T.menu.tysiachaDesc, [
    'corazones-12',
    'corazones-13',
    'corazones-1',
  ]),
  piquet: entrada('bazasPuntos', F, T.menu.piquetDesc, [
    'corazones-1',
    'corazones-13',
    'corazones-12',
  ]),
  ecarte: entrada('bazasPuntos', F, T.menu.ecarteDesc, [
    'corazones-13',
    'corazones-12',
    'picas-11',
  ]),
  butifarra: entrada('bazasPuntos', E, T.menu.butifarraDesc, ['oros-9', 'oros-1', 'copas-9']),
  manilla: entrada('bazasPuntos', E, T.menu.manillaDesc, ['copas-9', 'copas-1', 'espadas-9']),
  cuarentaYTres: entrada('bazasPuntos', E, T.menu.cuarentaYTresDesc, [
    'oros-1',
    'oros-3',
    'espadas-7',
  ]),

  // ── Bazas con contrato o subasta ──
  bridge: entrada('bazasContrato', F, T.menu.bridgeDesc, [
    'picas-1',
    'corazones-13',
    'treboles-12',
  ]),
  whist: entrada('bazasContrato', F, T.menu.whistDesc, ['picas-1', 'corazones-13', 'treboles-12']),
  picas: entrada('bazasContrato', F, T.menu.picasDesc, ['picas-1', 'picas-13', 'corazones-1']),
  ohHell: entrada('bazasContrato', F, T.menu.ohHellDesc, [
    'picas-1',
    'corazones-13',
    'diamantes-2',
  ]),
  pocha: entrada('bazasContrato', E, T.menu.pochaDesc, ['copas-1', 'oros-3', 'bastos-12']),
  fiveHundred: entrada('bazasContrato', F, T.menu.fiveHundredDesc, [
    'comodin-1',
    'corazones-11',
    'diamantes-11',
  ]),
  tresillo: entrada('bazasContrato', E, T.menu.tresilloDesc, ['espadas-1', 'oros-7', 'bastos-1']),
  twentyNine: entrada('bazasContrato', F, T.menu.twentyNineDesc, [
    'corazones-11',
    'corazones-9',
    'corazones-1',
  ]),
  briscolaChiamata: entrada('bazasContrato', E, T.menu.briscolaChiamataDesc, [
    'oros-1',
    'oros-3',
    'oros-12',
  ]),
  preference: entrada('bazasContrato', F, T.menu.preferenceDesc, [
    'corazones-1',
    'corazones-13',
    'picas-1',
  ]),
  tuteSubastado: entrada('bazasContrato', E, T.menu.tuteSubastadoDesc, [
    'oros-1',
    'oros-12',
    'oros-11',
  ]),
  cuatrola: entrada('bazasContrato', E, T.menu.cuatrolaDesc, ['espadas-1', 'oros-7', 'bastos-1']),
  julepe: entrada('bazasContrato', E, T.menu.julepeDesc, ['copas-1', 'copas-3', 'oros-12']),
  tomate: entrada('bazasContrato', E, T.menu.tomateDesc, ['oros-1', 'copas-3', 'bastos-12']),
  euchre: entrada('bazasContrato', F, T.menu.euchreDesc, [
    'corazones-11',
    'diamantes-11',
    'corazones-1',
  ]),
  boston: entrada('bazasContrato', F, T.menu.bostonDesc, ['diamantes-11', 'picas-1', 'picas-13']),
  bourre: entrada('bazasContrato', F, T.menu.bourreDesc, [
    'diamantes-1',
    'diamantes-13',
    'picas-1',
  ]),
  tarot: entrada('bazasContrato', F, T.menu.tarotDesc, ['triunfo-21', 'excusa', 'picas-14']),

  // ── Bazas para evitar ──
  corazones: entrada('bazasEvitar', F, T.menu.corazonesDesc, [
    'corazones-1',
    'picas-12',
    'treboles-2',
  ]),
  barbu: entrada('bazasEvitar', F, T.menu.barbuDesc, ['corazones-13', 'picas-12', 'treboles-11']),
  rentz: entrada('bazasEvitar', F, T.menu.rentzDesc, ['corazones-13', 'picas-12', 'treboles-11']),
  polignac: entrada('bazasEvitar', F, T.menu.polignacDesc, [
    'picas-11',
    'corazones-11',
    'diamantes-1',
  ]),
  tuteGanaPierde: entrada('bazasEvitar', E, T.menu.tuteGanaPierdeDesc, [
    'espadas-12',
    'espadas-11',
    'oros-1',
  ]),

  // ── Combinaciones ──
  chinchon: entrada('combinaciones', E, T.menu.chinchonDesc, ['copas-5', 'copas-6', 'comodin-1']),
  remigio: entrada('combinaciones', EF, T.menu.remigioDesc, ['copas-5', 'copas-6', 'comodin-1']),
  ginRummy: entrada('combinaciones', F, T.menu.ginRummyDesc, ['picas-5', 'picas-6', 'picas-7']),
  rummy500: entrada('combinaciones', F, T.menu.rummy500Desc, [
    'diamantes-4',
    'diamantes-5',
    'diamantes-6',
  ]),
  canasta: entrada('combinaciones', F, T.menu.canastaDesc, ['comodin-1', 'corazones-3', 'picas-1']),
  handAndFoot: entrada('combinaciones', F, T.menu.handAndFootDesc, [
    'picas-13',
    'corazones-13',
    'comodin-2',
  ]),
  conquian: entrada('combinaciones', E, T.menu.conquianDesc, ['copas-6', 'copas-7', 'copas-10']),
  pinacle: entrada('combinaciones', F, T.menu.pinacleDesc, [
    'corazones-13',
    'corazones-12',
    'comodin-1',
  ]),
  cribbage: entrada('combinaciones', F, T.menu.cribbageDesc, [
    'treboles-5',
    'corazones-5',
    'picas-11',
  ]),
  escaleraCuarenta: entrada('combinaciones', F, T.menu.escaleraCuarentaDesc, [
    'picas-12',
    'picas-13',
    'picas-1',
  ]),
  continental: entrada('combinaciones', F, T.menu.continentalDesc, [
    'corazones-7',
    'picas-7',
    'comodin-1',
  ]),

  // ── Captura ──
  escoba: entrada('captura', E, T.menu.escobaDesc, ['oros-7', 'copas-11', 'espadas-6']),
  scopa: entrada('captura', E, T.menu.scopaDesc, ['oros-7', 'copas-7', 'bastos-1']),
  cirulla: entrada('captura', E, T.menu.cirullaDesc, ['copas-7', 'oros-1', 'oros-12']),
  casino: entrada('captura', F, T.menu.casinoDesc, ['diamantes-10', 'picas-2', 'corazones-1']),
  cuarenta: entrada('captura', F, T.menu.cuarentaDesc, ['corazones-5', 'picas-5', 'diamantes-6']),
  pishti: entrada('captura', F, T.menu.pishtiDesc, ['treboles-11', 'diamantes-10', 'treboles-2']),
  casitaRobada: entrada('captura', E, T.menu.casitaRobadaDesc, ['oros-12', 'copas-12', 'bastos-5']),
  pesca: entrada('captura', F, T.menu.pescaDesc, ['corazones-7', 'picas-7', 'treboles-7']),

  // ── Descarte ──
  ochoLoco: entrada('descarte', F, T.menu.ochoLocoDesc, ['picas-8', 'corazones-8', 'corazones-4']),
  culo: entrada('descarte', E, T.menu.culoDesc, ['oros-2', 'copas-1', 'espadas-3']),
  bigTwo: entrada('descarte', F, T.menu.bigTwoDesc, ['picas-2', 'corazones-2', 'diamantes-3']),
  durak: entrada('descarte', F, T.menu.durakDesc, ['picas-6', 'picas-1', 'corazones-13']),
  cinquillo: entrada('descarte', E, T.menu.cinquilloDesc, ['oros-5', 'oros-6', 'copas-5']),
  cuatroSeises: entrada('descarte', E, T.menu.cuatroSeisesDesc, ['oros-6', 'copas-6', 'espadas-6']),
  sevens: entrada('descarte', F, T.menu.sevensDesc, ['diamantes-7', 'diamantes-8', 'diamantes-6']),
  mentiroso: entrada('descarte', F, T.menu.mentirosoDesc, [
    'picas-13',
    'corazones-13',
    'treboles-5',
  ]),
  burro: entrada('descarte', E, T.menu.burroDesc, ['oros-12', 'copas-12', 'espadas-12']),
  burroBazas: entrada('descarte', E, T.menu.burroBazasDesc, ['bastos-12', 'bastos-9', 'bastos-1']),
  kingsCorner: entrada('descarte', F, T.menu.kingsCornerDesc, [
    'picas-13',
    'corazones-12',
    'treboles-11',
  ]),
  spiteMalice: entrada('descarte', F, T.menu.spiteMaliceDesc, [
    'picas-1',
    'corazones-2',
    'treboles-13',
  ]),
  crapette: entrada('descarte', F, T.menu.crapetteDesc, ['corazones-1', 'corazones-2', 'picas-13']),
  tamalou: entrada('descarte', F, T.menu.tamalouDesc, ['picas-7', 'corazones-1', 'treboles-12']),
  eleusis: entrada('descarte', F, T.menu.eleusisDesc, ['picas-4', 'corazones-7', 'treboles-9']),

  // ── Envite y apuestas ──
  mus: entrada('envite', E, T.menu.musDesc, ['oros-12', 'copas-3', 'espadas-1']),
  truco: entrada('envite', E, T.menu.trucoDesc, ['espadas-1', 'espadas-7', 'oros-7']),
  truc: entrada('envite', E, T.menu.trucDesc, ['espadas-1', 'bastos-1', 'oros-7']),
  holdem: entrada('envite', F, T.menu.holdemDesc, ['picas-1', 'corazones-1', 'diamantes-13']),
  pokerCinco: entrada('envite', F, T.menu.pokerCincoDesc, [
    'corazones-12',
    'picas-12',
    'treboles-12',
  ]),
  blackjack: entrada('envite', F, T.menu.blackjackDesc, ['picas-1', 'corazones-13', 'treboles-10']),
  sieteYMedia: entrada('envite', E, T.menu.sieteYMediaDesc, ['oros-7', 'bastos-12', 'copas-1']),
  treintaYUno: entrada('envite', F, T.menu.treintaYUnoDesc, [
    'treboles-1',
    'treboles-13',
    'treboles-10',
  ]),
  rams: entrada('envite', F, T.menu.ramsDesc, ['picas-1', 'picas-13', 'corazones-7']),
  giley: entrada('envite', E, T.menu.gileyDesc, ['oros-1', 'oros-12', 'oros-3']),
  pokerChino: entrada('envite', F, T.menu.pokerChinoDesc, ['picas-1', 'picas-13', 'picas-12']),
  omaha: entrada('envite', F, T.menu.omahaDesc, ['corazones-1', 'diamantes-1', 'corazones-13']),

  // ── Tablero ──
  cuatroEnRaya: entradaTablero('tablero', T.menu.cuatroEnRayaDesc, 'cuatroEnRaya'),
  domino: entradaTablero('tablero', T.menu.dominoDesc, 'domino'),
  matador: entradaTablero('tablero', T.menu.matadorDesc, 'matador'),
  trenMexicano: entradaTablero('tablero', T.menu.trenMexicanoDesc, 'trenMexicano'),
  garrafina: entradaTablero('tablero', T.menu.garrafinaDesc, 'garrafina'),
  reversi: entradaTablero('tablero', T.menu.reversiDesc, 'reversi'),
  molino: entradaTablero('tablero', T.menu.molinoDesc, 'molino'),
  damas: entradaTablero('tablero', T.menu.damasDesc, 'damas'),
  backgammon: entradaTablero('tablero', T.menu.backgammonDesc, 'backgammon'),
  plakoto: entradaTablero('tablero', T.menu.plakotoDesc, 'plakoto'),
  fevga: entradaTablero('tablero', T.menu.fevgaDesc, 'fevga'),
  ajedrez: entradaTablero('tablero', T.menu.ajedrezDesc, 'ajedrez'),

  // ── Dados ──
  generala: entradaTablero('dados', T.menu.generalaDesc, 'generala'),
  poquerDados: entradaTablero('dados', T.menu.poquerDadosDesc, 'poquerDados'),
  dudo: entradaTablero('dados', T.menu.dudoDesc, 'dudo'),
  farkle: entradaTablero('dados', T.menu.farkleDesc, 'farkle'),
  cerdo: entradaTablero('dados', T.menu.cerdoDesc, 'cerdo'),
};

/** Juegos de una familia, en el orden del catálogo. */
export function juegosDeFamilia(familia: IdFamilia): IdJuego[] {
  return (Object.keys(CATALOGO) as IdJuego[]).filter((id) => CATALOGO[id].familia === familia);
}

/** Todos los juegos en el orden del menú: por familias y, dentro, en el orden del catálogo. */
export function juegosEnOrden(): IdJuego[] {
  return FAMILIAS.flatMap((f) => juegosDeFamilia(f.id));
}

/** Los valores del filtro del menú: una baraja, todas, o los juegos sin baraja (`'otros'`). */
export type FiltroBaraja = Baraja | 'todas' | 'otros';

/**
 * ¿Pasa `id` el filtro? `'todas'` deja pasar cualquier juego; `'otros'`, solo los que no usan
 * baraja (change filtro-otros, design, decisión 1); una baraja, los que se juegan con ella.
 */
export function pasaFiltro(id: IdJuego, filtro: FiltroBaraja): boolean {
  const barajas = CATALOGO[id].barajas;
  if (filtro === 'todas') return true;
  if (filtro === 'otros') return barajas.length === 0;
  return barajas.includes(filtro);
}

/** Texto sin mayúsculas ni tildes, para buscar «guinote» y encontrar «Guiñote». */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

/** Otros nombres con los que se busca un juego: sus variantes conocidas por otro nombre. */
const OTROS_NOMBRES: Partial<Record<IdJuego, readonly string[]>> = {
  tuteGanaPierde: ['Tute cabrón'],
  tute: ['Tute arrastrado', 'Tute habanero'],
  guinote: ['Guiñote arrastrado'],
  mus: ['Mus individual'],
  brisca: ['Brisca al revés', 'Brisca a ciegas'],
  domino: [
    'Dominó cubano',
    'Capicúa',
    'Siempre cinco',
    'Muggins',
    'Treses y cincos',
    'Bergen',
    'Gana-pierde',
    'Dominó a perder',
  ],
  matador: ['Todo sietes', 'All Sevens'],
  trenMexicano: ['Mexican Train', 'Trem mexicano', 'Doble 12'],
  garrafina: ['Dominó en cruz', 'Cross dominoes', 'Dominó em cruz'],
  poquerDados: ['Dados de póquer', 'Poker dice', 'Dados de pôquer'],
  generala: ['Yacht'],
  damas: ['Brasileñas', 'Brazilian', 'Brasileiras', 'Rusas', 'Russian', 'Russas', 'Shashki'],
  backgammon: ['Nackgammon'],
  plakoto: ['Tavli', 'Πλακωτό'],
  fevga: ['Tavli', 'Φεύγα'],
  ajedrez: ['960', 'Aleatorio', 'Random', 'Aleatório'],
  dudo: ['Dados mentirosos', "Liar's dice", 'Dado mentiroso'],
  farkle: ['Diez mil', 'Zilch', 'Dez mil', '10.000'],
  cerdo: ['Pig', 'Chancho', 'Porco'],
};

/**
 * ¿Encuentra la búsqueda (ya normalizada) el juego de nombre `nombre`? Vale su nombre en el idioma
 * activo y también el español (spec menu-juegos, «Buscador de juegos»): «corazones» encuentra Hearts.
 * Con el `id`, también sus otros nombres: «cabrón» encuentra el Tute gana-pierde.
 */
export function coincideBusqueda(nombre: string, busqueda: string, id?: IdJuego): boolean {
  if (normalizar(nombre).includes(busqueda)) return true;
  if (id && OTROS_NOMBRES[id]?.some((otro) => normalizar(otro).includes(busqueda))) return true;
  const clave = Object.entries(T.menu).find(([, valor]) => valor === nombre)?.[0];
  const espanol: unknown =
    clave === undefined ? undefined : (ES.menu as Record<string, unknown>)[clave];
  return typeof espanol === 'string' && normalizar(espanol).includes(busqueda);
}
