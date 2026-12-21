import {
  repetir,
  type NivelIA,
  type AccionBurro,
  type ConfigBurro,
  type EstadoBurro,
  type VistaBurro,
  type AccionChinchon,
  type AccionRemigio,
  type AccionTuteSubastado,
  type AccionCuatrola,
  type AccionMentiroso,
  type AccionOchoLoco,
  type AccionPicas,
  type AccionBlackjack,
  type AccionGinRummy,
  type AccionRummy500,
  type AccionHoldem,
  type AccionCulo,
  type AccionCanasta,
  type AccionWhist,
  type AccionSevens,
  type ConfigSevens,
  type EstadoSevens,
  type VistaSevens,
  type AccionCasino,
  type ConfigCasino,
  type EstadoCasino,
  type VistaCasino,
  type AccionDurak,
  type ConfigDurak,
  type EstadoDurak,
  type VistaDurak,
  type AccionEuchre,
  type ConfigEuchre,
  type EstadoEuchre,
  type VistaEuchre,
  type AccionBigTwo,
  type ConfigBigTwo,
  type EstadoBigTwo,
  type VistaBigTwo,
  type AccionCribbage,
  type ConfigCribbage,
  type EstadoCribbage,
  type VistaCribbage,
  type AccionBelote,
  type ConfigBelote,
  type EstadoBelote,
  type VistaBelote,
  type AccionSchnapsen,
  type ConfigSchnapsen,
  type EstadoSchnapsen,
  type VistaSchnapsen,
  type AccionSkat,
  type ConfigSkat,
  type EstadoSkat,
  type VistaSkat,
  type AccionBridge,
  type AccionPesca,
  type AccionBezique,
  type AccionDoppelkopf,
  type AccionTarot,
  type AccionSueca,
  type AccionPiquet,
  type AccionJass,
  type AccionKlaverjas,
  type AccionBarbu,
  type AccionFiveHundred,
  type AccionScopa,
  type ConfigScopa,
  type EstadoScopa,
  type VistaScopa,
  type AccionTressette,
  type ConfigTressette,
  type EstadoTressette,
  type VistaTressette,
  type AccionSchafkopf,
  type ConfigSchafkopf,
  type EstadoSchafkopf,
  type VistaSchafkopf,
  type AccionTruco,
  type ConfigTruco,
  type EstadoTruco,
  type VistaTruco,
  type AccionPreference,
  type ConfigPreference,
  type EstadoPreference,
  type VistaPreference,
  type AccionCuarenta,
  type ConfigCuarenta,
  type EstadoCuarenta,
  type VistaCuarenta,
  type AccionPishti,
  type ConfigPishti,
  type EstadoPishti,
  type VistaPishti,
  type AccionEcarte,
  type ConfigEcarte,
  type EstadoEcarte,
  type VistaEcarte,
  type AccionBourre,
  type ConfigBourre,
  type EstadoBourre,
  type VistaBourre,
  type AccionTresillo,
  type ConfigTresillo,
  type EstadoTresillo,
  type VistaTresillo,
  type AccionConquian,
  type ConfigConquian,
  type EstadoConquian,
  type VistaConquian,
  type AccionTreintaYUno,
  type ConfigTreintaYUno,
  type EstadoTreintaYUno,
  type VistaTreintaYUno,
  type AccionTwentyNine,
  type ConfigTwentyNine,
  type EstadoTwentyNine,
  type VistaTwentyNine,
  type AccionBriscolaChiamata,
  type ConfigBriscolaChiamata,
  type EstadoBriscolaChiamata,
  type VistaBriscolaChiamata,
  type AccionHandAndFoot,
  type ConfigHandAndFoot,
  type EstadoHandAndFoot,
  type VistaHandAndFoot,
  type AccionPolignac,
  type ConfigPolignac,
  type EstadoPolignac,
  type VistaPolignac,
  type AccionPokerCinco,
  type ConfigPokerCinco,
  type EstadoPokerCinco,
  type VistaPokerCinco,
  type AccionCasitaRobada,
  type ConfigCasitaRobada,
  type EstadoCasitaRobada,
  type VistaCasitaRobada,
  type AccionBurroBazas,
  type AccionManilla,
  type ConfigManilla,
  type EstadoManilla,
  type VistaManilla,
  type AccionTuteGanaPierde,
  type ConfigTuteGanaPierde,
  type EstadoTuteGanaPierde,
  type VistaTuteGanaPierde,
  type AccionCuarentaYTres,
  type ConfigCuarentaYTres,
  type EstadoCuarentaYTres,
  type VistaCuarentaYTres,
  type AccionCuatroSeises,
  type ConfigCuatroSeises,
  type EstadoCuatroSeises,
  type VistaCuatroSeises,
  type AccionCirulla,
  type ConfigCirulla,
  type EstadoCirulla,
  type VistaCirulla,
  type AccionRams,
  type ConfigRams,
  type EstadoRams,
  type VistaRams,
  type AccionEscaleraCuarenta,
  type ConfigEscaleraCuarenta,
  type EstadoEscaleraCuarenta,
  type VistaEscaleraCuarenta,
  type AccionBoston,
  type ConfigBoston,
  type EstadoBoston,
  type VistaBoston,
  type AccionCrapette,
  type ConfigCrapette,
  type EstadoCrapette,
  type VistaCrapette,
  type AccionCuatroEnRaya,
  type ConfigCuatroEnRaya,
  type EstadoCuatroEnRaya,
  type VistaCuatroEnRaya,
  type AccionDomino,
  type ConfigDomino,
  type EstadoDomino,
  type VistaDomino,
  type AccionMatador,
  type ConfigMatador,
  type EstadoMatador,
  type VistaMatador,
  type AccionTrenMexicano,
  type ConfigTrenMexicano,
  type EstadoTrenMexicano,
  type VistaTrenMexicano,
  type AccionGarrafina,
  type ConfigGarrafina,
  type EstadoGarrafina,
  type VistaGarrafina,
  type AccionGenerala,
  type ConfigGenerala,
  type EstadoGenerala,
  type VistaGenerala,
  type AccionPoquerDados,
  type ConfigPoquerDados,
  type EstadoPoquerDados,
  type VistaPoquerDados,
  type AccionDudo,
  type ConfigDudo,
  type EstadoDudo,
  type VistaDudo,
  type AccionFarkle,
  type ConfigFarkle,
  type EstadoFarkle,
  type VistaFarkle,
  type AccionCerdo,
  type ConfigCerdo,
  type EstadoCerdo,
  type VistaCerdo,
  type AccionReversi,
  type ConfigReversi,
  type EstadoReversi,
  type VistaReversi,
  type AccionMolino,
  type ConfigMolino,
  type EstadoMolino,
  type VistaMolino,
  type AccionDamas,
  type ConfigDamas,
  type EstadoDamas,
  type VistaDamas,
  type AccionBackgammon,
  type ConfigBackgammon,
  type EstadoBackgammon,
  type VistaBackgammon,
  type AccionPlakoto,
  type ConfigPlakoto,
  type EstadoPlakoto,
  type VistaPlakoto,
  type AccionFevga,
  type ConfigFevga,
  type EstadoFevga,
  type VistaFevga,
  type AccionAjedrez,
  type ConfigAjedrez,
  type EstadoAjedrez,
  type VistaAjedrez,
  type AccionContinental,
  type ConfigContinental,
  type EstadoContinental,
  type VistaContinental,
  type AccionTamalou,
  type ConfigTamalou,
  type EstadoTamalou,
  type VistaTamalou,
  type AccionEleusis,
  type ConfigEleusis,
  type EstadoEleusis,
  type VistaEleusis,
  type AccionGiley,
  type ConfigGiley,
  type EstadoGiley,
  type VistaGiley,
  type AccionTomate,
  type ConfigTomate,
  type EstadoTomate,
  type VistaTomate,
  type AccionPokerChino,
  type ConfigPokerChino,
  type EstadoPokerChino,
  type VistaPokerChino,
  type ConfigOmaha,
  type EstadoOmaha,
  type VistaOmaha,
  type ConfigBurroBazas,
  type EstadoBurroBazas,
  type VistaBurroBazas,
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
  type ConfigFiveHundred,
  type EstadoFiveHundred,
  type VistaFiveHundred,
  type ConfigBarbu,
  type EstadoBarbu,
  type VistaBarbu,
  type ConfigKlaverjas,
  type EstadoKlaverjas,
  type VistaKlaverjas,
  type ConfigJass,
  type EstadoJass,
  type VistaJass,
  type ConfigPiquet,
  type EstadoPiquet,
  type VistaPiquet,
  type ConfigSueca,
  type EstadoSueca,
  type VistaSueca,
  type ConfigTarot,
  type EstadoTarot,
  type VistaTarot,
  type ConfigDoppelkopf,
  type EstadoDoppelkopf,
  type VistaDoppelkopf,
  type ConfigBezique,
  type EstadoBezique,
  type VistaBezique,
  type AccionKingsCorner,
  type ConfigKingsCorner,
  type EstadoKingsCorner,
  type VistaKingsCorner,
  type ConfigPesca,
  type EstadoPesca,
  type VistaPesca,
  type ConfigBridge,
  type EstadoBridge,
  type VistaBridge,
  type AccionOhHell,
  type ConfigOhHell,
  type EstadoOhHell,
  type VistaOhHell,
  type AccionSpiteMalice,
  type ConfigSpiteMalice,
  type EstadoSpiteMalice,
  type VistaSpiteMalice,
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
  type ConfigRummy500,
  type EstadoRummy500,
  type VistaRummy500,
  type ConfigGinRummy,
  type EstadoGinRummy,
  type VistaGinRummy,
  type ConfigBlackjack,
  type EstadoBlackjack,
  type VistaBlackjack,
  type ConfigPicas,
  type EstadoPicas,
  type VistaPicas,
  type ConfigOchoLoco,
  type EstadoOchoLoco,
  type VistaOchoLoco,
  type ConfigMentiroso,
  type EstadoMentiroso,
  type VistaMentiroso,
  type AccionPiramide,
  type AccionGolf,
  type AccionTriPeaks,
  type ConfigTriPeaks,
  type AccionYukon,
  type AccionCanfield,
  type AccionCuarentaLadrones,
  type AccionScorpion,
  type AccionBelleLucie,
  type ConfigBelleLucie,
  type EstadoBelleLucie,
  type VistaBelleLucie,
  type ConfigScorpion,
  type EstadoScorpion,
  type VistaScorpion,
  type ConfigCuarentaLadrones,
  type EstadoCuarentaLadrones,
  type VistaCuarentaLadrones,
  type ConfigCanfield,
  type EstadoCanfield,
  type VistaCanfield,
  type ConfigYukon,
  type EstadoYukon,
  type VistaYukon,
  type EstadoTriPeaks,
  type VistaTriPeaks,
  type ConfigGolf,
  type EstadoGolf,
  type VistaGolf,
  type ConfigPiramide,
  type EstadoPiramide,
  type VistaPiramide,
  type ConfigCuatrola,
  type EstadoCuatrola,
  type VistaCuatrola,
  type ConfigTuteSubastado,
  type EstadoTuteSubastado,
  type VistaTuteSubastado,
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
  type AccionPinacle,
  type ConfigPinacle,
  type EstadoPinacle,
  type VistaPinacle,
  type AccionJuegoGuinote,
  type AccionGuinote,
  type AccionGuinoteArrastrado,
  type AccionSieteYMedia,
  type ConfigSieteYMedia,
  type AccionFreeCell,
  type AccionCinquillo,
  type AccionPocha,
  type AccionMus,
  type AccionCorazones,
  type ConfigCorazones,
  type EstadoCorazones,
  type VistaCorazones,
  type AccionSpider,
  type ConfigSpider,
  type EstadoSpider,
  type VistaSpider,
  type ConfigMus,
  type EstadoMus,
  type VistaMus,
  type ConfigPocha,
  type EstadoPocha,
  type VistaPocha,
  type ConfigCinquillo,
  type EstadoCinquillo,
  type VistaCinquillo,
  type ConfigFreeCell,
  type EstadoFreeCell,
  type VistaFreeCell,
  type EstadoSieteYMedia,
  type VistaSieteYMedia,
  type ConfigGuinote,
  type EstadoJuegoGuinote,
  type VistaJuegoGuinote,
  type EstadoGuinote,
  type VistaGuinote,
  type EstadoGuinoteArrastrado,
  type VistaGuinoteArrastrado,
  type ConfigChinchon,
  type EstadoChinchon,
  type VistaChinchon,
  type AccionBrisca,
  type AccionKlondike,
  type AccionEscoba,
  type AccionTute,
  type ConfigBrisca,
  type ConfigKlondike,
  type ConfigEscoba,
  type ConfigTute,
  type EstadoBrisca,
  type EstadoKlondike,
  type EstadoEscoba,
  type EstadoTute,
  type Registro,
  type Resultado,
  type VistaBrisca,
  type VistaKlondike,
  type VistaEscoba,
  type VistaTute,
} from '@juegos/engine';
import type { Guardado } from './guardado';
import {
  DEF_BRISCA,
  DEF_CHINCHON,
  DEF_GUINOTE,
  DEF_SIETE_Y_MEDIA,
  DEF_FREECELL,
  DEF_CINQUILLO,
  DEF_POCHA,
  DEF_MUS,
  DEF_CORAZONES,
  DEF_BURRO,
  DEF_PINACLE,
  DEF_BUTIFARRA,
  DEF_TRUC,
  DEF_JULEPE,
  DEF_REMIGIO,
  DEF_TUTE_SUBASTADO,
  DEF_CUATROLA,
  DEF_MENTIROSO,
  DEF_OCHO_LOCO,
  DEF_PICAS,
  DEF_BLACKJACK,
  DEF_GIN_RUMMY,
  DEF_RUMMY_500,
  DEF_HOLDEM,
  DEF_CULO,
  DEF_CANASTA,
  DEF_WHIST,
  DEF_SEVENS,
  DEF_CASINO,
  DEF_DURAK,
  DEF_EUCHRE,
  DEF_BIG_TWO,
  DEF_CRIBBAGE,
  DEF_BELOTE,
  DEF_SCHNAPSEN,
  DEF_SKAT,
  DEF_BRIDGE,
  DEF_PESCA,
  DEF_BEZIQUE,
  DEF_DOPPELKOPF,
  DEF_TAROT,
  DEF_SUECA,
  DEF_PIQUET,
  DEF_JASS,
  DEF_KLAVERJAS,
  DEF_BARBU,
  DEF_FIVE_HUNDRED,
  DEF_SCOPA,
  DEF_TRESSETTE,
  DEF_SCHAFKOPF,
  DEF_TRUCO,
  DEF_PREFERENCE,
  DEF_CUARENTA,
  DEF_PISHTI,
  DEF_ECARTE,
  DEF_SIXTY_SIX,
  DEF_TYSIACHA,
  DEF_SHEEPSHEAD,
  DEF_RENTZ,
  DEF_BOURRE,
  DEF_TRESILLO,
  DEF_CONQUIAN,
  DEF_TREINTA_Y_UNO,
  DEF_TWENTY_NINE,
  DEF_BRISCOLA_CHIAMATA,
  DEF_HAND_AND_FOOT,
  DEF_POLIGNAC,
  DEF_POKER_CINCO,
  DEF_CASITA_ROBADA,
  DEF_BURRO_BAZAS,
  DEF_MANILLA,
  DEF_TUTE_GANA_PIERDE,
  DEF_CUARENTA_Y_TRES,
  DEF_CUATRO_SEISES,
  DEF_CIRULLA,
  DEF_RAMS,
  DEF_ESCALERA_CUARENTA,
  DEF_BOSTON,
  DEF_CRAPETTE,
  DEF_CUATRO_EN_RAYA,
  DEF_DOMINO,
  DEF_MATADOR,
  DEF_TREN_MEXICANO,
  DEF_GARRAFINA,
  DEF_GENERALA,
  DEF_POQUER_DADOS,
  DEF_DUDO,
  DEF_FARKLE,
  DEF_CERDO,
  DEF_REVERSI,
  DEF_MOLINO,
  DEF_DAMAS,
  DEF_BACKGAMMON,
  DEF_PLAKOTO,
  DEF_FEVGA,
  DEF_AJEDREZ,
  DEF_CONTINENTAL,
  DEF_TAMALOU,
  DEF_ELEUSIS,
  DEF_GILEY,
  DEF_TOMATE,
  DEF_POKER_CHINO,
  DEF_OMAHA,
  DEF_KINGS_CORNER,
  DEF_OH_HELL,
  DEF_SPITE_MALICE,
  DEF_SPIDER,
  DEF_PIRAMIDE,
  DEF_GOLF,
  DEF_TRIPEAKS,
  DEF_YUKON,
  DEF_CANFIELD,
  DEF_CUARENTA_LADRONES,
  DEF_SCORPION,
  DEF_BELLE_LUCIE,
  DEF_KLONDIKE,
  DEF_ESCOBA,
  DEF_TUTE,
  semillaNueva,
  type DefJuego,
  type IdJuego,
} from './juegos';
import type { SesionMesa } from './sesion-mesa';
import type { ClienteRed, MensajePartida } from './red.svelte';
import { SesionRed } from './sesion-red.svelte';
import { Sesion } from './sesion.svelte';

export type SesionKlondike = SesionMesa<
  ConfigKlondike,
  EstadoKlondike,
  AccionKlondike,
  VistaKlondike
>;
export type SesionBrisca = SesionMesa<ConfigBrisca, EstadoBrisca, AccionBrisca, VistaBrisca>;
export type SesionTute = SesionMesa<ConfigTute, EstadoTute, AccionTute, VistaTute>;
export type SesionEscoba = SesionMesa<ConfigEscoba, EstadoEscoba, AccionEscoba, VistaEscoba>;
export type SesionChinchon = SesionMesa<
  ConfigChinchon,
  EstadoChinchon,
  AccionChinchon,
  VistaChinchon
>;
export type SesionGuinote = SesionMesa<
  ConfigGuinote,
  EstadoJuegoGuinote,
  AccionJuegoGuinote,
  VistaJuegoGuinote
>;
/** La sesión del Guiñote vista según su modalidad, que no cambia durante la partida. */
export type SesionGuinoteClasico = SesionMesa<
  ConfigGuinote,
  EstadoGuinote,
  AccionGuinote,
  VistaGuinote
>;
export type SesionGuinoteArrastrado = SesionMesa<
  ConfigGuinote,
  EstadoGuinoteArrastrado,
  AccionGuinoteArrastrado,
  VistaGuinoteArrastrado
>;
export type SesionCinquillo = SesionMesa<
  ConfigCinquillo,
  EstadoCinquillo,
  AccionCinquillo,
  VistaCinquillo
>;
export type SesionPocha = SesionMesa<ConfigPocha, EstadoPocha, AccionPocha, VistaPocha>;
export type SesionMus = SesionMesa<ConfigMus, EstadoMus, AccionMus, VistaMus>;
export type SesionSpider = SesionMesa<ConfigSpider, EstadoSpider, AccionSpider, VistaSpider>;
export type SesionCorazones = SesionMesa<
  ConfigCorazones,
  EstadoCorazones,
  AccionCorazones,
  VistaCorazones
>;
export type SesionBurro = SesionMesa<ConfigBurro, EstadoBurro, AccionBurro, VistaBurro>;
export type SesionPinacle = SesionMesa<ConfigPinacle, EstadoPinacle, AccionPinacle, VistaPinacle>;
export type SesionButifarra = SesionMesa<
  ConfigButifarra,
  EstadoButifarra,
  AccionButifarra,
  VistaButifarra
>;
export type SesionRemigio = SesionMesa<ConfigRemigio, EstadoRemigio, AccionRemigio, VistaRemigio>;
export type SesionTuteSubastado = SesionMesa<
  ConfigTuteSubastado,
  EstadoTuteSubastado,
  AccionTuteSubastado,
  VistaTuteSubastado
>;
export type SesionBelleLucie = SesionMesa<
  ConfigBelleLucie,
  EstadoBelleLucie,
  AccionBelleLucie,
  VistaBelleLucie
>;
export type SesionScorpion = SesionMesa<
  ConfigScorpion,
  EstadoScorpion,
  AccionScorpion,
  VistaScorpion
>;
export type SesionCuarentaLadrones = SesionMesa<
  ConfigCuarentaLadrones,
  EstadoCuarentaLadrones,
  AccionCuarentaLadrones,
  VistaCuarentaLadrones
>;
export type SesionCanfield = SesionMesa<
  ConfigCanfield,
  EstadoCanfield,
  AccionCanfield,
  VistaCanfield
>;
export type SesionYukon = SesionMesa<ConfigYukon, EstadoYukon, AccionYukon, VistaYukon>;
export type SesionTriPeaks = SesionMesa<
  ConfigTriPeaks,
  EstadoTriPeaks,
  AccionTriPeaks,
  VistaTriPeaks
>;
export type SesionGolf = SesionMesa<ConfigGolf, EstadoGolf, AccionGolf, VistaGolf>;
export type SesionPiramide = SesionMesa<
  ConfigPiramide,
  EstadoPiramide,
  AccionPiramide,
  VistaPiramide
>;
export type SesionSpiteMalice = SesionMesa<
  ConfigSpiteMalice,
  EstadoSpiteMalice,
  AccionSpiteMalice,
  VistaSpiteMalice
>;
export type SesionOhHell = SesionMesa<ConfigOhHell, EstadoOhHell, AccionOhHell, VistaOhHell>;
export type SesionKingsCorner = SesionMesa<
  ConfigKingsCorner,
  EstadoKingsCorner,
  AccionKingsCorner,
  VistaKingsCorner
>;
export type SesionEcarte = SesionMesa<ConfigEcarte, EstadoEcarte, AccionEcarte, VistaEcarte>;
export type SesionRentz = SesionMesa<ConfigRentz, EstadoRentz, AccionRentz, VistaRentz>;
export type SesionBourre = SesionMesa<ConfigBourre, EstadoBourre, AccionBourre, VistaBourre>;
export type SesionTwentyNine = SesionMesa<
  ConfigTwentyNine,
  EstadoTwentyNine,
  AccionTwentyNine,
  VistaTwentyNine
>;
export type SesionBriscolaChiamata = SesionMesa<
  ConfigBriscolaChiamata,
  EstadoBriscolaChiamata,
  AccionBriscolaChiamata,
  VistaBriscolaChiamata
>;
export type SesionHandAndFoot = SesionMesa<
  ConfigHandAndFoot,
  EstadoHandAndFoot,
  AccionHandAndFoot,
  VistaHandAndFoot
>;
export type SesionPolignac = SesionMesa<
  ConfigPolignac,
  EstadoPolignac,
  AccionPolignac,
  VistaPolignac
>;
export type SesionPokerCinco = SesionMesa<
  ConfigPokerCinco,
  EstadoPokerCinco,
  AccionPokerCinco,
  VistaPokerCinco
>;
export type SesionCasitaRobada = SesionMesa<
  ConfigCasitaRobada,
  EstadoCasitaRobada,
  AccionCasitaRobada,
  VistaCasitaRobada
>;
export type SesionManilla = SesionMesa<ConfigManilla, EstadoManilla, AccionManilla, VistaManilla>;
export type SesionTuteGanaPierde = SesionMesa<
  ConfigTuteGanaPierde,
  EstadoTuteGanaPierde,
  AccionTuteGanaPierde,
  VistaTuteGanaPierde
>;
export type SesionCuarentaYTres = SesionMesa<
  ConfigCuarentaYTres,
  EstadoCuarentaYTres,
  AccionCuarentaYTres,
  VistaCuarentaYTres
>;
export type SesionCuatroSeises = SesionMesa<
  ConfigCuatroSeises,
  EstadoCuatroSeises,
  AccionCuatroSeises,
  VistaCuatroSeises
>;
export type SesionCirulla = SesionMesa<ConfigCirulla, EstadoCirulla, AccionCirulla, VistaCirulla>;
export type SesionRams = SesionMesa<ConfigRams, EstadoRams, AccionRams, VistaRams>;
export type SesionBoston = SesionMesa<ConfigBoston, EstadoBoston, AccionBoston, VistaBoston>;
export type SesionCrapette = SesionMesa<
  ConfigCrapette,
  EstadoCrapette,
  AccionCrapette,
  VistaCrapette
>;
export type SesionCuatroEnRaya = SesionMesa<
  ConfigCuatroEnRaya,
  EstadoCuatroEnRaya,
  AccionCuatroEnRaya,
  VistaCuatroEnRaya
>;
export type SesionDomino = SesionMesa<ConfigDomino, EstadoDomino, AccionDomino, VistaDomino>;
export type SesionMatador = SesionMesa<ConfigMatador, EstadoMatador, AccionMatador, VistaMatador>;
export type SesionTrenMexicano = SesionMesa<
  ConfigTrenMexicano,
  EstadoTrenMexicano,
  AccionTrenMexicano,
  VistaTrenMexicano
>;
export type SesionGarrafina = SesionMesa<
  ConfigGarrafina,
  EstadoGarrafina,
  AccionGarrafina,
  VistaGarrafina
>;
export type SesionReversi = SesionMesa<ConfigReversi, EstadoReversi, AccionReversi, VistaReversi>;
export type SesionMolino = SesionMesa<ConfigMolino, EstadoMolino, AccionMolino, VistaMolino>;
export type SesionDamas = SesionMesa<ConfigDamas, EstadoDamas, AccionDamas, VistaDamas>;
export type SesionContinental = SesionMesa<
  ConfigContinental,
  EstadoContinental,
  AccionContinental,
  VistaContinental
>;
export type SesionTamalou = SesionMesa<ConfigTamalou, EstadoTamalou, AccionTamalou, VistaTamalou>;
export type SesionEleusis = SesionMesa<ConfigEleusis, EstadoEleusis, AccionEleusis, VistaEleusis>;
export type SesionGiley = SesionMesa<ConfigGiley, EstadoGiley, AccionGiley, VistaGiley>;
export type SesionTomate = SesionMesa<ConfigTomate, EstadoTomate, AccionTomate, VistaTomate>;
export type SesionOmaha = SesionMesa<ConfigOmaha, EstadoOmaha, AccionHoldem, VistaOmaha>;
export type SesionPokerChino = SesionMesa<
  ConfigPokerChino,
  EstadoPokerChino,
  AccionPokerChino,
  VistaPokerChino
>;
export type SesionAjedrez = SesionMesa<ConfigAjedrez, EstadoAjedrez, AccionAjedrez, VistaAjedrez>;
export type SesionBackgammon = SesionMesa<
  ConfigBackgammon,
  EstadoBackgammon,
  AccionBackgammon,
  VistaBackgammon
>;
export type SesionPlakoto = SesionMesa<ConfigPlakoto, EstadoPlakoto, AccionPlakoto, VistaPlakoto>;
export type SesionFevga = SesionMesa<ConfigFevga, EstadoFevga, AccionFevga, VistaFevga>;
export type SesionPoquerDados = SesionMesa<
  ConfigPoquerDados,
  EstadoPoquerDados,
  AccionPoquerDados,
  VistaPoquerDados
>;
export type SesionDudo = SesionMesa<ConfigDudo, EstadoDudo, AccionDudo, VistaDudo>;
export type SesionFarkle = SesionMesa<ConfigFarkle, EstadoFarkle, AccionFarkle, VistaFarkle>;
export type SesionCerdo = SesionMesa<ConfigCerdo, EstadoCerdo, AccionCerdo, VistaCerdo>;

export type SesionGenerala = SesionMesa<
  ConfigGenerala,
  EstadoGenerala,
  AccionGenerala,
  VistaGenerala
>;
export type SesionEscaleraCuarenta = SesionMesa<
  ConfigEscaleraCuarenta,
  EstadoEscaleraCuarenta,
  AccionEscaleraCuarenta,
  VistaEscaleraCuarenta
>;
export type SesionBurroBazas = SesionMesa<
  ConfigBurroBazas,
  EstadoBurroBazas,
  AccionBurroBazas,
  VistaBurroBazas
>;
export type SesionTreintaYUno = SesionMesa<
  ConfigTreintaYUno,
  EstadoTreintaYUno,
  AccionTreintaYUno,
  VistaTreintaYUno
>;
export type SesionConquian = SesionMesa<
  ConfigConquian,
  EstadoConquian,
  AccionConquian,
  VistaConquian
>;
export type SesionTresillo = SesionMesa<
  ConfigTresillo,
  EstadoTresillo,
  AccionTresillo,
  VistaTresillo
>;
export type SesionSheepshead = SesionMesa<
  ConfigSheepshead,
  EstadoSheepshead,
  AccionSheepshead,
  VistaSheepshead
>;
export type SesionTysiacha = SesionMesa<
  ConfigTysiacha,
  EstadoTysiacha,
  AccionTysiacha,
  VistaTysiacha
>;
export type SesionPishti = SesionMesa<ConfigPishti, EstadoPishti, AccionPishti, VistaPishti>;
export type SesionCuarenta = SesionMesa<
  ConfigCuarenta,
  EstadoCuarenta,
  AccionCuarenta,
  VistaCuarenta
>;
export type SesionPreference = SesionMesa<
  ConfigPreference,
  EstadoPreference,
  AccionPreference,
  VistaPreference
>;
export type SesionTruco = SesionMesa<ConfigTruco, EstadoTruco, AccionTruco, VistaTruco>;
export type SesionSchafkopf = SesionMesa<
  ConfigSchafkopf,
  EstadoSchafkopf,
  AccionSchafkopf,
  VistaSchafkopf
>;
export type SesionTressette = SesionMesa<
  ConfigTressette,
  EstadoTressette,
  AccionTressette,
  VistaTressette
>;
export type SesionScopa = SesionMesa<ConfigScopa, EstadoScopa, AccionScopa, VistaScopa>;
export type SesionFiveHundred = SesionMesa<
  ConfigFiveHundred,
  EstadoFiveHundred,
  AccionFiveHundred,
  VistaFiveHundred
>;
export type SesionBarbu = SesionMesa<ConfigBarbu, EstadoBarbu, AccionBarbu, VistaBarbu>;
export type SesionKlaverjas = SesionMesa<
  ConfigKlaverjas,
  EstadoKlaverjas,
  AccionKlaverjas,
  VistaKlaverjas
>;
export type SesionJass = SesionMesa<ConfigJass, EstadoJass, AccionJass, VistaJass>;
export type SesionPiquet = SesionMesa<ConfigPiquet, EstadoPiquet, AccionPiquet, VistaPiquet>;
export type SesionSueca = SesionMesa<ConfigSueca, EstadoSueca, AccionSueca, VistaSueca>;
export type SesionTarot = SesionMesa<ConfigTarot, EstadoTarot, AccionTarot, VistaTarot>;
export type SesionDoppelkopf = SesionMesa<
  ConfigDoppelkopf,
  EstadoDoppelkopf,
  AccionDoppelkopf,
  VistaDoppelkopf
>;
export type SesionBezique = SesionMesa<ConfigBezique, EstadoBezique, AccionBezique, VistaBezique>;
export type SesionPesca = SesionMesa<ConfigPesca, EstadoPesca, AccionPesca, VistaPesca>;
export type SesionBridge = SesionMesa<ConfigBridge, EstadoBridge, AccionBridge, VistaBridge>;
export type SesionSkat = SesionMesa<ConfigSkat, EstadoSkat, AccionSkat, VistaSkat>;
export type SesionSchnapsen = SesionMesa<
  ConfigSchnapsen,
  EstadoSchnapsen,
  AccionSchnapsen,
  VistaSchnapsen
>;
export type SesionBelote = SesionMesa<ConfigBelote, EstadoBelote, AccionBelote, VistaBelote>;
export type SesionCribbage = SesionMesa<
  ConfigCribbage,
  EstadoCribbage,
  AccionCribbage,
  VistaCribbage
>;
export type SesionBigTwo = SesionMesa<ConfigBigTwo, EstadoBigTwo, AccionBigTwo, VistaBigTwo>;
export type SesionEuchre = SesionMesa<ConfigEuchre, EstadoEuchre, AccionEuchre, VistaEuchre>;
export type SesionDurak = SesionMesa<ConfigDurak, EstadoDurak, AccionDurak, VistaDurak>;
export type SesionCasino = SesionMesa<ConfigCasino, EstadoCasino, AccionCasino, VistaCasino>;
export type SesionSevens = SesionMesa<ConfigSevens, EstadoSevens, AccionSevens, VistaSevens>;
export type SesionWhist = SesionMesa<ConfigWhist, EstadoWhist, AccionWhist, VistaWhist>;
export type SesionCanasta = SesionMesa<ConfigCanasta, EstadoCanasta, AccionCanasta, VistaCanasta>;
export type SesionCulo = SesionMesa<ConfigCulo, EstadoCulo, AccionCulo, VistaCulo>;
export type SesionHoldem = SesionMesa<ConfigHoldem, EstadoHoldem, AccionHoldem, VistaHoldem>;
export type SesionRummy500 = SesionMesa<
  ConfigRummy500,
  EstadoRummy500,
  AccionRummy500,
  VistaRummy500
>;
export type SesionGinRummy = SesionMesa<
  ConfigGinRummy,
  EstadoGinRummy,
  AccionGinRummy,
  VistaGinRummy
>;
export type SesionBlackjack = SesionMesa<
  ConfigBlackjack,
  EstadoBlackjack,
  AccionBlackjack,
  VistaBlackjack
>;
export type SesionPicas = SesionMesa<ConfigPicas, EstadoPicas, AccionPicas, VistaPicas>;
export type SesionOchoLoco = SesionMesa<
  ConfigOchoLoco,
  EstadoOchoLoco,
  AccionOchoLoco,
  VistaOchoLoco
>;
export type SesionMentiroso = SesionMesa<
  ConfigMentiroso,
  EstadoMentiroso,
  AccionMentiroso,
  VistaMentiroso
>;
export type SesionCuatrola = SesionMesa<
  ConfigCuatrola,
  EstadoCuatrola,
  AccionCuatrola,
  VistaCuatrola
>;
export type SesionJulepe = SesionMesa<ConfigJulepe, EstadoJulepe, AccionJulepe, VistaJulepe>;
export type SesionTruc = SesionMesa<ConfigTruc, EstadoTruc, AccionTruc, VistaTruc>;
export type SesionFreeCell = SesionMesa<
  ConfigFreeCell,
  EstadoFreeCell,
  AccionFreeCell,
  VistaFreeCell
>;
export type SesionSieteYMedia = SesionMesa<
  ConfigSieteYMedia,
  EstadoSieteYMedia,
  AccionSieteYMedia,
  VistaSieteYMedia
>;

/** Partida en curso, etiquetada por juego para que cada mesa reciba su tipo de sesión. */
export type Partida =
  | { readonly id: 'klondike'; readonly sesion: SesionKlondike }
  | { readonly id: 'brisca'; readonly sesion: SesionBrisca }
  | { readonly id: 'tute'; readonly sesion: SesionTute }
  | { readonly id: 'escoba'; readonly sesion: SesionEscoba }
  | { readonly id: 'chinchon'; readonly sesion: SesionChinchon }
  | { readonly id: 'guinote'; readonly sesion: SesionGuinote }
  | { readonly id: 'sieteYMedia'; readonly sesion: SesionSieteYMedia }
  | { readonly id: 'freecell'; readonly sesion: SesionFreeCell }
  | { readonly id: 'cinquillo'; readonly sesion: SesionCinquillo }
  | { readonly id: 'pocha'; readonly sesion: SesionPocha }
  | { readonly id: 'mus'; readonly sesion: SesionMus }
  | { readonly id: 'spider'; readonly sesion: SesionSpider }
  | { readonly id: 'piramide'; readonly sesion: SesionPiramide }
  | { readonly id: 'golf'; readonly sesion: SesionGolf }
  | { readonly id: 'tripeaks'; readonly sesion: SesionTriPeaks }
  | { readonly id: 'yukon'; readonly sesion: SesionYukon }
  | { readonly id: 'canfield'; readonly sesion: SesionCanfield }
  | { readonly id: 'cuarentaLadrones'; readonly sesion: SesionCuarentaLadrones }
  | { readonly id: 'scorpion'; readonly sesion: SesionScorpion }
  | { readonly id: 'belleLucie'; readonly sesion: SesionBelleLucie }
  | { readonly id: 'corazones'; readonly sesion: SesionCorazones }
  | { readonly id: 'burro'; readonly sesion: SesionBurro }
  | { readonly id: 'pinacle'; readonly sesion: SesionPinacle }
  | { readonly id: 'butifarra'; readonly sesion: SesionButifarra }
  | { readonly id: 'truc'; readonly sesion: SesionTruc }
  | { readonly id: 'julepe'; readonly sesion: SesionJulepe }
  | { readonly id: 'remigio'; readonly sesion: SesionRemigio }
  | { readonly id: 'tuteSubastado'; readonly sesion: SesionTuteSubastado }
  | { readonly id: 'cuatrola'; readonly sesion: SesionCuatrola }
  | { readonly id: 'mentiroso'; readonly sesion: SesionMentiroso }
  | { readonly id: 'ochoLoco'; readonly sesion: SesionOchoLoco }
  | { readonly id: 'picas'; readonly sesion: SesionPicas }
  | { readonly id: 'blackjack'; readonly sesion: SesionBlackjack }
  | { readonly id: 'ginRummy'; readonly sesion: SesionGinRummy }
  | { readonly id: 'rummy500'; readonly sesion: SesionRummy500 }
  | { readonly id: 'holdem'; readonly sesion: SesionHoldem }
  | { readonly id: 'culo'; readonly sesion: SesionCulo }
  | { readonly id: 'canasta'; readonly sesion: SesionCanasta }
  | { readonly id: 'whist'; readonly sesion: SesionWhist }
  | { readonly id: 'sevens'; readonly sesion: SesionSevens }
  | { readonly id: 'casino'; readonly sesion: SesionCasino }
  | { readonly id: 'durak'; readonly sesion: SesionDurak }
  | { readonly id: 'euchre'; readonly sesion: SesionEuchre }
  | { readonly id: 'bigTwo'; readonly sesion: SesionBigTwo }
  | { readonly id: 'cribbage'; readonly sesion: SesionCribbage }
  | { readonly id: 'belote'; readonly sesion: SesionBelote }
  | { readonly id: 'schnapsen'; readonly sesion: SesionSchnapsen }
  | { readonly id: 'skat'; readonly sesion: SesionSkat }
  | { readonly id: 'ohHell'; readonly sesion: SesionOhHell }
  | { readonly id: 'spiteMalice'; readonly sesion: SesionSpiteMalice }
  | { readonly id: 'bridge'; readonly sesion: SesionBridge }
  | { readonly id: 'pesca'; readonly sesion: SesionPesca }
  | { readonly id: 'kingsCorner'; readonly sesion: SesionKingsCorner }
  | { readonly id: 'bezique'; readonly sesion: SesionBezique }
  | { readonly id: 'doppelkopf'; readonly sesion: SesionDoppelkopf }
  | { readonly id: 'tarot'; readonly sesion: SesionTarot }
  | { readonly id: 'sueca'; readonly sesion: SesionSueca }
  | { readonly id: 'piquet'; readonly sesion: SesionPiquet }
  | { readonly id: 'jass'; readonly sesion: SesionJass }
  | { readonly id: 'klaverjas'; readonly sesion: SesionKlaverjas }
  | { readonly id: 'barbu'; readonly sesion: SesionBarbu }
  | { readonly id: 'fiveHundred'; readonly sesion: SesionFiveHundred }
  | { readonly id: 'scopa'; readonly sesion: SesionScopa }
  | { readonly id: 'tressette'; readonly sesion: SesionTressette }
  | { readonly id: 'schafkopf'; readonly sesion: SesionSchafkopf }
  | { readonly id: 'truco'; readonly sesion: SesionTruco }
  | { readonly id: 'preference'; readonly sesion: SesionPreference }
  | { readonly id: 'cuarenta'; readonly sesion: SesionCuarenta }
  | { readonly id: 'pishti'; readonly sesion: SesionPishti }
  | { readonly id: 'ecarte'; readonly sesion: SesionEcarte }
  | { readonly id: 'sixtySix'; readonly sesion: SesionSchnapsen }
  | { readonly id: 'tysiacha'; readonly sesion: SesionTysiacha }
  | { readonly id: 'sheepshead'; readonly sesion: SesionSheepshead }
  | { readonly id: 'rentz'; readonly sesion: SesionRentz }
  | { readonly id: 'bourre'; readonly sesion: SesionBourre }
  | { readonly id: 'tresillo'; readonly sesion: SesionTresillo }
  | { readonly id: 'conquian'; readonly sesion: SesionConquian }
  | { readonly id: 'treintaYUno'; readonly sesion: SesionTreintaYUno }
  | { readonly id: 'twentyNine'; readonly sesion: SesionTwentyNine }
  | { readonly id: 'briscolaChiamata'; readonly sesion: SesionBriscolaChiamata }
  | { readonly id: 'handAndFoot'; readonly sesion: SesionHandAndFoot }
  | { readonly id: 'polignac'; readonly sesion: SesionPolignac }
  | { readonly id: 'pokerCinco'; readonly sesion: SesionPokerCinco }
  | { readonly id: 'casitaRobada'; readonly sesion: SesionCasitaRobada }
  | { readonly id: 'burroBazas'; readonly sesion: SesionBurroBazas }
  | { readonly id: 'manilla'; readonly sesion: SesionManilla }
  | { readonly id: 'tuteGanaPierde'; readonly sesion: SesionTuteGanaPierde }
  | { readonly id: 'cuarentaYTres'; readonly sesion: SesionCuarentaYTres }
  | { readonly id: 'cuatroSeises'; readonly sesion: SesionCuatroSeises }
  | { readonly id: 'cirulla'; readonly sesion: SesionCirulla }
  | { readonly id: 'rams'; readonly sesion: SesionRams }
  | { readonly id: 'escaleraCuarenta'; readonly sesion: SesionEscaleraCuarenta }
  | { readonly id: 'boston'; readonly sesion: SesionBoston }
  | { readonly id: 'crapette'; readonly sesion: SesionCrapette }
  | { readonly id: 'cuatroEnRaya'; readonly sesion: SesionCuatroEnRaya }
  | { readonly id: 'domino'; readonly sesion: SesionDomino }
  | { readonly id: 'matador'; readonly sesion: SesionMatador }
  | { readonly id: 'trenMexicano'; readonly sesion: SesionTrenMexicano }
  | { readonly id: 'garrafina'; readonly sesion: SesionGarrafina }
  | { readonly id: 'generala'; readonly sesion: SesionGenerala }
  | { readonly id: 'poquerDados'; readonly sesion: SesionPoquerDados }
  | { readonly id: 'dudo'; readonly sesion: SesionDudo }
  | { readonly id: 'farkle'; readonly sesion: SesionFarkle }
  | { readonly id: 'cerdo'; readonly sesion: SesionCerdo }
  | { readonly id: 'reversi'; readonly sesion: SesionReversi }
  | { readonly id: 'molino'; readonly sesion: SesionMolino }
  | { readonly id: 'damas'; readonly sesion: SesionDamas }
  | { readonly id: 'backgammon'; readonly sesion: SesionBackgammon }
  | { readonly id: 'plakoto'; readonly sesion: SesionPlakoto }
  | { readonly id: 'fevga'; readonly sesion: SesionFevga }
  | { readonly id: 'ajedrez'; readonly sesion: SesionAjedrez }
  | { readonly id: 'continental'; readonly sesion: SesionContinental }
  | { readonly id: 'tamalou'; readonly sesion: SesionTamalou }
  | { readonly id: 'eleusis'; readonly sesion: SesionEleusis }
  | { readonly id: 'giley'; readonly sesion: SesionGiley }
  | { readonly id: 'tomate'; readonly sesion: SesionTomate }
  | { readonly id: 'pokerChino'; readonly sesion: SesionPokerChino }
  | { readonly id: 'omaha'; readonly sesion: SesionOmaha };

export type ConfigJuego =
  | ConfigKlondike
  | ConfigBrisca
  | ConfigTute
  | ConfigEscoba
  | ConfigChinchon
  | ConfigGuinote
  | ConfigSieteYMedia
  | ConfigFreeCell
  | ConfigCinquillo
  | ConfigPocha
  | ConfigMus
  | ConfigSpider
  | ConfigCorazones
  | ConfigBurro
  | ConfigPinacle
  | ConfigButifarra
  | ConfigTruc
  | ConfigJulepe
  | ConfigRemigio
  | ConfigTuteSubastado
  | ConfigCuatrola
  | ConfigMentiroso
  | ConfigOchoLoco
  | ConfigPicas
  | ConfigBlackjack
  | ConfigGinRummy
  | ConfigRummy500
  | ConfigHoldem
  | ConfigCulo
  | ConfigCanasta
  | ConfigWhist
  | ConfigSevens
  | ConfigPiramide
  | ConfigGolf
  | ConfigTriPeaks
  | ConfigYukon
  | ConfigCanfield
  | ConfigCuarentaLadrones
  | ConfigScorpion
  | ConfigBelleLucie
  | ConfigCasino
  | ConfigDurak
  | ConfigEuchre
  | ConfigBigTwo
  | ConfigCribbage
  | ConfigBelote
  | ConfigSchnapsen
  | ConfigSkat
  | ConfigOhHell
  | ConfigSpiteMalice
  | ConfigBridge
  | ConfigPesca
  | ConfigKingsCorner
  | ConfigBezique
  | ConfigDoppelkopf
  | ConfigTarot
  | ConfigSueca
  | ConfigPiquet
  | ConfigJass
  | ConfigKlaverjas
  | ConfigBarbu
  | ConfigFiveHundred
  | ConfigScopa
  | ConfigTressette
  | ConfigSchafkopf
  | ConfigTruco
  | ConfigPreference
  | ConfigCuarenta
  | ConfigPishti
  | ConfigEcarte
  | ConfigTysiacha
  | ConfigSheepshead
  | ConfigRentz
  | ConfigBourre
  | ConfigTresillo
  | ConfigConquian
  | ConfigTreintaYUno
  | ConfigTwentyNine
  | ConfigBriscolaChiamata
  | ConfigHandAndFoot
  | ConfigPolignac
  | ConfigPokerCinco
  | ConfigCasitaRobada
  | ConfigBurroBazas
  | ConfigManilla
  | ConfigTuteGanaPierde
  | ConfigCuarentaYTres
  | ConfigCuatroSeises
  | ConfigCirulla
  | ConfigRams
  | ConfigEscaleraCuarenta
  | ConfigBoston
  | ConfigCrapette
  | ConfigCuatroEnRaya
  | ConfigDomino
  | ConfigMatador
  | ConfigTrenMexicano
  | ConfigGarrafina
  | ConfigGenerala
  | ConfigPoquerDados
  | ConfigDudo
  | ConfigFarkle
  | ConfigCerdo
  | ConfigReversi
  | ConfigMolino
  | ConfigDamas
  | ConfigBackgammon
  | ConfigPlakoto
  | ConfigFevga
  | ConfigAjedrez
  | ConfigContinental
  | ConfigTamalou
  | ConfigEleusis
  | ConfigGiley
  | ConfigTomate
  | ConfigPokerChino
  | ConfigOmaha;

function etiquetar<T>(id: IdJuego, r: Resultado<T>): Resultado<Partida> {
  return r.ok ? { ok: true, valor: { id, sesion: r.valor } as Partida } : r;
}

/** Aplica una operación con la definición del juego, conservando sus tipos. */
function conDef<R>(id: IdJuego, hacer: <C, E, A, V>(def: DefJuego<C, E, A, V>) => R): R {
  switch (id) {
    case 'klondike':
      return hacer(DEF_KLONDIKE);
    case 'brisca':
      return hacer(DEF_BRISCA);
    case 'tute':
      return hacer(DEF_TUTE);
    case 'escoba':
      return hacer(DEF_ESCOBA);
    case 'chinchon':
      return hacer(DEF_CHINCHON);
    case 'guinote':
      return hacer(DEF_GUINOTE);
    case 'sieteYMedia':
      return hacer(DEF_SIETE_Y_MEDIA);
    case 'freecell':
      return hacer(DEF_FREECELL);
    case 'cinquillo':
      return hacer(DEF_CINQUILLO);
    case 'pocha':
      return hacer(DEF_POCHA);
    case 'mus':
      return hacer(DEF_MUS);
    case 'spider':
      return hacer(DEF_SPIDER);
    case 'piramide':
      return hacer(DEF_PIRAMIDE);
    case 'golf':
      return hacer(DEF_GOLF);
    case 'tripeaks':
      return hacer(DEF_TRIPEAKS);
    case 'yukon':
      return hacer(DEF_YUKON);
    case 'canfield':
      return hacer(DEF_CANFIELD);
    case 'cuarentaLadrones':
      return hacer(DEF_CUARENTA_LADRONES);
    case 'scorpion':
      return hacer(DEF_SCORPION);
    case 'belleLucie':
      return hacer(DEF_BELLE_LUCIE);
    case 'corazones':
      return hacer(DEF_CORAZONES);
    case 'burro':
      return hacer(DEF_BURRO);
    case 'pinacle':
      return hacer(DEF_PINACLE);
    case 'butifarra':
      return hacer(DEF_BUTIFARRA);
    case 'truc':
      return hacer(DEF_TRUC);
    case 'julepe':
      return hacer(DEF_JULEPE);
    case 'remigio':
      return hacer(DEF_REMIGIO);
    case 'tuteSubastado':
      return hacer(DEF_TUTE_SUBASTADO);
    case 'cuatrola':
      return hacer(DEF_CUATROLA);
    case 'mentiroso':
      return hacer(DEF_MENTIROSO);
    case 'ochoLoco':
      return hacer(DEF_OCHO_LOCO);
    case 'picas':
      return hacer(DEF_PICAS);
    case 'blackjack':
      return hacer(DEF_BLACKJACK);
    case 'ginRummy':
      return hacer(DEF_GIN_RUMMY);
    case 'rummy500':
      return hacer(DEF_RUMMY_500);
    case 'holdem':
      return hacer(DEF_HOLDEM);
    case 'culo':
      return hacer(DEF_CULO);
    case 'canasta':
      return hacer(DEF_CANASTA);
    case 'whist':
      return hacer(DEF_WHIST);
    case 'sevens':
      return hacer(DEF_SEVENS);
    case 'casino':
      return hacer(DEF_CASINO);
    case 'durak':
      return hacer(DEF_DURAK);
    case 'euchre':
      return hacer(DEF_EUCHRE);
    case 'bigTwo':
      return hacer(DEF_BIG_TWO);
    case 'cribbage':
      return hacer(DEF_CRIBBAGE);
    case 'belote':
      return hacer(DEF_BELOTE);
    case 'schnapsen':
      return hacer(DEF_SCHNAPSEN);
    case 'skat':
      return hacer(DEF_SKAT);
    case 'bridge':
      return hacer(DEF_BRIDGE);
    case 'pesca':
      return hacer(DEF_PESCA);
    case 'kingsCorner':
      return hacer(DEF_KINGS_CORNER);
    case 'bezique':
      return hacer(DEF_BEZIQUE);
    case 'doppelkopf':
      return hacer(DEF_DOPPELKOPF);
    case 'tarot':
      return hacer(DEF_TAROT);
    case 'sueca':
      return hacer(DEF_SUECA);
    case 'piquet':
      return hacer(DEF_PIQUET);
    case 'jass':
      return hacer(DEF_JASS);
    case 'klaverjas':
      return hacer(DEF_KLAVERJAS);
    case 'barbu':
      return hacer(DEF_BARBU);
    case 'fiveHundred':
      return hacer(DEF_FIVE_HUNDRED);
    case 'scopa':
      return hacer(DEF_SCOPA);
    case 'tressette':
      return hacer(DEF_TRESSETTE);
    case 'schafkopf':
      return hacer(DEF_SCHAFKOPF);
    case 'truco':
      return hacer(DEF_TRUCO);
    case 'preference':
      return hacer(DEF_PREFERENCE);
    case 'cuarenta':
      return hacer(DEF_CUARENTA);
    case 'pishti':
      return hacer(DEF_PISHTI);
    case 'ecarte':
      return hacer(DEF_ECARTE);
    case 'sixtySix':
      return hacer(DEF_SIXTY_SIX);
    case 'tysiacha':
      return hacer(DEF_TYSIACHA);
    case 'sheepshead':
      return hacer(DEF_SHEEPSHEAD);
    case 'rentz':
      return hacer(DEF_RENTZ);
    case 'bourre':
      return hacer(DEF_BOURRE);
    case 'tresillo':
      return hacer(DEF_TRESILLO);
    case 'conquian':
      return hacer(DEF_CONQUIAN);
    case 'treintaYUno':
      return hacer(DEF_TREINTA_Y_UNO);
    case 'twentyNine':
      return hacer(DEF_TWENTY_NINE);
    case 'briscolaChiamata':
      return hacer(DEF_BRISCOLA_CHIAMATA);
    case 'handAndFoot':
      return hacer(DEF_HAND_AND_FOOT);
    case 'polignac':
      return hacer(DEF_POLIGNAC);
    case 'pokerCinco':
      return hacer(DEF_POKER_CINCO);
    case 'casitaRobada':
      return hacer(DEF_CASITA_ROBADA);
    case 'burroBazas':
      return hacer(DEF_BURRO_BAZAS);
    case 'manilla':
      return hacer(DEF_MANILLA);
    case 'tuteGanaPierde':
      return hacer(DEF_TUTE_GANA_PIERDE);
    case 'cuarentaYTres':
      return hacer(DEF_CUARENTA_Y_TRES);
    case 'cuatroSeises':
      return hacer(DEF_CUATRO_SEISES);
    case 'cirulla':
      return hacer(DEF_CIRULLA);
    case 'rams':
      return hacer(DEF_RAMS);
    case 'escaleraCuarenta':
      return hacer(DEF_ESCALERA_CUARENTA);
    case 'boston':
      return hacer(DEF_BOSTON);
    case 'crapette':
      return hacer(DEF_CRAPETTE);
    case 'cuatroEnRaya':
      return hacer(DEF_CUATRO_EN_RAYA);
    case 'domino':
      return hacer(DEF_DOMINO);
    case 'matador':
      return hacer(DEF_MATADOR);
    case 'trenMexicano':
      return hacer(DEF_TREN_MEXICANO);
    case 'garrafina':
      return hacer(DEF_GARRAFINA);
    case 'generala':
      return hacer(DEF_GENERALA);
    case 'poquerDados':
      return hacer(DEF_POQUER_DADOS);
    case 'dudo':
      return hacer(DEF_DUDO);
    case 'farkle':
      return hacer(DEF_FARKLE);
    case 'cerdo':
      return hacer(DEF_CERDO);
    case 'reversi':
      return hacer(DEF_REVERSI);
    case 'molino':
      return hacer(DEF_MOLINO);
    case 'damas':
      return hacer(DEF_DAMAS);
    case 'backgammon':
      return hacer(DEF_BACKGAMMON);
    case 'plakoto':
      return hacer(DEF_PLAKOTO);
    case 'fevga':
      return hacer(DEF_FEVGA);
    case 'ajedrez':
      return hacer(DEF_AJEDREZ);
    case 'continental':
      return hacer(DEF_CONTINENTAL);
    case 'tamalou':
      return hacer(DEF_TAMALOU);
    case 'eleusis':
      return hacer(DEF_ELEUSIS);
    case 'giley':
      return hacer(DEF_GILEY);
    case 'tomate':
      return hacer(DEF_TOMATE);
    case 'pokerChino':
      return hacer(DEF_POKER_CHINO);
    case 'omaha':
      return hacer(DEF_OMAHA);
    case 'ohHell':
      return hacer(DEF_OH_HELL);
    case 'spiteMalice':
      return hacer(DEF_SPITE_MALICE);
  }
}

export function nuevaPartida(
  id: IdJuego,
  config: ConfigJuego,
  nivel: NivelIA = 'normal',
  asistido = false,
): Resultado<Partida> {
  const semilla = semillaNueva();
  return conDef(id, (def) =>
    etiquetar(id, Sesion.nueva(def, config as never, semilla, nivel, asistido)),
  );
}

/** Comprueba sin crear sesión (ni turnos de la IA) que el guardado se repite y sigue en juego. */
export function guardadoRepetible(g: Guardado): boolean {
  return conDef(g.juego, <C, E, A, V>(def: DefJuego<C, E, A, V>) => {
    const r = repetir(def.juego, g as unknown as Registro<C, A>);
    return r.ok && def.juego.resultado(r.valor) === null;
  });
}

export function partidaGuardada(g: Guardado): Resultado<Partida> {
  return conDef(g.juego, (def) => etiquetar(g.juego, Sesion.desdeGuardado(def, g)));
}

/** La partida de una sala en red, con la primera vista que ha enviado el servidor. */
export function partidaEnRed(cliente: ClienteRed, primera: MensajePartida): Partida {
  const id = cliente.sala!.juego;
  return conDef(id, (def) => ({ id, sesion: new SesionRed(def, cliente, primera) }) as Partida);
}
