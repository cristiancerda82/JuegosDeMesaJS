import { IAS, type IasPorNivel } from '../../src/ia/ias';
import { CONFIG_TAMALOU_POR_DEFECTO, tamalou } from '../../src/juegos/tamalou';
import { CONFIG_ELEUSIS_POR_DEFECTO, eleusis } from '../../src/juegos/eleusis';
import { CONFIG_GILEY_POR_DEFECTO, giley } from '../../src/juegos/giley';
import { CONFIG_TOMATE_POR_DEFECTO, tomate } from '../../src/juegos/tomate';
import { CONFIG_POKER_CHINO_POR_DEFECTO, pokerChino } from '../../src/juegos/poker-chino';
import { CONFIG_OMAHA_POR_DEFECTO, omaha } from '../../src/juegos/omaha';
import { brisca, CONFIG_BRISCA_POR_DEFECTO } from '../../src/juegos/brisca';
import { burro, CONFIG_BURRO_POR_DEFECTO } from '../../src/juegos/burro';
import { butifarra, CONFIG_BUTIFARRA_POR_DEFECTO } from '../../src/juegos/butifarra';
import { chinchon, CONFIG_CHINCHON_POR_DEFECTO } from '../../src/juegos/chinchon';
import { cinquillo, CONFIG_CINQUILLO_POR_DEFECTO } from '../../src/juegos/cinquillo';
import { CONFIG_CORAZONES_POR_DEFECTO, corazones } from '../../src/juegos/corazones';
import { CONFIG_ESCOBA_POR_DEFECTO, escoba } from '../../src/juegos/escoba';
import { CONFIG_GUINOTE_POR_DEFECTO, guinote } from '../../src/juegos/guinote';
import { CONFIG_MUS_POR_DEFECTO, mus } from '../../src/juegos/mus';
import { CONFIG_PINACLE_POR_DEFECTO, pinacle } from '../../src/juegos/pinacle';
import { CONFIG_POCHA_POR_DEFECTO, pocha } from '../../src/juegos/pocha';
import { CONFIG_SIETE_Y_MEDIA_POR_DEFECTO, sieteYMedia } from '../../src/juegos/siete-y-media';
import { CONFIG_JULEPE_POR_DEFECTO, julepe } from '../../src/juegos/julepe';
import { CONFIG_REMIGIO_POR_DEFECTO, remigio } from '../../src/juegos/remigio';
import { CONFIG_TRUC_POR_DEFECTO, truc } from '../../src/juegos/truc';
import { CONFIG_TUTE_POR_DEFECTO, tute } from '../../src/juegos/tute';
import { CONFIG_CUATROLA_POR_DEFECTO, cuatrola } from '../../src/juegos/cuatrola';
import { CONFIG_MENTIROSO_POR_DEFECTO, mentiroso } from '../../src/juegos/mentiroso';
import { CONFIG_OCHO_LOCO_POR_DEFECTO, ochoLoco } from '../../src/juegos/ocho-loco';
import { CONFIG_PICAS_POR_DEFECTO, picas } from '../../src/juegos/picas';
import { blackjack, CONFIG_BLACKJACK_POR_DEFECTO } from '../../src/juegos/blackjack';
import { CONFIG_GIN_RUMMY_POR_DEFECTO, ginRummy } from '../../src/juegos/gin-rummy';
import { CONFIG_RUMMY_500_POR_DEFECTO, rummy500 } from '../../src/juegos/rummy-500';
import { CONFIG_HOLDEM_POR_DEFECTO, holdem } from '../../src/juegos/holdem';
import { CONFIG_CULO_POR_DEFECTO, culo } from '../../src/juegos/culo';
import { canasta, CONFIG_CANASTA_POR_DEFECTO } from '../../src/juegos/canasta';
import { CONFIG_WHIST_POR_DEFECTO, whist } from '../../src/juegos/whist';
import { CONFIG_SEVENS_POR_DEFECTO, sevens } from '../../src/juegos/sevens';
import { casino, CONFIG_CASINO_POR_DEFECTO } from '../../src/juegos/casino';
import { CONFIG_DURAK_POR_DEFECTO, durak } from '../../src/juegos/durak';
import { CONFIG_EUCHRE_POR_DEFECTO, euchre } from '../../src/juegos/euchre';
import { bigTwo, CONFIG_BIG_TWO_POR_DEFECTO } from '../../src/juegos/big-two';
import { CONFIG_CRIBBAGE_POR_DEFECTO, cribbage } from '../../src/juegos/cribbage';
import { belote, CONFIG_BELOTE_POR_DEFECTO } from '../../src/juegos/belote';
import {
  CONFIG_SCHNAPSEN_POR_DEFECTO,
  CONFIG_SIXTY_SIX,
  schnapsen,
} from '../../src/juegos/schnapsen';
import { CONFIG_SKAT_POR_DEFECTO, skat } from '../../src/juegos/skat';
import { CONFIG_OH_HELL_POR_DEFECTO, ohHell } from '../../src/juegos/oh-hell';
import { CONFIG_SPITE_MALICE_POR_DEFECTO, spiteMalice } from '../../src/juegos/spite-malice';
import { bridge, CONFIG_BRIDGE_POR_DEFECTO } from '../../src/juegos/bridge';
import { CONFIG_PESCA_POR_DEFECTO, pesca } from '../../src/juegos/pesca';
import { CONFIG_KINGS_CORNER_POR_DEFECTO, kingsCorner } from '../../src/juegos/kings-corner';
import { bezique } from '../../src/juegos/bezique';
import { doppelkopf } from '../../src/juegos/doppelkopf';
import { tarot } from '../../src/juegos/tarot';
import { CONFIG_SUECA_POR_DEFECTO, sueca } from '../../src/juegos/sueca';
import { piquet } from '../../src/juegos/piquet';
import { jass } from '../../src/juegos/jass';
import { klaverjas } from '../../src/juegos/klaverjas';
import { barbu } from '../../src/juegos/barbu';
import { fiveHundred } from '../../src/juegos/five-hundred';
import { CONFIG_SCOPA_POR_DEFECTO, scopa } from '../../src/juegos/scopa';
import { tressette } from '../../src/juegos/tressette';
import { schafkopf } from '../../src/juegos/schafkopf';
import { CONFIG_TRUCO_POR_DEFECTO, truco } from '../../src/juegos/truco';
import { preference } from '../../src/juegos/preference';
import { CONFIG_CUARENTA_POR_DEFECTO, cuarenta } from '../../src/juegos/cuarenta';
import { CONFIG_PISHTI_POR_DEFECTO, pishti } from '../../src/juegos/pishti';
import { CONFIG_ECARTE_POR_DEFECTO, ecarte } from '../../src/juegos/ecarte';
import { tysiacha } from '../../src/juegos/tysiacha';
import { sheepshead } from '../../src/juegos/sheepshead';
import { rentz } from '../../src/juegos/rentz';
import { bourre } from '../../src/juegos/bourre';
import { tresillo } from '../../src/juegos/tresillo';
import { conquian } from '../../src/juegos/conquian';
import { treintaYUno } from '../../src/juegos/treinta-y-uno';
import { twentyNine } from '../../src/juegos/twenty-nine';
import { briscolaChiamata } from '../../src/juegos/briscola-chiamata';
import { handAndFoot } from '../../src/juegos/hand-and-foot';
import { polignac } from '../../src/juegos/polignac';
import { CONFIG_POKER_CINCO_POR_DEFECTO, pokerCinco } from '../../src/juegos/poker-cinco';
import { casitaRobada, CONFIG_CASITA_ROBADA_POR_DEFECTO } from '../../src/juegos/casita-robada';
import { burroBazas, CONFIG_BURRO_BAZAS_POR_DEFECTO } from '../../src/juegos/burro-bazas';
import { CONFIG_MANILLA_POR_DEFECTO, manilla } from '../../src/juegos/manilla';
import {
  CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
  tuteGanaPierde,
} from '../../src/juegos/tute-gana-pierde';
import {
  CONFIG_CUARENTA_Y_TRES_POR_DEFECTO,
  cuarentaYTres,
} from '../../src/juegos/cuarenta-y-tres';
import { CONFIG_CUATRO_SEISES_POR_DEFECTO, cuatroSeises } from '../../src/juegos/cuatro-seises';
import { cirulla, CONFIG_CIRULLA_POR_DEFECTO } from '../../src/juegos/cirulla';
import { CONFIG_RAMS_POR_DEFECTO, rams } from '../../src/juegos/rams';
import { boston } from '../../src/juegos/boston';
import { CONFIG_CRAPETTE_POR_DEFECTO, crapette } from '../../src/juegos/crapette';
import { CONFIG_CUATRO_EN_RAYA_POR_DEFECTO, cuatroEnRaya } from '../../src/juegos/cuatro-en-raya';
import { CONFIG_DOMINO_POR_DEFECTO, domino } from '../../src/juegos/domino';
import { CONFIG_MATADOR_POR_DEFECTO, matador } from '../../src/juegos/matador';
import { trenMexicano } from '../../src/juegos/tren-mexicano';
import { garrafina } from '../../src/juegos/garrafina';
import { poquerDados } from '../../src/juegos/poquer-dados';
import { dudo } from '../../src/juegos/dudo';
import { farkle } from '../../src/juegos/farkle';
import { cerdo } from '../../src/juegos/cerdo';
import { CONFIG_GENERALA_POR_DEFECTO, generala } from '../../src/juegos/generala';
import { CONFIG_REVERSI_POR_DEFECTO, reversi } from '../../src/juegos/reversi';
import { CONFIG_MOLINO_POR_DEFECTO, molino } from '../../src/juegos/molino';
import { CONFIG_DAMAS_POR_DEFECTO, damas } from '../../src/juegos/damas';
import { backgammon } from '../../src/juegos/backgammon';
import { plakoto } from '../../src/juegos/plakoto';
import { fevga } from '../../src/juegos/fevga';
import { CONFIG_AJEDREZ_POR_DEFECTO, ajedrez } from '../../src/juegos/ajedrez';
import { continental } from '../../src/juegos/continental';
import {
  CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
  escaleraACuarenta,
} from '../../src/juegos/escalera-cuarenta';
import { CONFIG_TUTE_SUBASTADO_POR_DEFECTO, tuteSubastado } from '../../src/juegos/tute-subastado';
import type { Asiento, Juego } from '../../src/motor/contrato';
import { porBandos, unoContraTodos } from './duelo';

/** Un juego con sus IAs por nivel, la configuración de las pruebas y cómo se forman los lados. */
export interface JuegoConNiveles {
  readonly nombre: string;
  readonly juego: Juego<unknown, unknown, unknown, unknown>;
  readonly config: unknown;
  readonly ias: IasPorNivel<unknown, unknown>;
  readonly esA: (asiento: Asiento, i: number) => boolean;
  /** Parte de las partidas que ganaría un lado si las dos IAs fueran iguales. */
  readonly parteJusta: number;
  /** El difícil tiene que ganar a la normal en la prueba de fuerza (todos menos el Burro y el Mus). */
  readonly simula: boolean;
}

function entrada<C, E, A, V>(
  nombre: string,
  juego: Juego<C, E, A, V>,
  config: C,
  ias: IasPorNivel<V, A>,
  lados: 'bandos' | number,
  simula = true,
): JuegoConNiveles {
  return {
    nombre,
    juego: juego as unknown as Juego<unknown, unknown, unknown, unknown>,
    config,
    ias: ias as unknown as IasPorNivel<unknown, unknown>,
    esA: lados === 'bandos' ? porBandos : unoContraTodos(lados),
    parteJusta: lados === 'bandos' ? 1 / 2 : 1 / lados,
    simula,
  };
}

/** Las configuraciones son las de por defecto: las que más se juegan. */
export const JUEGOS_CON_NIVELES: readonly JuegoConNiveles[] = [
  entrada('Brisca', brisca, CONFIG_BRISCA_POR_DEFECTO, IAS.brisca, 'bandos'),
  entrada(
    'Brisca al revés',
    brisca,
    { ...CONFIG_BRISCA_POR_DEFECTO, alReves: true },
    IAS.brisca,
    'bandos',
  ),
  entrada('Tute', tute, CONFIG_TUTE_POR_DEFECTO, IAS.tute, 'bandos'),
  entrada(
    'Tute habanero',
    tute,
    { ...CONFIG_TUTE_POR_DEFECTO, modalidad: 'habanero' as const },
    IAS.tute,
    'bandos',
  ),
  entrada('Guiñote', guinote, CONFIG_GUINOTE_POR_DEFECTO, IAS.guinote, 'bandos'),
  entrada(
    'Guiñote arrastrado',
    guinote,
    { ...CONFIG_GUINOTE_POR_DEFECTO, modalidad: 'arrastrado' as const, jugadores: 3 as const },
    IAS.guinote,
    3,
  ),
  entrada('Escoba', escoba, CONFIG_ESCOBA_POR_DEFECTO, IAS.escoba, 'bandos'),
  entrada('Chinchón', chinchon, CONFIG_CHINCHON_POR_DEFECTO, IAS.chinchon, 2),
  entrada('Siete y media', sieteYMedia, CONFIG_SIETE_Y_MEDIA_POR_DEFECTO, IAS.sieteYMedia, 2),
  entrada(
    'Siete y media con tapadas',
    sieteYMedia,
    { ...CONFIG_SIETE_Y_MEDIA_POR_DEFECTO, tapadas: true },
    IAS.sieteYMedia,
    2,
  ),
  entrada('Cinquillo', cinquillo, CONFIG_CINQUILLO_POR_DEFECTO, IAS.cinquillo, 4),
  entrada('Pocha', pocha, CONFIG_POCHA_POR_DEFECTO, IAS.pocha, 4),
  entrada('Mus', mus, CONFIG_MUS_POR_DEFECTO, IAS.mus, 'bandos', false),
  entrada('Mus de 2', mus, { ...CONFIG_MUS_POR_DEFECTO, jugadores: 2 as const }, IAS.mus, 2, false),
  entrada('Mus de 3', mus, { ...CONFIG_MUS_POR_DEFECTO, jugadores: 3 as const }, IAS.mus, 3, false),
  entrada('Corazones', corazones, CONFIG_CORAZONES_POR_DEFECTO, IAS.corazones, 4),
  entrada('Corazones de 3', corazones, { pase: false, fin: 100, jugadores: 3 }, IAS.corazones, 3),
  entrada('Corazones de 6', corazones, { pase: false, fin: 100, jugadores: 6 }, IAS.corazones, 6),
  entrada('Burro', burro, CONFIG_BURRO_POR_DEFECTO, IAS.burro, 4, false),
  entrada('Pinacle', pinacle, CONFIG_PINACLE_POR_DEFECTO, IAS.pinacle, 'bandos'),
  entrada('Butifarra', butifarra, CONFIG_BUTIFARRA_POR_DEFECTO, IAS.butifarra, 'bandos'),
  entrada('Truc', truc, CONFIG_TRUC_POR_DEFECTO, IAS.truc, 'bandos'),
  entrada('Julepe', julepe, CONFIG_JULEPE_POR_DEFECTO, IAS.julepe, 4),
  entrada(
    'Julepe con bailarla y la defensa del bote',
    julepe,
    { ...CONFIG_JULEPE_POR_DEFECTO, bailarla: true, defensa: true },
    IAS.julepe,
    4,
  ),
  entrada('Remigio', remigio, CONFIG_REMIGIO_POR_DEFECTO, IAS.remigio, 2),
  entrada('Remigio de diez cartas', remigio, { jugadores: 2, diezCartas: true }, IAS.remigio, 2),
  entrada('Tute subastado', tuteSubastado, CONFIG_TUTE_SUBASTADO_POR_DEFECTO, IAS.tuteSubastado, 4),
  entrada(
    'Tute subastado de 3',
    tuteSubastado,
    { ...CONFIG_TUTE_SUBASTADO_POR_DEFECTO, jugadores: 3 },
    IAS.tuteSubastado,
    3,
  ),
  entrada('Cuatrola', cuatrola, CONFIG_CUATROLA_POR_DEFECTO, IAS.cuatrola, 4),
  // No simula, pero su difícil (con memoria) tiene que ganar a la normal: entra en la prueba.
  entrada('Mentiroso', mentiroso, CONFIG_MENTIROSO_POR_DEFECTO, IAS.mentiroso, 4),
  entrada('Ocho loco', ochoLoco, CONFIG_OCHO_LOCO_POR_DEFECTO, IAS.ochoLoco, 4),
  entrada('Picas', picas, CONFIG_PICAS_POR_DEFECTO, IAS.picas, 'bandos'),
  // Gana claramente más fichas por mano, pero en 10 manos manda la suerte: su prueba de fuerza
  // es por fichas (test de fuerza propio).
  entrada('Blackjack', blackjack, CONFIG_BLACKJACK_POR_DEFECTO, IAS.blackjack, 2, false),
  entrada('Gin Rummy', ginRummy, CONFIG_GIN_RUMMY_POR_DEFECTO, IAS.ginRummy, 2),
  entrada('Rummy 500', rummy500, CONFIG_RUMMY_500_POR_DEFECTO, IAS.rummy500, 2),
  // No simula partidas, pero su difícil (por equity) tiene que ganar a la normal.
  entrada("Texas Hold'em", holdem, CONFIG_HOLDEM_POR_DEFECTO, IAS.holdem, 4),
  entrada('Culo', culo, CONFIG_CULO_POR_DEFECTO, IAS.culo, 4),
  entrada('Canasta', canasta, CONFIG_CANASTA_POR_DEFECTO, IAS.canasta, 'bandos'),
  entrada('Whist', whist, CONFIG_WHIST_POR_DEFECTO, IAS.whist, 'bandos'),
  entrada('Sevens', sevens, CONFIG_SEVENS_POR_DEFECTO, IAS.sevens, 4),
  entrada('Casino', casino, CONFIG_CASINO_POR_DEFECTO, IAS.casino, 2),
  entrada('Durak', durak, CONFIG_DURAK_POR_DEFECTO, IAS.durak, 2),
  entrada('Euchre', euchre, CONFIG_EUCHRE_POR_DEFECTO, IAS.euchre, 'bandos'),
  entrada('Big Two', bigTwo, CONFIG_BIG_TWO_POR_DEFECTO, IAS.bigTwo, 4),
  entrada('Cribbage', cribbage, CONFIG_CRIBBAGE_POR_DEFECTO, IAS.cribbage, 2),
  entrada('Belote', belote, CONFIG_BELOTE_POR_DEFECTO, IAS.belote, 'bandos'),
  entrada('Schnapsen', schnapsen, CONFIG_SCHNAPSEN_POR_DEFECTO, IAS.schnapsen, 2),
  entrada('Sixty-six', schnapsen, CONFIG_SIXTY_SIX, IAS.schnapsen, 2),
  entrada('Skat', skat, CONFIG_SKAT_POR_DEFECTO, IAS.skat, 3),
  entrada('Oh Hell', ohHell, CONFIG_OH_HELL_POR_DEFECTO, IAS.ohHell, 4),
  entrada(
    'Oh Hell empezando con 1 carta',
    ohHell,
    { ...CONFIG_OH_HELL_POR_DEFECTO, subiendo: true },
    IAS.ohHell,
    4,
  ),
  entrada('Spite and Malice', spiteMalice, CONFIG_SPITE_MALICE_POR_DEFECTO, IAS.spiteMalice, 2),
  entrada('Bridge', bridge, CONFIG_BRIDGE_POR_DEFECTO, IAS.bridge, 'bandos'),
  entrada('Pesca', pesca, CONFIG_PESCA_POR_DEFECTO, IAS.pesca, 4),
  entrada('Kings in the Corner', kingsCorner, CONFIG_KINGS_CORNER_POR_DEFECTO, IAS.kingsCorner, 2),
  // A 300 puntos, para que las partidas de las pruebas no sean tan largas.
  entrada('Bezique', bezique, { objetivo: 300 }, IAS.bezique, 2),
  // Dos manos, para que las partidas de las pruebas no sean tan largas.
  entrada('Doppelkopf', doppelkopf, { manos: 2 }, IAS.doppelkopf, 4),
  // Con 5, que tiene la pareja secreta.
  entrada('Tarot', tarot, { jugadores: 5 }, IAS.tarot, 5),
  entrada('Sueca', sueca, CONFIG_SUECA_POR_DEFECTO, IAS.sueca, 4),
  // Dos manos, para que las partidas de las pruebas no sean tan largas.
  entrada('Piquet', piquet, { manos: 2 }, IAS.piquet, 2),
  // A 300 puntos, para que las partidas de las pruebas no sean tan largas.
  entrada('Jass', jass, { jugadores: 4, meta: 300 }, IAS.jass, 'bandos'),
  // Dos manos, para que las partidas de las pruebas no sean tan largas.
  entrada('Klaverjas', klaverjas, { jugadores: 4, manos: 2 }, IAS.klaverjas, 'bandos'),
  // Dos manos, para que las partidas de las pruebas no sean tan largas.
  entrada('Barbu', barbu, { jugadores: 4, manos: 2 }, IAS.barbu, 4),
  // Con 7 manos se juegan todos los contratos, también el dominó con el número elegido.
  entrada(
    'Barbu con el número del dominó elegido',
    barbu,
    { jugadores: 4, manos: 7, dominoElegido: true },
    IAS.barbu,
    4,
  ),
  // A 200 puntos, para que las partidas de las pruebas no sean tan largas.
  entrada('Five Hundred', fiveHundred, { jugadores: 4, meta: 200 }, IAS.fiveHundred, 'bandos'),
  entrada('Scopa', scopa, CONFIG_SCOPA_POR_DEFECTO, IAS.scopa, 'bandos'),
  // A 11, para que las partidas de las pruebas no sean tan largas.
  entrada('Tressette', tressette, { jugadores: 4, meta: 11 }, IAS.tressette, 'bandos'),
  // Cuatro manos, para que las partidas de las pruebas no sean tan largas.
  entrada('Schafkopf', schafkopf, { jugadores: 4, manos: 4 }, IAS.schafkopf, 4),
  entrada('Truco', truco, CONFIG_TRUCO_POR_DEFECTO, IAS.truco, 'bandos'),
  // Pulka a 4, para que las partidas de las pruebas no sean tan largas.
  entrada('Préférence', preference, { jugadores: 3, meta: 4 }, IAS.preference, 3),
  entrada('Cuarenta', cuarenta, CONFIG_CUARENTA_POR_DEFECTO, IAS.cuarenta, 'bandos'),
  entrada('Pishti', pishti, CONFIG_PISHTI_POR_DEFECTO, IAS.pishti, 'bandos'),
  entrada('Écarté', ecarte, CONFIG_ECARTE_POR_DEFECTO, IAS.ecarte, 2),
  // A 300, para que las partidas de las pruebas no sean tan largas.
  entrada('Tysiącha', tysiacha, { jugadores: 3, meta: 300 }, IAS.tysiacha, 3),
  // Cinco manos, para que las partidas de las pruebas no sean tan largas.
  entrada('Sheepshead', sheepshead, { jugadores: 5, manos: 5 }, IAS.sheepshead, 5),
  // Una ronda (4 manos), para que las partidas de las pruebas no sean tan largas.
  entrada('Rentz', rentz, { jugadores: 4, rondas: 1 }, IAS.rentz, 4),
  // Cinco manos y 20 fichas, para que las partidas de las pruebas no sean tan largas.
  entrada('Bourré', bourre, { jugadores: 5, manos: 5, fichas: 20 }, IAS.bourre, 5),
  // Cuatro manos y 20 fichas, para que las partidas de las pruebas no sean tan largas.
  entrada('Tresillo', tresillo, { manos: 4, fichas: 20 }, IAS.tresillo, 3),
  // Al mejor de 3, para que las partidas de las pruebas no sean tan largas.
  entrada('Conquián', conquian, { manosParaGanar: 2 }, IAS.conquian, 2),
  // Dos vidas, para que las partidas de las pruebas no sean tan largas.
  entrada('Treinta y uno', treintaYUno, { jugadores: 4, vidas: 2 }, IAS.treintaYUno, 4),
  entrada(
    'Treinta y uno con viuda',
    treintaYUno,
    { jugadores: 4, vidas: 2, viuda: true },
    IAS.treintaYUno,
    4,
  ),
  // A 2 puntos de juego, para que las partidas de las pruebas no sean tan largas.
  entrada('Twenty-Nine', twentyNine, { objetivo: 2 }, IAS.twentyNine, 'bandos'),
  entrada('Briscola Chiamata', briscolaChiamata, { manos: 2 }, IAS.briscolaChiamata, 5),
  entrada('Hand and Foot', handAndFoot, { rondas: 1 }, IAS.handAndFoot, 'bandos'),
  entrada('Polignac', polignac, { jugadores: 4, limite: 10, general: true }, IAS.polignac, 4),
  entrada(
    'Polignac con el orden antiguo',
    polignac,
    { jugadores: 4, limite: 10, general: true, ordenAntiguo: true },
    IAS.polignac,
    4,
  ),
  entrada('Póker de cinco cartas', pokerCinco, CONFIG_POKER_CINCO_POR_DEFECTO, IAS.pokerCinco, 4),
  entrada('Casita robada', casitaRobada, CONFIG_CASITA_ROBADA_POR_DEFECTO, IAS.casitaRobada, 2),
  entrada('Burro de bazas', burroBazas, CONFIG_BURRO_BAZAS_POR_DEFECTO, IAS.burroBazas, 4),
  entrada('Manilla', manilla, CONFIG_MANILLA_POR_DEFECTO, IAS.manilla, 'bandos'),
  entrada(
    'Tute gana-pierde',
    tuteGanaPierde,
    CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO,
    IAS.tuteGanaPierde,
    3,
  ),
  entrada(
    'Tute cabrón de 4',
    tuteGanaPierde,
    { ...CONFIG_TUTE_GANA_PIERDE_POR_DEFECTO, reglas: 'cabron' as const, jugadores: 4 as const },
    IAS.tuteGanaPierde,
    4,
  ),
  entrada(
    'Cuarenta y tres',
    cuarentaYTres,
    CONFIG_CUARENTA_Y_TRES_POR_DEFECTO,
    IAS.cuarentaYTres,
    3,
  ),
  entrada('Cuatro seises', cuatroSeises, CONFIG_CUATRO_SEISES_POR_DEFECTO, IAS.cuatroSeises, 4),
  entrada('Cirulla', cirulla, CONFIG_CIRULLA_POR_DEFECTO, IAS.cirulla, 'bandos'),
  entrada('Rams', rams, CONFIG_RAMS_POR_DEFECTO, IAS.rams, 4),
  entrada(
    'Escalera a cuarenta',
    escaleraACuarenta,
    CONFIG_ESCALERA_CUARENTA_POR_DEFECTO,
    IAS.escaleraCuarenta,
    2,
  ),
  entrada('Boston', boston, { manos: 4 }, IAS.boston, 4),
  entrada('Crapette', crapette, CONFIG_CRAPETTE_POR_DEFECTO, IAS.crapette, 2),
  // Sin cartas ocultas: el difícil busca más hondo, y también tiene que ganar a la normal.
  entrada('4 en raya', cuatroEnRaya, CONFIG_CUATRO_EN_RAYA_POR_DEFECTO, IAS.cuatroEnRaya, 2),
  entrada('Dominó', domino, CONFIG_DOMINO_POR_DEFECTO, IAS.domino, 'bandos'),
  entrada('Generala', generala, CONFIG_GENERALA_POR_DEFECTO, IAS.generala, 2),
  entrada('Yacht', generala, { jugadores: 2, servidaGana: true, reglas: 'yacht' }, IAS.generala, 2),
  entrada('Reversi', reversi, CONFIG_REVERSI_POR_DEFECTO, IAS.reversi, 2),
  entrada('Molino', molino, CONFIG_MOLINO_POR_DEFECTO, IAS.molino, 2),
  entrada('Damas', damas, CONFIG_DAMAS_POR_DEFECTO, IAS.damas, 2),
  entrada('Damas brasileñas', damas, { variante: 'brasilena', blancas: 0 }, IAS.damas, 2),
  entrada('Damas rusas', damas, { variante: 'rusa', blancas: 0 }, IAS.damas, 2),
  // Partidas sueltas, para que la prueba de fuerza cuente partidas y no matches.
  entrada('Backgammon', backgammon, { puntos: 1, cubo: true }, IAS.backgammon, 2),
  entrada(
    'Nackgammon',
    backgammon,
    { puntos: 1, cubo: true, salida: 'nackgammon' },
    IAS.backgammon,
    2,
  ),
  entrada('Plakoto', plakoto, { puntos: 1 }, IAS.plakoto, 2),
  entrada('Fevga', fevga, { puntos: 1 }, IAS.fevga, 2),
  entrada('Ajedrez', ajedrez, CONFIG_AJEDREZ_POR_DEFECTO, IAS.ajedrez, 2),
  entrada(
    'Ajedrez 960',
    ajedrez,
    { ...CONFIG_AJEDREZ_POR_DEFECTO, variante: '960' },
    IAS.ajedrez,
    2,
  ),
  entrada('Continental', continental, { jugadores: 4, reglas: 'continental' }, IAS.continental, 4),
  entrada('Tamalou', tamalou, CONFIG_TAMALOU_POR_DEFECTO, IAS.tamalou, 4),
  entrada('Eleusis', eleusis, CONFIG_ELEUSIS_POR_DEFECTO, IAS.eleusis, 3),
  entrada('Giley', giley, CONFIG_GILEY_POR_DEFECTO, IAS.giley, 4),
  entrada('Tomate', tomate, CONFIG_TOMATE_POR_DEFECTO, IAS.tomate, 5),
  entrada('Póker chino', pokerChino, CONFIG_POKER_CHINO_POR_DEFECTO, IAS.pokerChino, 4),
  entrada('Omaha', omaha, CONFIG_OMAHA_POR_DEFECTO, IAS.omaha, 4),
  entrada(
    'Dominó a 2',
    domino,
    { jugadores: 2, parejas: false, puntosPartida: 100 },
    IAS.domino,
    2,
  ),
  entrada(
    'Dominó Siempre cinco',
    domino,
    { jugadores: 2, parejas: false, puntosPartida: 100, puntuacion: 'cinco' },
    IAS.domino,
    2,
  ),
  entrada(
    'Dominó Gana-pierde a 3',
    domino,
    { jugadores: 3, parejas: false, puntosPartida: 100, puntuacion: 'ganaPierde' },
    IAS.domino,
    3,
  ),
  entrada('Matador', matador, CONFIG_MATADOR_POR_DEFECTO, IAS.matador, 2),
  entrada(
    'Matador de doble 9 a 3',
    matador,
    { jugadores: 3, puntosPartida: 100, fichas: 9 },
    IAS.matador,
    3,
  ),
  entrada('Tren mexicano corto', trenMexicano, { jugadores: 2, manos: 7 }, IAS.trenMexicano, 2),
  entrada('Tren mexicano corto a 4', trenMexicano, { jugadores: 4, manos: 7 }, IAS.trenMexicano, 4),
  entrada('Garrafina a 3', garrafina, { jugadores: 3, puntosPartida: 100 }, IAS.garrafina, 3),
  entrada('Garrafina a 4', garrafina, { jugadores: 4, puntosPartida: 100 }, IAS.garrafina, 4),
  entrada('Póquer de dados a 2', poquerDados, { jugadores: 2, rondas: 3 }, IAS.poquerDados, 2),
  entrada(
    'Póquer de dados a 6 con comodín',
    poquerDados,
    { jugadores: 6, rondas: 2, comodin: true },
    IAS.poquerDados,
    6,
  ),
  entrada('Dudo a 2', dudo, { jugadores: 2 }, IAS.dudo, 2),
  entrada('Dudo a 6 con calzar', dudo, { jugadores: 6, calzar: true }, IAS.dudo, 6),
  entrada('Farkle a 2', farkle, { jugadores: 2, meta: 5000 }, IAS.farkle, 2),
  entrada('Farkle a 6 con robar', farkle, { jugadores: 6, meta: 5000, robar: true }, IAS.farkle, 6),
  // La ventaja de la difícil es pequeña: su prueba de fuerza, con 1.000 partidas, está en
  // cerdo-basica.test.ts.
  entrada('Cerdo a 2', cerdo, { jugadores: 2, meta: 50 }, IAS.cerdo, 2, false),
  entrada(
    'Cerdo a 6 con dos dados',
    cerdo,
    { jugadores: 6, meta: 50, dados: 2 },
    IAS.cerdo,
    6,
    false,
  ),
];
