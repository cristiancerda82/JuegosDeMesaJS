import type { AccionBlackjack, VistaBlackjack } from '../juegos/blackjack';
import type { AccionOchoLoco, VistaOchoLoco } from '../juegos/ocho-loco';
import type { Asiento } from '../motor/contrato';
import { aleatorio, type Agente } from './agente';
import { iaBriscaBasica } from './brisca-basica';
import { iaBurroBasica } from './burro-basica';
import { iaButifarraBasica } from './butifarra-basica';
import { iaChinchonBasica } from './chinchon-basica';
import { iaCinquilloBasica } from './cinquillo-basica';
import { iaCorazonesBasica } from './corazones-basica';
import { iaEscobaBasica } from './escoba-basica';
import { iaGuinoteJuegoBasica, SIMULABLE_JUEGO_GUINOTE } from './guinote-juego';
import { iaMusBasica } from './mus-basica';
import { conErrores, porSimulacion, type NivelIA, type Simulable } from './niveles';
import { iaPinacleBasica } from './pinacle-basica';
import { iaPochaBasica } from './pocha-basica';
import { SIMULABLE_BRISCA } from './reconstruir/brisca';
import type { AccionBrisca, VistaBrisca } from '../juegos/brisca';
import { SIMULABLE_BUTIFARRA } from './reconstruir/butifarra';
import { SIMULABLE_CHINCHON } from './reconstruir/chinchon';
import { SIMULABLE_CINQUILLO } from './reconstruir/cinquillo';
import { SIMULABLE_CORAZONES } from './reconstruir/corazones';
import { SIMULABLE_ESCOBA } from './reconstruir/escoba';
import { SIMULABLE_PINACLE } from './reconstruir/pinacle';
import { SIMULABLE_POCHA } from './reconstruir/pocha';
import { SIMULABLE_SIETE_Y_MEDIA } from './reconstruir/siete-y-media';
import { SIMULABLE_JULEPE } from './reconstruir/julepe';
import { SIMULABLE_TOMATE } from './reconstruir/tomate';
import { SIMULABLE_REMIGIO } from './reconstruir/remigio';
import { SIMULABLE_TUTE_SUBASTADO } from './reconstruir/tute-subastado';
import { SIMULABLE_CUATROLA } from './reconstruir/cuatrola';
import { SIMULABLE_OCHO_LOCO } from './reconstruir/ocho-loco';
import { SIMULABLE_PICAS } from './reconstruir/picas';
import { SIMULABLE_BLACKJACK } from './reconstruir/blackjack';
import { SIMULABLE_GIN_RUMMY } from './reconstruir/gin-rummy';
import { SIMULABLE_RUMMY_500 } from './reconstruir/rummy-500';
import { SIMULABLE_CULO } from './reconstruir/culo';
import { SIMULABLE_CANASTA } from './reconstruir/canasta';
import { SIMULABLE_WHIST } from './reconstruir/whist';
import { SIMULABLE_SEVENS } from './reconstruir/sevens';
import { SIMULABLE_CASINO } from './reconstruir/casino';
import { SIMULABLE_DURAK } from './reconstruir/durak';
import { SIMULABLE_EUCHRE } from './reconstruir/euchre';
import { SIMULABLE_BIG_TWO } from './reconstruir/big-two';
import { SIMULABLE_CRIBBAGE } from './reconstruir/cribbage';
import { SIMULABLE_BELOTE } from './reconstruir/belote';
import { SIMULABLE_SCHNAPSEN } from './reconstruir/schnapsen';
import { SIMULABLE_SKAT } from './reconstruir/skat';
import { SIMULABLE_OH_HELL } from './reconstruir/oh-hell';
import { SIMULABLE_SPITE_MALICE } from './reconstruir/spite-malice';
import { SIMULABLE_BRIDGE } from './reconstruir/bridge';
import { SIMULABLE_PESCA } from './reconstruir/pesca';
import { SIMULABLE_KINGS_CORNER } from './reconstruir/kings-corner';
import { SIMULABLE_BEZIQUE } from './reconstruir/bezique';
import { SIMULABLE_DOPPELKOPF } from './reconstruir/doppelkopf';
import { SIMULABLE_TAROT } from './reconstruir/tarot';
import { SIMULABLE_SUECA } from './reconstruir/sueca';
import { SIMULABLE_PIQUET } from './reconstruir/piquet';
import { SIMULABLE_JASS } from './reconstruir/jass';
import { SIMULABLE_KLAVERJAS } from './reconstruir/klaverjas';
import { SIMULABLE_BARBU } from './reconstruir/barbu';
import { SIMULABLE_FIVE_HUNDRED } from './reconstruir/five-hundred';
import { SIMULABLE_SCOPA } from './reconstruir/scopa';
import { SIMULABLE_TRESSETTE } from './reconstruir/tressette';
import { SIMULABLE_SCHAFKOPF } from './reconstruir/schafkopf';
import { SIMULABLE_TRUCO } from './reconstruir/truco';
import { SIMULABLE_PREFERENCE } from './reconstruir/preference';
import { SIMULABLE_CUARENTA } from './reconstruir/cuarenta';
import { SIMULABLE_PISHTI } from './reconstruir/pishti';
import { SIMULABLE_ECARTE } from './reconstruir/ecarte';
import { SIMULABLE_TYSIACHA } from './reconstruir/tysiacha';
import { SIMULABLE_SHEEPSHEAD } from './reconstruir/sheepshead';
import { SIMULABLE_RENTZ } from './reconstruir/rentz';
import { SIMULABLE_BOURRE } from './reconstruir/bourre';
import { SIMULABLE_TRESILLO } from './reconstruir/tresillo';
import { SIMULABLE_CONQUIAN } from './reconstruir/conquian';
import { SIMULABLE_TREINTA } from './reconstruir/treinta-y-uno';
import { SIMULABLE_TWENTY_NINE } from './reconstruir/twenty-nine';
import { SIMULABLE_BRISCOLA_CHIAMATA } from './reconstruir/briscola-chiamata';
import { SIMULABLE_HAND_AND_FOOT } from './reconstruir/hand-and-foot';
import { SIMULABLE_POLIGNAC } from './reconstruir/polignac';
import { SIMULABLE_CASITA_ROBADA } from './reconstruir/casita-robada';
import { SIMULABLE_BURRO_BAZAS } from './reconstruir/burro-bazas';
import { SIMULABLE_MANILLA } from './reconstruir/manilla';
import { SIMULABLE_TUTE_GANA_PIERDE } from './reconstruir/tute-gana-pierde';
import { SIMULABLE_CUARENTA_Y_TRES } from './reconstruir/cuarenta-y-tres';
import { SIMULABLE_CUATRO_SEISES } from './reconstruir/cuatro-seises';
import { SIMULABLE_CIRULLA } from './reconstruir/cirulla';
import { SIMULABLE_RAMS } from './reconstruir/rams';
import { SIMULABLE_ESCALERA_CUARENTA } from './reconstruir/escalera-cuarenta';
import { SIMULABLE_CONTINENTAL } from './reconstruir/continental';
import { SIMULABLE_TAMALOU } from './reconstruir/tamalou';
import { SIMULABLE_BOSTON } from './reconstruir/boston';
import { SIMULABLE_CRAPETTE } from './reconstruir/crapette';
import { SIMULABLE_DOMINO } from './reconstruir/domino';
import { SIMULABLE_MATADOR } from './reconstruir/matador';
import { SIMULABLE_TREN_MEXICANO } from './reconstruir/tren-mexicano';
import { SIMULABLE_GARRAFINA } from './reconstruir/garrafina';
import { SIMULABLE_POQUER_DADOS } from './reconstruir/poquer-dados';
import { SIMULABLE_GENERALA } from './reconstruir/generala';
import { SIMULABLE_TRUC } from './reconstruir/truc';
import { SIMULABLE_TUTE } from './reconstruir/tute';
import { iaSieteYMediaBasica } from './siete-y-media-basica';
import { iaJulepeBasica } from './julepe-basica';
import { iaTomateBasica } from './tomate-basica';
import { iaPokerChinoBasica, iaPokerChinoDificil, iaPokerChinoFacil } from './poker-chino-basica';
import { iaRemigioBasica } from './remigio-basica';
import { iaTuteSubastadoBasica } from './tute-subastado-basica';
import { iaCuatrolaBasica } from './cuatrola-basica';
import { iaMentirosoBasica, iaMentirosoExperta } from './mentiroso-basica';
import { iaOchoLocoBasica, iaOchoLocoExperta } from './ocho-loco-basica';
import { iaPicasBasica } from './picas-basica';
import { iaBlackjackBasica, iaBlackjackExperta } from './blackjack-basica';
import { iaGinRummyBasica } from './gin-rummy-basica';
import { iaRummy500Basica } from './rummy-500-basica';
import { iaCuloBasica } from './culo-basica';
import { iaCanastaBasica } from './canasta-basica';
import { iaWhistBasica } from './whist-basica';
import { iaSevensBasica } from './sevens-basica';
import { iaCasinoBasica } from './casino-basica';
import { iaDurakBasica } from './durak-basica';
import { iaEuchreBasica } from './euchre-basica';
import { iaBigTwoBasica } from './big-two-basica';
import { iaCribbageBasica } from './cribbage-basica';
import { iaBeloteBasica } from './belote-basica';
import { iaSchnapsenBasica } from './schnapsen-basica';
import { iaSkatBasica } from './skat-basica';
import { iaOhHellBasica } from './oh-hell-basica';
import { iaSpiteMaliceBasica } from './spite-malice-basica';
import { iaBridgeBasica } from './bridge-basica';
import { iaPescaBasica } from './pesca-basica';
import { iaKingsCornerBasica } from './kings-corner-basica';
import { iaBeziqueBasica } from './bezique-basica';
import { iaDoppelkopfBasica } from './doppelkopf-basica';
import { iaTarotBasica } from './tarot-basica';
import { iaSuecaBasica } from './sueca-basica';
import { iaPiquetBasica } from './piquet-basica';
import { iaJassBasica } from './jass-basica';
import { iaKlaverjasBasica } from './klaverjas-basica';
import { iaBarbuBasica } from './barbu-basica';
import { iaFiveHundredBasica } from './five-hundred-basica';
import { iaScopaBasica } from './scopa-basica';
import { iaTressetteBasica } from './tressette-basica';
import { iaSchafkopfBasica } from './schafkopf-basica';
import { iaTrucoBasica } from './truco-basica';
import { iaPreferenceBasica } from './preference-basica';
import { iaCuarentaBasica } from './cuarenta-basica';
import { iaPishtiBasica } from './pishti-basica';
import { iaEcarteBasica } from './ecarte-basica';
import { iaTysiachaBasica } from './tysiacha-basica';
import { iaSheepsheadBasica } from './sheepshead-basica';
import { iaRentzBasica } from './rentz-basica';
import { iaBourreBasica } from './bourre-basica';
import { iaTresilloBasica } from './tresillo-basica';
import { iaConquianBasica } from './conquian-basica';
import { iaTreintaYUnoBasica } from './treinta-y-uno-basica';
import { iaTwentyNineBasica } from './twenty-nine-basica';
import { iaBriscolaChiamataBasica } from './briscola-chiamata-basica';
import { iaHandAndFootBasica } from './hand-and-foot-basica';
import { iaPolignacBasica } from './polignac-basica';
import { iaCasitaRobadaBasica } from './casita-robada-basica';
import { iaBurroBazasBasica } from './burro-bazas-basica';
import { iaManillaBasica } from './manilla-basica';
import { iaTuteGanaPierdeBasica } from './tute-gana-pierde-basica';
import { iaCuarentaYTresBasica } from './cuarenta-y-tres-basica';
import { iaCuatroSeisesBasica } from './cuatro-seises-basica';
import { iaCirullaBasica } from './cirulla-basica';
import { iaRamsBasica } from './rams-basica';
import { iaEscaleraCuarentaBasica } from './escalera-cuarenta-basica';
import { iaContinentalBasica } from './continental-basica';
import { iaTamalouBasica } from './tamalou-basica';
import { iaEleusisBasica, iaEleusisDificil } from './eleusis-basica';
import { iaGileyBasica, iaGileyExperta } from './giley-basica';
import { iaBostonBasica } from './boston-basica';
import { iaCrapetteBasica } from './crapette-basica';
import { iaCuatroEnRayaBasica, iaCuatroEnRayaDificil } from './cuatro-en-raya-basica';
import { iaDominoBasica } from './domino-basica';
import { iaMatadorBasica } from './matador-basica';
import { iaTrenMexicanoBasica } from './tren-mexicano-basica';
import { iaGarrafinaBasica } from './garrafina-basica';
import { iaPoquerDadosBasica } from './poquer-dados-basica';
import { iaDudoBasica, iaDudoExperta } from './dudo-basica';
import { iaFarkleBasica } from './farkle-basica';
import { SIMULABLE_FARKLE } from './reconstruir/farkle';
import { iaCerdoBasica } from './cerdo-basica';
import { iaCerdoDificil } from './cerdo-dificil';
import { iaGeneralaBasica } from './generala-basica';
import { iaReversiBasica, iaReversiDificil } from './reversi-basica';
import { iaMolinoBasica, iaMolinoDificil } from './molino-basica';
import { iaDamasBasica, iaDamasDificil } from './damas-basica';
import { iaBackgammonBasica, iaBackgammonDificil } from './backgammon-basica';
import { iaPlakotoBasica, iaPlakotoDificil } from './plakoto-basica';
import { iaFevgaBasica, iaFevgaDificil } from './fevga-basica';
import { iaAjedrezBasica, iaAjedrezDificil } from './ajedrez-basica';
import { iaPokerCincoBasica, iaPokerCincoExperta } from './poker-cinco-basica';
import { iaHoldemBasica, iaHoldemExperta } from './holdem-basica';
import { iaOmahaBasica, iaOmahaExperta } from './omaha-basica';
import { iaTrucBasica } from './truc-basica';
import { iaTuteBasica } from './tute-basica';

/**
 * Las IAs de un juego por nivel y, si el juego simula, lo que necesita para hacerlo: el modo
 * asistido lo usa para explicar las jugadas (`ia/asistente`).
 */
export type IasPorNivel<V, A> = Readonly<Record<NivelIA, Agente<V, A>>> & {
  readonly simulable?: Simulable<unknown, unknown, A, V>;
};

/** Parte de las decisiones en las que la IA fácil elige al azar. */
export const ERRORES_FACIL = 0.3;

/** Los tres niveles de un juego con simulación: fácil con errores, la básica y la simulación. */
function niveles<C, E, A, V extends { readonly asiento: Asiento | null }>(
  normal: Agente<V, A>,
  simulable: Simulable<C, E, A, V>,
): IasPorNivel<V, A> {
  return {
    facil: conErrores(normal, ERRORES_FACIL),
    normal,
    dificil: porSimulacion(normal, simulable),
    simulable: simulable as unknown as Simulable<unknown, unknown, A, V>,
  };
}

/** A ciegas no hay nada que simular: la Brisca difícil echa al azar, como las demás. */
function briscaAlAzarACiegas(
  agente: Agente<VistaBrisca, AccionBrisca>,
): Agente<VistaBrisca, AccionBrisca> {
  return {
    id: agente.id,
    decidir: (vista, acciones, azar) =>
      vista.config.ciegas === true
        ? aleatorio<VistaBrisca, AccionBrisca>().decidir(vista, acciones, azar)
        : agente.decidir(vista, acciones, azar),
  };
}

const NIVELES_BRISCA = niveles(iaBriscaBasica, SIMULABLE_BRISCA);

/** Las IAs de cada juego por nivel (spec niveles-ia). */
export const IAS = {
  brisca: { ...NIVELES_BRISCA, dificil: briscaAlAzarACiegas(NIVELES_BRISCA.dificil) },
  tute: niveles(iaTuteBasica, SIMULABLE_TUTE),
  // El clásico o el arrastrado, según la modalidad de la vista.
  guinote: niveles(iaGuinoteJuegoBasica, SIMULABLE_JUEGO_GUINOTE),
  escoba: niveles(iaEscobaBasica, SIMULABLE_ESCOBA),
  chinchon: niveles(iaChinchonBasica, SIMULABLE_CHINCHON),
  sieteYMedia: niveles(iaSieteYMediaBasica, SIMULABLE_SIETE_Y_MEDIA),
  cinquillo: niveles(iaCinquilloBasica, SIMULABLE_CINQUILLO),
  pocha: niveles(iaPochaBasica, SIMULABLE_POCHA),
  // En el Mus la simulación no gana a la normal: no ve que el rival envida o acepta justo cuando
  // lleva buena mano. Hasta tener una IA experta, el difícil juega como la normal.
  mus: { facil: conErrores(iaMusBasica, ERRORES_FACIL), normal: iaMusBasica, dificil: iaMusBasica },
  corazones: niveles(iaCorazonesBasica, SIMULABLE_CORAZONES),
  // En el Burro decide la reacción, que pone el cliente: el difícil pasa como el normal, y el
  // fácil se equivoca solo al pasar, en la mitad de los pases.
  burro: {
    facil: conErrores(iaBurroBasica, 0.5, (a) => a.tipo === 'pasar'),
    normal: iaBurroBasica,
    dificil: iaBurroBasica,
  },
  pinacle: niveles(iaPinacleBasica, SIMULABLE_PINACLE),
  butifarra: niveles(iaButifarraBasica, SIMULABLE_BUTIFARRA),
  // Las apuestas del Truc las decide la base también en el difícil: solo simula las cartas.
  truc: niveles(iaTrucBasica, SIMULABLE_TRUC),
  julepe: niveles(iaJulepeBasica, SIMULABLE_JULEPE),
  remigio: niveles(iaRemigioBasica, SIMULABLE_REMIGIO),
  tuteSubastado: niveles(iaTuteSubastadoBasica, SIMULABLE_TUTE_SUBASTADO),
  cuatrola: niveles(iaCuatrolaBasica, SIMULABLE_CUATROLA),
  // En el Mentiroso la simulación no ve los faroles: el difícil gana por memoria de cartas.
  mentiroso: {
    facil: conErrores(iaMentirosoBasica, ERRORES_FACIL),
    normal: iaMentirosoBasica,
    dificil: iaMentirosoExperta,
  },
  // En el Ocho loco lo que más pesa es guardar los ochos: la normal no los guarda, y el difícil
  // simula sobre la experta, que sí.
  ochoLoco: {
    facil: conErrores(iaOchoLocoBasica, ERRORES_FACIL),
    normal: iaOchoLocoBasica,
    dificil: porSimulacion(iaOchoLocoExperta, SIMULABLE_OCHO_LOCO),
    simulable: SIMULABLE_OCHO_LOCO as unknown as Simulable<
      unknown,
      unknown,
      AccionOchoLoco,
      VistaOchoLoco
    >,
  },
  // La apuesta de Picas la decide la base también en el difícil: solo simula las cartas.
  picas: niveles(iaPicasBasica, SIMULABLE_PICAS),
  // En el Blackjack la normal juega como la banca; el difícil simula sobre la estrategia básica.
  blackjack: {
    facil: conErrores(iaBlackjackBasica, ERRORES_FACIL),
    normal: iaBlackjackBasica,
    dificil: porSimulacion(iaBlackjackExperta, SIMULABLE_BLACKJACK),
    simulable: SIMULABLE_BLACKJACK as unknown as Simulable<
      unknown,
      unknown,
      AccionBlackjack,
      VistaBlackjack
    >,
  },
  // Como en el Remigio, el difícil simula el robo y el descarte; cierra como la normal.
  ginRummy: niveles(iaGinRummyBasica, SIMULABLE_GIN_RUMMY),
  // Como en el Remigio: el difícil simula el robo y el descarte; baja y añade como la normal.
  rummy500: niveles(iaRummy500Basica, SIMULABLE_RUMMY_500),
  // En el Hold'em no se simulan partidas: el difícil estima su probabilidad de ganar.
  holdem: {
    facil: conErrores(iaHoldemBasica, ERRORES_FACIL),
    normal: iaHoldemBasica,
    dificil: iaHoldemExperta,
  },
  // El difícil simula qué juega; lo que devuelve en el intercambio, como la normal.
  culo: niveles(iaCuloBasica, SIMULABLE_CULO),
  // Como en el Pinacle: el difícil simula robar o llevarse el pozo y el descarte.
  canasta: niveles(iaCanastaBasica, SIMULABLE_CANASTA),
  whist: niveles(iaWhistBasica, SIMULABLE_WHIST),
  sevens: niveles(iaSevensBasica, SIMULABLE_SEVENS),
  casino: niveles(iaCasinoBasica, SIMULABLE_CASINO),
  durak: niveles(iaDurakBasica, SIMULABLE_DURAK),
  euchre: niveles(iaEuchreBasica, SIMULABLE_EUCHRE),
  bigTwo: niveles(iaBigTwoBasica, SIMULABLE_BIG_TWO),
  cribbage: niveles(iaCribbageBasica, SIMULABLE_CRIBBAGE),
  belote: niveles(iaBeloteBasica, SIMULABLE_BELOTE),
  schnapsen: niveles(iaSchnapsenBasica, SIMULABLE_SCHNAPSEN),
  skat: niveles(iaSkatBasica, SIMULABLE_SKAT),
  ohHell: niveles(iaOhHellBasica, SIMULABLE_OH_HELL),
  spiteMalice: niveles(iaSpiteMaliceBasica, SIMULABLE_SPITE_MALICE),
  bridge: niveles(iaBridgeBasica, SIMULABLE_BRIDGE),
  pesca: niveles(iaPescaBasica, SIMULABLE_PESCA),
  kingsCorner: niveles(iaKingsCornerBasica, SIMULABLE_KINGS_CORNER),
  bezique: niveles(iaBeziqueBasica, SIMULABLE_BEZIQUE),
  doppelkopf: niveles(iaDoppelkopfBasica, SIMULABLE_DOPPELKOPF),
  tarot: niveles(iaTarotBasica, SIMULABLE_TAROT),
  sueca: niveles(iaSuecaBasica, SIMULABLE_SUECA),
  piquet: niveles(iaPiquetBasica, SIMULABLE_PIQUET),
  jass: niveles(iaJassBasica, SIMULABLE_JASS),
  klaverjas: niveles(iaKlaverjasBasica, SIMULABLE_KLAVERJAS),
  barbu: niveles(iaBarbuBasica, SIMULABLE_BARBU),
  fiveHundred: niveles(iaFiveHundredBasica, SIMULABLE_FIVE_HUNDRED),
  scopa: niveles(iaScopaBasica, SIMULABLE_SCOPA),
  tressette: niveles(iaTressetteBasica, SIMULABLE_TRESSETTE),
  schafkopf: niveles(iaSchafkopfBasica, SIMULABLE_SCHAFKOPF),
  truco: niveles(iaTrucoBasica, SIMULABLE_TRUCO),
  preference: niveles(iaPreferenceBasica, SIMULABLE_PREFERENCE),
  cuarenta: niveles(iaCuarentaBasica, SIMULABLE_CUARENTA),
  pishti: niveles(iaPishtiBasica, SIMULABLE_PISHTI),
  ecarte: niveles(iaEcarteBasica, SIMULABLE_ECARTE),
  tysiacha: niveles(iaTysiachaBasica, SIMULABLE_TYSIACHA),
  sheepshead: niveles(iaSheepsheadBasica, SIMULABLE_SHEEPSHEAD),
  rentz: niveles(iaRentzBasica, SIMULABLE_RENTZ),
  bourre: niveles(iaBourreBasica, SIMULABLE_BOURRE),
  tresillo: niveles(iaTresilloBasica, SIMULABLE_TRESILLO),
  conquian: niveles(iaConquianBasica, SIMULABLE_CONQUIAN),
  treintaYUno: niveles(iaTreintaYUnoBasica, SIMULABLE_TREINTA),
  twentyNine: niveles(iaTwentyNineBasica, SIMULABLE_TWENTY_NINE),
  briscolaChiamata: niveles(iaBriscolaChiamataBasica, SIMULABLE_BRISCOLA_CHIAMATA),
  handAndFoot: niveles(iaHandAndFootBasica, SIMULABLE_HAND_AND_FOOT),
  polignac: niveles(iaPolignacBasica, SIMULABLE_POLIGNAC),
  // Como en el Hold'em: el difícil estima su probabilidad de ganar.
  pokerCinco: {
    facil: conErrores(iaPokerCincoBasica, ERRORES_FACIL),
    normal: iaPokerCincoBasica,
    dificil: iaPokerCincoExperta,
  },
  casitaRobada: niveles(iaCasitaRobadaBasica, SIMULABLE_CASITA_ROBADA),
  burroBazas: niveles(iaBurroBazasBasica, SIMULABLE_BURRO_BAZAS),
  manilla: niveles(iaManillaBasica, SIMULABLE_MANILLA),
  tuteGanaPierde: niveles(iaTuteGanaPierdeBasica, SIMULABLE_TUTE_GANA_PIERDE),
  cuarentaYTres: niveles(iaCuarentaYTresBasica, SIMULABLE_CUARENTA_Y_TRES),
  cuatroSeises: niveles(iaCuatroSeisesBasica, SIMULABLE_CUATRO_SEISES),
  cirulla: niveles(iaCirullaBasica, SIMULABLE_CIRULLA),
  rams: niveles(iaRamsBasica, SIMULABLE_RAMS),
  // Como en el Remigio: el difícil simula el robo y el descarte; tira, baja y añade como la normal.
  escaleraCuarenta: niveles(iaEscaleraCuarentaBasica, SIMULABLE_ESCALERA_CUARENTA),
  continental: niveles(iaContinentalBasica, SIMULABLE_CONTINENTAL),
  tamalou: niveles(iaTamalouBasica, SIMULABLE_TAMALOU),
  // Sin cartas que simular: el difícil deduce igual, pero se arriesga a adivinar antes.
  eleusis: {
    facil: conErrores(iaEleusisBasica, ERRORES_FACIL),
    normal: iaEleusisBasica,
    dificil: iaEleusisDificil,
  },
  giley: {
    facil: conErrores(iaGileyBasica, ERRORES_FACIL),
    normal: iaGileyBasica,
    dificil: iaGileyExperta,
  },
  tomate: niveles(iaTomateBasica, SIMULABLE_TOMATE),
  pokerChino: {
    facil: iaPokerChinoFacil,
    normal: iaPokerChinoBasica,
    dificil: iaPokerChinoDificil,
  },
  omaha: {
    facil: conErrores(iaOmahaBasica, ERRORES_FACIL),
    normal: iaOmahaBasica,
    dificil: iaOmahaExperta,
  },
  boston: niveles(iaBostonBasica, SIMULABLE_BOSTON),
  crapette: niveles(iaCrapetteBasica, SIMULABLE_CRAPETTE),
  // Sin cartas ocultas: el difícil no simula, busca más hondo (spec niveles-ia).
  cuatroEnRaya: {
    facil: conErrores(iaCuatroEnRayaBasica, ERRORES_FACIL),
    normal: iaCuatroEnRayaBasica,
    dificil: iaCuatroEnRayaDificil,
  },
  domino: niveles(iaDominoBasica, SIMULABLE_DOMINO),
  matador: niveles(iaMatadorBasica, SIMULABLE_MATADOR),
  trenMexicano: niveles(iaTrenMexicanoBasica, SIMULABLE_TREN_MEXICANO),
  garrafina: niveles(iaGarrafinaBasica, SIMULABLE_GARRAFINA),
  poquerDados: niveles(iaPoquerDadosBasica, SIMULABLE_POQUER_DADOS),
  // En el Dudo, como en el Mentiroso, la simulación no ve los faroles: el difícil calcula.
  dudo: {
    facil: conErrores(iaDudoBasica, ERRORES_FACIL),
    normal: iaDudoBasica,
    dificil: iaDudoExperta,
  },
  // Sin nada oculto: el difícil simula el resto del turno con dados al azar.
  farkle: niveles(iaFarkleBasica, SIMULABLE_FARKLE),
  // La decisión es tirar o plantarse: el difícil sigue la estrategia del ritmo, sin simular.
  cerdo: {
    facil: conErrores(iaCerdoBasica, ERRORES_FACIL),
    normal: iaCerdoBasica,
    dificil: iaCerdoDificil,
  },
  // Sin nada oculto: el difícil simula las tiradas que faltan con dados al azar.
  generala: niveles(iaGeneralaBasica, SIMULABLE_GENERALA),
  reversi: {
    facil: conErrores(iaReversiBasica, ERRORES_FACIL),
    normal: iaReversiBasica,
    dificil: iaReversiDificil,
  },
  molino: {
    facil: conErrores(iaMolinoBasica, ERRORES_FACIL),
    normal: iaMolinoBasica,
    dificil: iaMolinoDificil,
  },
  damas: {
    facil: conErrores(iaDamasBasica, ERRORES_FACIL),
    normal: iaDamasBasica,
    dificil: iaDamasDificil,
  },
  backgammon: {
    facil: conErrores(iaBackgammonBasica, ERRORES_FACIL),
    normal: iaBackgammonBasica,
    dificil: iaBackgammonDificil,
  },
  plakoto: {
    facil: conErrores(iaPlakotoBasica, ERRORES_FACIL),
    normal: iaPlakotoBasica,
    dificil: iaPlakotoDificil,
  },
  fevga: {
    facil: conErrores(iaFevgaBasica, ERRORES_FACIL),
    normal: iaFevgaBasica,
    dificil: iaFevgaDificil,
  },
  ajedrez: {
    facil: conErrores(iaAjedrezBasica, ERRORES_FACIL),
    normal: iaAjedrezBasica,
    dificil: iaAjedrezDificil,
  },
} as const;
