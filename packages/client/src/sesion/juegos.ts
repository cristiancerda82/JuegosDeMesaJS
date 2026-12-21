import {
  brisca,
  burro,
  butifarra,
  CONFIG_BUTIFARRA_POR_DEFECTO,
  CONFIG_TRUC_POR_DEFECTO,
  truc,
  CONFIG_JULEPE_POR_DEFECTO,
  julepe,
  CONFIG_REMIGIO_POR_DEFECTO,
  remigio,
  CONFIG_TUTE_SUBASTADO_POR_DEFECTO,
  tuteSubastado,
  CONFIG_CUATROLA_POR_DEFECTO,
  cuatrola,
  CONFIG_MENTIROSO_POR_DEFECTO,
  mentiroso,
  CONFIG_OCHO_LOCO_POR_DEFECTO,
  ochoLoco,
  CONFIG_PICAS_POR_DEFECTO,
  picas,
  CONFIG_BLACKJACK_POR_DEFECTO,
  blackjack,
  type AccionBlackjack,
  CONFIG_GIN_RUMMY_POR_DEFECTO,
  ginRummy,
  CONFIG_RUMMY_500_POR_DEFECTO,
  rummy500,
  CONFIG_HOLDEM_POR_DEFECTO,
  holdem,
  type AccionHoldem,
  CONFIG_CULO_POR_DEFECTO,
  culo,
  type AccionCulo,
  CONFIG_CANASTA_POR_DEFECTO,
  canasta,
  type AccionCanasta,
  CONFIG_WHIST_POR_DEFECTO,
  whist,
  type AccionWhist,
  CONFIG_SEVENS_POR_DEFECTO,
  sevens,
  CONFIG_CASINO_POR_DEFECTO,
  casino,
  CONFIG_DURAK_POR_DEFECTO,
  durak,
  CONFIG_EUCHRE_POR_DEFECTO,
  euchre,
  CONFIG_BIG_TWO_POR_DEFECTO,
  bigTwo,
  CONFIG_CRIBBAGE_POR_DEFECTO,
  cribbage,
  CONFIG_BELOTE_POR_DEFECTO,
  belote,
  CONFIG_SCHNAPSEN_POR_DEFECTO,
  schnapsen,
  CONFIG_SIXTY_SIX,
  CONFIG_SKAT_POR_DEFECTO,
  skat,
  actorBridge,
  bezique,
  doppelkopf,
  tarot,
  sueca,
  piquet,
  jass,
  klaverjas,
  barbu,
  fiveHundred,
  scopa,
  CONFIG_SCOPA_POR_DEFECTO,
  type AccionScopa,
  type ConfigScopa,
  type EstadoScopa,
  type VistaScopa,
  tressette,
  CONFIG_TRESSETTE_POR_DEFECTO,
  type AccionTressette,
  type ConfigTressette,
  type EstadoTressette,
  type VistaTressette,
  schafkopf,
  CONFIG_SCHAFKOPF_POR_DEFECTO,
  type AccionSchafkopf,
  type ConfigSchafkopf,
  type EstadoSchafkopf,
  type VistaSchafkopf,
  truco,
  CONFIG_TRUCO_POR_DEFECTO,
  type AccionTruco,
  type ConfigTruco,
  type EstadoTruco,
  type VistaTruco,
  preference,
  CONFIG_PREFERENCE_POR_DEFECTO,
  type AccionPreference,
  type ConfigPreference,
  type EstadoPreference,
  type VistaPreference,
  cuarenta,
  CONFIG_CUARENTA_POR_DEFECTO,
  type AccionCuarenta,
  type ConfigCuarenta,
  type EstadoCuarenta,
  type VistaCuarenta,
  pishti,
  CONFIG_PISHTI_POR_DEFECTO,
  type AccionPishti,
  type ConfigPishti,
  type EstadoPishti,
  type VistaPishti,
  ecarte,
  CONFIG_ECARTE_POR_DEFECTO,
  tysiacha,
  CONFIG_TYSIACHA_POR_DEFECTO,
  sheepshead,
  CONFIG_SHEEPSHEAD_POR_DEFECTO,
  rentz,
  CONFIG_RENTZ_POR_DEFECTO,
  bourre,
  CONFIG_BOURRE_POR_DEFECTO,
  tresillo,
  CONFIG_TRESILLO_POR_DEFECTO,
  conquian,
  CONFIG_CONQUIAN_POR_DEFECTO,
  treintaYUno,
  CONFIG_TREINTA_Y_UNO_POR_DEFECTO,
  twentyNine,
  CONFIG_TWENTY_NINE_POR_DEFECTO,
  briscolaChiamata,
  CONFIG_BRISCOLA_CHIAMATA_POR_DEFECTO,
  handAndFoot,
  CONFIG_HAND_AND_FOOT_POR_DEFECTO,
  polignac,
  CONFIG_POLIGNAC_POR_DEFECTO,
  pokerCinco,
  CONFIG_POKER_CINCO_POR_DEFECTO,
  casitaRobada,
  CONFIG_CASITA_ROBADA_POR_DEFECTO,
  burroBazas,
  CONFIG_BURRO_BAZAS_POR_DEFECTO,
  manilla,
  CONFIG_MANILLA_POR_DEFECTO,
  tuteGanaPierde,
  CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
  type AccionTuteGanaPierde,
  type ConfigTuteGanaPierde,
  type EstadoTuteGanaPierde,
  type VistaTuteGanaPierde,
  cuarentaYTres,
  CONFIG_CUARENTA_Y_TRES_POR_DEFECTO,
  type AccionCuarentaYTres,
  type ConfigCuarentaYTres,
  type EstadoCuarentaYTres,
  type VistaCuarentaYTres,
  cuatroSeises,
  CONFIG_CUATRO_SEISES_POR_DEFECTO,
  type AccionCuatroSeises,
  type ConfigCuatroSeises,
  type EstadoCuatroSeises,
  type VistaCuatroSeises,
  cirulla,
  CONFIG_CIRULLA_POR_DEFECTO,
  type AccionCirulla,
  type ConfigCirulla,
  type EstadoCirulla,
  type VistaCirulla,
  rams,
  CONFIG_RAMS_POR_DEFECTO,
  type AccionRams,
  type ConfigRams,
  type EstadoRams,
  type VistaRams,
  escaleraACuarenta,
  CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
  type AccionEscaleraCuarenta,
  type ConfigEscaleraCuarenta,
  type EstadoEscaleraCuarenta,
  type VistaEscaleraCuarenta,
  boston,
  CONFIG_BOSTON_POR_DEFECTO,
  type AccionBoston,
  type ConfigBoston,
  type EstadoBoston,
  type VistaBoston,
  crapette,
  CONFIG_CRAPETTE_POR_DEFECTO,
  type AccionCrapette,
  type ConfigCrapette,
  type EstadoCrapette,
  type VistaCrapette,
  cuatroEnRaya,
  CONFIG_CUATRO_EN_RAYA_POR_DEFECTO,
  type AccionCuatroEnRaya,
  type ConfigCuatroEnRaya,
  type EstadoCuatroEnRaya,
  type VistaCuatroEnRaya,
  domino,
  CONFIG_DOMINO_POR_DEFECTO,
  type AccionDomino,
  type ConfigDomino,
  type EstadoDomino,
  type VistaDomino,
  matador,
  CONFIG_MATADOR_POR_DEFECTO,
  type AccionMatador,
  type ConfigMatador,
  type EstadoMatador,
  type VistaMatador,
  trenMexicano,
  CONFIG_TREN_MEXICANO_POR_DEFECTO,
  type AccionTrenMexicano,
  type ConfigTrenMexicano,
  type EstadoTrenMexicano,
  type VistaTrenMexicano,
  garrafina,
  CONFIG_GARRAFINA_POR_DEFECTO,
  type AccionGarrafina,
  type ConfigGarrafina,
  type EstadoGarrafina,
  type VistaGarrafina,
  generala,
  CONFIG_GENERALA_POR_DEFECTO,
  type AccionGenerala,
  type ConfigGenerala,
  type EstadoGenerala,
  type VistaGenerala,
  poquerDados,
  CONFIG_POQUER_DADOS_POR_DEFECTO,
  type AccionPoquerDados,
  type ConfigPoquerDados,
  type EstadoPoquerDados,
  type VistaPoquerDados,
  dudo,
  CONFIG_DUDO_POR_DEFECTO,
  type AccionDudo,
  type ConfigDudo,
  type EstadoDudo,
  type VistaDudo,
  farkle,
  CONFIG_FARKLE_POR_DEFECTO,
  type AccionFarkle,
  type ConfigFarkle,
  type EstadoFarkle,
  type VistaFarkle,
  cerdo,
  CONFIG_CERDO_POR_DEFECTO,
  type AccionCerdo,
  type ConfigCerdo,
  type EstadoCerdo,
  type VistaCerdo,
  reversi,
  CONFIG_REVERSI_POR_DEFECTO,
  type AccionReversi,
  type ConfigReversi,
  type EstadoReversi,
  type VistaReversi,
  molino,
  CONFIG_MOLINO_POR_DEFECTO,
  type AccionMolino,
  type ConfigMolino,
  type EstadoMolino,
  type VistaMolino,
  damas,
  CONFIG_DAMAS_POR_DEFECTO,
  type AccionDamas,
  type ConfigDamas,
  type EstadoDamas,
  type VistaDamas,
  backgammon,
  CONFIG_BACKGAMMON_POR_DEFECTO,
  type AccionBackgammon,
  type ConfigBackgammon,
  type EstadoBackgammon,
  type VistaBackgammon,
  plakoto,
  CONFIG_PLAKOTO_POR_DEFECTO,
  type AccionPlakoto,
  type ConfigPlakoto,
  type EstadoPlakoto,
  type VistaPlakoto,
  fevga,
  CONFIG_FEVGA_POR_DEFECTO,
  type AccionFevga,
  type ConfigFevga,
  type EstadoFevga,
  type VistaFevga,
  ajedrez,
  CONFIG_AJEDREZ_POR_DEFECTO,
  RELOJ_AJEDREZ,
  type AccionAjedrez,
  type ConfigAjedrez,
  type EstadoAjedrez,
  type VistaAjedrez,
  continental,
  CONFIG_CONTINENTAL_POR_DEFECTO,
  type AccionContinental,
  type ConfigContinental,
  type EstadoContinental,
  type VistaContinental,
  tamalou,
  CONFIG_TAMALOU_POR_DEFECTO,
  type AccionTamalou,
  type ConfigTamalou,
  type EstadoTamalou,
  type VistaTamalou,
  eleusis,
  CONFIG_ELEUSIS_POR_DEFECTO,
  type AccionEleusis,
  type ConfigEleusis,
  type EstadoEleusis,
  type VistaEleusis,
  giley,
  CONFIG_GILEY_POR_DEFECTO,
  type AccionGiley,
  type ConfigGiley,
  type EstadoGiley,
  type VistaGiley,
  tomate,
  CONFIG_TOMATE_POR_DEFECTO,
  type AccionTomate,
  type ConfigTomate,
  type EstadoTomate,
  type VistaTomate,
  pokerChino,
  CONFIG_POKER_CHINO_POR_DEFECTO,
  type AccionPokerChino,
  type ConfigPokerChino,
  type EstadoPokerChino,
  type VistaPokerChino,
  omaha,
  CONFIG_OMAHA_POR_DEFECTO,
  type ConfigOmaha,
  type EstadoOmaha,
  type VistaOmaha,
  type AccionManilla,
  type ConfigManilla,
  type EstadoManilla,
  type VistaManilla,
  type AccionBurroBazas,
  type ConfigBurroBazas,
  type EstadoBurroBazas,
  type VistaBurroBazas,
  type AccionCasitaRobada,
  type ConfigCasitaRobada,
  type EstadoCasitaRobada,
  type VistaCasitaRobada,
  type AccionPokerCinco,
  type ConfigPokerCinco,
  type EstadoPokerCinco,
  type VistaPokerCinco,
  type AccionPolignac,
  type ConfigPolignac,
  type EstadoPolignac,
  type VistaPolignac,
  type AccionHandAndFoot,
  type ConfigHandAndFoot,
  type EstadoHandAndFoot,
  type VistaHandAndFoot,
  type AccionBriscolaChiamata,
  type ConfigBriscolaChiamata,
  type EstadoBriscolaChiamata,
  type VistaBriscolaChiamata,
  type AccionTwentyNine,
  type ConfigTwentyNine,
  type EstadoTwentyNine,
  type VistaTwentyNine,
  type AccionTreintaYUno,
  type ConfigTreintaYUno,
  type EstadoTreintaYUno,
  type VistaTreintaYUno,
  type AccionConquian,
  type ConfigConquian,
  type EstadoConquian,
  type VistaConquian,
  type AccionTresillo,
  type ConfigTresillo,
  type EstadoTresillo,
  type VistaTresillo,
  type AccionBourre,
  type ConfigBourre,
  type EstadoBourre,
  type VistaBourre,
  type AccionRentz,
  type ConfigRentz,
  type EstadoRentz,
  type VistaRentz,
  type AccionSheepshead,
  type ConfigSheepshead,
  type EstadoSheepshead,
  type VistaSheepshead,
  type AccionTysiacha,
  type ConfigTysiacha,
  type EstadoTysiacha,
  type VistaTysiacha,
  type AccionEcarte,
  type ConfigEcarte,
  type EstadoEcarte,
  type VistaEcarte,
  CONFIG_FIVE_HUNDRED_POR_DEFECTO,
  type AccionFiveHundred,
  type ConfigFiveHundred,
  type EstadoFiveHundred,
  type VistaFiveHundred,
  CONFIG_BARBU_POR_DEFECTO,
  type AccionBarbu,
  type ConfigBarbu,
  type EstadoBarbu,
  type VistaBarbu,
  CONFIG_KLAVERJAS_POR_DEFECTO,
  type AccionKlaverjas,
  type ConfigKlaverjas,
  type EstadoKlaverjas,
  type VistaKlaverjas,
  CONFIG_JASS_POR_DEFECTO,
  type AccionJass,
  type ConfigJass,
  type EstadoJass,
  type VistaJass,
  CONFIG_PIQUET_POR_DEFECTO,
  type AccionPiquet,
  type ConfigPiquet,
  type EstadoPiquet,
  type VistaPiquet,
  CONFIG_SUECA_POR_DEFECTO,
  type AccionSueca,
  type ConfigSueca,
  type EstadoSueca,
  type VistaSueca,
  CONFIG_TAROT_POR_DEFECTO,
  type AccionTarot,
  type ConfigTarot,
  type EstadoTarot,
  type VistaTarot,
  CONFIG_DOPPELKOPF_POR_DEFECTO,
  type AccionDoppelkopf,
  type ConfigDoppelkopf,
  type EstadoDoppelkopf,
  type VistaDoppelkopf,
  CONFIG_BEZIQUE_POR_DEFECTO,
  type AccionBezique,
  type ConfigBezique,
  type EstadoBezique,
  type VistaBezique,
  kingsCorner,
  CONFIG_KINGS_CORNER_POR_DEFECTO,
  type AccionKingsCorner,
  type ConfigKingsCorner,
  type EstadoKingsCorner,
  type VistaKingsCorner,
  pesca,
  CONFIG_PESCA_POR_DEFECTO,
  type AccionPesca,
  type ConfigPesca,
  type EstadoPesca,
  type VistaPesca,
  bridge,
  CONFIG_BRIDGE_POR_DEFECTO,
  type AccionBridge,
  type ConfigBridge,
  type EstadoBridge,
  type VistaBridge,
  CONFIG_OH_HELL_POR_DEFECTO,
  ohHell,
  CONFIG_SPITE_MALICE_POR_DEFECTO,
  spiteMalice,
  type AccionSpiteMalice,
  type ConfigSpiteMalice,
  type EstadoSpiteMalice,
  type VistaSpiteMalice,
  type AccionOhHell,
  type ConfigOhHell,
  type EstadoOhHell,
  type VistaOhHell,
  type AccionSkat,
  type ConfigSkat,
  type EstadoSkat,
  type VistaSkat,
  type AccionSchnapsen,
  type ConfigSchnapsen,
  type EstadoSchnapsen,
  type VistaSchnapsen,
  type AccionBelote,
  type ConfigBelote,
  type EstadoBelote,
  type VistaBelote,
  type AccionCribbage,
  type ConfigCribbage,
  type EstadoCribbage,
  type VistaCribbage,
  type AccionBigTwo,
  type ConfigBigTwo,
  type EstadoBigTwo,
  type VistaBigTwo,
  type AccionEuchre,
  type ConfigEuchre,
  type EstadoEuchre,
  type VistaEuchre,
  type AccionDurak,
  type ConfigDurak,
  type EstadoDurak,
  type VistaDurak,
  type AccionCasino,
  type ConfigCasino,
  type EstadoCasino,
  type VistaCasino,
  type AccionSevens,
  type ConfigSevens,
  type EstadoSevens,
  type VistaSevens,
  type ConfigWhist,
  type EstadoWhist,
  type VistaWhist,
  type ConfigCanasta,
  type EstadoCanasta,
  type VistaCanasta,
  type ConfigCulo,
  type EstadoCulo,
  type VistaCulo,
  type ConfigHoldem,
  type EstadoHoldem,
  type VistaHoldem,
  type AccionRummy500,
  type ConfigRummy500,
  type EstadoRummy500,
  type VistaRummy500,
  type AccionGinRummy,
  type ConfigGinRummy,
  type EstadoGinRummy,
  type VistaGinRummy,
  type ConfigBlackjack,
  type EstadoBlackjack,
  type VistaBlackjack,
  type AccionPicas,
  type ConfigPicas,
  type EstadoPicas,
  type VistaPicas,
  type AccionOchoLoco,
  type ConfigOchoLoco,
  type EstadoOchoLoco,
  type VistaOchoLoco,
  type AccionMentiroso,
  type ConfigMentiroso,
  type EstadoMentiroso,
  type VistaMentiroso,
  type AccionCuatrola,
  type ConfigCuatrola,
  type EstadoCuatrola,
  type VistaCuatrola,
  type AccionTuteSubastado,
  type ConfigTuteSubastado,
  type EstadoTuteSubastado,
  type VistaTuteSubastado,
  type AccionRemigio,
  type ConfigRemigio,
  type EstadoRemigio,
  type VistaRemigio,
  type AccionJulepe,
  type ConfigJulepe,
  type EstadoJulepe,
  type VistaJulepe,
  type AccionTruc,
  type ConfigTruc,
  type EstadoTruc,
  type VistaTruc,
  type AccionButifarra,
  type ConfigButifarra,
  type EstadoButifarra,
  type VistaButifarra,
  CONFIG_BURRO_POR_DEFECTO,
  type AccionBurro,
  type ConfigBurro,
  type EstadoBurro,
  type VistaBurro,
  chinchon,
  CONFIG_CHINCHON_POR_DEFECTO,
  type AccionChinchon,
  type ConfigChinchon,
  type EstadoChinchon,
  type VistaChinchon,
  CONFIG_BRISCA_POR_DEFECTO,
  CONFIG_KLONDIKE_POR_DEFECTO,
  CONFIG_FREECELL_POR_DEFECTO,
  CONFIG_SPIDER_POR_DEFECTO,
  spider,
  piramide,
  CONFIG_PIRAMIDE_POR_DEFECTO,
  pistaPiramide,
  golf,
  CONFIG_GOLF_POR_DEFECTO,
  pistaGolf,
  CONFIG_TRIPEAKS_POR_DEFECTO,
  CONFIG_YUKON_POR_DEFECTO,
  CONFIG_CANFIELD_POR_DEFECTO,
  canfield,
  pistaCanfield,
  CONFIG_CUARENTA_LADRONES_POR_DEFECTO,
  cuarentaLadrones,
  pistaCuarentaLadrones,
  CONFIG_SCORPION_POR_DEFECTO,
  scorpion,
  pistaScorpion,
  belleLucie,
  pistaBelleLucie,
  CONFIG_BELLE_LUCIE_POR_DEFECTO,
  type AccionBelleLucie,
  type ConfigBelleLucie,
  type EstadoBelleLucie,
  type VistaBelleLucie,
  type AccionScorpion,
  type ConfigScorpion,
  type EstadoScorpion,
  type VistaScorpion,
  type AccionCuarentaLadrones,
  type ConfigCuarentaLadrones,
  type EstadoCuarentaLadrones,
  type VistaCuarentaLadrones,
  type AccionCanfield,
  type ConfigCanfield,
  type EstadoCanfield,
  type VistaCanfield,
  yukon,
  pistaYukon,
  type AccionYukon,
  type ConfigYukon,
  type EstadoYukon,
  type VistaYukon,
  tripeaks,
  pistaTriPeaks,
  type AccionTriPeaks,
  type ConfigTriPeaks,
  type EstadoTriPeaks,
  type VistaTriPeaks,
  type AccionGolf,
  type ConfigGolf,
  type EstadoGolf,
  type VistaGolf,
  type AccionPiramide,
  type ConfigPiramide,
  type EstadoPiramide,
  type VistaPiramide,
  type AccionSpider,
  type ConfigSpider,
  type EstadoSpider,
  type VistaSpider,
  freecell,
  type AccionFreeCell,
  type ConfigFreeCell,
  type EstadoFreeCell,
  type VistaFreeCell,
  CONFIG_ESCOBA_POR_DEFECTO,
  CONFIG_TUTE_POR_DEFECTO,
  CONFIG_CINQUILLO_POR_DEFECTO,
  cinquillo,
  type AccionCinquillo,
  type ConfigCinquillo,
  type EstadoCinquillo,
  type VistaCinquillo,
  CONFIG_CORAZONES_POR_DEFECTO,
  corazones,
  type AccionCorazones,
  type ConfigCorazones,
  type EstadoCorazones,
  type VistaCorazones,
  CONFIG_MUS_POR_DEFECTO,
  mus,
  type AccionMus,
  type ConfigMus,
  type EstadoMus,
  type VistaMus,
  CONFIG_PINACLE_POR_DEFECTO,
  pinacle,
  type AccionPinacle,
  type ConfigPinacle,
  type EstadoPinacle,
  type VistaPinacle,
  CONFIG_POCHA_POR_DEFECTO,
  pocha,
  type AccionPocha,
  type ConfigPocha,
  type EstadoPocha,
  type VistaPocha,
  CONFIG_SIETE_Y_MEDIA_POR_DEFECTO,
  sieteYMedia,
  type AccionSieteYMedia,
  type ConfigSieteYMedia,
  type EstadoSieteYMedia,
  type VistaSieteYMedia,
  CONFIG_GUINOTE_POR_DEFECTO,
  guinote,
  type AccionJuegoGuinote,
  type ConfigGuinote,
  type EstadoJuegoGuinote,
  type VistaJuegoGuinote,
  klondike,
  tute,
  escoba,
  type AccionBrisca,
  type AccionKlondike,
  type AccionEscoba,
  type AccionTute,
  IAS,
  retrasoBurro,
  pistaFreeCell,
  pistaKlondike,
  pistaSpider,
  type Agente,
  type Generador,
  type NivelIA,
  type ConfigBrisca,
  type ConfigKlondike,
  type ConfigEscoba,
  type ConfigTute,
  type EstadoBrisca,
  type EstadoKlondike,
  type EstadoEscoba,
  type EstadoTute,
  type Juego,
  type VistaBrisca,
  type VistaKlondike,
  type VistaEscoba,
  type VistaTute,
} from '@juegos/engine';
import { SEMILLA_FIJA } from '../ajustes';
import { T } from '../textos';

/** Cómo juega el cliente cada juego del motor. */
export interface DefJuego<C, E, A, V> {
  readonly id: IdJuego;
  readonly nombre: string;
  readonly juego: Juego<C, E, A, V>;
  readonly configPorDefecto: C;
  /** Agentes por nivel para los asientos que no ocupa el humano; `null` en los solitarios. */
  readonly ia: Readonly<Record<NivelIA, Agente<V, A>>> | null;
  /**
   * Pausa en milisegundos tras un cambio de la vista del humano, para que pueda seguirlo
   * (p. ej. ver la baza completa antes de que se recoja). Durante la pausa no se juega.
   */
  pausaTras(antes: V, despues: V): number;
  /**
   * Con la velocidad Pausada, cambios tras los que la mesa espera a que el jugador toque para
   * seguir. Por defecto, cerrar una baza (`bazaCerrada`).
   */
  bazaTerminada?(antes: V, despues: V): boolean;
  /**
   * Juegos en los que varios jugadores actúan a la vez en tiempo real: el humano no espera a la
   * IA y cada IA actúa tras el retraso en milisegundos que devuelve `esperaIA` para la acción
   * que va a hacer (antes de aplicar `FACTOR_PAUSAS`).
   */
  /** Solitarios: un movimiento útil para la vista del jugador, o `null` si no hay. */
  pista?(vista: V, acciones: readonly A[]): A | null;
  readonly simultaneo?: {
    esperaIA(vista: V, accion: A, g: Generador, nivel: NivelIA): number;
  };
  /** Contra la IA, el jugador puede deshacer su última jugada y las respuestas de la IA. */
  readonly deshacer?: boolean;
  /**
   * Reloj por jugador, que mide la sesión local (en red lo mide el servidor con el de
   * `JUEGOS_EN_RED`, el mismo objeto): los milisegundos de cada uno con esta configuración
   * (`null` sin reloj) y la acción que se juega por quien se queda sin tiempo.
   */
  readonly reloj?: { ms(config: C): number | null; readonly agotado: A };
}

export type IdJuego =
  | 'klondike'
  | 'brisca'
  | 'tute'
  | 'escoba'
  | 'chinchon'
  | 'guinote'
  | 'sieteYMedia'
  | 'freecell'
  | 'cinquillo'
  | 'pocha'
  | 'mus'
  | 'spider'
  | 'piramide'
  | 'golf'
  | 'tripeaks'
  | 'yukon'
  | 'canfield'
  | 'cuarentaLadrones'
  | 'scorpion'
  | 'corazones'
  | 'burro'
  | 'pinacle'
  | 'butifarra'
  | 'truc'
  | 'julepe'
  | 'remigio'
  | 'tuteSubastado'
  | 'cuatrola'
  | 'mentiroso'
  | 'ochoLoco'
  | 'picas'
  | 'blackjack'
  | 'ginRummy'
  | 'rummy500'
  | 'holdem'
  | 'culo'
  | 'canasta'
  | 'whist'
  | 'sevens'
  | 'casino'
  | 'durak'
  | 'euchre'
  | 'bigTwo'
  | 'cribbage'
  | 'belote'
  | 'schnapsen'
  | 'skat'
  | 'ohHell'
  | 'spiteMalice'
  | 'bridge'
  | 'pesca'
  | 'kingsCorner'
  | 'belleLucie'
  | 'bezique'
  | 'doppelkopf'
  | 'tarot'
  | 'sueca'
  | 'piquet'
  | 'jass'
  | 'klaverjas'
  | 'barbu'
  | 'fiveHundred'
  | 'scopa'
  | 'tressette'
  | 'schafkopf'
  | 'truco'
  | 'preference'
  | 'cuarenta'
  | 'pishti'
  | 'ecarte'
  | 'sixtySix'
  | 'tysiacha'
  | 'sheepshead'
  | 'rentz'
  | 'bourre'
  | 'tresillo'
  | 'conquian'
  | 'treintaYUno'
  | 'twentyNine'
  | 'briscolaChiamata'
  | 'handAndFoot'
  | 'polignac'
  | 'pokerCinco'
  | 'casitaRobada'
  | 'burroBazas'
  | 'manilla'
  | 'tuteGanaPierde'
  | 'cuarentaYTres'
  | 'cuatroSeises'
  | 'cirulla'
  | 'rams'
  | 'escaleraCuarenta'
  | 'boston'
  | 'crapette'
  | 'cuatroEnRaya'
  | 'domino'
  | 'matador'
  | 'trenMexicano'
  | 'garrafina'
  | 'generala'
  | 'poquerDados'
  | 'dudo'
  | 'farkle'
  | 'cerdo'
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
  | 'tomate'
  | 'pokerChino'
  | 'omaha';

export const ID_JUEGOS: readonly IdJuego[] = [
  'klondike',
  'brisca',
  'tute',
  'escoba',
  'chinchon',
  'guinote',
  'sieteYMedia',
  'freecell',
  'cinquillo',
  'pocha',
  'mus',
  'spider',
  'piramide',
  'golf',
  'tripeaks',
  'yukon',
  'canfield',
  'cuarentaLadrones',
  'scorpion',
  'corazones',
  'burro',
  'pinacle',
  'butifarra',
  'truc',
  'julepe',
  'remigio',
  'tuteSubastado',
  'cuatrola',
  'mentiroso',
  'ochoLoco',
  'picas',
  'blackjack',
  'ginRummy',
  'rummy500',
  'holdem',
  'culo',
  'canasta',
  'whist',
  'sevens',
  'casino',
  'durak',
  'euchre',
  'bigTwo',
  'cribbage',
  'belote',
  'schnapsen',
  'skat',
  'ohHell',
  'spiteMalice',
  'bridge',
  'pesca',
  'kingsCorner',
  'belleLucie',
  'bezique',
  'doppelkopf',
  'tarot',
  'sueca',
  'piquet',
  'jass',
  'klaverjas',
  'barbu',
  'fiveHundred',
  'scopa',
  'tressette',
  'schafkopf',
  'truco',
  'preference',
  'cuarenta',
  'pishti',
  'ecarte',
  'sixtySix',
  'tysiacha',
  'sheepshead',
  'rentz',
  'bourre',
  'tresillo',
  'conquian',
  'treintaYUno',
  'twentyNine',
  'briscolaChiamata',
  'handAndFoot',
  'polignac',
  'pokerCinco',
  'casitaRobada',
  'burroBazas',
  'manilla',
  'tuteGanaPierde',
  'cuarentaYTres',
  'cuatroSeises',
  'cirulla',
  'rams',
  'escaleraCuarenta',
  'boston',
  'crapette',
  'cuatroEnRaya',
  'domino',
  'matador',
  'trenMexicano',
  'garrafina',
  'generala',
  'poquerDados',
  'dudo',
  'farkle',
  'cerdo',
  'reversi',
  'molino',
  'damas',
  'backgammon',
  'plakoto',
  'fevga',
  'ajedrez',
  'continental',
  'tamalou',
  'eleusis',
  'giley',
  'tomate',
  'pokerChino',
  'omaha',
];

export type DefKlondike = DefJuego<ConfigKlondike, EstadoKlondike, AccionKlondike, VistaKlondike>;
export type DefBrisca = DefJuego<ConfigBrisca, EstadoBrisca, AccionBrisca, VistaBrisca>;
export type DefTute = DefJuego<ConfigTute, EstadoTute, AccionTute, VistaTute>;
export type DefEscoba = DefJuego<ConfigEscoba, EstadoEscoba, AccionEscoba, VistaEscoba>;
export type DefChinchon = DefJuego<ConfigChinchon, EstadoChinchon, AccionChinchon, VistaChinchon>;
export type DefGuinote = DefJuego<
  ConfigGuinote,
  EstadoJuegoGuinote,
  AccionJuegoGuinote,
  VistaJuegoGuinote
>;
export type DefSieteYMedia = DefJuego<
  ConfigSieteYMedia,
  EstadoSieteYMedia,
  AccionSieteYMedia,
  VistaSieteYMedia
>;

export type DefFreeCell = DefJuego<ConfigFreeCell, EstadoFreeCell, AccionFreeCell, VistaFreeCell>;

export const DEF_FREECELL: DefFreeCell = {
  id: 'freecell',
  nombre: T.menu.freecell,
  juego: freecell,
  configPorDefecto: CONFIG_FREECELL_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaFreeCell,
};

export type DefSpider = DefJuego<ConfigSpider, EstadoSpider, AccionSpider, VistaSpider>;

export const DEF_SPIDER: DefSpider = {
  id: 'spider',
  nombre: T.menu.spider,
  juego: spider,
  configPorDefecto: CONFIG_SPIDER_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaSpider,
};

export type DefPiramide = DefJuego<ConfigPiramide, EstadoPiramide, AccionPiramide, VistaPiramide>;

export const DEF_PIRAMIDE: DefPiramide = {
  id: 'piramide',
  nombre: T.menu.piramide,
  juego: piramide,
  configPorDefecto: CONFIG_PIRAMIDE_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaPiramide,
};

export type DefGolf = DefJuego<ConfigGolf, EstadoGolf, AccionGolf, VistaGolf>;

export const DEF_GOLF: DefGolf = {
  id: 'golf',
  nombre: T.menu.golf,
  juego: golf,
  configPorDefecto: CONFIG_GOLF_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaGolf,
};

export type DefScorpion = DefJuego<ConfigScorpion, EstadoScorpion, AccionScorpion, VistaScorpion>;

export const DEF_SCORPION: DefScorpion = {
  id: 'scorpion',
  nombre: T.menu.scorpion,
  juego: scorpion,
  configPorDefecto: CONFIG_SCORPION_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaScorpion,
};

export type DefBelleLucie = DefJuego<
  ConfigBelleLucie,
  EstadoBelleLucie,
  AccionBelleLucie,
  VistaBelleLucie
>;

export const DEF_BELLE_LUCIE: DefBelleLucie = {
  id: 'belleLucie',
  nombre: T.menu.belleLucie,
  juego: belleLucie,
  configPorDefecto: CONFIG_BELLE_LUCIE_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaBelleLucie,
};

export type DefCuarentaLadrones = DefJuego<
  ConfigCuarentaLadrones,
  EstadoCuarentaLadrones,
  AccionCuarentaLadrones,
  VistaCuarentaLadrones
>;

export const DEF_CUARENTA_LADRONES: DefCuarentaLadrones = {
  id: 'cuarentaLadrones',
  nombre: T.menu.cuarentaLadrones,
  juego: cuarentaLadrones,
  configPorDefecto: CONFIG_CUARENTA_LADRONES_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaCuarentaLadrones,
};

export type DefCanfield = DefJuego<ConfigCanfield, EstadoCanfield, AccionCanfield, VistaCanfield>;

export const DEF_CANFIELD: DefCanfield = {
  id: 'canfield',
  nombre: T.menu.canfield,
  juego: canfield,
  configPorDefecto: CONFIG_CANFIELD_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaCanfield,
};

export type DefYukon = DefJuego<ConfigYukon, EstadoYukon, AccionYukon, VistaYukon>;

export const DEF_YUKON: DefYukon = {
  id: 'yukon',
  nombre: T.menu.yukon,
  juego: yukon,
  configPorDefecto: CONFIG_YUKON_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaYukon,
};

export type DefTriPeaks = DefJuego<ConfigTriPeaks, EstadoTriPeaks, AccionTriPeaks, VistaTriPeaks>;

export const DEF_TRIPEAKS: DefTriPeaks = {
  id: 'tripeaks',
  nombre: T.menu.tripeaks,
  juego: tripeaks,
  configPorDefecto: CONFIG_TRIPEAKS_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaTriPeaks,
};

export const DEF_KLONDIKE: DefKlondike = {
  id: 'klondike',
  nombre: T.menu.klondike,
  juego: klondike,
  configPorDefecto: CONFIG_KLONDIKE_POR_DEFECTO,
  ia: null,
  pausaTras: () => 0,
  pista: pistaKlondike,
};

/** Tiempo para ver la baza completa antes de recogerla. */
const PAUSA_BAZA_MS = 1100;
/** Tiempo para leer el resultado de una mano antes de repartir la siguiente. */
const PAUSA_MANO_MS = 2600;
/** Tiempo para leer un cante y ver sus cartas. */
const PAUSA_CANTE_MS = 1800;

interface VistaConBazas {
  readonly bazas: readonly number[];
  readonly resultadosManos: readonly unknown[];
}

/** Pausa común de los juegos de bazas: al cerrar una mano o una baza. */
function pausaBazas(antes: VistaConBazas, despues: VistaConBazas): number {
  if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_MANO_MS;
  const bazasAntes = antes.bazas.reduce((s, b) => s + b, 0);
  const bazasDespues = despues.bazas.reduce((s, b) => s + b, 0);
  return bazasDespues > bazasAntes ? PAUSA_BAZA_MS : 0;
}

export const DEF_BRISCA: DefBrisca = {
  id: 'brisca',
  nombre: T.menu.brisca,
  juego: brisca,
  configPorDefecto: CONFIG_BRISCA_POR_DEFECTO,
  ia: IAS.brisca,
  pausaTras: pausaBazas,
};

export const DEF_TUTE: DefTute = {
  id: 'tute',
  nombre: T.menu.tute,
  juego: tute,
  configPorDefecto: CONFIG_TUTE_POR_DEFECTO,
  ia: IAS.tute,
  pausaTras(antes, despues) {
    const cante = despues.cantes.length > antes.cantes.length ? PAUSA_CANTE_MS : 0;
    return Math.max(cante, pausaBazas(antes, despues));
  },
};

export const DEF_GUINOTE: DefGuinote = {
  id: 'guinote',
  nombre: T.menu.guinote,
  juego: guinote,
  configPorDefecto: CONFIG_GUINOTE_POR_DEFECTO,
  ia: IAS.guinote,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const cante = despues.cantes.length > antes.cantes.length ? PAUSA_CANTE_MS : 0;
    return Math.max(cante, pausaBazas(antes, despues));
  },
};

/** Tiempo para ver qué se jugó y qué se recogió; algo más si fue escoba. */
const PAUSA_JUGADA_MS = 900;
const PAUSA_ESCOBA_MS = 1600;

export const DEF_ESCOBA: DefEscoba = {
  id: 'escoba',
  nombre: T.menu.escoba,
  juego: escoba,
  configPorDefecto: CONFIG_ESCOBA_POR_DEFECTO,
  ia: IAS.escoba,
  // El cierre de la mano lo detiene la propia mesa con el panel de desglose.
  pausaTras(antes, despues) {
    const jugada = despues.ultimaJugada;
    if (jugada === null || jugada === antes.ultimaJugada) return 0;
    if (jugada.escoba) return PAUSA_ESCOBA_MS;
    return jugada.captura.length > 0 ? PAUSA_JUGADA_MS : 0;
  },
};

/** Tiempo para ver qué roba o descarta un rival. */
const PAUSA_RIVAL_MS = 600;

export const DEF_CHINCHON: DefChinchon = {
  id: 'chinchon',
  nombre: T.menu.chinchon,
  juego: chinchon,
  configPorDefecto: CONFIG_CHINCHON_POR_DEFECTO,
  ia: IAS.chinchon,
  // El cierre de la mano lo detiene la propia mesa con el panel de resultados.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

/** Tiempo para ver qué pide, si se planta o si se pasa cada jugador; algo más al pasarse. */
const PAUSA_SYM_MS = 700;
const PAUSA_PASADO_MS = 1300;

export const DEF_SIETE_Y_MEDIA: DefSieteYMedia = {
  id: 'sieteYMedia',
  nombre: T.menu.sieteYMedia,
  juego: sieteYMedia,
  configPorDefecto: CONFIG_SIETE_Y_MEDIA_POR_DEFECTO,
  ia: IAS.sieteYMedia,
  // El cierre de la mano lo detiene la propia mesa con el panel de resultado.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (accion.tipo === 'pedir' && accion.pasado) return PAUSA_PASADO_MS;
    return accion.asiento !== despues.asiento ? PAUSA_SYM_MS : 0;
  },
};

export type DefCinquillo = DefJuego<
  ConfigCinquillo,
  EstadoCinquillo,
  AccionCinquillo,
  VistaCinquillo
>;

/** Tiempo para ver qué juega o si pasa cada rival. */
const PAUSA_CINQUILLO_MS = 650;

export const DEF_CINQUILLO: DefCinquillo = {
  id: 'cinquillo',
  nombre: T.menu.cinquillo,
  juego: cinquillo,
  configPorDefecto: CONFIG_CINQUILLO_POR_DEFECTO,
  ia: IAS.cinquillo,
  // El cierre de la mano lo detiene la propia mesa con el panel de resultado.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_CINQUILLO_MS : 0;
  },
};

export type DefPocha = DefJuego<ConfigPocha, EstadoPocha, AccionPocha, VistaPocha>;

/** Tiempo para ver la apuesta de cada rival. */
const PAUSA_APUESTA_MS = 700;

export const DEF_POCHA: DefPocha = {
  id: 'pocha',
  nombre: T.menu.pocha,
  juego: pocha,
  configPorDefecto: CONFIG_POCHA_POR_DEFECTO,
  ia: IAS.pocha,
  // El cierre de la mano lo detiene la propia mesa con el resultado; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const apostador = despues.apuestas.findIndex(
      (a, i) => a !== null && antes.apuestas[i] === null,
    );
    if (apostador !== -1 && apostador !== despues.asiento) return PAUSA_APUESTA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefMus = DefJuego<ConfigMus, EstadoMus, AccionMus, VistaMus>;

/** Tiempo para leer lo que dice cada jugador de la IA. */
const PAUSA_MUS_MS = 900;

export const DEF_MUS: DefMus = {
  id: 'mus',
  nombre: T.menu.mus,
  juego: mus,
  configPorDefecto: CONFIG_MUS_POR_DEFECTO,
  ia: IAS.mus,
  // El cierre de la mano lo detiene la propia mesa con el panel de conteo.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || JSON.stringify(accion) === JSON.stringify(antes.ultimaAccion)) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_MUS_MS : 0;
  },
};

export type DefCorazones = DefJuego<
  ConfigCorazones,
  EstadoCorazones,
  AccionCorazones,
  VistaCorazones
>;

export const DEF_CORAZONES: DefCorazones = {
  id: 'corazones',
  nombre: T.menu.corazones,
  juego: corazones,
  configPorDefecto: CONFIG_CORAZONES_POR_DEFECTO,
  ia: IAS.corazones,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return despues.bazasJugadas > antes.bazasJugadas ? PAUSA_BAZA_MS : 0;
  },
};

export type DefBurro = DefJuego<ConfigBurro, EstadoBurro, AccionBurro, VistaBurro>;

/** Pausa tras cada intercambio del Burro, para ver llegar la carta recibida. */
const PAUSA_INTERCAMBIO_MS = 450;
/** Pausa al terminar una mano del Burro, mientras la mesa abre el resumen. */
const PAUSA_FIN_MANO_BURRO_MS = 600;

export const DEF_BURRO: DefBurro = {
  id: 'burro',
  nombre: T.menu.burro,
  juego: burro,
  configPorDefecto: CONFIG_BURRO_POR_DEFECTO,
  ia: IAS.burro,
  pausaTras(antes, despues) {
    if (despues.numeroMano > antes.numeroMano) return PAUSA_FIN_MANO_BURRO_MS;
    return despues.intercambios > antes.intercambios ? PAUSA_INTERCAMBIO_MS : 0;
  },
  // Pasar es rápido; plantarse lleva el tiempo de darse cuenta, como una persona, y depende
  // del nivel (spec mesa-cliente).
  simultaneo: { esperaIA: retrasoBurro },
};

export type DefPinacle = DefJuego<ConfigPinacle, EstadoPinacle, AccionPinacle, VistaPinacle>;

/** Tiempo para ver qué roba, baja o descarta un rival. */
const PAUSA_PINACLE_MS = 650;

export const DEF_PINACLE: DefPinacle = {
  id: 'pinacle',
  nombre: T.menu.pinacle,
  juego: pinacle,
  configPorDefecto: CONFIG_PINACLE_POR_DEFECTO,
  ia: IAS.pinacle,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.numeroMano > antes.numeroMano) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_PINACLE_MS : 0;
  },
};

export type DefButifarra = DefJuego<
  ConfigButifarra,
  EstadoButifarra,
  AccionButifarra,
  VistaButifarra
>;

/** Tiempo para leer lo que elige o dice cada jugador de la IA antes de jugar. */
const PAUSA_DECISION_BUTIFARRA_MS = 1000;

export const DEF_BUTIFARRA: DefButifarra = {
  id: 'butifarra',
  nombre: T.menu.butifarra,
  juego: butifarra,
  configPorDefecto: CONFIG_BUTIFARRA_POR_DEFECTO,
  ia: IAS.butifarra,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== 'jugar' && antes.turno !== despues.asiento) {
      return PAUSA_DECISION_BUTIFARRA_MS;
    }
    return pausaBazas(antes, despues);
  },
};

export type DefTruc = DefJuego<ConfigTruc, EstadoTruc, AccionTruc, VistaTruc>;

/** Tiempo para leer lo que apuesta o responde cada jugador de la IA. */
const PAUSA_APUESTA_TRUC_MS = 1000;

export const DEF_TRUC: DefTruc = {
  id: 'truc',
  nombre: T.menu.truc,
  juego: truc,
  configPorDefecto: CONFIG_TRUC_POR_DEFECTO,
  ia: IAS.truc,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const apuesta =
      antes.envit.estado !== despues.envit.estado ||
      antes.envit.nivel !== despues.envit.nivel ||
      antes.truc.nivel !== despues.truc.nivel ||
      antes.truc.pendiente !== despues.truc.pendiente;
    if (apuesta && antes.turno !== despues.asiento) return PAUSA_APUESTA_TRUC_MS;
    if (despues.bazasJugadas.length > antes.bazasJugadas.length) return PAUSA_BAZA_MS;
    return 0;
  },
};

export type DefJulepe = DefJuego<ConfigJulepe, EstadoJulepe, AccionJulepe, VistaJulepe>;

/** Tiempo para leer lo que decide o descarta cada jugador de la IA. */
const PAUSA_DECISION_JULEPE_MS = 800;

export const DEF_JULEPE: DefJulepe = {
  id: 'julepe',
  nombre: T.menu.julepe,
  juego: julepe,
  configPorDefecto: CONFIG_JULEPE_POR_DEFECTO,
  ia: IAS.julepe,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== 'jugar' && antes.turno !== despues.asiento) return PAUSA_DECISION_JULEPE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefRemigio = DefJuego<ConfigRemigio, EstadoRemigio, AccionRemigio, VistaRemigio>;

/** Tiempo para ver qué roba, baja o descarta un rival. */
const PAUSA_REMIGIO_MS = 650;

export const DEF_REMIGIO: DefRemigio = {
  id: 'remigio',
  nombre: T.menu.remigio,
  juego: remigio,
  configPorDefecto: CONFIG_REMIGIO_POR_DEFECTO,
  ia: IAS.remigio,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_REMIGIO_MS : 0;
  },
};

export type DefTuteSubastado = DefJuego<
  ConfigTuteSubastado,
  EstadoTuteSubastado,
  AccionTuteSubastado,
  VistaTuteSubastado
>;

/** Tiempo para leer lo que puja o elige cada jugador de la IA. */
const PAUSA_SUBASTA_MS = 800;

export const DEF_TUTE_SUBASTADO: DefTuteSubastado = {
  id: 'tuteSubastado',
  nombre: T.menu.tuteSubastado,
  juego: tuteSubastado,
  configPorDefecto: CONFIG_TUTE_SUBASTADO_POR_DEFECTO,
  ia: IAS.tuteSubastado,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== 'bazas' && antes.turno !== despues.asiento) return PAUSA_SUBASTA_MS;
    const cante = despues.cantes.length > antes.cantes.length ? PAUSA_CANTE_MS : 0;
    return Math.max(cante, pausaBazas(antes, despues));
  },
};

export type DefCuatrola = DefJuego<ConfigCuatrola, EstadoCuatrola, AccionCuatrola, VistaCuatrola>;

export const DEF_CUATROLA: DefCuatrola = {
  id: 'cuatrola',
  nombre: T.menu.cuatrola,
  juego: cuatrola,
  configPorDefecto: CONFIG_CUATROLA_POR_DEFECTO,
  ia: IAS.cuatrola,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== 'bazas' && antes.turno !== despues.asiento) return PAUSA_SUBASTA_MS;
    // Al descubrirse el compañero, un momento para leerlo.
    if (antes.companero === null && despues.companero !== null) return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefMentiroso = DefJuego<
  ConfigMentiroso,
  EstadoMentiroso,
  AccionMentiroso,
  VistaMentiroso
>;

/** Tiempo para ver una bajada de la IA, y para leer lo descubierto en un «¡Mentiroso!». */
const PAUSA_BAJADA_MS = 700;
const PAUSA_REVELACION_MS = 1800;

export const DEF_MENTIROSO: DefMentiroso = {
  id: 'mentiroso',
  nombre: T.menu.mentiroso,
  juego: mentiroso,
  configPorDefecto: CONFIG_MENTIROSO_POR_DEFECTO,
  ia: IAS.mentiroso,
  // Marcar cartas no se pausa: solo bajar y desconfiar.
  pausaTras(antes, despues) {
    if (despues.revelaciones.length > antes.revelaciones.length) return PAUSA_REVELACION_MS;
    if (despues.bajadas.length > antes.bajadas.length) return PAUSA_BAJADA_MS;
    return 0;
  },
};

export type DefOchoLoco = DefJuego<ConfigOchoLoco, EstadoOchoLoco, AccionOchoLoco, VistaOchoLoco>;

/** Tiempo para ver la carta que juega la IA, y para ver que roba o pasa. */
const PAUSA_CARTA_OCHO_MS = 600;
const PAUSA_ROBAR_OCHO_MS = 400;

export const DEF_OCHO_LOCO: DefOchoLoco = {
  id: 'ochoLoco',
  nombre: T.menu.ochoLoco,
  juego: ochoLoco,
  configPorDefecto: CONFIG_OCHO_LOCO_POR_DEFECTO,
  ia: IAS.ochoLoco,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_CARTA_OCHO_MS;
    if (despues.descarte.length > antes.descarte.length) return PAUSA_CARTA_OCHO_MS;
    const cambia = despues.ultimas.some(
      (u, a) => JSON.stringify(u) !== JSON.stringify(antes.ultimas[a]),
    );
    return cambia ? PAUSA_ROBAR_OCHO_MS : 0;
  },
};

export type DefPicas = DefJuego<ConfigPicas, EstadoPicas, AccionPicas, VistaPicas>;

export const DEF_PICAS: DefPicas = {
  id: 'picas',
  nombre: T.menu.picas,
  juego: picas,
  configPorDefecto: CONFIG_PICAS_POR_DEFECTO,
  ia: IAS.picas,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza y apuesta.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase === 'apuesta' && antes.turno !== despues.asiento) return PAUSA_SUBASTA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefBlackjack = DefJuego<
  ConfigBlackjack,
  EstadoBlackjack,
  AccionBlackjack,
  VistaBlackjack
>;

/** Tiempo para ver cada carta o apuesta de la IA en el Blackjack. */
const PAUSA_BLACKJACK_MS = 600;

const cartasEnMesa = (v: VistaBlackjack) =>
  v.manos.reduce((s, ms) => s + ms.reduce((t, m) => t + m.cartas.length, 0), 0);

export const DEF_BLACKJACK: DefBlackjack = {
  id: 'blackjack',
  nombre: T.menu.blackjack,
  juego: blackjack,
  configPorDefecto: CONFIG_BLACKJACK_POR_DEFECTO,
  ia: IAS.blackjack,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    if (antes.turno === despues.asiento) return 0;
    const apuesta = despues.apuestas.filter((a) => a !== null).length;
    if (apuesta > antes.apuestas.filter((a) => a !== null).length) return PAUSA_BLACKJACK_MS;
    return cartasEnMesa(despues) > cartasEnMesa(antes) ? PAUSA_BLACKJACK_MS : 0;
  },
};

export type DefGinRummy = DefJuego<ConfigGinRummy, EstadoGinRummy, AccionGinRummy, VistaGinRummy>;

export const DEF_GIN_RUMMY: DefGinRummy = {
  id: 'ginRummy',
  nombre: T.menu.ginRummy,
  juego: ginRummy,
  configPorDefecto: CONFIG_GIN_RUMMY_POR_DEFECTO,
  ia: IAS.ginRummy,
  // Como en el Chinchón: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefRummy500 = DefJuego<ConfigRummy500, EstadoRummy500, AccionRummy500, VistaRummy500>;

export const DEF_RUMMY_500: DefRummy500 = {
  id: 'rummy500',
  nombre: T.menu.rummy500,
  juego: rummy500,
  configPorDefecto: CONFIG_RUMMY_500_POR_DEFECTO,
  ia: IAS.rummy500,
  // Como en el Remigio: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefHoldem = DefJuego<ConfigHoldem, EstadoHoldem, AccionHoldem, VistaHoldem>;

/** Tiempo para ver cada acción de la IA en el Texas Hold'em. */
const PAUSA_HOLDEM_MS = 700;

export const DEF_HOLDEM: DefHoldem = {
  id: 'holdem',
  nombre: T.menu.holdem,
  juego: holdem,
  configPorDefecto: CONFIG_HOLDEM_POR_DEFECTO,
  ia: IAS.holdem,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_HOLDEM_MS : 0;
  },
};

export type DefCulo = DefJuego<ConfigCulo, EstadoCulo, AccionCulo, VistaCulo>;

/** Tiempo para ver cada jugada de la IA en el Culo, y para ver que pasa. */
const PAUSA_CULO_MS = 750;
const PAUSA_PASE_CULO_MS = 400;

export const DEF_CULO: DefCulo = {
  id: 'culo',
  nombre: T.menu.culo,
  juego: culo,
  configPorDefecto: CONFIG_CULO_POR_DEFECTO,
  ia: IAS.culo,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion || accion.asiento === despues.asiento) {
      return 0;
    }
    if (accion.tipo === 'jugar') return PAUSA_CULO_MS;
    return accion.tipo === 'pasar' ? PAUSA_PASE_CULO_MS : 0;
  },
};

export type DefCanasta = DefJuego<ConfigCanasta, EstadoCanasta, AccionCanasta, VistaCanasta>;

/** Tiempo para ver cada jugada de la IA en la Canasta. */
const PAUSA_CANASTA_MS = 650;

export const DEF_CANASTA: DefCanasta = {
  id: 'canasta',
  nombre: T.menu.canasta,
  juego: canasta,
  configPorDefecto: CONFIG_CANASTA_POR_DEFECTO,
  ia: IAS.canasta,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_CANASTA_MS : 0;
  },
};

export type DefWhist = DefJuego<ConfigWhist, EstadoWhist, AccionWhist, VistaWhist>;

export const DEF_WHIST: DefWhist = {
  id: 'whist',
  nombre: T.menu.whist,
  juego: whist,
  configPorDefecto: CONFIG_WHIST_POR_DEFECTO,
  ia: IAS.whist,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefSevens = DefJuego<ConfigSevens, EstadoSevens, AccionSevens, VistaSevens>;

export const DEF_SEVENS: DefSevens = {
  id: 'sevens',
  nombre: T.menu.sevens,
  juego: sevens,
  configPorDefecto: CONFIG_SEVENS_POR_DEFECTO,
  ia: IAS.sevens,
  // El cierre de la mano lo detiene la propia mesa con el panel de resultado.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_CINQUILLO_MS : 0;
  },
};

export type DefCasino = DefJuego<ConfigCasino, EstadoCasino, AccionCasino, VistaCasino>;

export const DEF_CASINO: DefCasino = {
  id: 'casino',
  nombre: T.menu.casino,
  juego: casino,
  configPorDefecto: CONFIG_CASINO_POR_DEFECTO,
  ia: IAS.casino,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada jugada de un rival.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion || accion.asiento === despues.asiento) {
      return 0;
    }
    if (accion.barrida) return PAUSA_ESCOBA_MS;
    return accion.accion.tipo === 'recoger' ? PAUSA_JUGADA_MS : PAUSA_RIVAL_MS;
  },
};

export type DefDurak = DefJuego<ConfigDurak, EstadoDurak, AccionDurak, VistaDurak>;

/** Tiempo para ver cómo se cierra una ronda (al descarte o a la mano del defensor). */
const PAUSA_RONDA_DURAK_MS = 1000;

export const DEF_DURAK: DefDurak = {
  id: 'durak',
  nombre: T.menu.durak,
  juego: durak,
  configPorDefecto: CONFIG_DURAK_POR_DEFECTO,
  ia: IAS.durak,
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (antes.mesa.length > 0 && despues.mesa.length === 0) return PAUSA_RONDA_DURAK_MS;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefEuchre = DefJuego<ConfigEuchre, EstadoEuchre, AccionEuchre, VistaEuchre>;

export const DEF_EUCHRE: DefEuchre = {
  id: 'euchre',
  nombre: T.menu.euchre,
  juego: euchre,
  configPorDefecto: CONFIG_EUCHRE_POR_DEFECTO,
  ia: IAS.euchre,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza y cada
  // decisión de un rival al elegir el triunfo.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const accion = despues.ultimaAccion;
    const eligiendo =
      accion !== null && accion !== antes.ultimaAccion && accion.accion.tipo !== 'jugar';
    if (eligiendo && accion.asiento !== despues.asiento) return PAUSA_RIVAL_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefBigTwo = DefJuego<ConfigBigTwo, EstadoBigTwo, AccionBigTwo, VistaBigTwo>;

export const DEF_BIG_TWO: DefBigTwo = {
  id: 'bigTwo',
  nombre: T.menu.bigTwo,
  juego: bigTwo,
  configPorDefecto: CONFIG_BIG_TWO_POR_DEFECTO,
  ia: IAS.bigTwo,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada jugada de un rival.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefCribbage = DefJuego<ConfigCribbage, EstadoCribbage, AccionCribbage, VistaCribbage>;

/** Tiempo para ver la carta y los puntos de una jugada con puntos. */
const PAUSA_PUNTOS_CRIBBAGE_MS = 1000;

export const DEF_CRIBBAGE: DefCribbage = {
  id: 'cribbage',
  nombre: T.menu.cribbage,
  juego: cribbage,
  configPorDefecto: CONFIG_CRIBBAGE_POR_DEFECTO,
  ia: IAS.cribbage,
  // El cierre de la mano lo detiene la propia mesa con el recuento; aquí, cada jugada del rival.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (accion.puntos.length > 0) return PAUSA_PUNTOS_CRIBBAGE_MS;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefBelote = DefJuego<ConfigBelote, EstadoBelote, AccionBelote, VistaBelote>;

export const DEF_BELOTE: DefBelote = {
  id: 'belote',
  nombre: T.menu.belote,
  juego: belote,
  configPorDefecto: CONFIG_BELOTE_POR_DEFECTO,
  ia: IAS.belote,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza y cada
  // decisión de un rival al elegir el triunfo.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const accion = despues.ultimaAccion;
    const eligiendo =
      accion !== null && accion !== antes.ultimaAccion && accion.accion.tipo !== 'jugar';
    if (eligiendo && accion.asiento !== despues.asiento) return PAUSA_RIVAL_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefSchnapsen = DefJuego<
  ConfigSchnapsen,
  EstadoSchnapsen,
  AccionSchnapsen,
  VistaSchnapsen
>;

export const DEF_SCHNAPSEN: DefSchnapsen = {
  id: 'schnapsen',
  nombre: T.menu.schnapsen,
  juego: schnapsen,
  configPorDefecto: CONFIG_SCHNAPSEN_POR_DEFECTO,
  ia: IAS.schnapsen,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza y cada cambio,
  // cante o cierre del rival.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const accion = despues.ultimaAccion;
    const decide =
      accion !== null && accion !== antes.ultimaAccion && accion.accion.tipo !== 'jugar';
    if (decide && accion.asiento !== despues.asiento) return PAUSA_RIVAL_MS;
    return pausaBazas(antes, despues);
  },
};

/** El Sixty-six: la variante del Schnapsen con 24 cartas, entrada propia en el menú. */
export const DEF_SIXTY_SIX: DefSchnapsen = {
  ...DEF_SCHNAPSEN,
  id: 'sixtySix',
  nombre: T.menu.sixtySix,
  configPorDefecto: CONFIG_SIXTY_SIX,
};

export type DefSkat = DefJuego<ConfigSkat, EstadoSkat, AccionSkat, VistaSkat>;

export const DEF_SKAT: DefSkat = {
  id: 'skat',
  nombre: T.menu.skat,
  juego: skat,
  configPorDefecto: CONFIG_SKAT_POR_DEFECTO,
  ia: IAS.skat,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza y cada
  // decisión de un rival en la subasta, con el Skat o al declarar.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const accion = despues.ultimaAccion;
    const decide =
      accion !== null && accion !== antes.ultimaAccion && accion.accion.tipo !== 'jugar';
    if (decide && accion.asiento !== despues.asiento) return PAUSA_RIVAL_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefOhHell = DefJuego<ConfigOhHell, EstadoOhHell, AccionOhHell, VistaOhHell>;

export const DEF_OH_HELL: DefOhHell = {
  id: 'ohHell',
  nombre: T.menu.ohHell,
  juego: ohHell,
  configPorDefecto: CONFIG_OH_HELL_POR_DEFECTO,
  ia: IAS.ohHell,
  // El cierre de la mano lo detiene la propia mesa con el resultado; aquí, cada apuesta de un
  // rival y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const apostador = despues.apuestas.findIndex(
      (a, i) => a !== null && antes.apuestas[i] === null,
    );
    if (apostador !== -1 && apostador !== despues.asiento) return PAUSA_APUESTA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefSpiteMalice = DefJuego<
  ConfigSpiteMalice,
  EstadoSpiteMalice,
  AccionSpiteMalice,
  VistaSpiteMalice
>;

export const DEF_SPITE_MALICE: DefSpiteMalice = {
  id: 'spiteMalice',
  nombre: T.menu.spiteMalice,
  juego: spiteMalice,
  configPorDefecto: CONFIG_SPITE_MALICE_POR_DEFECTO,
  ia: IAS.spiteMalice,
  // Cada jugada del rival, para verla.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefBridge = DefJuego<ConfigBridge, EstadoBridge, AccionBridge, VistaBridge>;

export const DEF_BRIDGE: DefBridge = {
  id: 'bridge',
  nombre: T.menu.bridge,
  juego: bridge,
  configPorDefecto: CONFIG_BRIDGE_POR_DEFECTO,
  ia: IAS.bridge,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada declaración de la
  // IA en la subasta y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase === 'subasta' && antes.turno !== null) {
      const actor = actorBridge({ fase: antes.fase, turno: antes.turno, contrato: antes.contrato });
      return actor !== despues.asiento ? PAUSA_SUBASTA_MS : 0;
    }
    return pausaBazas(antes, despues);
  },
};

export type DefPesca = DefJuego<ConfigPesca, EstadoPesca, AccionPesca, VistaPesca>;

/** Tiempo para leer lo que pide un jugador de la IA y lo que pasa. */
const PAUSA_PETICION_MS = 1000;

export const DEF_PESCA: DefPesca = {
  id: 'pesca',
  nombre: T.menu.pesca,
  juego: pesca,
  configPorDefecto: CONFIG_PESCA_POR_DEFECTO,
  ia: IAS.pesca,
  // Cada petición de otro jugador, para leer el aviso.
  pausaTras(antes, despues) {
    const nuevas = despues.registro.slice(antes.registro.length);
    return nuevas.some((r) => r.tipo === 'pedir' && r.asiento !== despues.asiento)
      ? PAUSA_PETICION_MS
      : 0;
  },
};

export type DefKingsCorner = DefJuego<
  ConfigKingsCorner,
  EstadoKingsCorner,
  AccionKingsCorner,
  VistaKingsCorner
>;

export const DEF_KINGS_CORNER: DefKingsCorner = {
  id: 'kingsCorner',
  nombre: T.menu.kingsCorner,
  juego: kingsCorner,
  configPorDefecto: CONFIG_KINGS_CORNER_POR_DEFECTO,
  ia: IAS.kingsCorner,
  // Cada jugada de un rival, para verla.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefBezique = DefJuego<ConfigBezique, EstadoBezique, AccionBezique, VistaBezique>;

export const DEF_BEZIQUE: DefBezique = {
  id: 'bezique',
  nombre: T.menu.bezique,
  juego: bezique,
  configPorDefecto: CONFIG_BEZIQUE_POR_DEFECTO,
  ia: IAS.bezique,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada cante del rival y
  // cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const cante = despues.cantes.length > antes.cantes.length ? PAUSA_CANTE_MS : 0;
    const baza = despues.ultimaBaza !== antes.ultimaBaza && despues.ultimaBaza !== null;
    return Math.max(cante, baza ? PAUSA_BAZA_MS : 0);
  },
};

export type DefDoppelkopf = DefJuego<
  ConfigDoppelkopf,
  EstadoDoppelkopf,
  AccionDoppelkopf,
  VistaDoppelkopf
>;

export const DEF_DOPPELKOPF: DefDoppelkopf = {
  id: 'doppelkopf',
  nombre: T.menu.doppelkopf,
  juego: doppelkopf,
  configPorDefecto: CONFIG_DOPPELKOPF_POR_DEFECTO,
  ia: IAS.doppelkopf,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada anuncio, el juego
  // que sale de las reservas y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const anuncio = despues.anuncios.length > antes.anuncios.length;
    const especial =
      antes.fase === 'reservas' && despues.fase === 'bazas' && despues.juego !== 'normal';
    if (anuncio || especial) return PAUSA_CANTE_MS;
    return despues.bazas.length > antes.bazas.length ? PAUSA_BAZA_MS : 0;
  },
};

export type DefTarot = DefJuego<ConfigTarot, EstadoTarot, AccionTarot, VistaTarot>;

export const DEF_TAROT: DefTarot = {
  id: 'tarot',
  nombre: T.menu.tarot,
  juego: tarot,
  configPorDefecto: CONFIG_TAROT_POR_DEFECTO,
  ia: IAS.tarot,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada dicho de un rival
  // en la subasta, el perro, cada poignée y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const dicho = despues.dichos.findIndex((d, i) => d !== null && antes.dichos[i] === null);
    if (dicho !== -1 && dicho !== despues.asiento) return PAUSA_APUESTA_MS;
    const perro = antes.fase !== 'descarte' && despues.fase === 'descarte';
    if (perro || despues.poignees.length > antes.poignees.length) return PAUSA_CANTE_MS;
    return despues.bazas.length > antes.bazas.length ? PAUSA_BAZA_MS : 0;
  },
};

export type DefSueca = DefJuego<ConfigSueca, EstadoSueca, AccionSueca, VistaSueca>;

export const DEF_SUECA: DefSueca = {
  id: 'sueca',
  nombre: T.menu.sueca,
  juego: sueca,
  configPorDefecto: CONFIG_SUECA_POR_DEFECTO,
  ia: IAS.sueca,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefPiquet = DefJuego<ConfigPiquet, EstadoPiquet, AccionPiquet, VistaPiquet>;

export const DEF_PIQUET: DefPiquet = {
  id: 'piquet',
  nombre: T.menu.piquet,
  juego: piquet,
  configPorDefecto: CONFIG_PIQUET_POR_DEFECTO,
  ia: IAS.piquet,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, las declaraciones y
  // cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase === 'cambio' && despues.fase === 'bazas') return PAUSA_CANTE_MS;
    return despues.ultimaBaza !== antes.ultimaBaza && despues.ultimaBaza !== null
      ? PAUSA_BAZA_MS
      : 0;
  },
};

export type DefJass = DefJuego<ConfigJass, EstadoJass, AccionJass, VistaJass>;

export const DEF_JASS: DefJass = {
  id: 'jass',
  nombre: T.menu.jass,
  juego: jass,
  configPorDefecto: CONFIG_JASS_POR_DEFECTO,
  ia: IAS.jass,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la elección y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase === 'eleccion' && despues.fase === 'bazas') return PAUSA_CANTE_MS;
    return despues.ultimaBaza !== antes.ultimaBaza && despues.ultimaBaza !== null
      ? PAUSA_BAZA_MS
      : 0;
  },
};

export type DefKlaverjas = DefJuego<
  ConfigKlaverjas,
  EstadoKlaverjas,
  AccionKlaverjas,
  VistaKlaverjas
>;

export const DEF_KLAVERJAS: DefKlaverjas = {
  id: 'klaverjas',
  nombre: T.menu.klaverjas,
  juego: klaverjas,
  configPorDefecto: CONFIG_KLAVERJAS_POR_DEFECTO,
  ia: IAS.klaverjas,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, el triunfo y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== 'bazas' && despues.fase === 'bazas') return PAUSA_CANTE_MS;
    return despues.ultimaBaza !== antes.ultimaBaza && despues.ultimaBaza !== null
      ? PAUSA_BAZA_MS
      : 0;
  },
};

export type DefBarbu = DefJuego<ConfigBarbu, EstadoBarbu, AccionBarbu, VistaBarbu>;

export const DEF_BARBU: DefBarbu = {
  id: 'barbu',
  nombre: T.menu.barbu,
  juego: barbu,
  configPorDefecto: CONFIG_BARBU_POR_DEFECTO,
  ia: IAS.barbu,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, el contrato, cada baza
  // y cada jugada ajena del dominó.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase === 'contrato' || antes.fase === 'triunfo') return 0;
    if (despues.fase === 'domino') {
      return antes.turno !== despues.asiento && antes.turno !== despues.turno
        ? PAUSA_CINQUILLO_MS
        : 0;
    }
    return despues.ultimaBaza !== antes.ultimaBaza && despues.ultimaBaza !== null
      ? PAUSA_BAZA_MS
      : 0;
  },
};

export type DefFiveHundred = DefJuego<
  ConfigFiveHundred,
  EstadoFiveHundred,
  AccionFiveHundred,
  VistaFiveHundred
>;

export const DEF_FIVE_HUNDRED: DefFiveHundred = {
  id: 'fiveHundred',
  nombre: T.menu.fiveHundred,
  juego: fiveHundred,
  configPorDefecto: CONFIG_FIVE_HUNDRED_POR_DEFECTO,
  ia: IAS.fiveHundred,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada puja y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase === 'subasta') {
      return JSON.stringify(antes.pujas) !== JSON.stringify(despues.pujas) ? PAUSA_SUBASTA_MS : 0;
    }
    return despues.ultimaBaza !== antes.ultimaBaza && despues.ultimaBaza !== null
      ? PAUSA_BAZA_MS
      : 0;
  },
};

export type DefScopa = DefJuego<ConfigScopa, EstadoScopa, AccionScopa, VistaScopa>;

export const DEF_SCOPA: DefScopa = {
  id: 'scopa',
  nombre: T.menu.scopa,
  juego: scopa,
  configPorDefecto: CONFIG_SCOPA_POR_DEFECTO,
  ia: IAS.scopa,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const jugada = despues.ultimaJugada;
    if (jugada === null || jugada === antes.ultimaJugada) return 0;
    if (jugada.scopa) return PAUSA_ESCOBA_MS;
    return jugada.captura.length > 0 ? PAUSA_JUGADA_MS : 0;
  },
};

export type DefTressette = DefJuego<
  ConfigTressette,
  EstadoTressette,
  AccionTressette,
  VistaTressette
>;

export const DEF_TRESSETTE: DefTressette = {
  id: 'tressette',
  nombre: T.menu.tressette,
  juego: tressette,
  configPorDefecto: CONFIG_TRESSETTE_POR_DEFECTO,
  ia: IAS.tressette,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefSchafkopf = DefJuego<
  ConfigSchafkopf,
  EstadoSchafkopf,
  AccionSchafkopf,
  VistaSchafkopf
>;

export const DEF_SCHAFKOPF: DefSchafkopf = {
  id: 'schafkopf',
  nombre: T.menu.schafkopf,
  juego: schafkopf,
  configPorDefecto: CONFIG_SCHAFKOPF_POR_DEFECTO,
  ia: IAS.schafkopf,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada anuncio y cada
  // baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (despues.anuncios.length > antes.anuncios.length) return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefTruco = DefJuego<ConfigTruco, EstadoTruco, AccionTruco, VistaTruco>;

export const DEF_TRUCO: DefTruco = {
  id: 'truco',
  nombre: T.menu.truco,
  juego: truco,
  configPorDefecto: CONFIG_TRUCO_POR_DEFECTO,
  ia: IAS.truco,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, la última baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const apuesta =
      antes.envido.estado !== despues.envido.estado ||
      antes.envido.cantos.length !== despues.envido.cantos.length ||
      antes.truco.nivel !== despues.truco.nivel ||
      antes.truco.pendiente !== despues.truco.pendiente;
    if (apuesta && antes.turno !== despues.asiento) return PAUSA_APUESTA_TRUC_MS;
    if (despues.bazasJugadas.length > antes.bazasJugadas.length) return PAUSA_BAZA_MS;
    return 0;
  },
};

export type DefPreference = DefJuego<
  ConfigPreference,
  EstadoPreference,
  AccionPreference,
  VistaPreference
>;

export const DEF_PREFERENCE: DefPreference = {
  id: 'preference',
  nombre: T.menu.preference,
  juego: preference,
  configPorDefecto: CONFIG_PREFERENCE_POR_DEFECTO,
  ia: IAS.preference,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada puja, el whist y
  // cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.pujas) !== JSON.stringify(despues.pujas) ||
      JSON.stringify(antes.whist) !== JSON.stringify(despues.whist) ||
      (antes.contrato === null && despues.contrato !== null);
    if (dicho) return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefCuarenta = DefJuego<ConfigCuarenta, EstadoCuarenta, AccionCuarenta, VistaCuarenta>;

export const DEF_CUARENTA: DefCuarenta = {
  id: 'cuarenta',
  nombre: T.menu.cuarenta,
  juego: cuarenta,
  configPorDefecto: CONFIG_CUARENTA_POR_DEFECTO,
  ia: IAS.cuarenta,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const jugada = despues.ultimaJugada;
    if (jugada === null || jugada === antes.ultimaJugada) return 0;
    if (jugada.caida || jugada.limpia) return PAUSA_ESCOBA_MS;
    return jugada.captura.length > 0 ? PAUSA_JUGADA_MS : 0;
  },
};

export type DefPishti = DefJuego<ConfigPishti, EstadoPishti, AccionPishti, VistaPishti>;

export const DEF_PISHTI: DefPishti = {
  id: 'pishti',
  nombre: T.menu.pishti,
  juego: pishti,
  configPorDefecto: CONFIG_PISHTI_POR_DEFECTO,
  ia: IAS.pishti,
  // El cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const jugada = despues.ultimaJugada;
    if (jugada === null || jugada === antes.ultimaJugada) return 0;
    if (jugada.pishti > 0) return PAUSA_ESCOBA_MS;
    return jugada.llevadas.length > 0 ? PAUSA_JUGADA_MS : 0;
  },
};

export type DefEcarte = DefJuego<ConfigEcarte, EstadoEcarte, AccionEcarte, VistaEcarte>;

export const DEF_ECARTE: DefEcarte = {
  id: 'ecarte',
  nombre: T.menu.ecarte,
  juego: ecarte,
  configPorDefecto: CONFIG_ECARTE_POR_DEFECTO,
  ia: IAS.ecarte,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada decisión del
  // cambio y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== despues.fase && despues.fase !== 'descarte') return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefTysiacha = DefJuego<ConfigTysiacha, EstadoTysiacha, AccionTysiacha, VistaTysiacha>;

export const DEF_TYSIACHA: DefTysiacha = {
  id: 'tysiacha',
  nombre: T.menu.tysiacha,
  juego: tysiacha,
  configPorDefecto: CONFIG_TYSIACHA_POR_DEFECTO,
  ia: IAS.tysiacha,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada puja, el contrato
  // y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.pujas) !== JSON.stringify(despues.pujas) ||
      (antes.fase === 'contrato' && despues.fase === 'bazas');
    if (dicho) return PAUSA_CANTE_MS;
    return pausaBazas(
      { bazas: antes.bazasGanadas, resultadosManos: antes.resultadosManos },
      { bazas: despues.bazasGanadas, resultadosManos: despues.resultadosManos },
    );
  },
};

export type DefSheepshead = DefJuego<
  ConfigSheepshead,
  EstadoSheepshead,
  AccionSheepshead,
  VistaSheepshead
>;

export const DEF_SHEEPSHEAD: DefSheepshead = {
  id: 'sheepshead',
  nombre: T.menu.sheepshead,
  juego: sheepshead,
  configPorDefecto: CONFIG_SHEEPSHEAD_POR_DEFECTO,
  ia: IAS.sheepshead,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, coger o pasar y cada
  // baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.pasados) !== JSON.stringify(despues.pasados) ||
      antes.picker !== despues.picker;
    if (dicho) return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefRentz = DefJuego<ConfigRentz, EstadoRentz, AccionRentz, VistaRentz>;

export const DEF_RENTZ: DefRentz = {
  id: 'rentz',
  nombre: T.menu.rentz,
  juego: rentz,
  configPorDefecto: CONFIG_RENTZ_POR_DEFECTO,
  ia: IAS.rentz,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, el contrato, cada baza
  // y cada jugada del dominó.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.contrato === null && despues.contrato !== null) return PAUSA_CANTE_MS;
    if (despues.fase === 'domino') return PAUSA_CANTE_MS;
    return despues.bazasJugadas > antes.bazasJugadas ? PAUSA_BAZA_MS : 0;
  },
};

export type DefBourre = DefJuego<ConfigBourre, EstadoBourre, AccionBourre, VistaBourre>;

export const DEF_BOURRE: DefBourre = {
  id: 'bourre',
  nombre: T.menu.bourre,
  juego: bourre,
  configPorDefecto: CONFIG_BOURRE_POR_DEFECTO,
  ia: IAS.bourre,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, jugar o pasar, cada
  // cambio y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.juega) !== JSON.stringify(despues.juega) ||
      JSON.stringify(antes.cambiadas) !== JSON.stringify(despues.cambiadas);
    if (dicho) return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefTresillo = DefJuego<ConfigTresillo, EstadoTresillo, AccionTresillo, VistaTresillo>;

export const DEF_TRESILLO: DefTresillo = {
  id: 'tresillo',
  nombre: T.menu.tresillo,
  juego: tresillo,
  configPorDefecto: CONFIG_TRESILLO_POR_DEFECTO,
  ia: IAS.tresillo,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada puja, el triunfo,
  // cada cambio y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.pujas) !== JSON.stringify(despues.pujas) ||
      antes.triunfo !== despues.triunfo ||
      JSON.stringify(antes.cambiadas) !== JSON.stringify(despues.cambiadas);
    if (dicho) return PAUSA_CANTE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefConquian = DefJuego<ConfigConquian, EstadoConquian, AccionConquian, VistaConquian>;

export const DEF_CONQUIAN: DefConquian = {
  id: 'conquian',
  nombre: T.menu.conquian,
  juego: conquian,
  configPorDefecto: CONFIG_CONQUIAN_POR_DEFECTO,
  ia: IAS.conquian,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada jugada del rival.
  pausaTras(antes, despues) {
    return antes.turno !== null && antes.turno !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefTreintaYUno = DefJuego<
  ConfigTreintaYUno,
  EstadoTreintaYUno,
  AccionTreintaYUno,
  VistaTreintaYUno
>;

export const DEF_TREINTA_Y_UNO: DefTreintaYUno = {
  id: 'treintaYUno',
  nombre: T.menu.treintaYUno,
  juego: treintaYUno,
  configPorDefecto: CONFIG_TREINTA_Y_UNO_POR_DEFECTO,
  ia: IAS.treintaYUno,
  // El cierre de la ronda lo detiene la propia mesa con el resumen; aquí, cada jugada ajena.
  pausaTras(antes, despues) {
    return antes.turno !== null && antes.turno !== despues.asiento ? PAUSA_RIVAL_MS : 0;
  },
};

export type DefTwentyNine = DefJuego<
  ConfigTwentyNine,
  EstadoTwentyNine,
  AccionTwentyNine,
  VistaTwentyNine
>;

export const DEF_TWENTY_NINE: DefTwentyNine = {
  id: 'twentyNine',
  nombre: T.menu.twentyNine,
  juego: twentyNine,
  configPorDefecto: CONFIG_TWENTY_NINE_POR_DEFECTO,
  ia: IAS.twentyNine,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada puja, el triunfo,
  // doblar, pedir el triunfo, la pareja y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (JSON.stringify(antes.ultimaBaza) !== JSON.stringify(despues.ultimaBaza))
      return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.pujas) !== JSON.stringify(despues.pujas) ||
      antes.fase !== despues.fase ||
      antes.multiplicador !== despues.multiplicador ||
      antes.descubierto !== despues.descubierto ||
      antes.pareja !== despues.pareja;
    return dicho ? PAUSA_CANTE_MS : 0;
  },
};

export type DefBriscolaChiamata = DefJuego<
  ConfigBriscolaChiamata,
  EstadoBriscolaChiamata,
  AccionBriscolaChiamata,
  VistaBriscolaChiamata
>;

export const DEF_BRISCOLA_CHIAMATA: DefBriscolaChiamata = {
  id: 'briscolaChiamata',
  nombre: T.menu.briscolaChiamata,
  juego: briscolaChiamata,
  configPorDefecto: CONFIG_BRISCOLA_CHIAMATA_POR_DEFECTO,
  ia: IAS.briscolaChiamata,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada puja, la llamada,
  // el compañero que se descubre y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (JSON.stringify(antes.ultimaBaza) !== JSON.stringify(despues.ultimaBaza))
      return PAUSA_BAZA_MS;
    const dicho =
      JSON.stringify(antes.pujas) !== JSON.stringify(despues.pujas) ||
      antes.fase !== despues.fase ||
      antes.descubierto !== despues.descubierto;
    return dicho ? PAUSA_CANTE_MS : 0;
  },
};

export type DefHandAndFoot = DefJuego<
  ConfigHandAndFoot,
  EstadoHandAndFoot,
  AccionHandAndFoot,
  VistaHandAndFoot
>;

export const DEF_HAND_AND_FOOT: DefHandAndFoot = {
  id: 'handAndFoot',
  nombre: T.menu.handAndFoot,
  juego: handAndFoot,
  configPorDefecto: CONFIG_HAND_AND_FOOT_POR_DEFECTO,
  ia: IAS.handAndFoot,
  // El cierre de la ronda lo detiene la propia mesa con el resumen; como en la Canasta.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosRondas.length > antes.resultadosRondas.length) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_CANASTA_MS : 0;
  },
};

export type DefPolignac = DefJuego<ConfigPolignac, EstadoPolignac, AccionPolignac, VistaPolignac>;

export const DEF_POLIGNAC: DefPolignac = {
  id: 'polignac',
  nombre: T.menu.polignac,
  juego: polignac,
  configPorDefecto: CONFIG_POLIGNAC_POR_DEFECTO,
  ia: IAS.polignac,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, el general y cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.general === null && despues.general !== null) return PAUSA_CANTE_MS;
    return despues.bazasJugadas > antes.bazasJugadas ? PAUSA_BAZA_MS : 0;
  },
};

export type DefPokerCinco = DefJuego<
  ConfigPokerCinco,
  EstadoPokerCinco,
  AccionPokerCinco,
  VistaPokerCinco
>;

export const DEF_POKER_CINCO: DefPokerCinco = {
  id: 'pokerCinco',
  nombre: T.menu.pokerCinco,
  juego: pokerCinco,
  configPorDefecto: CONFIG_POKER_CINCO_POR_DEFECTO,
  ia: IAS.pokerCinco,
  // Como en el Hold'em: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_HOLDEM_MS : 0;
  },
};

export type DefCasitaRobada = DefJuego<
  ConfigCasitaRobada,
  EstadoCasitaRobada,
  AccionCasitaRobada,
  VistaCasitaRobada
>;

/** Tiempo para ver cada jugada ajena en la Casita robada. */
const PAUSA_CASITA_MS = 800;

export const DEF_CASITA_ROBADA: DefCasitaRobada = {
  id: 'casitaRobada',
  nombre: T.menu.casitaRobada,
  juego: casitaRobada,
  configPorDefecto: CONFIG_CASITA_ROBADA_POR_DEFECTO,
  ia: IAS.casitaRobada,
  pausaTras(antes, despues) {
    const jugada = despues.ultimaJugada;
    if (jugada === null || jugada === antes.ultimaJugada) return 0;
    return jugada.asiento !== despues.asiento ? PAUSA_CASITA_MS : 0;
  },
};

export type DefBurroBazas = DefJuego<
  ConfigBurroBazas,
  EstadoBurroBazas,
  AccionBurroBazas,
  VistaBurroBazas
>;

/** Tiempo para ver que un rival roba o pasa en el Burro de bazas. */
const PAUSA_ROBO_MS = 900;

export const DEF_BURRO_BAZAS: DefBurroBazas = {
  id: 'burroBazas',
  nombre: T.menu.burroBazas,
  juego: burroBazas,
  configPorDefecto: CONFIG_BURRO_BAZAS_POR_DEFECTO,
  ia: IAS.burroBazas,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza y cada robo ajeno.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (despues.bazasJugadas > antes.bazasJugadas) return PAUSA_BAZA_MS;
    const otro = (a: number) => a !== despues.asiento;
    const robo = despues.robadas.some((r, a) => otro(a) && r > (antes.robadas[a] ?? 0));
    const paso = despues.pasaron.some((a) => otro(a) && !antes.pasaron.includes(a));
    return robo || paso ? PAUSA_ROBO_MS : 0;
  },
};

export type DefManilla = DefJuego<ConfigManilla, EstadoManilla, AccionManilla, VistaManilla>;

export const DEF_MANILLA: DefManilla = {
  id: 'manilla',
  nombre: T.menu.manilla,
  juego: manilla,
  configPorDefecto: CONFIG_MANILLA_POR_DEFECTO,
  ia: IAS.manilla,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefTuteGanaPierde = DefJuego<
  ConfigTuteGanaPierde,
  EstadoTuteGanaPierde,
  AccionTuteGanaPierde,
  VistaTuteGanaPierde
>;

export const DEF_TUTE_GANA_PIERDE: DefTuteGanaPierde = {
  id: 'tuteGanaPierde',
  nombre: T.menu.tuteGanaPierde,
  juego: tuteGanaPierde,
  configPorDefecto: CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
  ia: IAS.tuteGanaPierde,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefCuarentaYTres = DefJuego<
  ConfigCuarentaYTres,
  EstadoCuarentaYTres,
  AccionCuarentaYTres,
  VistaCuarentaYTres
>;

export const DEF_CUARENTA_Y_TRES: DefCuarentaYTres = {
  id: 'cuarentaYTres',
  nombre: T.menu.cuarentaYTres,
  juego: cuarentaYTres,
  configPorDefecto: CONFIG_CUARENTA_Y_TRES_POR_DEFECTO,
  ia: IAS.cuarentaYTres,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefCuatroSeises = DefJuego<
  ConfigCuatroSeises,
  EstadoCuatroSeises,
  AccionCuatroSeises,
  VistaCuatroSeises
>;

export const DEF_CUATRO_SEISES: DefCuatroSeises = {
  id: 'cuatroSeises',
  nombre: T.menu.cuatroSeises,
  juego: cuatroSeises,
  configPorDefecto: CONFIG_CUATRO_SEISES_POR_DEFECTO,
  ia: IAS.cuatroSeises,
  // Como en el Cinquillo: el cierre de la mano lo detiene la mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return PAUSA_CINQUILLO_MS;
  },
};

export type DefCirulla = DefJuego<ConfigCirulla, EstadoCirulla, AccionCirulla, VistaCirulla>;

export const DEF_CIRULLA: DefCirulla = {
  id: 'cirulla',
  nombre: T.menu.cirulla,
  juego: cirulla,
  configPorDefecto: CONFIG_CIRULLA_POR_DEFECTO,
  ia: IAS.cirulla,
  // Como en la Scopa: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const jugada = despues.ultimaJugada;
    if (jugada === null || jugada === antes.ultimaJugada) return 0;
    if (jugada.scopa) return PAUSA_ESCOBA_MS;
    return jugada.captura.length > 0 ? PAUSA_JUGADA_MS : 0;
  },
};

export type DefRams = DefJuego<ConfigRams, EstadoRams, AccionRams, VistaRams>;

export const DEF_RAMS: DefRams = {
  id: 'rams',
  nombre: T.menu.rams,
  juego: rams,
  configPorDefecto: CONFIG_RAMS_POR_DEFECTO,
  ia: IAS.rams,
  // El cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefEscaleraCuarenta = DefJuego<
  ConfigEscaleraCuarenta,
  EstadoEscaleraCuarenta,
  AccionEscaleraCuarenta,
  VistaEscaleraCuarenta
>;

export const DEF_ESCALERA_CUARENTA: DefEscaleraCuarenta = {
  id: 'escaleraCuarenta',
  nombre: T.menu.escaleraCuarenta,
  juego: escaleraACuarenta,
  configPorDefecto: CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
  ia: IAS.escaleraCuarenta,
  // Como en el Remigio: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_REMIGIO_MS : 0;
  },
};

export type DefBoston = DefJuego<ConfigBoston, EstadoBoston, AccionBoston, VistaBoston>;

export const DEF_BOSTON: DefBoston = {
  id: 'boston',
  nombre: T.menu.boston,
  juego: boston,
  configPorDefecto: CONFIG_BOSTON_POR_DEFECTO,
  ia: IAS.boston,
  // Como en el Whist: el cierre de la mano lo detiene la propia mesa con el resumen; aquí, cada baza.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefCrapette = DefJuego<ConfigCrapette, EstadoCrapette, AccionCrapette, VistaCrapette>;

/** Tiempo para ver cada carta que mueve el rival: sus turnos son largos. */
const PAUSA_CRAPETTE_MS = 450;

export const DEF_CRAPETTE: DefCrapette = {
  id: 'crapette',
  nombre: T.menu.crapette,
  juego: crapette,
  configPorDefecto: CONFIG_CRAPETTE_POR_DEFECTO,
  ia: IAS.crapette,
  // Cada jugada del rival, para verla.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_CRAPETTE_MS : 0;
  },
};

export type DefCuatroEnRaya = DefJuego<
  ConfigCuatroEnRaya,
  EstadoCuatroEnRaya,
  AccionCuatroEnRaya,
  VistaCuatroEnRaya
>;

/** Tiempo para ver caer la ficha del rival antes de poder jugar. */
const PAUSA_CUATRO_MS = 350;

export const DEF_CUATRO_EN_RAYA: DefCuatroEnRaya = {
  id: 'cuatroEnRaya',
  nombre: T.menu.cuatroEnRaya,
  juego: cuatroEnRaya,
  configPorDefecto: CONFIG_CUATRO_EN_RAYA_POR_DEFECTO,
  ia: IAS.cuatroEnRaya,
  // La ficha del rival, para verla caer; el fin de la ronda lo detiene la propia mesa.
  pausaTras(antes, despues) {
    if (despues.rondas.length > antes.rondas.length) return 0;
    const jugo = despues.ultima !== null && despues.ultima !== antes.ultima;
    return jugo && despues.turno === despues.asiento ? PAUSA_CUATRO_MS : 0;
  },
};

export type DefDomino = DefJuego<ConfigDomino, EstadoDomino, AccionDomino, VistaDomino>;

/** Tiempo para ver cada ficha que ponen los rivales. */
const PAUSA_DOMINO_MS = 600;

export const DEF_DOMINO: DefDomino = {
  id: 'domino',
  nombre: T.menu.domino,
  juego: domino,
  configPorDefecto: CONFIG_DOMINO_POR_DEFECTO,
  ia: IAS.domino,
  // Cada jugada de los rivales, para verla; el cierre de la mano lo detiene la mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_DOMINO_MS : 0;
  },
};

export type DefMatador = DefJuego<ConfigMatador, EstadoMatador, AccionMatador, VistaMatador>;

export const DEF_MATADOR: DefMatador = {
  id: 'matador',
  nombre: T.menu.matador,
  juego: matador,
  configPorDefecto: CONFIG_MATADOR_POR_DEFECTO,
  ia: IAS.matador,
  // Como en el Dominó: cada jugada de los rivales, para verla.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_DOMINO_MS : 0;
  },
};

export type DefTrenMexicano = DefJuego<
  ConfigTrenMexicano,
  EstadoTrenMexicano,
  AccionTrenMexicano,
  VistaTrenMexicano
>;

export const DEF_TREN_MEXICANO: DefTrenMexicano = {
  id: 'trenMexicano',
  nombre: T.menu.trenMexicano,
  juego: trenMexicano,
  configPorDefecto: CONFIG_TREN_MEXICANO_POR_DEFECTO,
  ia: IAS.trenMexicano,
  // Como en el Dominó: cada jugada de los rivales, para verla.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_DOMINO_MS : 0;
  },
};

export type DefGarrafina = DefJuego<
  ConfigGarrafina,
  EstadoGarrafina,
  AccionGarrafina,
  VistaGarrafina
>;

export const DEF_GARRAFINA: DefGarrafina = {
  id: 'garrafina',
  nombre: T.menu.garrafina,
  juego: garrafina,
  configPorDefecto: CONFIG_GARRAFINA_POR_DEFECTO,
  ia: IAS.garrafina,
  // Como en el Dominó: cada jugada de los rivales, para verla.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_DOMINO_MS : 0;
  },
};

export type DefGenerala = DefJuego<ConfigGenerala, EstadoGenerala, AccionGenerala, VistaGenerala>;

/** Tiempo para ver cada tirada de los rivales y lo que apuntan. */
const PAUSA_GENERALA_MS = 700;

export const DEF_GENERALA: DefGenerala = {
  id: 'generala',
  nombre: T.menu.generala,
  juego: generala,
  configPorDefecto: CONFIG_GENERALA_POR_DEFECTO,
  ia: IAS.generala,
  // Cada tirada y cada casilla de los rivales, para verlas.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_GENERALA_MS : 0;
  },
};

export type DefPoquerDados = DefJuego<
  ConfigPoquerDados,
  EstadoPoquerDados,
  AccionPoquerDados,
  VistaPoquerDados
>;

export const DEF_POQUER_DADOS: DefPoquerDados = {
  id: 'poquerDados',
  nombre: T.menu.poquerDados,
  juego: poquerDados,
  configPorDefecto: CONFIG_POQUER_DADOS_POR_DEFECTO,
  ia: IAS.poquerDados,
  // Cada tirada de los rivales, para verla; el cierre de la ronda lo detiene la mesa con su resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosRondas.length > antes.resultadosRondas.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_GENERALA_MS : 0;
  },
};

export type DefDudo = DefJuego<ConfigDudo, EstadoDudo, AccionDudo, VistaDudo>;

/** Tiempo para leer la apuesta de cada rival. */
const PAUSA_DUDO_MS = 900;

export const DEF_DUDO: DefDudo = {
  id: 'dudo',
  nombre: T.menu.dudo,
  juego: dudo,
  configPorDefecto: CONFIG_DUDO_POR_DEFECTO,
  ia: IAS.dudo,
  // Cada apuesta de los rivales, para leerla; el cierre de la ronda lo detiene la mesa con su resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosRondas.length > antes.resultadosRondas.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_DUDO_MS : 0;
  },
};

export type DefFarkle = DefJuego<ConfigFarkle, EstadoFarkle, AccionFarkle, VistaFarkle>;

/** Tiempo para ver cada tirada de los rivales. */
const PAUSA_FARKLE_MS = 900;
/** Un farkle se mira un poco más. */
const PAUSA_FARKLE_PERDIDO_MS = 1500;

export const DEF_FARKLE: DefFarkle = {
  id: 'farkle',
  nombre: T.menu.farkle,
  juego: farkle,
  configPorDefecto: CONFIG_FARKLE_POR_DEFECTO,
  ia: IAS.farkle,
  // Cada tirada, para verla, y más el farkle; también el propio, que pasa el turno.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (accion.farkle) return PAUSA_FARKLE_PERDIDO_MS;
    return accion.asiento !== despues.asiento ? PAUSA_FARKLE_MS : 0;
  },
};

export type DefCerdo = DefJuego<ConfigCerdo, EstadoCerdo, AccionCerdo, VistaCerdo>;

/** Tiempo para ver cada tirada de los rivales. */
const PAUSA_CERDO_MS = 700;
/** Un 1 se mira un poco más. */
const PAUSA_CERDO_UNO_MS = 1300;

export const DEF_CERDO: DefCerdo = {
  id: 'cerdo',
  nombre: T.menu.cerdo,
  juego: cerdo,
  configPorDefecto: CONFIG_CERDO_POR_DEFECTO,
  ia: IAS.cerdo,
  // Cada tirada de los rivales, para verla, y más el 1; también el propio, que pasa el turno.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (accion.uno) return PAUSA_CERDO_UNO_MS;
    return accion.asiento !== despues.asiento ? PAUSA_CERDO_MS : 0;
  },
};

export type DefReversi = DefJuego<ConfigReversi, EstadoReversi, AccionReversi, VistaReversi>;

/** Tiempo para ver la ficha del rival y las que voltea. */
const PAUSA_REVERSI_MS = 500;

export const DEF_REVERSI: DefReversi = {
  id: 'reversi',
  nombre: T.menu.reversi,
  juego: reversi,
  configPorDefecto: CONFIG_REVERSI_POR_DEFECTO,
  ia: IAS.reversi,
  // La jugada del rival, para ver lo que voltea.
  pausaTras(antes, despues) {
    const jugada = despues.ultima;
    if (jugada === null || jugada === antes.ultima) return 0;
    return jugada.asiento !== despues.asiento ? PAUSA_REVERSI_MS : 0;
  },
};

export type DefMolino = DefJuego<ConfigMolino, EstadoMolino, AccionMolino, VistaMolino>;

/** Tiempo para ver cada jugada del rival. */
const PAUSA_MOLINO_MS = 500;

export const DEF_MOLINO: DefMolino = {
  id: 'molino',
  nombre: T.menu.molino,
  juego: molino,
  configPorDefecto: CONFIG_MOLINO_POR_DEFECTO,
  ia: IAS.molino,
  // Cada jugada del rival (también la ficha que quita), para verla.
  pausaTras(antes, despues) {
    const jugada = despues.ultima;
    if (jugada === null || jugada === antes.ultima) return 0;
    return jugada.asiento !== despues.asiento ? PAUSA_MOLINO_MS : 0;
  },
};

export type DefDamas = DefJuego<ConfigDamas, EstadoDamas, AccionDamas, VistaDamas>;

/** Tiempo para ver la jugada del rival y lo que captura. */
const PAUSA_DAMAS_MS = 600;

export const DEF_DAMAS: DefDamas = {
  id: 'damas',
  nombre: T.menu.damas,
  juego: damas,
  configPorDefecto: CONFIG_DAMAS_POR_DEFECTO,
  ia: IAS.damas,
  // La jugada del rival, para ver su recorrido.
  pausaTras(antes, despues) {
    const jugada = despues.ultima;
    if (jugada === null || jugada === antes.ultima) return 0;
    return jugada.asiento !== despues.asiento ? PAUSA_DAMAS_MS : 0;
  },
};

export type DefBackgammon = DefJuego<
  ConfigBackgammon,
  EstadoBackgammon,
  AccionBackgammon,
  VistaBackgammon
>;

/** Tiempo para ver los movimientos del rival, o los dados con los que no se pudo mover. */
const PAUSA_BACKGAMMON_MS = 900;

export const DEF_BACKGAMMON: DefBackgammon = {
  id: 'backgammon',
  nombre: T.menu.backgammon,
  juego: backgammon,
  configPorDefecto: CONFIG_BACKGAMMON_POR_DEFECTO,
  ia: IAS.backgammon,
  // El fin de cada partida lo detiene la propia mesa; aquí, la jugada del rival y el turno perdido.
  pausaTras(antes, despues) {
    if (despues.partidas.length > antes.partidas.length) return 0;
    const jugada = despues.ultima;
    if (jugada === null || jugada === antes.ultima) return 0;
    if (jugada.asiento !== despues.asiento) return PAUSA_BACKGAMMON_MS;
    return jugada.tipo === 'mover' && jugada.pasos.length === 0 ? PAUSA_BACKGAMMON_MS : 0;
  },
};

export type DefPlakoto = DefJuego<ConfigPlakoto, EstadoPlakoto, AccionPlakoto, VistaPlakoto>;

export const DEF_PLAKOTO: DefPlakoto = {
  id: 'plakoto',
  nombre: T.menu.plakoto,
  juego: plakoto,
  configPorDefecto: CONFIG_PLAKOTO_POR_DEFECTO,
  ia: IAS.plakoto,
  // Como el Backgammon: el fin de cada partida lo detiene la mesa.
  pausaTras(antes, despues) {
    if (despues.partidas.length > antes.partidas.length) return 0;
    const jugada = despues.ultima;
    if (jugada === null || jugada === antes.ultima) return 0;
    if (jugada.asiento !== despues.asiento) return PAUSA_BACKGAMMON_MS;
    return jugada.pasos.length === 0 ? PAUSA_BACKGAMMON_MS : 0;
  },
};

export type DefFevga = DefJuego<ConfigFevga, EstadoFevga, AccionFevga, VistaFevga>;

export const DEF_FEVGA: DefFevga = {
  id: 'fevga',
  nombre: T.menu.fevga,
  juego: fevga,
  configPorDefecto: CONFIG_FEVGA_POR_DEFECTO,
  ia: IAS.fevga,
  // Como el Backgammon: el fin de cada partida lo detiene la mesa.
  pausaTras(antes, despues) {
    if (despues.partidas.length > antes.partidas.length) return 0;
    const jugada = despues.ultima;
    if (jugada === null || jugada === antes.ultima) return 0;
    if (jugada.asiento !== despues.asiento) return PAUSA_BACKGAMMON_MS;
    return jugada.pasos.length === 0 ? PAUSA_BACKGAMMON_MS : 0;
  },
};

export type DefAjedrez = DefJuego<ConfigAjedrez, EstadoAjedrez, AccionAjedrez, VistaAjedrez>;

/** Tiempo para ver la jugada del rival. */
const PAUSA_AJEDREZ_MS = 500;

export const DEF_AJEDREZ: DefAjedrez = {
  id: 'ajedrez',
  nombre: T.menu.ajedrez,
  juego: ajedrez,
  configPorDefecto: CONFIG_AJEDREZ_POR_DEFECTO,
  ia: IAS.ajedrez,
  pausaTras(antes, despues) {
    const jugada = despues.jugadas.at(-1);
    if (jugada === undefined || despues.jugadas.length === antes.jugadas.length) return 0;
    return jugada.asiento !== despues.asiento ? PAUSA_AJEDREZ_MS : 0;
  },
  deshacer: true,
  reloj: RELOJ_AJEDREZ,
};

export type DefContinental = DefJuego<
  ConfigContinental,
  EstadoContinental,
  AccionContinental,
  VistaContinental
>;

export const DEF_CONTINENTAL: DefContinental = {
  id: 'continental',
  nombre: T.menu.continental,
  juego: continental,
  configPorDefecto: CONFIG_CONTINENTAL_POR_DEFECTO,
  ia: IAS.continental,
  // Como en la Escalera a cuarenta: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    if (accion.tipo === 'pasar') return 0;
    return accion.asiento !== despues.asiento ? PAUSA_REMIGIO_MS : 0;
  },
};

export type DefTamalou = DefJuego<ConfigTamalou, EstadoTamalou, AccionTamalou, VistaTamalou>;

export const DEF_TAMALOU: DefTamalou = {
  id: 'tamalou',
  nombre: T.menu.tamalou,
  juego: tamalou,
  configPorDefecto: CONFIG_TAMALOU_POR_DEFECTO,
  ia: IAS.tamalou,
  // Se ve lo que hace cada rival; pasar al igualar no detiene la partida, y el fin de cada ronda
  // lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosRondas.length > antes.resultadosRondas.length) return 0;
    if (accion.tipo === 'pasar') return 0;
    return accion.asiento !== despues.asiento ? PAUSA_REMIGIO_MS : 0;
  },
};

export type DefEleusis = DefJuego<ConfigEleusis, EstadoEleusis, AccionEleusis, VistaEleusis>;

export const DEF_ELEUSIS: DefEleusis = {
  id: 'eleusis',
  nombre: T.menu.eleusis,
  juego: eleusis,
  configPorDefecto: CONFIG_ELEUSIS_POR_DEFECTO,
  ia: IAS.eleusis,
  // Se ve lo que hace cada rival; el fin de cada ronda lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    if (despues.resultadosRondas.length > antes.resultadosRondas.length) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_REMIGIO_MS : 0;
  },
};

export type DefGiley = DefJuego<ConfigGiley, EstadoGiley, AccionGiley, VistaGiley>;

export const DEF_GILEY: DefGiley = {
  id: 'giley',
  nombre: T.menu.giley,
  juego: giley,
  configPorDefecto: CONFIG_GILEY_POR_DEFECTO,
  ia: IAS.giley,
  // Como en el Póker de cinco cartas: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_HOLDEM_MS : 0;
  },
};

export type DefTomate = DefJuego<ConfigTomate, EstadoTomate, AccionTomate, VistaTomate>;

export const DEF_TOMATE: DefTomate = {
  id: 'tomate',
  nombre: T.menu.tomate,
  juego: tomate,
  configPorDefecto: CONFIG_TOMATE_POR_DEFECTO,
  ia: IAS.tomate,
  // Como en el Julepe: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return PAUSA_BAZA_MS;
    if (antes.fase !== 'jugar' && antes.turno !== despues.asiento) return PAUSA_DECISION_JULEPE_MS;
    return pausaBazas(antes, despues);
  },
};

export type DefPokerChino = DefJuego<
  ConfigPokerChino,
  EstadoPokerChino,
  AccionPokerChino,
  VistaPokerChino
>;

/** Lo que tarda la IA en poner cada carta y en confirmar, como alguien que las va ordenando. */
function retrasoPokerChino(
  _vista: VistaPokerChino,
  accion: AccionPokerChino,
  g: Generador,
): number {
  const [desde, hasta] = accion.tipo === 'confirmar' ? [700, 1500] : [250, 700];
  return desde + g.enteroHasta(hasta - desde);
}

export const DEF_POKER_CHINO: DefPokerChino = {
  id: 'pokerChino',
  nombre: T.menu.pokerChino,
  juego: pokerChino,
  configPorDefecto: CONFIG_POKER_CHINO_POR_DEFECTO,
  ia: IAS.pokerChino,
  // La comparación de cada mano la detiene la propia mesa.
  pausaTras: () => 0,
  // Todos colocan a la vez: la IA no espera al jugador (spec mesa-cliente).
  simultaneo: { esperaIA: retrasoPokerChino },
};

export type DefOmaha = DefJuego<ConfigOmaha, EstadoOmaha, AccionHoldem, VistaOmaha>;

export const DEF_OMAHA: DefOmaha = {
  id: 'omaha',
  nombre: T.menu.omaha,
  juego: omaha,
  configPorDefecto: CONFIG_OMAHA_POR_DEFECTO,
  ia: IAS.omaha,
  // Como en el Texas Hold'em: el cierre de la mano lo detiene la propia mesa con el resumen.
  pausaTras(antes, despues) {
    if (despues.resultadosManos.length > antes.resultadosManos.length) return 0;
    const accion = despues.ultimaAccion;
    if (accion === null || accion === antes.ultimaAccion) return 0;
    return accion.asiento !== despues.asiento ? PAUSA_HOLDEM_MS : 0;
  },
};

export const JUEGOS = {
  klondike: DEF_KLONDIKE,
  brisca: DEF_BRISCA,
  tute: DEF_TUTE,
  escoba: DEF_ESCOBA,
  chinchon: DEF_CHINCHON,
  guinote: DEF_GUINOTE,
  sieteYMedia: DEF_SIETE_Y_MEDIA,
  freecell: DEF_FREECELL,
  cinquillo: DEF_CINQUILLO,
  pocha: DEF_POCHA,
  mus: DEF_MUS,
  spider: DEF_SPIDER,
  piramide: DEF_PIRAMIDE,
  golf: DEF_GOLF,
  tripeaks: DEF_TRIPEAKS,
  yukon: DEF_YUKON,
  canfield: DEF_CANFIELD,
  cuarentaLadrones: DEF_CUARENTA_LADRONES,
  scorpion: DEF_SCORPION,
  belleLucie: DEF_BELLE_LUCIE,
  corazones: DEF_CORAZONES,
  burro: DEF_BURRO,
  pinacle: DEF_PINACLE,
  butifarra: DEF_BUTIFARRA,
  truc: DEF_TRUC,
  julepe: DEF_JULEPE,
  remigio: DEF_REMIGIO,
  tuteSubastado: DEF_TUTE_SUBASTADO,
  cuatrola: DEF_CUATROLA,
  mentiroso: DEF_MENTIROSO,
  ochoLoco: DEF_OCHO_LOCO,
  picas: DEF_PICAS,
  blackjack: DEF_BLACKJACK,
  ginRummy: DEF_GIN_RUMMY,
  rummy500: DEF_RUMMY_500,
  holdem: DEF_HOLDEM,
  culo: DEF_CULO,
  canasta: DEF_CANASTA,
  whist: DEF_WHIST,
  sevens: DEF_SEVENS,
  casino: DEF_CASINO,
  durak: DEF_DURAK,
  euchre: DEF_EUCHRE,
  bigTwo: DEF_BIG_TWO,
  cribbage: DEF_CRIBBAGE,
  belote: DEF_BELOTE,
  schnapsen: DEF_SCHNAPSEN,
  skat: DEF_SKAT,
  ohHell: DEF_OH_HELL,
  spiteMalice: DEF_SPITE_MALICE,
  bridge: DEF_BRIDGE,
  pesca: DEF_PESCA,
  kingsCorner: DEF_KINGS_CORNER,
  bezique: DEF_BEZIQUE,
  doppelkopf: DEF_DOPPELKOPF,
  tarot: DEF_TAROT,
  sueca: DEF_SUECA,
  piquet: DEF_PIQUET,
  jass: DEF_JASS,
  klaverjas: DEF_KLAVERJAS,
  barbu: DEF_BARBU,
  fiveHundred: DEF_FIVE_HUNDRED,
  scopa: DEF_SCOPA,
  tressette: DEF_TRESSETTE,
  schafkopf: DEF_SCHAFKOPF,
  truco: DEF_TRUCO,
  preference: DEF_PREFERENCE,
  cuarenta: DEF_CUARENTA,
  pishti: DEF_PISHTI,
  ecarte: DEF_ECARTE,
  sixtySix: DEF_SIXTY_SIX,
  tysiacha: DEF_TYSIACHA,
  sheepshead: DEF_SHEEPSHEAD,
  rentz: DEF_RENTZ,
  bourre: DEF_BOURRE,
  tresillo: DEF_TRESILLO,
  conquian: DEF_CONQUIAN,
  treintaYUno: DEF_TREINTA_Y_UNO,
  twentyNine: DEF_TWENTY_NINE,
  briscolaChiamata: DEF_BRISCOLA_CHIAMATA,
  handAndFoot: DEF_HAND_AND_FOOT,
  polignac: DEF_POLIGNAC,
  pokerCinco: DEF_POKER_CINCO,
  casitaRobada: DEF_CASITA_ROBADA,
  burroBazas: DEF_BURRO_BAZAS,
  manilla: DEF_MANILLA,
  tuteGanaPierde: DEF_TUTE_GANA_PIERDE,
  cuarentaYTres: DEF_CUARENTA_Y_TRES,
  cuatroSeises: DEF_CUATRO_SEISES,
  cirulla: DEF_CIRULLA,
  rams: DEF_RAMS,
  escaleraCuarenta: DEF_ESCALERA_CUARENTA,
  boston: DEF_BOSTON,
  crapette: DEF_CRAPETTE,
  cuatroEnRaya: DEF_CUATRO_EN_RAYA,
  domino: DEF_DOMINO,
  matador: DEF_MATADOR,
  trenMexicano: DEF_TREN_MEXICANO,
  garrafina: DEF_GARRAFINA,
  generala: DEF_GENERALA,
  poquerDados: DEF_POQUER_DADOS,
  dudo: DEF_DUDO,
  farkle: DEF_FARKLE,
  cerdo: DEF_CERDO,
  reversi: DEF_REVERSI,
  molino: DEF_MOLINO,
  damas: DEF_DAMAS,
  backgammon: DEF_BACKGAMMON,
  plakoto: DEF_PLAKOTO,
  fevga: DEF_FEVGA,
  ajedrez: DEF_AJEDREZ,
  continental: DEF_CONTINENTAL,
  tamalou: DEF_TAMALOU,
  eleusis: DEF_ELEUSIS,
  giley: DEF_GILEY,
  tomate: DEF_TOMATE,
  pokerChino: DEF_POKER_CHINO,
  omaha: DEF_OMAHA,
} as const;

/** Semilla nueva para una partida; el cliente sí puede usar azar del sistema. */
export function semillaNueva(): string {
  if (SEMILLA_FIJA !== null) return SEMILLA_FIJA;
  const n = crypto.getRandomValues(new Uint32Array(2));
  return Array.from(n, (x) => x.toString(16).padStart(8, '0')).join('');
}
