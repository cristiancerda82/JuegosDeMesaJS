import type { IdCarta } from '../../src/baraja/cartas';
import { iaBriscaBasica } from '../../src/ia/brisca-basica';
import { reconstruirBrisca } from '../../src/ia/reconstruir/brisca';
import { reconstruirTute } from '../../src/ia/reconstruir/tute';
import { iaTuteBasica } from '../../src/ia/tute-basica';
import { brisca, CONFIG_BRISCA_POR_DEFECTO } from '../../src/juegos/brisca';
import { CONFIG_TUTE_POR_DEFECTO, tute } from '../../src/juegos/tute';
import { iaGuinoteBasica } from '../../src/ia/guinote-basica';
import { reconstruirGuinote } from '../../src/ia/reconstruir/guinote';
import { CONFIG_GUINOTE_POR_DEFECTO, guinoteClasico as guinote } from '../../src/juegos/guinote';
import { iaEscobaBasica } from '../../src/ia/escoba-basica';
import { reconstruirEscoba } from '../../src/ia/reconstruir/escoba';
import { CONFIG_ESCOBA_POR_DEFECTO, escoba } from '../../src/juegos/escoba';
import { iaChinchonBasica } from '../../src/ia/chinchon-basica';
import { reconstruirChinchon } from '../../src/ia/reconstruir/chinchon';
import { chinchon, CONFIG_CHINCHON_POR_DEFECTO } from '../../src/juegos/chinchon';
import { reconstruirSieteYMedia } from '../../src/ia/reconstruir/siete-y-media';
import { iaSieteYMediaBasica } from '../../src/ia/siete-y-media-basica';
import {
  CONFIG_SIETE_Y_MEDIA_POR_DEFECTO,
  sieteYMedia,
  type EstadoSieteYMedia,
} from '../../src/juegos/siete-y-media';
import { iaCinquilloBasica } from '../../src/ia/cinquillo-basica';
import { iaOchoLocoBasica } from '../../src/ia/ocho-loco-basica';
import { iaPicasBasica } from '../../src/ia/picas-basica';
import { iaBlackjackBasica } from '../../src/ia/blackjack-basica';
import { reconstruirBlackjack } from '../../src/ia/reconstruir/blackjack';
import { blackjack, CONFIG_BLACKJACK_POR_DEFECTO } from '../../src/juegos/blackjack';
import { iaGinRummyBasica } from '../../src/ia/gin-rummy-basica';
import { reconstruirGinRummy } from '../../src/ia/reconstruir/gin-rummy';
import { CONFIG_GIN_RUMMY_POR_DEFECTO, ginRummy } from '../../src/juegos/gin-rummy';
import { iaRummy500Basica } from '../../src/ia/rummy-500-basica';
import { reconstruirRummy500 } from '../../src/ia/reconstruir/rummy-500';
import { CONFIG_RUMMY_500_POR_DEFECTO, rummy500 } from '../../src/juegos/rummy-500';
import { iaCuloBasica } from '../../src/ia/culo-basica';
import { reconstruirCulo } from '../../src/ia/reconstruir/culo';
import { CONFIG_CULO_POR_DEFECTO, culo } from '../../src/juegos/culo';
import { iaCanastaBasica } from '../../src/ia/canasta-basica';
import { reconstruirCanasta } from '../../src/ia/reconstruir/canasta';
import { canasta, CONFIG_CANASTA_POR_DEFECTO } from '../../src/juegos/canasta';
import { iaWhistBasica } from '../../src/ia/whist-basica';
import { reconstruirWhist } from '../../src/ia/reconstruir/whist';
import { CONFIG_WHIST_POR_DEFECTO, whist } from '../../src/juegos/whist';
import { iaSevensBasica } from '../../src/ia/sevens-basica';
import { reconstruirSevens } from '../../src/ia/reconstruir/sevens';
import { CONFIG_SEVENS_POR_DEFECTO, sevens } from '../../src/juegos/sevens';
import { iaCasinoBasica } from '../../src/ia/casino-basica';
import { reconstruirCasino } from '../../src/ia/reconstruir/casino';
import { casino, CONFIG_CASINO_POR_DEFECTO, type EstadoCasino } from '../../src/juegos/casino';
import { iaDurakBasica } from '../../src/ia/durak-basica';
import { reconstruirDurak } from '../../src/ia/reconstruir/durak';
import { CONFIG_DURAK_POR_DEFECTO, durak } from '../../src/juegos/durak';
import { iaEuchreBasica } from '../../src/ia/euchre-basica';
import { reconstruirEuchre } from '../../src/ia/reconstruir/euchre';
import { CONFIG_EUCHRE_POR_DEFECTO, euchre } from '../../src/juegos/euchre';
import { iaBigTwoBasica } from '../../src/ia/big-two-basica';
import { reconstruirBigTwo } from '../../src/ia/reconstruir/big-two';
import { bigTwo, CONFIG_BIG_TWO_POR_DEFECTO } from '../../src/juegos/big-two';
import { iaCribbageBasica } from '../../src/ia/cribbage-basica';
import { reconstruirCribbage } from '../../src/ia/reconstruir/cribbage';
import { CONFIG_CRIBBAGE_POR_DEFECTO, cribbage } from '../../src/juegos/cribbage';
import { iaBeloteBasica } from '../../src/ia/belote-basica';
import { reconstruirBelote } from '../../src/ia/reconstruir/belote';
import { belote, CONFIG_BELOTE_POR_DEFECTO, esReyODamaDelTriunfo } from '../../src/juegos/belote';
import { iaSchnapsenBasica } from '../../src/ia/schnapsen-basica';
import { reconstruirSchnapsen } from '../../src/ia/reconstruir/schnapsen';
import { iaSkatBasica } from '../../src/ia/skat-basica';
import { reconstruirSkat } from '../../src/ia/reconstruir/skat';
import { CONFIG_SKAT_POR_DEFECTO, skat } from '../../src/juegos/skat';
import { iaOhHellBasica } from '../../src/ia/oh-hell-basica';
import { reconstruirOhHell } from '../../src/ia/reconstruir/oh-hell';
import { CONFIG_OH_HELL_POR_DEFECTO, ohHell } from '../../src/juegos/oh-hell';
import { iaSpiteMaliceBasica } from '../../src/ia/spite-malice-basica';
import { reconstruirSpiteMalice } from '../../src/ia/reconstruir/spite-malice';
import { CONFIG_SPITE_MALICE_POR_DEFECTO, spiteMalice } from '../../src/juegos/spite-malice';
import { iaBridgeBasica } from '../../src/ia/bridge-basica';
import { reconstruirBridge } from '../../src/ia/reconstruir/bridge';
import { bridge, CONFIG_BRIDGE_POR_DEFECTO, type EstadoBridge } from '../../src/juegos/bridge';
import { iaPescaBasica } from '../../src/ia/pesca-basica';
import { reconstruirPesca } from '../../src/ia/reconstruir/pesca';
import { CONFIG_PESCA_POR_DEFECTO, pesca, type EstadoPesca } from '../../src/juegos/pesca';
import { iaKingsCornerBasica } from '../../src/ia/kings-corner-basica';
import { reconstruirKingsCorner } from '../../src/ia/reconstruir/kings-corner';
import { CONFIG_KINGS_CORNER_POR_DEFECTO, kingsCorner } from '../../src/juegos/kings-corner';
import { iaBeziqueBasica } from '../../src/ia/bezique-basica';
import { reconstruirBezique } from '../../src/ia/reconstruir/bezique';
import { bezique, type EstadoBezique } from '../../src/juegos/bezique';
import { iaDoppelkopfBasica } from '../../src/ia/doppelkopf-basica';
import { reconstruirDoppelkopf } from '../../src/ia/reconstruir/doppelkopf';
import { doppelkopf, type EstadoDoppelkopf } from '../../src/juegos/doppelkopf';
import { iaTarotBasica } from '../../src/ia/tarot-basica';
import { reconstruirTarot } from '../../src/ia/reconstruir/tarot';
import { tarot, type EstadoTarot } from '../../src/juegos/tarot';
import { iaSuecaBasica } from '../../src/ia/sueca-basica';
import { reconstruirSueca } from '../../src/ia/reconstruir/sueca';
import { CONFIG_SUECA_POR_DEFECTO, sueca } from '../../src/juegos/sueca';
import { iaPiquetBasica } from '../../src/ia/piquet-basica';
import { reconstruirPiquet } from '../../src/ia/reconstruir/piquet';
import { piquet, type EstadoPiquet } from '../../src/juegos/piquet';
import { iaJassBasica } from '../../src/ia/jass-basica';
import { reconstruirJass } from '../../src/ia/reconstruir/jass';
import { jass, type EstadoJass } from '../../src/juegos/jass';
import { iaKlaverjasBasica } from '../../src/ia/klaverjas-basica';
import { reconstruirKlaverjas } from '../../src/ia/reconstruir/klaverjas';
import { klaverjas, type EstadoKlaverjas } from '../../src/juegos/klaverjas';
import { iaBarbuBasica } from '../../src/ia/barbu-basica';
import { reconstruirBarbu } from '../../src/ia/reconstruir/barbu';
import { barbu, FILAS_VACIAS, type EstadoBarbu } from '../../src/juegos/barbu';
import { iaFiveHundredBasica } from '../../src/ia/five-hundred-basica';
import { reconstruirFiveHundred } from '../../src/ia/reconstruir/five-hundred';
import { fiveHundred, type EstadoFiveHundred } from '../../src/juegos/five-hundred';
import { reconstruirScopa } from '../../src/ia/reconstruir/scopa';
import { iaScopaBasica } from '../../src/ia/scopa-basica';
import { CONFIG_SCOPA_POR_DEFECTO, scopa } from '../../src/juegos/scopa';
import { reconstruirTressette } from '../../src/ia/reconstruir/tressette';
import { iaTressetteBasica } from '../../src/ia/tressette-basica';
import { CONFIG_TRESSETTE_POR_DEFECTO, tressette } from '../../src/juegos/tressette';
import { reconstruirSchafkopf } from '../../src/ia/reconstruir/schafkopf';
import { iaSchafkopfBasica } from '../../src/ia/schafkopf-basica';
import {
  CONFIG_SCHAFKOPF_POR_DEFECTO,
  schafkopf,
  type EstadoSchafkopf,
} from '../../src/juegos/schafkopf';
import { reconstruirTruco } from '../../src/ia/reconstruir/truco';
import { iaTrucoBasica } from '../../src/ia/truco-basica';
import { CONFIG_TRUCO_POR_DEFECTO, truco } from '../../src/juegos/truco';
import { reconstruirPreference } from '../../src/ia/reconstruir/preference';
import { iaPreferenceBasica } from '../../src/ia/preference-basica';
import { CONFIG_PREFERENCE_POR_DEFECTO, preference } from '../../src/juegos/preference';
import { reconstruirCuarenta } from '../../src/ia/reconstruir/cuarenta';
import { reconstruirPishti } from '../../src/ia/reconstruir/pishti';
import { reconstruirEcarte } from '../../src/ia/reconstruir/ecarte';
import { iaEcarteBasica } from '../../src/ia/ecarte-basica';
import { CONFIG_ECARTE_POR_DEFECTO, ecarte, type EstadoEcarte } from '../../src/juegos/ecarte';
import { reconstruirTysiacha } from '../../src/ia/reconstruir/tysiacha';
import { reconstruirSheepshead } from '../../src/ia/reconstruir/sheepshead';
import { reconstruirRentz } from '../../src/ia/reconstruir/rentz';
import { reconstruirBourre } from '../../src/ia/reconstruir/bourre';
import { iaBourreBasica } from '../../src/ia/bourre-basica';
import { bourre, CONFIG_BOURRE_POR_DEFECTO } from '../../src/juegos/bourre';
import { reconstruirTresillo } from '../../src/ia/reconstruir/tresillo';
import { reconstruirConquian } from '../../src/ia/reconstruir/conquian';
import { reconstruirTreintaYUno } from '../../src/ia/reconstruir/treinta-y-uno';
import { reconstruirTwentyNine } from '../../src/ia/reconstruir/twenty-nine';
import { iaTwentyNineBasica } from '../../src/ia/twenty-nine-basica';
import { CONFIG_TWENTY_NINE_POR_DEFECTO, twentyNine } from '../../src/juegos/twenty-nine';
import { reconstruirBriscolaChiamata } from '../../src/ia/reconstruir/briscola-chiamata';
import { reconstruirHandAndFoot } from '../../src/ia/reconstruir/hand-and-foot';
import { iaHandAndFootBasica } from '../../src/ia/hand-and-foot-basica';
import { handAndFoot } from '../../src/juegos/hand-and-foot';
import { reconstruirPolignac } from '../../src/ia/reconstruir/polignac';
import { iaPolignacBasica } from '../../src/ia/polignac-basica';
import {
  CONFIG_POLIGNAC_POR_DEFECTO,
  polignac,
  type VistaPolignac,
} from '../../src/juegos/polignac';
import { reconstruirCasitaRobada } from '../../src/ia/reconstruir/casita-robada';
import { iaCasitaRobadaBasica } from '../../src/ia/casita-robada-basica';
import { casitaRobada, CONFIG_CASITA_ROBADA_POR_DEFECTO } from '../../src/juegos/casita-robada';
import { reconstruirBurroBazas } from '../../src/ia/reconstruir/burro-bazas';
import { reconstruirManilla, topesManilla } from '../../src/ia/reconstruir/manilla';
import { iaManillaBasica } from '../../src/ia/manilla-basica';
import { CONFIG_MANILLA_POR_DEFECTO, manilla } from '../../src/juegos/manilla';
import { reconstruirTuteGanaPierde } from '../../src/ia/reconstruir/tute-gana-pierde';
import { iaTuteGanaPierdeBasica } from '../../src/ia/tute-gana-pierde-basica';
import {
  CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
  tuteGanaPierde,
} from '../../src/juegos/tute-gana-pierde';
import { reconstruirCuarentaYTres } from '../../src/ia/reconstruir/cuarenta-y-tres';
import { iaCuarentaYTresBasica } from '../../src/ia/cuarenta-y-tres-basica';
import {
  CONFIG_CUARENTA_Y_TRES_POR_DEFECTO,
  cuarentaYTres,
} from '../../src/juegos/cuarenta-y-tres';
import { reconstruirCuatroSeises } from '../../src/ia/reconstruir/cuatro-seises';
import { iaCuatroSeisesBasica } from '../../src/ia/cuatro-seises-basica';
import { cuatroSeises } from '../../src/juegos/cuatro-seises';
import { reconstruirCirulla } from '../../src/ia/reconstruir/cirulla';
import { iaCirullaBasica } from '../../src/ia/cirulla-basica';
import { cirulla } from '../../src/juegos/cirulla';
import { reconstruirRams } from '../../src/ia/reconstruir/rams';
import { iaRamsBasica } from '../../src/ia/rams-basica';
import { rams } from '../../src/juegos/rams';
import { iaCrapetteBasica } from '../../src/ia/crapette-basica';
import { reconstruirCrapette } from '../../src/ia/reconstruir/crapette';
import { crapette } from '../../src/juegos/crapette';
import { iaDominoBasica } from '../../src/ia/domino-basica';
import { iaMatadorBasica } from '../../src/ia/matador-basica';
import { iaTrenMexicanoBasica } from '../../src/ia/tren-mexicano-basica';
import { reconstruirDomino } from '../../src/ia/reconstruir/domino';
import { reconstruirMatador } from '../../src/ia/reconstruir/matador';
import { reconstruirTrenMexicano } from '../../src/ia/reconstruir/tren-mexicano';
import { CONFIG_DOMINO_POR_DEFECTO, domino } from '../../src/juegos/domino';
import { CONFIG_MATADOR_POR_DEFECTO, matador } from '../../src/juegos/matador';
import { trenMexicano } from '../../src/juegos/tren-mexicano';
import { iaGarrafinaBasica } from '../../src/ia/garrafina-basica';
import { reconstruirGarrafina } from '../../src/ia/reconstruir/garrafina';
import { garrafina } from '../../src/juegos/garrafina';
import { iaPoquerDadosBasica } from '../../src/ia/poquer-dados-basica';
import { reconstruirPoquerDados } from '../../src/ia/reconstruir/poquer-dados';
import { poquerDados } from '../../src/juegos/poquer-dados';
import { iaFarkleBasica } from '../../src/ia/farkle-basica';
import { reconstruirFarkle } from '../../src/ia/reconstruir/farkle';
import { farkle } from '../../src/juegos/farkle';
import { iaGeneralaBasica } from '../../src/ia/generala-basica';
import { reconstruirGenerala } from '../../src/ia/reconstruir/generala';
import { CONFIG_GENERALA_POR_DEFECTO, generala } from '../../src/juegos/generala';
import { iaBostonBasica } from '../../src/ia/boston-basica';
import { reconstruirBoston } from '../../src/ia/reconstruir/boston';
import { boston } from '../../src/juegos/boston';
import { iaEscaleraCuarentaBasica } from '../../src/ia/escalera-cuarenta-basica';
import { reconstruirEscaleraCuarenta } from '../../src/ia/reconstruir/escalera-cuarenta';
import { escaleraACuarenta } from '../../src/juegos/escalera-cuarenta';
import { topesPorObligaciones } from '../../src/ia/reconstruir/topes';
import { VALORES_BRISCA } from '../../src/motor/bazas';
import { iaBurroBazasBasica } from '../../src/ia/burro-bazas-basica';
import {
  burroBazas,
  CONFIG_BURRO_BAZAS_POR_DEFECTO,
  type VistaBurroBazas,
} from '../../src/juegos/burro-bazas';
import { iaBriscolaChiamataBasica } from '../../src/ia/briscola-chiamata-basica';
import {
  briscolaChiamata,
  CONFIG_BRISCOLA_CHIAMATA_POR_DEFECTO,
} from '../../src/juegos/briscola-chiamata';
import { iaTreintaYUnoBasica } from '../../src/ia/treinta-y-uno-basica';
import { CONFIG_TREINTA_Y_UNO_POR_DEFECTO, treintaYUno } from '../../src/juegos/treinta-y-uno';
import { iaConquianBasica } from '../../src/ia/conquian-basica';
import { CONFIG_CONQUIAN_POR_DEFECTO, conquian } from '../../src/juegos/conquian';
import { iaTresilloBasica } from '../../src/ia/tresillo-basica';
import {
  CONFIG_TRESILLO_POR_DEFECTO,
  tresillo,
  type EstadoTresillo,
} from '../../src/juegos/tresillo';
import { iaRentzBasica } from '../../src/ia/rentz-basica';
import {
  CONFIG_RENTZ_POR_DEFECTO,
  FILAS_VACIAS_RENTZ,
  rentz,
  type EstadoRentz,
} from '../../src/juegos/rentz';
import { iaSheepsheadBasica } from '../../src/ia/sheepshead-basica';
import {
  CONFIG_SHEEPSHEAD_POR_DEFECTO,
  J_DIAMANTES,
  sheepshead,
  type EstadoSheepshead,
} from '../../src/juegos/sheepshead';
import { iaTysiachaBasica } from '../../src/ia/tysiacha-basica';
import {
  BARAJA_TYSIACHA,
  CONFIG_TYSIACHA_POR_DEFECTO,
  tysiacha,
  type EstadoTysiacha,
} from '../../src/juegos/tysiacha';
import { iaPishtiBasica } from '../../src/ia/pishti-basica';
import { CONFIG_PISHTI_POR_DEFECTO, pishti } from '../../src/juegos/pishti';
import { iaCuarentaBasica } from '../../src/ia/cuarenta-basica';
import {
  BARAJA_CUARENTA,
  CONFIG_CUARENTA_POR_DEFECTO,
  cuarenta,
  rangoCuarenta,
  type EstadoCuarenta,
} from '../../src/juegos/cuarenta';
import {
  BARAJA_SCHNAPSEN,
  CONFIG_SCHNAPSEN_POR_DEFECTO,
  damaDe,
  schnapsen,
  type EstadoSchnapsen,
} from '../../src/juegos/schnapsen';
import { reconstruirPicas } from '../../src/ia/reconstruir/picas';
import { CONFIG_PICAS_POR_DEFECTO, picas } from '../../src/juegos/picas';
import { reconstruirOchoLoco } from '../../src/ia/reconstruir/ocho-loco';
import { CONFIG_OCHO_LOCO_POR_DEFECTO, ochoLoco } from '../../src/juegos/ocho-loco';
import { reconstruirCinquillo } from '../../src/ia/reconstruir/cinquillo';
import { cinquillo, CONFIG_CINQUILLO_POR_DEFECTO } from '../../src/juegos/cinquillo';
import { iaPochaBasica } from '../../src/ia/pocha-basica';
import { reconstruirPocha } from '../../src/ia/reconstruir/pocha';
import { CONFIG_POCHA_POR_DEFECTO, pocha } from '../../src/juegos/pocha';
import { iaMusBasica } from '../../src/ia/mus-basica';
import { reconstruirMus } from '../../src/ia/reconstruir/mus';
import { CONFIG_MUS_POR_DEFECTO, mus, pares, tieneJuego } from '../../src/juegos/mus';
import { describe, expect, it } from 'vitest';
import { crearAzar, Generador } from '../../src/baraja/azar';
import { iaCorazonesBasica } from '../../src/ia/corazones-basica';
import { reconstruirCorazones } from '../../src/ia/reconstruir/corazones';
import { CONFIG_CORAZONES_POR_DEFECTO, corazones } from '../../src/juegos/corazones';
import { iaPinacleBasica } from '../../src/ia/pinacle-basica';
import { reconstruirPinacle } from '../../src/ia/reconstruir/pinacle';
import { CONFIG_PINACLE_POR_DEFECTO, pinacle } from '../../src/juegos/pinacle';
import { iaButifarraBasica } from '../../src/ia/butifarra-basica';
import { fallosConocidos, reconstruirButifarra } from '../../src/ia/reconstruir/butifarra';
import { butifarra, CONFIG_BUTIFARRA_POR_DEFECTO } from '../../src/juegos/butifarra';
import { paloDe } from '../../src/motor/bazas';
import { iaTrucBasica } from '../../src/ia/truc-basica';
import { reconstruirTruc } from '../../src/ia/reconstruir/truc';
import { CONFIG_TRUC_POR_DEFECTO, puntosEnvit, truc } from '../../src/juegos/truc';
import { iaJulepeBasica } from '../../src/ia/julepe-basica';
import { fallosJulepe, reconstruirJulepe } from '../../src/ia/reconstruir/julepe';
import { CONFIG_JULEPE_POR_DEFECTO, julepe } from '../../src/juegos/julepe';
import { iaRemigioBasica } from '../../src/ia/remigio-basica';
import { reconstruirRemigio } from '../../src/ia/reconstruir/remigio';
import { reconstruirTuteSubastado } from '../../src/ia/reconstruir/tute-subastado';
import { prohibidasCuatrola, reconstruirCuatrola } from '../../src/ia/reconstruir/cuatrola';
import { iaCuatrolaBasica } from '../../src/ia/cuatrola-basica';
import { cuatrola } from '../../src/juegos/cuatrola';
import { iaTuteSubastadoBasica } from '../../src/ia/tute-subastado-basica';
import { tuteSubastado } from '../../src/juegos/tute-subastado';
import { CONFIG_REMIGIO_POR_DEFECTO, remigio } from '../../src/juegos/remigio';
import { describirReconstruccion } from '../contrato/verificar-reconstruccion';

// Una suite por juego (spec niveles-ia: reconstrucción de las cartas ocultas).

describirReconstruccion(brisca, reconstruirBrisca, {
  configs: [
    CONFIG_BRISCA_POR_DEFECTO,
    { jugadores: 4, cambioMuestra: 'trasGanarBaza', arrastreFinal: true, manos: 3 },
    { jugadores: 4, cambioMuestra: 'libre', arrastreFinal: false, manos: 1, senas: true },
  ],
  base: iaBriscaBasica,
});

describirReconstruccion(tute, reconstruirTute, {
  configs: [CONFIG_TUTE_POR_DEFECTO, { ...CONFIG_TUTE_POR_DEFECTO, jugadores: 4, manos: 3 }],
  base: iaTuteBasica,
});

describirReconstruccion(guinote, reconstruirGuinote, {
  configs: [
    CONFIG_GUINOTE_POR_DEFECTO,
    { jugadores: 4, cambioSiete: 'libre', montarSobreCompanero: true, meta: 51 },
  ],
  base: iaGuinoteBasica,
});

describirReconstruccion(escoba, reconstruirEscoba, {
  configs: [
    CONFIG_ESCOBA_POR_DEFECTO,
    { jugadores: 4, puntosPartida: 15, capturaObligatoria: true, escobaInicial: false },
  ],
  base: iaEscobaBasica,
});

describirReconstruccion(chinchon, reconstruirChinchon, {
  configs: [
    CONFIG_CHINCHON_POR_DEFECTO,
    { jugadores: 4, baraja: 'espanola48', comodines: false, limite: 50, cierreMaximo: 5 },
  ],
  base: iaChinchonBasica,
  // Las acciones legales del Chinchón son caras (cada cierre busca combinaciones).
  partidas: 3,
  pasosMaximos: 300,
  pasosFinales: 300,
});

describirReconstruccion(sieteYMedia, reconstruirSieteYMedia, {
  configs: [
    CONFIG_SIETE_Y_MEDIA_POR_DEFECTO,
    {
      jugadores: 4,
      manos: 5,
      fichasIniciales: 20,
      apuestaMaxima: 5,
      pagoDoble: false,
      cambioBanca: 'sieteYMedia',
    },
    { ...CONFIG_SIETE_Y_MEDIA_POR_DEFECTO, jugadores: 3, tapadas: true },
    { ...CONFIG_SIETE_Y_MEDIA_POR_DEFECTO, dobleCualquiera: true },
  ],
  base: iaSieteYMediaBasica,
});

describe('Reconstrucción de la Siete y media con cartas tapadas', () => {
  it('las tapadas ajenas salen al azar, con su sitio, y la vista no cambia', () => {
    // Una semilla en la que el punto pide tapada sin pasarse ni plantarse.
    let e: EstadoSieteYMedia | null = null;
    for (let i = 0; i < 100 && e === null; i++) {
      const r = sieteYMedia.crear(
        { ...CONFIG_SIETE_Y_MEDIA_POR_DEFECTO, tapadas: true },
        `tapadas-${i}`,
      );
      if (!r.ok) throw new Error(r.error);
      const x = sieteYMedia.transicion(
        sieteYMedia.transicion(r.valor, 1, { tipo: 'apostar', fichas: 2 }),
        1,
        { tipo: 'pedirTapada' },
      );
      if (x.estados[1] === 'jugando' && x.cartas[1]!.length === 2) e = x;
    }
    if (e === null) throw new Error('Ninguna semilla de prueba sirve');
    const vista = sieteYMedia.vistaDe(e, 0);
    expect(vista.cartas[1]).toEqual([null, null]);
    const vistas = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirSieteYMedia(vista, crearAzar(`s${i}`));
      expect(rec.tapadas[1]).toEqual([true, true]);
      vistas.add(rec.cartas[1]!.join());
      expect(sieteYMedia.vistaDe(rec, 0)).toEqual(vista);
    }
    expect(vistas.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(cinquillo, reconstruirCinquillo, {
  configs: [CONFIG_CINQUILLO_POR_DEFECTO, { jugadores: 3, manos: 1 }, { jugadores: 2, manos: 1 }],
  base: iaCinquilloBasica,
});

describirReconstruccion(pocha, reconstruirPocha, {
  configs: [
    CONFIG_POCHA_POR_DEFECTO,
    { jugadores: 3, duracion: 'completa', restriccionRepartidor: false },
  ],
  base: iaPochaBasica,
});

describirReconstruccion(mus, reconstruirMus, {
  configs: [CONFIG_MUS_POR_DEFECTO, { reyes: 4, puntos: 30, juegos: 1 }],
  base: iaMusBasica,
});

describe('reconstrucción del Mus', () => {
  it('las manos ajenas cuadran con lo declarado de pares y juego', () => {
    let revisadas = 0;
    for (let i = 0; i < 300; i++) {
      const creado = mus.crear(CONFIG_MUS_POR_DEFECTO, `declaraciones-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      // Se corta el mus para llegar a los lances, y se pasa hasta el lance de Juego.
      for (let paso = 0; paso < 40 && e.declaraciones.juego === null; paso++) {
        const t = e.turno;
        const acciones = mus.accionesLegales(e, t);
        if (acciones.length === 0) break;
        const accion =
          acciones.find((a) => a.tipo === 'cortar') ??
          acciones.find((a) => a.tipo === 'paso') ??
          acciones.find((a) => a.tipo === 'noQuiero') ??
          acciones[0]!;
        e = mus.transicion(e, t, accion);
      }
      const { pares: conPares, juego: conJuego } = e.declaraciones;
      if (conPares === null || mus.resultado(e) !== null) continue;
      const r = reconstruirMus(mus.vistaDe(e, 0), crearAzar(`mus-${i}`));
      for (let a = 1; a < 4; a++) {
        expect(pares(r.manos[a]!, 8) !== null).toBe(conPares[a]);
        if (conJuego) expect(tieneJuego(r.manos[a]!, 8)).toBe(conJuego[a]);
      }
      revisadas++;
    }
    expect(revisadas).toBeGreaterThan(50);
  });
});

describirReconstruccion(corazones, reconstruirCorazones, {
  configs: [
    CONFIG_CORAZONES_POR_DEFECTO,
    { pase: false, fin: 50 },
    { pase: false, fin: 50, jugadores: 3 },
    { pase: false, fin: 50, jugadores: 6 },
  ],
  base: iaCorazonesBasica,
  partidas: 4,
});

describirReconstruccion(pinacle, reconstruirPinacle, {
  configs: [CONFIG_PINACLE_POR_DEFECTO, { jugadores: 4 }],
  base: iaPinacleBasica,
  partidas: 3,
  pasosMaximos: 600,
});

describirReconstruccion(butifarra, reconstruirButifarra, {
  configs: [CONFIG_BUTIFARRA_POR_DEFECTO, { objetivo: 51 }],
  base: iaButifarraBasica,
  partidas: 4,
});

describe('reconstrucción de la Butifarra', () => {
  it('quien no siguió el palo no lo tiene, y quien no falló pudiendo no tiene triunfos', () => {
    const fallos = fallosConocidos(
      [
        [
          { asiento: 0, carta: 'copas-2' },
          { asiento: 1, carta: 'espadas-4' },
          { asiento: 2, carta: 'oros-3' },
          { asiento: 3, carta: 'bastos-5' },
        ],
      ],
      'oros',
    );
    expect([...fallos[1]!].sort()).toEqual(['copas', 'oros']);
    expect([...fallos[2]!]).toEqual(['copas']);
    // La baza la ganaba un rival (el 2, con triunfo): estaba obligado a fallar.
    expect([...fallos[3]!].sort()).toEqual(['copas', 'oros']);
    // Si la baza es del compañero, no fallar no dice nada de sus triunfos.
    const conCompanero = fallosConocidos(
      [
        [
          { asiento: 0, carta: 'copas-9' },
          { asiento: 1, carta: 'copas-2' },
          { asiento: 2, carta: 'bastos-4' },
        ],
      ],
      'oros',
    );
    expect([...conCompanero[2]!]).toEqual(['copas']);
  });

  it('las manos reconstruidas respetan los fallos vistos en la mano', () => {
    let revisadas = 0;
    for (let i = 0; i < 200; i++) {
      const creado = butifarra.crear(CONFIG_BUTIFARRA_POR_DEFECTO, `fallos-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      const g = new Generador(crearAzar(`fallos-${i}/g`));
      const pasos = 10 + g.enteroHasta(36);
      for (let paso = 0; paso < pasos && e.resultadosManos.length === 0; paso++) {
        const acciones = butifarra.accionesLegales(e, e.turno);
        e = butifarra.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
      }
      if (e.resultadosManos.length > 0 || e.fase !== 'jugar') continue;
      const vista = butifarra.vistaDe(e, 0);
      const fallos = fallosConocidos(
        [...vista.bazasJugadas.map((b) => b.cartas), vista.mesa],
        vista.eleccion!.triunfo,
      );
      for (let k = 0; k < 5; k++) {
        const r = reconstruirButifarra(vista, crearAzar(`fallos-${i}/${k}`));
        for (let a = 1; a < 4; a++) {
          for (const c of r.manos[a]!) expect(fallos[a]!.has(paloDe(c))).toBe(false);
        }
      }
      if (fallos.some((f) => f.size > 0)) revisadas++;
    }
    expect(revisadas).toBeGreaterThan(50);
  });
});

describirReconstruccion(truc, reconstruirTruc, {
  configs: [CONFIG_TRUC_POR_DEFECTO, { jugadores: 4, cames: 1 }],
  base: iaTrucBasica,
});

describe('reconstrucción del Truc', () => {
  it('las manos ajenas dan los puntos de envit que se mostraron', () => {
    let revisadas = 0;
    for (let i = 0; i < 200; i++) {
      const jugadores = i % 2 === 0 ? 2 : 4;
      const creado = truc.crear({ jugadores, cames: 1 }, `envit-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      e = truc.transicion(e, 0, { tipo: 'envidar' });
      e = truc.transicion(e, 1, { tipo: 'vull' });
      const vista = truc.vistaDe(e, 0);
      for (let k = 0; k < 3; k++) {
        const r = reconstruirTruc(vista, crearAzar(`envit-${i}/${k}`));
        vista.envit.mostrado.forEach((p, a) => {
          if (p !== null && a !== 0) expect(puntosEnvit(r.manos[a]!)).toBe(p);
        });
      }
      revisadas++;
    }
    expect(revisadas).toBe(200);
  });
});

describirReconstruccion(julepe, reconstruirJulepe, {
  configs: [
    CONFIG_JULEPE_POR_DEFECTO,
    { jugadores: 6, manos: 6 },
    { jugadores: 3, manos: 6 },
    { jugadores: 4, manos: 6, bailarla: true, defensa: true },
  ],
  base: iaJulepeBasica,
  partidas: 4,
});

describe('reconstrucción del Julepe', () => {
  it('el que reparte, antes de bailarla o mirar, tiene 5 cartas con la muestra al final', () => {
    const c = julepe.crear({ jugadores: 4, manos: 6, bailarla: true, defensa: true }, 'ciegas');
    if (!c.ok) throw new Error(c.error);
    const e = c.valor;
    const vista = julepe.vistaDe(e, 3);
    expect(vista.miMano).toEqual([e.cartaTriunfo]);
    for (let i = 0; i < 10; i++) {
      const r = reconstruirJulepe(vista, crearAzar(`ciegas-${i}`));
      expect(r.manos[3]).toHaveLength(5);
      expect(r.manos[3]!.at(-1)).toBe(e.cartaTriunfo);
      expect(julepe.vistaDe(r, 3)).toEqual(vista);
      expect(new Set([...r.manos.flat(), ...r.mazo]).size).toBe(40);
    }
  });

  it('la carta de triunfo sigue en la mano del repartidor y se respetan los fallos', () => {
    let revisadas = 0;
    for (let i = 0; i < 150; i++) {
      const creado = julepe.crear({ jugadores: 4, manos: 6 }, `julepe-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      const g = new Generador(crearAzar(`julepe-${i}/g`));
      const pasos = 6 + g.enteroHasta(16);
      for (let paso = 0; paso < pasos && e.resultadosManos.length === 0; paso++) {
        const acciones = julepe.accionesLegales(e, e.turno);
        e = julepe.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
      }
      if (e.resultadosManos.length > 0) continue;
      const vista = julepe.vistaDe(e, 0);
      const fallos = fallosJulepe(
        [...vista.bazasJugadas.map((b) => b.cartas), vista.mesa],
        vista.triunfo,
        4,
      );
      const r = reconstruirJulepe(vista, crearAzar(`julepe-${i}/r`));
      if (vista.cartaTriunfo !== null)
        expect(r.manos[vista.repartidor]).toContain(vista.cartaTriunfo);
      for (let a = 1; a < 4; a++) {
        for (const c of r.manos[a]!) expect(fallos[a]!.has(paloDe(c))).toBe(false);
      }
      revisadas++;
    }
    expect(revisadas).toBeGreaterThan(50);
  });
});

describirReconstruccion(remigio, reconstruirRemigio, {
  configs: [CONFIG_REMIGIO_POR_DEFECTO, { jugadores: 4 }, { jugadores: 3, diezCartas: true }],
  base: iaRemigioBasica,
  partidas: 3,
  pasosMaximos: 400,
});

describirReconstruccion(tuteSubastado, reconstruirTuteSubastado, {
  configs: [{ manos: 4 }, { manos: 4, jugadores: 3 }],
  base: iaTuteSubastadoBasica,
  partidas: 3,
  pasosMaximos: 400,
});

describe('reconstrucción del Tute subastado', () => {
  it('ningún rival recibe un palo que se sabe que no tiene', () => {
    let revisadas = 0;
    for (let i = 0; i < 40; i++) {
      const creado = tuteSubastado.crear({ manos: 4 }, `subastado-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      const g = new Generador(crearAzar(`subastado-${i}/g`));
      for (let paso = 0; paso < 30 + g.enteroHasta(30); paso++) {
        const acciones = tuteSubastado.accionesLegales(e, e.turno);
        if (acciones.length === 0) break;
        e = tuteSubastado.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
      }
      if (e.fase !== 'bazas') continue;
      const vista = tuteSubastado.vistaDe(e, 0);
      const fallos = fallosJulepe(
        [...vista.bazasMano.map((b) => b.cartas), vista.mesa],
        vista.triunfo!,
        4,
      );
      const r = reconstruirTuteSubastado(vista, crearAzar(`subastado-${i}/r`));
      for (let a = 1; a < 4; a++) {
        for (const c of r.manos[a]!) expect(fallos[a]!.has(paloDe(c))).toBe(false);
      }
      revisadas++;
    }
    expect(revisadas).toBeGreaterThan(20);
  });

  it('con 3 jugadores reparte las 36 cartas sin doses entre tres', () => {
    const creado = tuteSubastado.crear({ manos: 4, jugadores: 3 }, 'subastado-tres');
    if (!creado.ok) throw new Error(creado.error);
    const vista = tuteSubastado.vistaDe(creado.valor, 1);
    const r = reconstruirTuteSubastado(vista, crearAzar('subastado-tres/r'));
    expect(r.manos.map((m) => m.length)).toEqual([12, 12, 12]);
    expect(r.manos[1]).toEqual(vista.miMano);
    expect(new Set(r.manos.flat()).size).toBe(36);
    expect(r.manos.flat().some((c) => c.endsWith('-2'))).toBe(false);
  });
});

describirReconstruccion(cuatrola, reconstruirCuatrola, {
  configs: [{ manos: 4 }],
  base: iaCuatrolaBasica,
  partidas: 3,
  pasosMaximos: 400,
});

describe('reconstrucción de la Cuatrola', () => {
  it('respeta lo que se sabe de cada mano y la carta llamada', () => {
    let revisadas = 0;
    for (let i = 0; i < 60; i++) {
      const creado = cuatrola.crear({ manos: 4 }, `cuatrola-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      const g = new Generador(crearAzar(`cuatrola-${i}/g`));
      for (let paso = 0; paso < 10 + g.enteroHasta(40); paso++) {
        const acciones = cuatrola.accionesLegales(e, e.turno);
        if (acciones.length === 0) break;
        e = cuatrola.transicion(e, e.turno, acciones[g.enteroHasta(acciones.length)]!);
      }
      if (e.fase !== 'bazas') continue;
      const yo = [0, 1, 2, 3].find((a) => a !== e.jugador && a !== e.companero)!;
      const vista = cuatrola.vistaDe(e, yo);
      const prohibidas = prohibidasCuatrola(
        [...vista.bazasMano.map((b) => b.cartas), vista.mesa],
        vista.triunfo!,
      );
      // Lo que se deduce nunca contradice el estado real.
      for (let a = 0; a < 4; a++) {
        for (const c of e.manos[a]!) expect(prohibidas[a]!.has(c)).toBe(false);
      }
      const r = reconstruirCuatrola(vista, crearAzar(`cuatrola-${i}/r`));
      for (let a = 0; a < 4; a++) {
        if (a === yo) continue;
        for (const c of r.manos[a]!) expect(prohibidas[a]!.has(c)).toBe(false);
      }
      if (e.llamada !== null) expect(r.manos[e.jugador!]).not.toContain(e.llamada);
      expect(cuatrola.vistaDe(r, yo)).toEqual(vista);
      revisadas++;
    }
    expect(revisadas).toBeGreaterThan(20);
  });
});

describirReconstruccion(ochoLoco, reconstruirOchoLoco, {
  configs: [CONFIG_OCHO_LOCO_POR_DEFECTO, { jugadores: 2 }, { jugadores: 5 }],
  base: iaOchoLocoBasica,
});

describirReconstruccion(picas, reconstruirPicas, {
  configs: [CONFIG_PICAS_POR_DEFECTO],
  base: iaPicasBasica,
});

describirReconstruccion(blackjack, reconstruirBlackjack, {
  configs: [CONFIG_BLACKJACK_POR_DEFECTO, { jugadores: 4, manos: 5 }],
  base: iaBlackjackBasica,
});

describirReconstruccion(ginRummy, reconstruirGinRummy, {
  configs: [CONFIG_GIN_RUMMY_POR_DEFECTO],
  base: iaGinRummyBasica,
});

describirReconstruccion(rummy500, reconstruirRummy500, {
  configs: [CONFIG_RUMMY_500_POR_DEFECTO, { jugadores: 4 }],
  base: iaRummy500Basica,
});

describirReconstruccion(culo, reconstruirCulo, {
  configs: [CONFIG_CULO_POR_DEFECTO, { jugadores: 3 }, { jugadores: 6 }],
  base: iaCuloBasica,
  pasosMaximos: 500,
});

describe('Reconstrucción del Culo', () => {
  it('lo que el presidente devolvió y el culo no ha jugado sigue en la mano del culo', () => {
    // Juega la primera mano con la básica hasta el intercambio.
    const e = culo.crear(CONFIG_CULO_POR_DEFECTO, 'reconstruir-culo');
    if (!e.ok) throw new Error(e.error);
    let estado = e.valor;
    let azar = crearAzar('x');
    while (estado.resultadosManos.length === 0) {
      const acciones = culo.accionesLegales(estado, estado.turno);
      const d = iaCuloBasica.decidir(culo.vistaDe(estado, estado.turno), acciones, azar);
      azar = d.azar;
      estado = culo.transicion(estado, estado.turno, d.accion);
    }
    const presidente = estado.turno;
    const devueltas = estado.manos[presidente]!.slice(0, 2);
    estado = culo.transicion(estado, presidente, { tipo: 'devolver', cartas: devueltas });
    const culoAsiento = estado.intercambios[0]!.da;
    const g = new Generador(crearAzar('culo'));
    for (let i = 0; i < 10; i++) {
      const r = reconstruirCulo(culo.vistaDe(estado, presidente), g.estado());
      g.enteroHasta(1000);
      expect(r.manos[culoAsiento]).toEqual(expect.arrayContaining(devueltas));
    }
  });
});

describirReconstruccion(canasta, reconstruirCanasta, {
  configs: [CONFIG_CANASTA_POR_DEFECTO],
  base: iaCanastaBasica,
  partidas: 4,
});

describirReconstruccion(whist, reconstruirWhist, {
  configs: [CONFIG_WHIST_POR_DEFECTO],
  base: iaWhistBasica,
});

describe('Reconstrucción del Whist', () => {
  it('la carta del triunfo sigue en la mano del repartidor', () => {
    const r = whist.crear(CONFIG_WHIST_POR_DEFECTO, 'triunfo');
    if (!r.ok) throw new Error(r.error);
    const e = r.valor;
    const otro = (e.repartidor + 1) % 4;
    const g = new Generador(crearAzar('w'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirWhist(whist.vistaDe(e, otro), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[e.repartidor]).toContain(e.cartaTriunfo);
    }
  });
});

describirReconstruccion(sevens, reconstruirSevens, {
  configs: [CONFIG_SEVENS_POR_DEFECTO, { jugadores: 3 }, { jugadores: 6 }],
  base: iaSevensBasica,
});

describirReconstruccion(casino, reconstruirCasino, {
  configs: [
    CONFIG_CASINO_POR_DEFECTO,
    { jugadores: 3, parejas: false },
    { jugadores: 4, parejas: true },
  ],
  base: iaCasinoBasica,
});

describe('Reconstrucción del Casino', () => {
  it('el dueño de una construcción ajena tiene una carta de su valor', () => {
    const r = casino.crear(CONFIG_CASINO_POR_DEFECTO, 'construccion');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoCasino = {
      ...r.valor,
      mesa: [
        {
          tipo: 'construccion',
          id: 1,
          valor: 8,
          cartas: ['picas-5', 'picas-3'],
          duenio: 1,
          multiple: false,
        },
      ],
      manos: [
        r.valor.manos[0]!.filter((c) => !c.endsWith('-8')),
        ['treboles-8', 'corazones-2', 'corazones-3'],
      ],
    };
    const g = new Generador(crearAzar('c'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCasino(casino.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]!.some((c) => c.endsWith('-8'))).toBe(true);
    }
  });
});

describirReconstruccion(durak, reconstruirDurak, {
  configs: [CONFIG_DURAK_POR_DEFECTO, { jugadores: 3 }, { jugadores: 6 }],
  base: iaDurakBasica,
});

describe('Reconstrucción del Durak', () => {
  it('las cartas que se llevó un rival siguen en su mano', () => {
    const r = durak.crear(CONFIG_DURAK_POR_DEFECTO, 'tomar');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    const atacante = e.atacante;
    const carta = e.manos[atacante]![0]!;
    e = durak.transicion(e, atacante, { tipo: 'atacar', carta });
    e = durak.transicion(e, e.defensor, { tipo: 'tomar' });
    const g = new Generador(crearAzar('d'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirDurak(durak.vistaDe(e, atacante), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1 - atacante]).toContain(carta);
      expect(rec.mazo.at(-1)).toBe(e.cartaTriunfo);
    }
  });
});

describirReconstruccion(euchre, reconstruirEuchre, {
  configs: [CONFIG_EUCHRE_POR_DEFECTO],
  base: iaEuchreBasica,
});

describe('Reconstrucción del Euchre', () => {
  it('la carta vuelta que recogió el repartidor sigue en su mano', () => {
    const r = euchre.crear(CONFIG_EUCHRE_POR_DEFECTO, 'vuelta');
    if (!r.ok) throw new Error(r.error);
    let e = euchre.transicion(r.valor, 0, { tipo: 'pedir', solo: false });
    const repartidor = e.repartidor;
    e = euchre.transicion(e, repartidor, {
      tipo: 'descartar',
      carta: e.manos[repartidor]!.find((c) => c !== e.cartaVuelta)!,
    });
    const g = new Generador(crearAzar('e'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirEuchre(euchre.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[repartidor]).toContain(e.cartaVuelta);
      expect(rec.manos[repartidor]).toHaveLength(5);
      expect(rec.descarte).not.toBeNull();
    }
  });
});

describirReconstruccion(bigTwo, reconstruirBigTwo, {
  configs: [CONFIG_BIG_TWO_POR_DEFECTO],
  base: iaBigTwoBasica,
});

describirReconstruccion(cribbage, reconstruirCribbage, {
  configs: [CONFIG_CRIBBAGE_POR_DEFECTO],
  base: iaCribbageBasica,
});

describe('Reconstrucción del Cribbage', () => {
  it('las cartas que echó el jugador siguen en el crib', () => {
    const r = cribbage.crear(CONFIG_CRIBBAGE_POR_DEFECTO, 'crib');
    if (!r.ok) throw new Error(r.error);
    const echar = cribbage.accionesLegales(r.valor, 0)[0]!;
    let e = cribbage.transicion(r.valor, 0, echar);
    e = cribbage.transicion(e, 1, cribbage.accionesLegales(e, 1)[0]!);
    const g = new Generador(crearAzar('c'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCribbage(cribbage.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.echadas[0]).toEqual(e.echadas[0]);
      expect(rec.echadas[1]).toHaveLength(2);
    }
  });
});

describirReconstruccion(belote, reconstruirBelote, {
  configs: [CONFIG_BELOTE_POR_DEFECTO],
  base: iaBeloteBasica,
});

describe('Reconstrucción del Belote', () => {
  it('quien anunció «Belote» guarda la otra carta, y quien tomó, la carta vuelta', () => {
    // Busca una mano en la que un rival del 0 anuncie «Belote».
    for (let i = 0; ; i++) {
      const r = belote.crear(CONFIG_BELOTE_POR_DEFECTO, `belote-${i}`);
      if (!r.ok) throw new Error(r.error);
      let e = belote.transicion(r.valor, 0, { tipo: 'tomar' });
      const tiene = e.belote;
      if (tiene === null || tiene % 2 === 0) continue;
      while (e.anuncios.length === 0)
        e = belote.transicion(e, e.turno, belote.accionesLegales(e, e.turno)[0]!);
      if (e.anuncios.length !== 1 || e.resultadosManos.length > 0) continue;
      const otra = e.manos[tiene]!.find((c) => esReyODamaDelTriunfo(c, e.triunfo))!;
      const vuelta = e.manos[0]!.includes(e.cartaVuelta);
      const g = new Generador(crearAzar('b'));
      for (let k = 0; k < 10; k++) {
        const rec = reconstruirBelote(belote.vistaDe(e, 0), g.estado());
        g.enteroHasta(1000);
        expect(rec.manos[tiene]).toContain(otra);
        expect(rec.belote).toBe(tiene);
        expect(rec.manos[0]!.includes(e.cartaVuelta)).toBe(vuelta);
      }
      return;
    }
  });
});

describirReconstruccion(schnapsen, reconstruirSchnapsen, {
  configs: [CONFIG_SCHNAPSEN_POR_DEFECTO, { jugadores: 2, variante: 'sixtySix' }],
  base: iaSchnapsenBasica,
});

describe('Reconstrucción del Schnapsen', () => {
  it('el rival que cantó guarda la otra carta de la pareja', () => {
    const r = schnapsen.crear(CONFIG_SCHNAPSEN_POR_DEFECTO, 'cante');
    if (!r.ok) throw new Error(r.error);
    // El 1 tiene el K y la Q de picas, canta y sale con el K.
    const e0 = r.valor;
    const picas = ['picas-13', 'picas-12'] as const;
    const resto = BARAJA_SCHNAPSEN.filter(
      (c) => !(picas as readonly string[]).includes(c) && c !== 'corazones-1',
    );
    let e: EstadoSchnapsen = {
      ...e0,
      manos: [resto.slice(0, 5), [...picas, ...resto.slice(5, 8)]],
      mazo: resto.slice(8, 17),
      cartaVuelta: 'corazones-1',
      triunfo: 'corazones',
      turno: 1,
    };
    e = schnapsen.transicion(e, 1, { tipo: 'cantar', palo: 'picas' });
    e = schnapsen.transicion(e, 1, { tipo: 'jugar', carta: 'picas-13' });
    const g = new Generador(crearAzar('s'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirSchnapsen(schnapsen.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]).toContain(damaDe('picas'));
      expect(rec.manos[1]).toHaveLength(e.manos[1]!.length);
    }
  });
});

describirReconstruccion(skat, reconstruirSkat, {
  configs: [CONFIG_SKAT_POR_DEFECTO],
  base: iaSkatBasica,
});

describe('Reconstrucción del Skat', () => {
  it('el solista que se descartó conoce el Skat', () => {
    const r = skat.crear(CONFIG_SKAT_POR_DEFECTO, 'descarte');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    // Mittelhand puja 18, Vorhand acepta, Mittelhand y Hinterhand pasan.
    for (const a of ['pujar', 'aceptar', 'pasar', 'pasar'] as const) {
      e = skat.transicion(e, e.turno, { tipo: a });
    }
    const solista = e.solista!;
    e = skat.transicion(e, solista, { tipo: 'cogerSkat' });
    e = skat.transicion(e, solista, { tipo: 'descartar', carta: e.manos[solista]![0]! });
    e = skat.transicion(e, solista, { tipo: 'descartar', carta: e.manos[solista]![0]! });
    const g = new Generador(crearAzar('k'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirSkat(skat.vistaDe(e, solista), g.estado());
      g.enteroHasta(1000);
      expect(rec.skat).toEqual(e.skat);
    }
  });
});

describirReconstruccion(ohHell, reconstruirOhHell, {
  configs: [
    { jugadores: 3 },
    CONFIG_OH_HELL_POR_DEFECTO,
    { jugadores: 7 },
    { jugadores: 4, subiendo: true },
  ],
  base: iaOhHellBasica,
});

describe('Reconstrucción del Oh Hell', () => {
  it('quien no siguió un palo no lo tiene en la mano reconstruida', () => {
    const r = ohHell.crear(CONFIG_OH_HELL_POR_DEFECTO, 'fallo');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    // Apuestas y bazas con la primera acción legal hasta que alguien no sigue el palo.
    let pasos = 0;
    while (!e.fallos.some((f, a) => a !== 0 && f.length > 0) && pasos++ < 500) {
      e = ohHell.transicion(e, e.turno, ohHell.accionesLegales(e, e.turno)[0]!);
    }
    const quien = e.fallos.findIndex((f, a) => a !== 0 && f.length > 0);
    const palo = e.fallos[quien]![0]!;
    const g = new Generador(crearAzar('o'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirOhHell(ohHell.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[quien]!.some((c) => c.startsWith(palo))).toBe(false);
    }
  });
});

describirReconstruccion(spiteMalice, reconstruirSpiteMalice, {
  configs: [CONFIG_SPITE_MALICE_POR_DEFECTO],
  base: iaSpiteMaliceBasica,
});

describe('Reconstrucción del Spite and Malice', () => {
  it('la carta de arriba del montón propio es la que se ve y las de debajo cambian', () => {
    const r = spiteMalice.crear(CONFIG_SPITE_MALICE_POR_DEFECTO, 'monton');
    if (!r.ok) throw new Error(r.error);
    const e = r.valor;
    const g = new Generador(crearAzar('m'));
    const debajo = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirSpiteMalice(spiteMalice.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.montones[0]!.at(-1)).toBe(e.montones[0]!.at(-1));
      expect(rec.montones[0]).toHaveLength(20);
      debajo.add(rec.montones[0]![0]!);
    }
    expect(debajo.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(bridge, reconstruirBridge, {
  configs: [CONFIG_BRIDGE_POR_DEFECTO],
  base: iaBridgeBasica,
});

describe('Reconstrucción del Bridge', () => {
  it('el defensor ve el muerto y solo cambian las manos del declarante y de su compañero', () => {
    const r = bridge.crear(CONFIG_BRIDGE_POR_DEFECTO, 'muerto');
    if (!r.ok) throw new Error(r.error);
    let e: EstadoBridge = r.valor;
    // 1 sin triunfo del 0 y pasan todos: declara el 0, el muerto es el 2 y sale el 1.
    e = bridge.transicion(e, 0, { tipo: 'pujar', nivel: 1, denominacion: 'sinTriunfo' });
    for (const a of [1, 2, 3]) e = bridge.transicion(e, a, { tipo: 'pasar' });
    e = bridge.transicion(e, 1, bridge.accionesLegales(e, 1)[0]!);
    const g = new Generador(crearAzar('b'));
    const delDeclarante = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirBridge(bridge.vistaDe(e, 3), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[2]).toEqual(e.manos[2]);
      expect(rec.manos[3]).toEqual(e.manos[3]);
      expect(rec.manos[0]).toHaveLength(13);
      delDeclarante.add([...rec.manos[0]!].sort().join());
    }
    expect(delDeclarante.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(pesca, reconstruirPesca, {
  configs: [2, 4, 6].map((jugadores) => ({ ...CONFIG_PESCA_POR_DEFECTO, jugadores })),
  base: iaPescaBasica,
});

describe('Reconstrucción de la Pesca', () => {
  it('quien pidió un valor y no lo ha perdido lo tiene en la mano reconstruida', () => {
    const r = pesca.crear({ jugadores: 3 }, 'sabido');
    if (!r.ok) throw new Error(r.error);
    let e: EstadoPesca = r.valor;
    // Se juega con la primera acción legal hasta que le toca al 2: el 1 ya ha pedido.
    while (e.turno !== 2) {
      e = pesca.transicion(e, e.turno, pesca.accionesLegales(e, e.turno)[0]!);
    }
    const pidio = e.registro.findLast((x) => x.tipo === 'pedir' && x.asiento === 1);
    if (!pidio || pidio.tipo !== 'pedir') throw new Error('El 1 no ha pedido');
    const delValor = (cs: readonly string[]) =>
      cs.some((c) => Number(c.split('-')[1]) === pidio.valor);
    expect(delValor(e.manos[1]!)).toBe(true);
    const g = new Generador(crearAzar('p'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirPesca(pesca.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(delValor(rec.manos[1]!)).toBe(true);
    }
  });
});

describirReconstruccion(kingsCorner, reconstruirKingsCorner, {
  configs: [2, 4].map((jugadores) => ({ ...CONFIG_KINGS_CORNER_POR_DEFECTO, jugadores })),
  base: iaKingsCornerBasica,
});

describirReconstruccion(bezique, reconstruirBezique, {
  configs: [{ objetivo: 200 }],
  base: iaBeziqueBasica,
});

describe('Reconstrucción del Bezique', () => {
  it('el rival conserva sus cartas cantadas', () => {
    const r = bezique.crear({ objetivo: 1000 }, 'cantadas');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoBezique = {
      ...r.valor,
      cantadas: [[], [r.valor.manos[1]![0]!, r.valor.manos[1]![1]!]],
    };
    const g = new Generador(crearAzar('b'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirBezique(bezique.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]).toContain(e.manos[1]![0]);
      expect(rec.manos[1]).toContain(e.manos[1]![1]);
      expect(rec.manos[1]).toHaveLength(8);
    }
  });
});

describirReconstruccion(doppelkopf, reconstruirDoppelkopf, {
  configs: [{ manos: 1 }],
  base: iaDoppelkopfBasica,
});

describe('Reconstrucción del Doppelkopf', () => {
  it('quien anunció Re sin jugar su Q de tréboles la tiene; las dos en manos distintas', () => {
    const r = doppelkopf.crear({ manos: 1 }, 'bandos');
    if (!r.ok) throw new Error(r.error);
    let e: EstadoDoppelkopf = r.valor;
    for (let i = 0; i < 4 && e.fase === 'reservas'; i++) {
      const a = doppelkopf.accionesLegales(e, e.turno);
      e = doppelkopf.transicion(
        e,
        e.turno,
        a.find((x) => x.tipo === 'reservar' && x.reserva === 'sano') ?? a[0]!,
      );
    }
    if (e.juego !== 'normal') throw new Error('La semilla no da un juego normal');
    const conDama = e.re.find((a) => a !== 0)!;
    e = { ...e, anuncios: [{ asiento: conDama, bando: 're', nivel: 1 }] };
    const g = new Generador(crearAzar('d'));
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirDoppelkopf(doppelkopf.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[conDama]).toContain('treboles-12');
      const conDamas = rec.manos.filter((m) => m.includes('treboles-12'));
      expect(conDamas).toHaveLength(2);
      expect(rec.manos.every((m) => m.filter((c) => c === 'treboles-12').length <= 1)).toBe(true);
      if (e.re.includes(0)) expect(rec.re).toEqual(e.re);
    }
  });
});

describirReconstruccion(tarot, reconstruirTarot, {
  configs: [{ jugadores: 3 }, { jugadores: 4 }, { jugadores: 5 }],
  base: iaTarotBasica,
});

describe('Reconstrucción del Tarot', () => {
  it('los triunfos de una poignée que no se han jugado siguen en la mano de quien la enseñó', () => {
    const r = tarot.crear({ jugadores: 4 }, 'poignee');
    if (!r.ok) throw new Error(r.error);
    const triunfos = r.valor.manos[2]!.filter((c) => c.startsWith('triunfo-')).slice(0, 4);
    const e: EstadoTarot = {
      ...r.valor,
      fase: 'bazas',
      contrato: 'gardeSans',
      preneur: 1,
      dichos: ['pasa', 'gardeSans', 'pasa', 'pasa'],
      turno: 0,
      poignees: [{ asiento: 2, nivel: 1, cartas: triunfos }],
    };
    const g = new Generador(crearAzar('t'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirTarot(tarot.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      for (const c of triunfos) expect(rec.manos[2]).toContain(c);
      expect(rec.manos[2]).toHaveLength(18);
      expect(rec.perro).toHaveLength(6);
    }
  });
});

describirReconstruccion(sueca, reconstruirSueca, {
  configs: [CONFIG_SUECA_POR_DEFECTO],
  base: iaSuecaBasica,
});

describe('Reconstrucción de la Sueca', () => {
  it('la carta del triunfo sigue en la mano del repartidor mientras no la juega', () => {
    const r = sueca.crear(CONFIG_SUECA_POR_DEFECTO, 'triunfo');
    if (!r.ok) throw new Error(r.error);
    const e = r.valor;
    const g = new Generador(crearAzar('s'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirSueca(sueca.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[e.repartidor]).toContain(e.cartaTriunfo);
      expect(rec.manos.map((m) => m.length)).toEqual([10, 10, 10, 10]);
    }
  });
});

describirReconstruccion(piquet, reconstruirPiquet, {
  configs: [{ manos: 1 }],
  base: iaPiquetBasica,
});

describe('Reconstrucción del Piquet', () => {
  it('las cartas de las combinaciones que ganó el rival siguen en su mano', () => {
    const r = piquet.crear({ manos: 1 }, 'declaraciones');
    if (!r.ok) throw new Error(r.error);
    let e: EstadoPiquet = r.valor;
    for (let paso = 0; e.fase === 'cambio' && paso < 20; paso++) {
      e = piquet.transicion(
        e,
        e.turno,
        iaPiquetBasica.decidir(
          piquet.vistaDe(e, e.turno),
          piquet.accionesLegales(e, e.turno),
          crearAzar('a'),
        ).accion,
      );
    }
    const delRival = Object.values(e.declaraciones!)
      .filter((d) => d.ganador === 1)
      .flatMap((d) => d.cartas);
    const g = new Generador(crearAzar('p'));
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirPiquet(piquet.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      for (const c of delRival) expect(rec.manos[1]).toContain(c);
      expect(rec.manos[1]).toHaveLength(12);
    }
  });
});

describirReconstruccion(jass, reconstruirJass, {
  configs: [{ jugadores: 4, meta: 300 }],
  base: iaJassBasica,
});

describe('Reconstrucción del Jass', () => {
  function jugarHasta(semilla: string, parar: (e: EstadoJass) => boolean): EstadoJass {
    const r = jass.crear({ jugadores: 4, meta: 5000 }, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    for (let paso = 0; !parar(e) && paso < 200; paso++) {
      e = jass.transicion(
        e,
        e.turno,
        iaJassBasica.decidir(
          jass.vistaDe(e, e.turno),
          jass.accionesLegales(e, e.turno),
          crearAzar('a'),
        ).accion,
      );
    }
    return e;
  }

  it('las cartas de las declaraciones ganadoras siguen en la mano de su jugador', () => {
    let probadas = 0;
    for (let i = 0; i < 40 && probadas < 3; i++) {
      const e = jugarHasta(`weis-${i}`, (x) => x.bazasGanadas[0] + x.bazasGanadas[1] === 1);
      const ajenas = (e.weis?.declaraciones ?? []).filter((d) => d.asiento !== 0);
      if (ajenas.length === 0) continue;
      probadas++;
      const g = new Generador(crearAzar('w'));
      for (let k = 0; k < 10; k++) {
        const rec = reconstruirJass(jass.vistaDe(e, 0), g.estado());
        g.enteroHasta(1000);
        for (const { asiento, weis } of ajenas) {
          for (const c of weis.cartas) {
            if (!e.jugadasPor[asiento]!.includes(c)) expect(rec.manos[asiento]).toContain(c);
          }
        }
        expect(rec.manos.map((m) => m.length)).toEqual(e.manos.map((m) => m.length));
      }
    }
    expect(probadas).toBeGreaterThan(0);
  });

  it('sin los palos que no siguió; del triunfo, solo el Buur', () => {
    const r = jass.crear({ jugadores: 4, meta: 5000 }, 'fallos');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoJass = {
      ...r.valor,
      fase: 'bazas',
      modo: 'treboles',
      fallos: [[], ['corazones'], [], ['treboles']],
    };
    const g = new Generador(crearAzar('f'));
    for (let k = 0; k < 20; k++) {
      const rec = reconstruirJass(jass.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]!.some((c) => c.startsWith('corazones'))).toBe(false);
      expect(rec.manos[3]!.filter((c) => c.startsWith('treboles') && c !== 'treboles-11')).toEqual(
        [],
      );
    }
  });
});

describirReconstruccion(klaverjas, reconstruirKlaverjas, {
  configs: [{ jugadores: 4, manos: 1 }],
  base: iaKlaverjasBasica,
});

describe('Reconstrucción del Klaverjas', () => {
  it('sin los palos que no siguió y, si no falló pudiendo, sin triunfos', () => {
    const r = klaverjas.crear({ jugadores: 4, manos: 1 }, 'fallos');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoKlaverjas = {
      ...r.valor,
      fase: 'bazas',
      triunfo: 'treboles',
      juega: 0,
      fallos: [[], ['corazones', 'treboles'], [], ['diamantes']],
    };
    const g = new Generador(crearAzar('k'));
    for (let k = 0; k < 20; k++) {
      const rec = reconstruirKlaverjas(klaverjas.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]!.some((c) => c.startsWith('corazones') || c.startsWith('treboles'))).toBe(
        false,
      );
      expect(rec.manos[3]!.some((c) => c.startsWith('diamantes'))).toBe(false);
      expect(rec.manos.map((m) => m.length)).toEqual([8, 8, 8, 8]);
    }
  });
});

describirReconstruccion(barbu, reconstruirBarbu, {
  configs: [
    { jugadores: 4, manos: 2 },
    { jugadores: 4, manos: 7, dominoElegido: true },
  ],
  base: iaBarbuBasica,
});

describe('Reconstrucción del Barbu', () => {
  it('quien pasó en el dominó no tiene las cartas que encajaban', () => {
    const r = barbu.crear({ jugadores: 4, manos: 1 }, 'domino');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoBarbu = {
      ...r.valor,
      fase: 'domino',
      contrato: 'domino',
      filas: { ...FILAS_VACIAS, picas: { bajo: 9, alto: 12 } },
      noTiene: [[], ['picas-8', 'picas-13'], [], []],
      fallos: [[], [], ['diamantes'], []],
    };
    const g = new Generador(crearAzar('b'));
    for (let k = 0; k < 20; k++) {
      const rec = reconstruirBarbu(barbu.vistaDe(e, 0), g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]).not.toContain('picas-8');
      expect(rec.manos[1]).not.toContain('picas-13');
      expect(rec.manos[2]!.some((c) => c.startsWith('diamantes'))).toBe(false);
      expect(rec.manos.map((m) => m.length)).toEqual(e.manos.map((m) => m.length));
    }
  });

  it('con el número elegido, el estado reconstruido conserva el número y lo que encaja', () => {
    const r = barbu.crear({ jugadores: 4, manos: 1, dominoElegido: true }, 'elegido');
    if (!r.ok) throw new Error(r.error);
    let e = barbu.transicion(r.valor, 0, { tipo: 'contrato', contrato: 'domino' });
    e = barbu.transicion(e, 0, { tipo: 'inicio', rango: 7 });
    for (let k = 0; k < 10; k++) {
      // Desde el repartidor, al que le toca: sus cartas jugables son las mismas.
      const rec = reconstruirBarbu(barbu.vistaDe(e, 0), crearAzar(`e${k}`));
      expect(rec.inicio).toBe(7);
      expect(barbu.vistaDe(rec, 0)).toEqual(barbu.vistaDe(e, 0));
      expect(barbu.accionesLegales(rec, 0)).toEqual(barbu.accionesLegales(e, 0));
    }
  });
});

describirReconstruccion(fiveHundred, reconstruirFiveHundred, {
  configs: [{ jugadores: 4, meta: 200 }],
  base: iaFiveHundredBasica,
});

describe('Reconstrucción del Five Hundred', () => {
  it('los descartes ajenos son 3 cartas que no se ven; los fallos se respetan', () => {
    const r = fiveHundred.crear({ jugadores: 4, meta: 500 }, 'viuda');
    if (!r.ok) throw new Error(r.error);
    let e: EstadoFiveHundred = r.valor;
    // Puja el 0 y pasan los demás; el 0 se descarta.
    e = fiveHundred.transicion(e, 0, {
      tipo: 'pujar',
      puja: { tipo: 'bazas', bazas: 6, palo: 'picas' },
    });
    for (const a of [1, 2, 3]) e = fiveHundred.transicion(e, a, { tipo: 'pasar' });
    for (let i = 0; i < 3; i++)
      e = fiveHundred.transicion(e, 0, { tipo: 'descartar', carta: e.manos[0]![0]! });
    e = { ...e, fallos: [[], [], ['corazones'], []] };
    const g = new Generador(crearAzar('q'));
    for (let k = 0; k < 20; k++) {
      const vista = fiveHundred.vistaDe(e, 1);
      const rec = reconstruirFiveHundred(vista, g.estado());
      g.enteroHasta(1000);
      expect(rec.manos[1]).toEqual(vista.miMano);
      expect(rec.descartes).toHaveLength(3);
      for (const c of rec.descartes) expect(vista.miMano).not.toContain(c);
      expect(rec.manos.map((m) => m.length)).toEqual(e.manos.map((m) => m.length));
      expect(rec.manos[2]!.some((c) => c.startsWith('corazones'))).toBe(false);
    }
  });
});

describirReconstruccion(scopa, reconstruirScopa, {
  configs: [CONFIG_SCOPA_POR_DEFECTO, { jugadores: 4, meta: 11 }],
  base: iaScopaBasica,
});

describe('Reconstrucción de la Scopa', () => {
  it('conserva la mano propia y la mesa; lo demás tiene el tamaño que se ve', () => {
    const r = scopa.crear({ jugadores: 2, meta: 11 }, 'recogidas');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    for (let i = 0; i < 5; i++)
      e = scopa.transicion(e, e.turno, scopa.accionesLegales(e, e.turno)[0]!);
    const vista = scopa.vistaDe(e, 0);
    const rec = reconstruirScopa(vista, crearAzar('s'));
    expect(rec.manos[0]).toEqual(vista.miMano);
    expect(rec.mesa).toEqual(vista.mesa);
    expect(rec.mazo).toHaveLength(vista.mazo);
    expect(rec.recogidas.map((r) => r.length)).toEqual(vista.cartasRecogidas);
    expect(rec.manos.map((m) => m.length)).toEqual(vista.cartasEnMano);
  });
});

describirReconstruccion(tressette, reconstruirTressette, {
  configs: [CONFIG_TRESSETTE_POR_DEFECTO],
  base: iaTressetteBasica,
});

describe('Reconstrucción del Tressette', () => {
  it('quien no siguió los oros no tiene oros en la mano reconstruida', () => {
    const r = tressette.crear(CONFIG_TRESSETTE_POR_DEFECTO, 'fallos');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    for (let i = 0; i < 6; i++)
      e = tressette.transicion(e, e.turno, tressette.accionesLegales(e, e.turno)[0]!);
    e = { ...e, fallos: [[], ['oros'], [], []] };
    // Se quitan los oros de la mano del 1 para que la vista sea coherente con el fallo.
    const oros = e.manos[1]!.filter((c) => c.startsWith('oros'));
    const otras = e.manos[3]!.filter((c) => !c.startsWith('oros')).slice(0, oros.length);
    expect(otras).toHaveLength(oros.length);
    e = {
      ...e,
      manos: e.manos.map((m, a) =>
        a === 1
          ? [...m.filter((c) => !oros.includes(c)), ...otras]
          : a === 3
            ? [...m.filter((c) => !otras.includes(c)), ...oros]
            : m,
      ),
    };
    const vista = tressette.vistaDe(e, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirTressette(vista, crearAzar(`t${i}`));
      expect(rec.manos[0]).toEqual(vista.miMano);
      expect(rec.manos.map((m) => m.length)).toEqual(vista.cartasEnMano);
      expect(rec.manos[1]!.some((c) => c.startsWith('oros'))).toBe(false);
      expect(tressette.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(schafkopf, reconstruirSchafkopf, {
  configs: [CONFIG_SCHAFKOPF_POR_DEFECTO],
  base: iaSchafkopfBasica,
});

describe('Reconstrucción del Schafkopf', () => {
  it('el As llamado sin echar queda en la mano de uno de los que pueden tenerlo', () => {
    const r = schafkopf.crear(CONFIG_SCHAFKOPF_POR_DEFECTO, 'llamado');
    if (!r.ok) throw new Error(r.error);
    // El 1 juega un Rufspiel con el As de picas, que tiene el 2; el 0 no lo tiene.
    const manos = [
      'treboles-7 treboles-8 treboles-9 diamantes-7 diamantes-8 diamantes-9 corazones-7 corazones-8',
      'picas-7 picas-8 treboles-12 picas-12 corazones-12 diamantes-12 treboles-11 picas-11',
      'picas-1 picas-9 picas-10 picas-13 corazones-11 diamantes-11 corazones-1 corazones-10',
      'treboles-1 treboles-10 treboles-13 diamantes-1 diamantes-10 diamantes-13 corazones-13 corazones-9',
    ].map((m) => m.split(' ') as IdCarta[]);
    let e: EstadoSchafkopf = { ...r.valor, manos };
    e = schafkopf.transicion(e, 0, { tipo: 'pasar' });
    e = schafkopf.transicion(e, 1, {
      tipo: 'anunciar',
      contrato: { tipo: 'rufspiel', palo: 'picas' },
    });
    e = schafkopf.transicion(e, 2, { tipo: 'pasar' });
    e = schafkopf.transicion(e, 3, { tipo: 'pasar' });
    expect(e.companero).toBe(2);
    const vista = schafkopf.vistaDe(e, 0);
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirSchafkopf(vista, crearAzar(`a${i}`));
      const dueno = rec.manos.findIndex((m) => m.includes('picas-1' as IdCarta));
      expect([2, 3]).toContain(dueno);
      expect(rec.companero).toBe(dueno);
      expect(schafkopf.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(truco, reconstruirTruco, {
  configs: [CONFIG_TRUCO_POR_DEFECTO, { jugadores: 4, meta: 30 }],
  base: iaTrucoBasica,
});

describe('reconstrucción del Truco', () => {
  it('las manos ajenas dan los puntos de envido que se mostraron', () => {
    for (let i = 0; i < 100; i++) {
      const jugadores = i % 2 === 0 ? 2 : 4;
      const creado = truco.crear({ jugadores, meta: 30 }, `envido-${i}`);
      if (!creado.ok) throw new Error(creado.error);
      let e = creado.valor;
      e = truco.transicion(e, 0, { tipo: 'envido' });
      e = truco.transicion(e, 1, { tipo: 'quiero' });
      const vista = truco.vistaDe(e, 0);
      for (let k = 0; k < 3; k++) {
        const r = reconstruirTruco(vista, crearAzar(`envido-${i}/${k}`));
        vista.envido.mostrado.forEach((p, a) => {
          if (p !== null && a !== 0) expect(puntosEnvit(r.manos[a]!)).toBe(p);
        });
        expect(truco.vistaDe(r, 0)).toEqual(vista);
      }
    }
  });
});

describirReconstruccion(preference, reconstruirPreference, {
  configs: [CONFIG_PREFERENCE_POR_DEFECTO],
  base: iaPreferenceBasica,
});

describe('reconstrucción del Préférence', () => {
  it('quien no siguió ni falló queda sin ese palo y sin triunfos', () => {
    const r = preference.crear(CONFIG_PREFERENCE_POR_DEFECTO, 'fallos');
    if (!r.ok) throw new Error(r.error);
    const e = {
      ...r.valor,
      fase: 'bazas' as const,
      contrato: { tipo: 'bazas' as const, bazas: 6, palo: 'corazones' as const },
      juega: 0,
      // La viuda sin enseñar: así no hay que meterla en la mano del que juega.
      viudaVista: false,
      whist: [null, true, false],
      fallos: [[], ['picas' as const, 'triunfo' as const], []],
    };
    // La mano del 1, sin picas ni corazones, para que la vista sea coherente con sus fallos.
    const malas = e.manos[1]!.filter((c) => c.startsWith('picas') || c.startsWith('corazones'));
    const buenas = e.manos[2]!.filter((c) => !c.startsWith('picas') && !c.startsWith('corazones'));
    expect(buenas.length).toBeGreaterThanOrEqual(malas.length);
    const cambio = buenas.slice(0, malas.length);
    const estado = {
      ...e,
      manos: e.manos.map((m, a) =>
        a === 1
          ? [...m.filter((c) => !malas.includes(c)), ...cambio]
          : a === 2
            ? [...m.filter((c) => !cambio.includes(c)), ...malas]
            : m,
      ),
    };
    const vista = preference.vistaDe(estado, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirPreference(vista, crearAzar(`p${i}`));
      expect(rec.manos[0]).toEqual(vista.miMano);
      expect(rec.manos.map((m) => m.length)).toEqual(vista.cartasEnMano);
      expect(rec.manos[1]!.some((c) => c.startsWith('picas') || c.startsWith('corazones'))).toBe(
        false,
      );
      expect(preference.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(cuarenta, reconstruirCuarenta, {
  configs: [CONFIG_CUARENTA_POR_DEFECTO, { jugadores: 4, meta: 40 }],
  base: iaCuarentaBasica,
});

describe('Reconstrucción del Cuarenta', () => {
  it('quien anunció ronda tiene sus cartas, y con tres, no la cuarta', () => {
    const r = cuarenta.crear(CONFIG_CUARENTA_POR_DEFECTO, 'ronda');
    if (!r.ok) throw new Error(r.error);
    const cincos = BARAJA_CUARENTA.filter((c) => rangoCuarenta(c) === 5);
    const resto = BARAJA_CUARENTA.filter((c) => rangoCuarenta(c) !== 5);
    const e: EstadoCuarenta = {
      ...r.valor,
      turno: 0,
      manos: [resto.slice(0, 5), [...cincos.slice(0, 3), ...resto.slice(5, 7)]],
      mazo: [cincos[3]!, ...resto.slice(7)],
      rondas: [{ asiento: 1, rango: 5, cartas: 3 }],
      jugadasReparto: [[], []],
    };
    const vista = cuarenta.vistaDe(e, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCuarenta(vista, crearAzar(`c${i}`));
      expect(rec.manos[1]!.filter((c) => rangoCuarenta(c) === 5)).toHaveLength(3);
      expect(cuarenta.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(pishti, reconstruirPishti, {
  configs: [CONFIG_PISHTI_POR_DEFECTO, { jugadores: 4, meta: 151 }],
  base: iaPishtiBasica,
});

describe('Reconstrucción del Pishti', () => {
  it('la carta de arriba del montón no cambia, y las tapadas sí', () => {
    const r = pishti.crear(CONFIG_PISHTI_POR_DEFECTO, 'tapadas');
    if (!r.ok) throw new Error(r.error);
    const vista = pishti.vistaDe(r.valor, 0);
    const tapadas = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirPishti(vista, crearAzar(`p${i}`));
      expect(rec.monton).toEqual(r.valor.monton);
      expect(rec.tapadas).toHaveLength(3);
      tapadas.add(rec.tapadas.join());
      expect(pishti.vistaDe(rec, 0)).toEqual(vista);
    }
    expect(tapadas.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(ecarte, reconstruirEcarte, {
  configs: [CONFIG_ECARTE_POR_DEFECTO],
  base: iaEcarteBasica,
});

describe('Reconstrucción del Écarté', () => {
  it('el rival que anunció el rey de triunfo lo tiene en la mano', () => {
    // Una semilla en la que el asiento 1 tiene el rey de triunfo.
    let e: EstadoEcarte | null = null;
    for (let i = 0; i < 200 && !e; i++) {
      const r = ecarte.crear(CONFIG_ECARTE_POR_DEFECTO, `rey-${i}`);
      if (!r.ok) throw new Error(r.error);
      const rey = `${r.valor.vuelta.split('-')[0]}-13`;
      if (r.valor.manos[1]!.some((c) => c === rey)) e = r.valor;
    }
    expect(e).not.toBeNull();
    const rey = `${e!.vuelta.split('-')[0]}-13`;
    const estado: EstadoEcarte = { ...e!, fase: 'bazas', turno: 0, rey: 1 };
    const vista = ecarte.vistaDe(estado, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirEcarte(vista, crearAzar(`e${i}`));
      expect(rec.manos[1]).toContain(rey);
      expect(ecarte.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(tysiacha, reconstruirTysiacha, {
  configs: [CONFIG_TYSIACHA_POR_DEFECTO],
  base: iaTysiachaBasica,
});

describe('Reconstrucción del Tysiącha', () => {
  it('el rival que cantó un matrimonio tiene la otra carta de la pareja', () => {
    const r = tysiacha.crear(CONFIG_TYSIACHA_POR_DEFECTO, 'matrimonio');
    if (!r.ok) throw new Error(r.error);
    const k = 'corazones-13';
    const q = 'corazones-12';
    // El 1 salió con la Q de corazones y canta; el resto, repartido sin la pareja.
    const resto = BARAJA_TYSIACHA.filter((c) => c !== k && c !== q);
    const estado: EstadoTysiacha = {
      ...r.valor,
      fase: 'bazas',
      declarante: 1,
      contrato: 100,
      prikupVisto: false,
      prikup: resto.slice(0, 3),
      manos: [resto.slice(3, 10), [k, ...resto.slice(10, 16)], resto.slice(16, 22)],
      turno: 2,
      triunfo: 'corazones',
      matrimonios: [{ asiento: 1, palo: 'corazones' }],
      mesa: [{ asiento: 1, carta: q }],
      jugadasPor: [[], [q], []],
      bazasGanadas: [0, 1, 0],
    };
    const vista = tysiacha.vistaDe(estado, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirTysiacha(vista, crearAzar(`t${i}`));
      expect(rec.manos[1]).toContain(k);
      expect(rec.manos.map((m) => m.length)).toEqual(vista.cartasEnMano);
      expect(tysiacha.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(sheepshead, reconstruirSheepshead, {
  configs: [CONFIG_SHEEPSHEAD_POR_DEFECTO],
  base: iaSheepsheadBasica,
});

describe('Reconstrucción del Sheepshead', () => {
  it('con el blind enterrado, la J de diamantes que no se ve está en la mano de otro', () => {
    // Una semilla en la que el 0 no tiene la J de diamantes y no está en el blind.
    let base: EstadoSheepshead | null = null;
    for (let i = 0; i < 200 && !base; i++) {
      const r = sheepshead.crear(CONFIG_SHEEPSHEAD_POR_DEFECTO, `jd-${i}`);
      if (!r.ok) throw new Error(r.error);
      if (!r.valor.manos[0]!.includes(J_DIAMANTES) && !r.valor.blind.includes(J_DIAMANTES)) {
        base = r.valor;
      }
    }
    expect(base).not.toBeNull();
    // Coge el 1, entierra sus dos primeras cartas que no son la J de diamantes.
    let e = sheepshead.transicion(base!, 0, { tipo: 'pasar' });
    e = sheepshead.transicion(e, 1, { tipo: 'coger' });
    for (let k = 0; k < 2; k++) {
      const a = sheepshead.accionesLegales(e, 1)[0]!;
      e = sheepshead.transicion(e, 1, a);
    }
    const vista = sheepshead.vistaDe(e, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirSheepshead(vista, crearAzar(`s${i}`));
      expect(rec.enterradas).not.toContain(J_DIAMANTES);
      expect(rec.manos.slice(1).some((m) => m.includes(J_DIAMANTES))).toBe(true);
      expect(sheepshead.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(rentz, reconstruirRentz, {
  configs: [CONFIG_RENTZ_POR_DEFECTO, { jugadores: 4, rondas: 1 }],
  base: iaRentzBasica,
});

describe('Reconstrucción del Rentz', () => {
  it('quien pasó en el dominó no tiene las cartas que encajaban', () => {
    // Un estado de dominó en el que el 1 pasó con las filas vacías: no tiene ninguna J.
    const sinJotas = (m: readonly string[]) => m.every((c) => !c.endsWith('-11'));
    let e: EstadoRentz | null = null;
    for (let i = 0; i < 200 && !e; i++) {
      const x = rentz.crear(CONFIG_RENTZ_POR_DEFECTO, `domino-${i}`);
      if (!x.ok) throw new Error(x.error);
      if (sinJotas(x.valor.manos[1]!)) e = x.valor;
    }
    expect(e).not.toBeNull();
    const estado: EstadoRentz = {
      ...e!,
      fase: 'domino',
      contrato: 'domino',
      filas: FILAS_VACIAS_RENTZ,
      turno: 2,
      noTiene: [[], ['picas-11', 'corazones-11', 'diamantes-11', 'treboles-11'], [], []],
    };
    const vista = rentz.vistaDe(estado, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirRentz(vista, crearAzar(`r${i}`));
      expect(sinJotas(rec.manos[1]!)).toBe(true);
      expect(rentz.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(bourre, reconstruirBourre, {
  configs: [CONFIG_BOURRE_POR_DEFECTO, { jugadores: 5, manos: 3, fichas: 3 }],
  base: iaBourreBasica,
});

describe('Reconstrucción del Bourré', () => {
  it('la vuelta sigue en la mano del que reparte mientras no la juegue', () => {
    const r = bourre.crear(CONFIG_BOURRE_POR_DEFECTO, 'vuelta');
    if (!r.ok) throw new Error(r.error);
    const vista = bourre.vistaDe(r.valor, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirBourre(vista, crearAzar(`b${i}`));
      expect(rec.manos[4]).toContain(r.valor.vuelta);
      expect(rec.manos.map((m) => m.length)).toEqual(vista.cartasEnMano);
      expect(bourre.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(tresillo, reconstruirTresillo, {
  configs: [CONFIG_TRESILLO_POR_DEFECTO, { manos: 2, fichas: 3 }],
  base: iaTresilloBasica,
});

describe('Reconstrucción del Tresillo', () => {
  /** Avanza con la IA básica hasta que se cumple `hasta`. */
  function avanzar(semilla: string, hasta: (e: EstadoTresillo) => boolean): EstadoTresillo | null {
    const r = tresillo.crear(CONFIG_TRESILLO_POR_DEFECTO, semilla);
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    for (let i = 0; i < 500 && tresillo.resultado(e) === null; i++) {
      if (hasta(e)) return e;
      const acciones = tresillo.accionesLegales(e, e.turno);
      const { accion } = iaTresilloBasica.decidir(
        tresillo.vistaDe(e, e.turno),
        acciones,
        crearAzar('t'),
      );
      e = tresillo.transicion(e, e.turno, accion);
    }
    return null;
  }

  it('la vuelta sigue en la mano del hombre mientras no la juegue', () => {
    let probadas = 0;
    for (let s = 0; s < 200 && probadas < 5; s++) {
      const e = avanzar(`v${s}`, (x) => x.contrato === 'vuelta' && x.fase === 'bazas');
      if (!e || !e.manos[e.hombre!]!.includes(e.vuelta!)) continue;
      probadas++;
      const otro = (e.hombre! + 1) % 3;
      const vista = tresillo.vistaDe(e, otro);
      for (let i = 0; i < 5; i++) {
        const rec = reconstruirTresillo(vista, crearAzar(`t${i}`));
        expect(rec.manos[e.hombre!]).toContain(e.vuelta);
        expect(tresillo.vistaDe(rec, otro)).toEqual(vista);
      }
    }
    expect(probadas).toBeGreaterThan(0);
  });
});

describirReconstruccion(conquian, reconstruirConquian, {
  configs: [CONFIG_CONQUIAN_POR_DEFECTO, { manosParaGanar: 1 }],
  base: iaConquianBasica,
});

describe('Reconstrucción del Conquián', () => {
  it('lo que se ve no cambia: solo la mano del rival y el mazo', () => {
    const r = conquian.crear(CONFIG_CONQUIAN_POR_DEFECTO, 'conquian');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    for (let i = 0; i < 40 && conquian.resultado(e) === null; i++) {
      const acciones = conquian.accionesLegales(e, e.turno);
      const { accion } = iaConquianBasica.decidir(
        conquian.vistaDe(e, e.turno),
        acciones,
        crearAzar('c'),
      );
      e = conquian.transicion(e, e.turno, accion);
    }
    const vista = conquian.vistaDe(e, 0);
    for (let i = 0; i < 5; i++) {
      const rec = reconstruirConquian(vista, crearAzar(`c${i}`));
      expect(rec.combinaciones).toEqual(vista.combinaciones);
      expect(rec.muertas).toEqual(vista.muertas);
      expect(rec.descubierta).toBe(vista.descubierta);
      expect(conquian.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(treintaYUno, reconstruirTreintaYUno, {
  configs: [
    CONFIG_TREINTA_Y_UNO_POR_DEFECTO,
    { jugadores: 6, vidas: 1 },
    { jugadores: 4, vidas: 2, viuda: true },
  ],
  base: iaTreintaYUnoBasica,
});

describe('Reconstrucción del Treinta y uno', () => {
  it('la carta cogida del descarte sigue en la mano de quien la cogió', () => {
    const r = treintaYUno.crear(CONFIG_TREINTA_Y_UNO_POR_DEFECTO, 'treinta');
    if (!r.ok) throw new Error(r.error);
    const arriba = r.valor.descarte.at(-1)!;
    const e = treintaYUno.transicion(r.valor, 0, { tipo: 'robar', desde: 'descarte' });
    const vista = treintaYUno.vistaDe(e, 1);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirTreintaYUno(vista, crearAzar(`t${i}`));
      expect(rec.manos[0]).toContain(arriba);
      expect(treintaYUno.vistaDe(rec, 1)).toEqual(vista);
    }
  });
});

describe('Reconstrucción del Treinta y uno con viuda', () => {
  it('la viuda queda igual y la carta cogida de ella sigue en la mano del rival', () => {
    const r = treintaYUno.crear({ jugadores: 4, vidas: 3, viuda: true }, 'viuda');
    if (!r.ok) throw new Error(r.error);
    const cogida = r.valor.viuda[0]!;
    const e = treintaYUno.transicion(r.valor, 0, {
      tipo: 'cambiar',
      mia: r.valor.manos[0]![0]!,
      mesa: cogida,
    });
    const vista = treintaYUno.vistaDe(e, 1);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirTreintaYUno(vista, crearAzar(`v${i}`));
      expect(rec.manos[0]).toContain(cogida);
      expect(rec.viuda).toEqual(e.viuda);
      expect(treintaYUno.vistaDe(rec, 1)).toEqual(vista);
    }
  });
});

describirReconstruccion(twentyNine, reconstruirTwentyNine, {
  configs: [CONFIG_TWENTY_NINE_POR_DEFECTO, { objetivo: 1 }],
  base: iaTwentyNineBasica,
});

describe('Reconstrucción del Twenty-Nine', () => {
  it('con el triunfo oculto, elige uno al azar y la vista no cambia', () => {
    const r = twentyNine.crear(CONFIG_TWENTY_NINE_POR_DEFECTO, 'twenty');
    if (!r.ok) throw new Error(r.error);
    let e = twentyNine.transicion(r.valor, 0, { tipo: 'pujar', valor: 20 });
    for (let i = 0; i < 3; i++) e = twentyNine.transicion(e, e.turno, { tipo: 'pasar' });
    e = twentyNine.transicion(e, 0, { tipo: 'elegirTriunfo', palo: 'corazones' });
    const vista = twentyNine.vistaDe(e, 1);
    const vistos = new Set<string>();
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirTwentyNine(vista, crearAzar(`t${i}`));
      expect(rec.triunfo).not.toBeNull();
      vistos.add(rec.triunfo!);
      expect(twentyNine.vistaDe(rec, 1)).toEqual(vista);
    }
    expect(vistos.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(briscolaChiamata, reconstruirBriscolaChiamata, {
  configs: [CONFIG_BRISCOLA_CHIAMATA_POR_DEFECTO, { manos: 1 }],
  base: iaBriscolaChiamataBasica,
});

describe('Reconstrucción de la Briscola Chiamata', () => {
  it('la carta llamada queda en la mano de otro y la vista no cambia', () => {
    const r = briscolaChiamata.crear(CONFIG_BRISCOLA_CHIAMATA_POR_DEFECTO, 'chiamata');
    if (!r.ok) throw new Error(r.error);
    let e = briscolaChiamata.transicion(r.valor, 0, { tipo: 'pujar', nivel: 0 });
    for (let i = 0; i < 4; i++) e = briscolaChiamata.transicion(e, e.turno, { tipo: 'pasar' });
    // Llama el As de un palo que no tiene.
    const palo = (['oros', 'copas', 'espadas', 'bastos'] as const).find(
      (p) => !e.manos[0]!.includes(`${p}-1`),
    )!;
    e = briscolaChiamata.transicion(e, 0, { tipo: 'llamar', palo });
    const vista = briscolaChiamata.vistaDe(e, 0);
    const companeros = new Set<number>();
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirBriscolaChiamata(vista, crearAzar(`b${i}`));
      expect(rec.companero).not.toBe(0);
      expect(rec.manos[rec.companero!]).toContain(e.llamada);
      companeros.add(rec.companero!);
      expect(briscolaChiamata.vistaDe(rec, 0)).toEqual(vista);
    }
    expect(companeros.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(handAndFoot, reconstruirHandAndFoot, {
  configs: [{ rondas: 1 }],
  base: iaHandAndFootBasica,
  partidas: 4,
});

describe('Reconstrucción del Hand and Foot', () => {
  it('los pies sin coger salen al azar, sin treses rojos en las manos, y la vista no cambia', () => {
    const r = handAndFoot.crear({ rondas: 1 }, 'hf');
    if (!r.ok) throw new Error(r.error);
    const vista = handAndFoot.vistaDe(r.valor, 0);
    const pies = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirHandAndFoot(vista, crearAzar(`h${i}`));
      expect(rec.pies.map((p) => p.length)).toEqual([11, 11, 11, 11]);
      expect(rec.manos.flat().some((c) => /^(corazones|diamantes)-3#/.test(c))).toBe(false);
      pies.add(rec.pies[0]!.join());
      expect(handAndFoot.vistaDe(rec, 0)).toEqual(vista);
    }
    expect(pies.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(polignac, reconstruirPolignac, {
  configs: [
    CONFIG_POLIGNAC_POR_DEFECTO,
    { jugadores: 5, limite: 10, general: true },
    { jugadores: 4, limite: 10, general: true, ordenAntiguo: true },
  ],
  base: iaPolignacBasica,
});

describe('Reconstrucción del Polignac', () => {
  it('con 5 jugadores, ninguna mano tiene los sietes quitados y la vista no cambia', () => {
    const r = polignac.crear({ jugadores: 5, limite: 10, general: true }, 'pg');
    if (!r.ok) throw new Error(r.error);
    const vista = polignac.vistaDe(r.valor, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirPolignac(vista, crearAzar(`p${i}`));
      expect(rec.manos.map((m) => m.length)).toEqual([6, 6, 6, 6, 6]);
      expect(rec.manos.flat()).not.toContain('picas-7');
      expect(rec.manos.flat()).not.toContain('treboles-7');
      expect(polignac.vistaDe(rec, 0)).toEqual(vista);
    }
  });

  it('con el orden antiguo, quien no soltó J no tiene J, y quien soltó otra no tiene la de picas', () => {
    const r = polignac.crear({ jugadores: 4, limite: 10, general: false, ordenAntiguo: true }, 'j');
    if (!r.ok) throw new Error(r.error);
    // El 1 echó un 8 sin el palo y el 2, la J de diamantes.
    const vista: VistaPolignac = {
      ...polignac.vistaDe(r.valor, 0),
      sinJotas: [null, 'todas', 'picas', null],
    };
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirPolignac(vista, crearAzar(`j${i}`));
      expect(rec.manos[1]!.filter((x) => x.endsWith('-11'))).toEqual([]);
      expect(rec.manos[2]).not.toContain('picas-11');
    }
  });
});

describirReconstruccion(casitaRobada, reconstruirCasitaRobada, {
  configs: [CONFIG_CASITA_ROBADA_POR_DEFECTO, { jugadores: 4 }],
  base: iaCasitaRobadaBasica,
});

describirReconstruccion(burroBazas, reconstruirBurroBazas, {
  configs: [CONFIG_BURRO_BAZAS_POR_DEFECTO, { jugadores: 6, limite: 5 }],
  base: iaBurroBazasBasica,
});

describe('Reconstrucción del Burro de bazas', () => {
  it('reparte el mazo y las manos ajenas sin los palos que se sabe que no tienen', () => {
    const r = burroBazas.crear(CONFIG_BURRO_BAZAS_POR_DEFECTO, 'bb');
    if (!r.ok) throw new Error(r.error);
    const vista: VistaBurroBazas = {
      ...burroBazas.vistaDe(r.valor, 0),
      sinPalo: [[], ['oros', 'copas'], [], ['espadas']],
    };
    const mazos = new Set<string>();
    for (let i = 0; i < 20; i++) {
      const rec = reconstruirBurroBazas(vista, crearAzar(`b${i}`));
      expect(rec.manos.map((m) => m.length)).toEqual([4, 4, 4, 4]);
      expect(rec.mazo).toHaveLength(32);
      expect(rec.manos[1]!.filter((x) => x.startsWith('oros') || x.startsWith('copas'))).toEqual(
        [],
      );
      expect(rec.manos[3]!.filter((x) => x.startsWith('espadas'))).toEqual([]);
      mazos.add(rec.mazo.join());
    }
    expect(mazos.size).toBeGreaterThan(1);
  });
});

describirReconstruccion(manilla, reconstruirManilla, {
  configs: [CONFIG_MANILLA_POR_DEFECTO, { objetivo: 20 }],
  base: iaManillaBasica,
});

describe('Reconstrucción de la Manilla', () => {
  it('el pinte sigue en la mano del que reparte mientras no lo juegue', () => {
    const r = manilla.crear(CONFIG_MANILLA_POR_DEFECTO, 'pinte');
    if (!r.ok) throw new Error(r.error);
    const vista = manilla.vistaDe(r.valor, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirManilla(vista, crearAzar(`m${i}`));
      expect(rec.manos[3]).toContain(vista.pinte);
      expect(manilla.vistaDe(rec, 0)).toEqual(vista);
    }
  });

  it('quien no falla contra un rival no tiene triunfos; quien no sobrefalla, ninguno mayor', () => {
    const topes = topesManilla(
      [
        [
          { asiento: 0, carta: 'copas-11' },
          { asiento: 1, carta: 'bastos-2' },
          { asiento: 2, carta: 'oros-12' },
          { asiento: 3, carta: 'espadas-4' },
        ],
      ],
      'oros',
    );
    // El 1 no tenía copas ni triunfos; el 3, contra el Rey de oros del 2, ningún oro mayor.
    expect(topes[1]!.get('copas')).toBe(0);
    expect(topes[1]!.get('oros')).toBe(0);
    expect(topes[3]!.get('copas')).toBe(0);
    expect(topes[3]!.get('oros')).toBe(10);
    expect(topes[2]!.get('oros')).toBe(Number.POSITIVE_INFINITY);
  });
});

describirReconstruccion(tuteGanaPierde, reconstruirTuteGanaPierde, {
  configs: [CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO, { limite: 3 }],
  base: iaTuteGanaPierdeBasica,
});

describe('Reconstrucción del Tute gana-pierde', () => {
  it('sin triunfo, quien no sigue el palo no lo tiene, pero puede tener de cualquier otro', () => {
    const topes = topesPorObligaciones(
      [
        {
          cartas: [
            { asiento: 0, carta: 'copas-11' },
            { asiento: 1, carta: 'bastos-4' },
            { asiento: 2, carta: 'copas-5' },
          ],
          triunfo: null,
        },
      ],
      VALORES_BRISCA,
      3,
      (a, b) => a !== b,
    );
    expect(topes[1]!.get('copas')).toBe(0);
    expect(topes[1]!.get('oros')).toBe(Number.POSITIVE_INFINITY);
    // El 2 siguió con el 5 sin montar al Caballo: no tiene ninguna copa mayor.
    expect(topes[2]!.get('copas')).toBe(7);
  });

  it('con triunfo, quien no sigue ni falla no tiene triunfos', () => {
    const topes = topesPorObligaciones(
      [
        {
          cartas: [
            { asiento: 0, carta: 'copas-11' },
            { asiento: 1, carta: 'bastos-4' },
            { asiento: 2, carta: 'copas-5' },
          ],
          triunfo: 'oros',
        },
      ],
      VALORES_BRISCA,
      3,
      (a, b) => a !== b,
    );
    expect(topes[1]!.get('oros')).toBe(0);
  });

  it('la reconstrucción respeta la vista', () => {
    const r = tuteGanaPierde.crear(CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO, 'rec');
    if (!r.ok) throw new Error(r.error);
    const vista = tuteGanaPierde.vistaDe(r.valor, 1);
    for (let i = 0; i < 10; i++) {
      expect(
        tuteGanaPierde.vistaDe(reconstruirTuteGanaPierde(vista, crearAzar(`g${i}`)), 1),
      ).toEqual(vista);
    }
  });
});

describirReconstruccion(cuarentaYTres, reconstruirCuarentaYTres, {
  configs: [CONFIG_CUARENTA_Y_TRES_POR_DEFECTO, { manos: 3 }],
  base: iaCuarentaYTresBasica,
});

describe('Reconstrucción del Cuarenta y tres', () => {
  it('la muestra cambiada sigue en la mano de quien la cogió y la entregada, en la mesa', () => {
    const r = cuarentaYTres.crear(CONFIG_CUARENTA_Y_TRES_POR_DEFECTO, 'rec');
    if (!r.ok) throw new Error(r.error);
    const muestra = 'oros-1' as const;
    const base = r.valor;
    // El asiento 0 tiene el 7 de oros y la muestra es el As de oros.
    const todas = [...base.manos.flat(), base.muestra].filter(
      (c) => c !== muestra && c !== 'oros-7',
    );
    const manos: IdCarta[][] = [
      ['oros-7', ...todas.slice(0, 12)],
      todas.slice(12, 25),
      todas.slice(25, 38),
    ];
    const inicial: typeof base = { ...base, manos, muestra, triunfo: 'oros' };
    const e = cuarentaYTres.transicion(inicial, 0, { tipo: 'cambiarSiete' });
    expect(e.muestra).toBe('oros-7');
    const vista = cuarentaYTres.vistaDe(e, 1);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCuarentaYTres(vista, crearAzar(`c${i}`));
      expect(rec.manos[0]).toContain(muestra);
      expect(rec.manos.flat()).not.toContain('oros-7');
      expect(cuarentaYTres.vistaDe(rec, 1)).toEqual(vista);
    }
  });
});

describirReconstruccion(cuatroSeises, reconstruirCuatroSeises, {
  configs: [
    { baraja: 40, jugadores: 4, manos: 3 },
    { baraja: 48, jugadores: 6, manos: 1 },
    { baraja: 40, jugadores: 8, manos: 1 },
  ],
  base: iaCuatroSeisesBasica,
});

describe('Reconstrucción del Cuatro seises', () => {
  it('quien pasó no tiene las cartas que encajaban entonces', () => {
    const r = cuatroSeises.crear({ baraja: 40, jugadores: 4, manos: 1 }, 'rec-seises');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    // Se juega hasta que alguien pasa.
    while (!e.pases.some((p) => p > 0)) {
      e = cuatroSeises.transicion(e, e.turno, cuatroSeises.accionesLegales(e, e.turno)[0]!);
    }
    const quien = e.pases.findIndex((p) => p > 0);
    const yo = (quien + 1) % 4;
    const vista = cuatroSeises.vistaDe(e, yo);
    expect(vista.noTiene[quien]!.length).toBeGreaterThan(0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCuatroSeises(vista, crearAzar(`s${i}`));
      for (const c of vista.noTiene[quien]!) expect(rec.manos[quien]).not.toContain(c);
      expect(cuatroSeises.vistaDe(rec, yo)).toEqual(vista);
    }
  });
});

describirReconstruccion(cirulla, reconstruirCirulla, {
  configs: [
    { jugadores: 2, meta: 51 },
    { jugadores: 4, meta: 51 },
  ],
  base: iaCirullaBasica,
});

describe('Reconstrucción de la Cirulla', () => {
  it('las cartas acusadas siguen en la mano de quien las enseñó', () => {
    const r = cirulla.crear({ jugadores: 2, meta: 51 }, 'rec-cirulla');
    if (!r.ok) throw new Error(r.error);
    const e = {
      ...r.valor,
      manos: [r.valor.manos[0]!, ['oros-5', 'copas-5'] as const],
      acusadas: [[], ['oros-5', 'copas-5'] as const],
      turno: 0,
    };
    const vista = cirulla.vistaDe(e, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCirulla(vista, crearAzar(`c${i}`));
      expect([...rec.manos[1]!].sort()).toEqual(['copas-5', 'oros-5']);
      expect(cirulla.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(rams, reconstruirRams, {
  configs: [{ jugadores: 3 }, { jugadores: 4 }, { jugadores: 6 }],
  base: iaRamsBasica,
});

describe('Reconstrucción del Rams', () => {
  it('el pinte sigue en la mano del que reparte mientras no lo juega', () => {
    const r = rams.crear({ jugadores: 4 }, 'rec-rams');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    // Todos juegan, y el que reparte descarta su primera carta.
    while (e.fase === 'hablar') e = rams.transicion(e, e.turno, { tipo: 'rams' });
    e = rams.transicion(e, e.turno, rams.accionesLegales(e, e.turno)[0]!);
    expect(e.pinteCogido).toBe(true);
    const yo = (e.repartidor + 1) % 4;
    const vista = rams.vistaDe(e, yo);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirRams(vista, crearAzar(`r${i}`));
      expect(rec.manos[e.repartidor]).toContain(e.pinte);
      expect(rams.vistaDe(rec, yo)).toEqual(vista);
    }
  });
});

describirReconstruccion(escaleraACuarenta, reconstruirEscaleraCuarenta, {
  configs: [{ jugadores: 2 }, { jugadores: 4 }],
  base: iaEscaleraCuarentaBasica,
  partidas: 3,
  pasosMaximos: 400,
});

describe('Reconstrucción de la Escalera a cuarenta', () => {
  it('el montón y la mesa son los que ve; las manos ajenas y el mazo, con su tamaño', () => {
    const r = escaleraACuarenta.crear({ jugadores: 3 }, 'rec-escalera');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    for (let i = 0; i < 40; i++) {
      const v = escaleraACuarenta.vistaDe(e, e.turno);
      const a = iaEscaleraCuarentaBasica.decidir(
        v,
        escaleraACuarenta.accionesLegales(e, e.turno),
        crearAzar(`a${i}`),
      ).accion;
      e = escaleraACuarenta.transicion(e, e.turno, a);
    }
    const vista = escaleraACuarenta.vistaDe(e, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirEscaleraCuarenta(vista, crearAzar(`r${i}`));
      expect(rec.monton).toEqual(e.monton);
      expect(rec.combinaciones).toEqual(e.combinaciones);
      expect(rec.manos.map((m) => m.length)).toEqual(e.manos.map((m) => m.length));
      expect(rec.mazo).toHaveLength(e.mazo.length);
      expect(escaleraACuarenta.vistaDe(rec, 0)).toEqual(vista);
    }
  });
  it('la carta cogida del montón y aún sin poner sigue en la mano del que la cogió, la primera', () => {
    const r = escaleraACuarenta.crear({ jugadores: 2 }, 'rec-escalera-monton');
    if (!r.ok) throw new Error(r.error);
    const carta = r.valor.monton.at(-1)!;
    const e = { ...r.valor, fase: 'bajar' as const, tirado: [true, true], obligada: carta };
    const conCarta = { ...e, manos: [[carta, ...e.manos[0]!], e.manos[1]!], monton: [] };
    const vista = escaleraACuarenta.vistaDe(conCarta, 1);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirEscaleraCuarenta(vista, crearAzar(`m${i}`));
      expect(rec.manos[0]![0]).toBe(carta);
      expect(rec.manos[0]).toHaveLength(14);
      expect(escaleraACuarenta.vistaDe(rec, 1)).toEqual(vista);
    }
  });
});

describirReconstruccion(boston, reconstruirBoston, {
  configs: [{ manos: 4 }],
  base: iaBostonBasica,
});

describe('Reconstrucción del Boston', () => {
  it('la carta del triunfo sigue en la mano del que reparte, y los fallos se respetan', () => {
    const r = boston.crear({ manos: 4 }, 'rec-boston');
    if (!r.ok) throw new Error(r.error);
    let e = r.valor;
    e = ['pido', 'paso', 'paso', 'paso'].reduce(
      (s, t) => boston.transicion(s, s.turno, { tipo: t } as never),
      e,
    );
    // El 1 no tiene corazones.
    e = { ...e, fallos: [[], ['corazones'], [], []] };
    const vista = boston.vistaDe(e, 0);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirBoston(vista, crearAzar(`b${i}`));
      expect(rec.manos[e.repartidor]).toContain(e.cartaTriunfo);
      expect(rec.manos[1]!.some((c) => c.startsWith('corazones') && c !== 'corazones-11')).toBe(
        false,
      );
      expect(boston.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(crapette, reconstruirCrapette, {
  configs: [{ jugadores: 2 }],
  base: iaCrapetteBasica,
  partidas: 3,
  pasosMaximos: 400,
});

describe('Reconstrucción del Crapette', () => {
  it('lo que se ve queda igual, y las tapadas son las que no se ven, con su tamaño', () => {
    const r = crapette.crear({ jugadores: 2 }, 'rec-crapette');
    if (!r.ok) throw new Error(r.error);
    const e = r.valor;
    const vista = crapette.vistaDe(e, 0);
    const vistas = new Set([...e.casillas.flat(), ...e.crapettes.map((c) => c.at(-1)!)]);
    for (let i = 0; i < 10; i++) {
      const rec = reconstruirCrapette(vista, crearAzar(`c${i}`));
      const tapadas = [0, 1].flatMap((a) => [...rec.crapettes[a]!.slice(0, -1), ...rec.mazos[a]!]);
      expect(tapadas).toHaveLength(2 * (10 + 37));
      expect(tapadas.some((c) => vistas.has(c))).toBe(false);
      expect(new Set(tapadas).size).toBe(tapadas.length);
      expect(crapette.vistaDe(rec, 0)).toEqual(vista);
    }
  });
});

describirReconstruccion(domino, reconstruirDomino, {
  configs: [
    CONFIG_DOMINO_POR_DEFECTO,
    { jugadores: 2, parejas: false, puntosPartida: 50 },
    { jugadores: 3, parejas: false, puntosPartida: 50, puntuacion: 'ganaPierde' },
  ],
  base: iaDominoBasica,
  partidas: 3,
});

describirReconstruccion(matador, reconstruirMatador, {
  configs: [CONFIG_MATADOR_POR_DEFECTO, { jugadores: 6, puntosPartida: 50, fichas: 9 }],
  base: iaMatadorBasica,
  partidas: 3,
});

describirReconstruccion(trenMexicano, reconstruirTrenMexicano, {
  configs: [
    { jugadores: 2, manos: 7 },
    { jugadores: 6, manos: 7 },
  ],
  base: iaTrenMexicanoBasica,
  partidas: 2,
});

describirReconstruccion(garrafina, reconstruirGarrafina, {
  configs: [
    { jugadores: 3, puntosPartida: 50, trueque: true },
    { jugadores: 4, puntosPartida: 50 },
  ],
  base: iaGarrafinaBasica,
  partidas: 2,
});

describirReconstruccion(poquerDados, reconstruirPoquerDados, {
  configs: [
    { jugadores: 2, rondas: 2 },
    { jugadores: 5, rondas: 2, comodin: true },
  ],
  base: iaPoquerDadosBasica,
  partidas: 2,
});

describirReconstruccion(farkle, reconstruirFarkle, {
  configs: [
    { jugadores: 2, meta: 5000 },
    { jugadores: 5, meta: 5000, robar: true },
  ],
  base: iaFarkleBasica,
  partidas: 2,
});

describirReconstruccion(generala, reconstruirGenerala, {
  configs: [CONFIG_GENERALA_POR_DEFECTO, { jugadores: 3, servidaGana: false, reglas: 'yacht' }],
  base: iaGeneralaBasica,
  partidas: 2,
});
