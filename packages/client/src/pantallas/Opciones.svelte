<script lang="ts">
  import {
    fichasDomino,
    PUNTOS_DEFECTO_DOMINO,
    PUNTOS_DEFECTO_MATADOR,
    PUNTOS_MATADOR,
    PUNTOS_GARRAFINA,
    RONDAS_POQUER,
    METAS_FARKLE,
    METAS_CERDO,
    PUNTOS_PARTIDA_DOMINO,
    type PuntuacionDomino,
    fichasPorMano,
    JUGADORES_CUATRO_SEISES,
    NIVELES_IA,
    type NivelIA,
  } from '@juegos/engine';
  import type {
    ConfigBrisca,
    ConfigBurro,
    ConfigButifarra,
    ConfigTruc,
    ConfigJulepe,
    ConfigRemigio,
    ConfigTuteSubastado,
    ConfigCuatrola,
    ConfigMentiroso,
    ConfigOchoLoco,
    ConfigPicas,
    ConfigBlackjack,
    ConfigGinRummy,
    ConfigRummy500,
    ConfigHoldem,
    ConfigCulo,
    ConfigCanasta,
    ConfigWhist,
    ConfigSevens,
    ConfigCasino,
    ConfigDurak,
    ConfigEuchre,
    ConfigBigTwo,
    ConfigCribbage,
    ConfigBelote,
    ConfigSchnapsen,
    ConfigSkat,
    ConfigBridge,
    ConfigPesca,
    ConfigKingsCorner,
    ConfigBezique,
    ConfigDoppelkopf,
    ConfigTarot,
    ConfigSueca,
    ConfigPiquet,
    ConfigJass,
    ConfigKlaverjas,
    ConfigBarbu,
    ConfigFiveHundred,
    ConfigScopa,
    ConfigTressette,
    ConfigSchafkopf,
    ConfigTruco,
    ConfigPreference,
    ConfigCuarenta,
    ConfigPishti,
    ConfigEcarte,
    ConfigTysiacha,
    ConfigSheepshead,
    ConfigRentz,
    ConfigBourre,
    ConfigTresillo,
    ConfigConquian,
    ConfigTreintaYUno,
    ConfigTwentyNine,
    ConfigBriscolaChiamata,
    ConfigHandAndFoot,
    ConfigPolignac,
    ConfigPokerCinco,
    ConfigCasitaRobada,
    ConfigBurroBazas,
    ConfigManilla,
    ConfigTuteGanaPierde,
    ConfigCuarentaYTres,
    ConfigCuatroSeises,
    ConfigCirulla,
    ConfigRams,
    ConfigEscaleraCuarenta,
    ConfigBoston,
    ConfigCrapette,
    ConfigCuatroEnRaya,
    ConfigDomino,
    ConfigMatador,
    ConfigTrenMexicano,
    ConfigGarrafina,
    ConfigGenerala,
    ConfigPoquerDados,
    ConfigDudo,
    ConfigFarkle,
    ConfigCerdo,
    ConfigReversi,
    ConfigMolino,
    ConfigDamas,
    ConfigBackgammon,
    ConfigPlakoto,
    ConfigFevga,
    ConfigAjedrez,
    ConfigContinental,
    ConfigTamalou,
    ConfigEleusis,
    ConfigGiley,
    ConfigTomate,
    ConfigPokerChino,
    ConfigOmaha,
    ConfigOhHell,
    ConfigSpiteMalice,
    ConfigPiramide,
    ConfigGolf,
    ConfigTriPeaks,
    ConfigYukon,
    ConfigCanfield,
    ConfigCuarentaLadrones,
    ConfigScorpion,
    ConfigBelleLucie,
    ConfigChinchon,
    ConfigCorazones,
    ConfigCinquillo,
    ConfigEscoba,
    ConfigFreeCell,
    ConfigGuinote,
    ConfigKlondike,
    ConfigMus,
    ConfigPinacle,
    ConfigPocha,
    ConfigSpider,
    ConfigSieteYMedia,
    ConfigTute,
  } from '@juegos/engine';
  import { NOMBRE_MAXIMO } from '@juegos/server/protocolo';
  import { JUEGOS, type IdJuego } from '../sesion/juegos';
  import { guardarNombre, nombreGuardado } from '../sesion/red.svelte';
  import type { ConfigJuego } from '../sesion/partida';
  import { T } from '../textos';
  import BotonFavorito from '../menu/BotonFavorito.svelte';
  import ComoSeJuega from './ComoSeJuega.svelte';
  import { guardarAsistido, guardarNivel, leerAsistido, leerNivel } from './nivel';
  import Eleccion from './Eleccion.svelte';
  import Interruptor from './Interruptor.svelte';
  import DescargarApp from './DescargarApp.svelte';

  interface Props {
    juego: IdJuego;
    empezar: (config: ConfigJuego, nivel: NivelIA, asistido: boolean) => void;
    volver: () => void;
    /**
     * Opciones para crear una sala en red: el botón dice «Crear sala» y `asistido` es el permiso
     * del modo asistido para la sala.
     */
    red?: boolean;
    /**
     * Crea una sala con estas opciones (spec partidas-en-red, «Empezar en red desde las opciones
     * del juego»): solo en las opciones locales de los juegos en red.
     */
    empezarEnRed?: ((config: ConfigJuego, nivel: NivelIA, asistido: boolean) => void) | undefined;
    /** Juego en red abierto en la web, donde no se crean salas: se ofrece la app. */
    descargarApp?: boolean;
  }

  let { juego, empezar, volver, red = false, empezarEnRed, descargarApp = false }: Props = $props();

  type Editable<T> = { -readonly [K in keyof T]: T[K] };

  // Copias editables de las configuraciones por defecto.
  let klondike: Editable<ConfigKlondike> = $state({ ...JUEGOS.klondike.configPorDefecto });
  let brisca: Editable<ConfigBrisca> = $state({ ...JUEGOS.brisca.configPorDefecto });
  let tute: Editable<ConfigTute> = $state({ ...JUEGOS.tute.configPorDefecto });
  let escoba: Editable<ConfigEscoba> = $state({ ...JUEGOS.escoba.configPorDefecto });
  /**
   * Jugadores de la Escoba y el Pishti: 2, 3, 4 en parejas o 4 cada uno por su cuenta. Se elige en
   * un solo grupo y al empezar se pasa a `jugadores` y `parejas`.
   */
  type ModoJugadores = '2' | '3' | '4p' | '4i';
  let escobaModo: ModoJugadores = $state('2');
  let pishtiModo: ModoJugadores = $state('2');
  const segunModo = (modo: ModoJugadores) => ({
    jugadores: Number(modo[0]) as 2 | 3 | 4,
    parejas: modo === '4p',
  });
  let chinchon: Editable<ConfigChinchon> = $state({ ...JUEGOS.chinchon.configPorDefecto });
  let guinote: Editable<ConfigGuinote> = $state({ ...JUEGOS.guinote.configPorDefecto });
  /** Modalidad del Guiñote y jugadores del arrastrado, que no son los del clásico (2 o 4). */
  let guinoteModalidad: 'clasico' | 'arrastrado' = $state('clasico');
  let guinoteArrastradoJugadores: 3 | 4 | 5 = $state(3);
  let sieteYMedia: Editable<ConfigSieteYMedia> = $state({ ...JUEGOS.sieteYMedia.configPorDefecto });
  let freecell: Editable<ConfigFreeCell> = $state({ ...JUEGOS.freecell.configPorDefecto });
  let cinquillo: Editable<ConfigCinquillo> = $state({ ...JUEGOS.cinquillo.configPorDefecto });
  let pocha: Editable<ConfigPocha> = $state({ ...JUEGOS.pocha.configPorDefecto });
  let musConfig: Editable<ConfigMus> = $state({ ...JUEGOS.mus.configPorDefecto });
  let musJugadores: 2 | 3 | 4 = $state(4);
  let spider: Editable<ConfigSpider> = $state({ ...JUEGOS.spider.configPorDefecto });
  let piramideConfig: Editable<ConfigPiramide> = $state({ ...JUEGOS.piramide.configPorDefecto });
  let golfConfig: Editable<ConfigGolf> = $state({ ...JUEGOS.golf.configPorDefecto });
  const tripeaksConfig: ConfigTriPeaks = JUEGOS.tripeaks.configPorDefecto;
  let yukonConfig: Editable<ConfigYukon> = $state({ ...JUEGOS.yukon.configPorDefecto });
  let canfieldConfig: Editable<ConfigCanfield> = $state({ ...JUEGOS.canfield.configPorDefecto });
  let scorpionConfig: Editable<ConfigScorpion> = $state({ ...JUEGOS.scorpion.configPorDefecto });
  let belleLucieConfig: Editable<ConfigBelleLucie> = $state({ ...JUEGOS.belleLucie.configPorDefecto });
  let cuarentaLadronesConfig: Editable<ConfigCuarentaLadrones> = $state({
    ...JUEGOS.cuarentaLadrones.configPorDefecto,
  });
  let corazones: Editable<ConfigCorazones> = $state({ jugadores: 4, ...JUEGOS.corazones.configPorDefecto });
  let burro: Editable<ConfigBurro> = $state({ ...JUEGOS.burro.configPorDefecto });
  let pinacle: Editable<ConfigPinacle> = $state({ ...JUEGOS.pinacle.configPorDefecto });
  let butifarra: Editable<ConfigButifarra> = $state({ ...JUEGOS.butifarra.configPorDefecto });
  let trucConfig: Editable<ConfigTruc> = $state({ ...JUEGOS.truc.configPorDefecto });
  let julepeConfig: Editable<ConfigJulepe> = $state({ ...JUEGOS.julepe.configPorDefecto });
  let remigioConfig: Editable<ConfigRemigio> = $state({ ...JUEGOS.remigio.configPorDefecto });
  let cuatrolaConfig: Editable<ConfigCuatrola> = $state({ ...JUEGOS.cuatrola.configPorDefecto });
  let mentirosoConfig: Editable<ConfigMentiroso> = $state({ ...JUEGOS.mentiroso.configPorDefecto });
  let ochoLocoConfig: Editable<ConfigOchoLoco> = $state({ ...JUEGOS.ochoLoco.configPorDefecto });
  const picasConfig: ConfigPicas = JUEGOS.picas.configPorDefecto;
  let blackjackConfig: Editable<ConfigBlackjack> = $state({ ...JUEGOS.blackjack.configPorDefecto });
  const ginRummyConfig: ConfigGinRummy = JUEGOS.ginRummy.configPorDefecto;
  let rummy500Config: Editable<ConfigRummy500> = $state({ ...JUEGOS.rummy500.configPorDefecto });
  let holdemConfig: Editable<ConfigHoldem> = $state({ ...JUEGOS.holdem.configPorDefecto });
  let culoConfig: Editable<ConfigCulo> = $state({ ...JUEGOS.culo.configPorDefecto });
  let canastaConfig: Editable<ConfigCanasta> = $state({ ...JUEGOS.canasta.configPorDefecto });
  let whistConfig: Editable<ConfigWhist> = $state({ ...JUEGOS.whist.configPorDefecto });
  let sevensConfig: Editable<ConfigSevens> = $state({ ...JUEGOS.sevens.configPorDefecto });
  let casinoConfig: Editable<ConfigCasino> = $state({ ...JUEGOS.casino.configPorDefecto });
  let durakConfig: Editable<ConfigDurak> = $state({ ...JUEGOS.durak.configPorDefecto });
  let euchreConfig: Editable<ConfigEuchre> = $state({ ...JUEGOS.euchre.configPorDefecto });
  let bigTwoConfig: Editable<ConfigBigTwo> = $state({ ...JUEGOS.bigTwo.configPorDefecto });
  let cribbageConfig: Editable<ConfigCribbage> = $state({ ...JUEGOS.cribbage.configPorDefecto });
  let beloteConfig: Editable<ConfigBelote> = $state({ ...JUEGOS.belote.configPorDefecto });
  let schnapsenConfig: Editable<ConfigSchnapsen> = $state({ ...JUEGOS.schnapsen.configPorDefecto });
  let sixtySixConfig: Editable<ConfigSchnapsen> = $state({ ...JUEGOS.sixtySix.configPorDefecto });
  let skatConfig: Editable<ConfigSkat> = $state({ ...JUEGOS.skat.configPorDefecto });
  let bridgeConfig: Editable<ConfigBridge> = $state({ ...JUEGOS.bridge.configPorDefecto });
  let pescaConfig: Editable<ConfigPesca> = $state({ ...JUEGOS.pesca.configPorDefecto });
  let kingsConfig: Editable<ConfigKingsCorner> = $state({ ...JUEGOS.kingsCorner.configPorDefecto });
  let beziqueConfig: Editable<ConfigBezique> = $state({ ...JUEGOS.bezique.configPorDefecto });
  let doppelkopfConfig: Editable<ConfigDoppelkopf> = $state({ ...JUEGOS.doppelkopf.configPorDefecto });
  let tarotConfig: Editable<ConfigTarot> = $state({ ...JUEGOS.tarot.configPorDefecto });
  let suecaConfig: Editable<ConfigSueca> = $state({ ...JUEGOS.sueca.configPorDefecto });
  let piquetConfig: Editable<ConfigPiquet> = $state({ ...JUEGOS.piquet.configPorDefecto });
  let jassConfig: Editable<ConfigJass> = $state({ ...JUEGOS.jass.configPorDefecto });
  let barbuConfig: Editable<ConfigBarbu> = $state({ ...JUEGOS.barbu.configPorDefecto });
  let scopaConfig: Editable<ConfigScopa> = $state({ ...JUEGOS.scopa.configPorDefecto });
  let tressetteConfig: Editable<ConfigTressette> = $state({ ...JUEGOS.tressette.configPorDefecto });
  let schafkopfConfig: Editable<ConfigSchafkopf> = $state({ ...JUEGOS.schafkopf.configPorDefecto });
  let trucoConfig: Editable<ConfigTruco> = $state({ ...JUEGOS.truco.configPorDefecto });
  let cuarentaConfig: Editable<ConfigCuarenta> = $state({ ...JUEGOS.cuarenta.configPorDefecto });
  let pishtiConfig: Editable<ConfigPishti> = $state({ ...JUEGOS.pishti.configPorDefecto });
  let casitaConfig: Editable<ConfigCasitaRobada> = $state({ ...JUEGOS.casitaRobada.configPorDefecto });
  let burroBazasConfig: Editable<ConfigBurroBazas> = $state({ ...JUEGOS.burroBazas.configPorDefecto });
  let manillaConfig: Editable<ConfigManilla> = $state({ ...JUEGOS.manilla.configPorDefecto });
  let tuteGanaPierdeConfig: Editable<ConfigTuteGanaPierde> = $state({
    ...JUEGOS.tuteGanaPierde.configPorDefecto,
  });
  let cuarentaYTresConfig: Editable<ConfigCuarentaYTres> = $state({
    ...JUEGOS.cuarentaYTres.configPorDefecto,
  });
  let cuatroSeisesConfig: Editable<ConfigCuatroSeises> = $state({
    ...JUEGOS.cuatroSeises.configPorDefecto,
  });
  let cirullaConfig: Editable<ConfigCirulla> = $state({ ...JUEGOS.cirulla.configPorDefecto });
  let ramsConfig: Editable<ConfigRams> = $state({ ...JUEGOS.rams.configPorDefecto });
  let crapetteConfig: Editable<ConfigCrapette> = $state({ ...JUEGOS.crapette.configPorDefecto });
  let cuatroConfig: Editable<ConfigCuatroEnRaya> = $state({ ...JUEGOS.cuatroEnRaya.configPorDefecto });
  let dominoConfig: Editable<ConfigDomino> = $state({
    ...JUEGOS.domino.configPorDefecto,
    fichas: 6,
    robo: 'hastaPoder',
    capicua: false,
    puntuacion: 'clasica',
  });
  /**
   * Al cambiar de puntuación, los puntos de la partida y el robo vuelven a los suyos: Bergen
   * roba una y las demás roban hasta poder (change puntuacion-domino).
   */
  let dominoPuntuacionPrevia: PuntuacionDomino = 'clasica';
  $effect(() => {
    const puntuacion = dominoConfig.puntuacion ?? 'clasica';
    if (puntuacion === dominoPuntuacionPrevia) return;
    dominoPuntuacionPrevia = puntuacion;
    dominoConfig.puntosPartida = PUNTOS_DEFECTO_DOMINO[puntuacion];
    dominoConfig.robo = puntuacion === 'bergen' ? 'una' : 'hastaPoder';
    // El Gana-pierde es con doble 6, de 3 o 4 cada uno por su cuenta (change gana-pierde-domino).
    if (puntuacion === 'ganaPierde') {
      dominoConfig.fichas = 6;
      if (dominoModo !== '3' && dominoModo !== '4i') dominoModo = '4i';
    }
  });
  const dominoClasica = $derived((dominoConfig.puntuacion ?? 'clasica') === 'clasica');
  const dominoGanaPierde = $derived(dominoConfig.puntuacion === 'ganaPierde');
  let matadorConfig: Editable<ConfigMatador> = $state({ ...JUEGOS.matador.configPorDefecto, fichas: 6 });
  /**
   * Al cambiar de fichas, los puntos vuelven a los suyos (100 con doble 6, 200 con doble 9) y, con
   * doble 6, no se puede jugar de 5 o 6 (change juego-matador).
   */
  let matadorFichasPrevias = 6;
  $effect(() => {
    const fichas = matadorConfig.fichas ?? 6;
    if (fichas === matadorFichasPrevias) return;
    matadorFichasPrevias = fichas;
    matadorConfig.puntosPartida = PUNTOS_DEFECTO_MATADOR[fichas];
    if (fichas === 6 && matadorConfig.jugadores > 4) matadorConfig.jugadores = 2;
  });
  let trenConfig: Editable<ConfigTrenMexicano> = $state({ ...JUEGOS.trenMexicano.configPorDefecto, manos: 13 });
  let garrafinaConfig: Editable<ConfigGarrafina> = $state({ ...JUEGOS.garrafina.configPorDefecto, trueque: false });
  /** El trueque es solo con 3 jugadores (change juego-garrafina). */
  $effect(() => {
    if (garrafinaConfig.jugadores !== 3) garrafinaConfig.trueque = false;
  });
  let generalaConfig: Editable<ConfigGenerala> = $state({
    ...JUEGOS.generala.configPorDefecto,
    reglas: 'generala',
  });
  let poquerConfig: Editable<ConfigPoquerDados> = $state({ ...JUEGOS.poquerDados.configPorDefecto, comodin: false });
  let dudoConfig: Editable<ConfigDudo> = $state({ ...JUEGOS.dudo.configPorDefecto, calzar: false });
  let farkleConfig: Editable<ConfigFarkle> = $state({ ...JUEGOS.farkle.configPorDefecto, robar: false });
  let cerdoConfig: Editable<ConfigCerdo> = $state({ ...JUEGOS.cerdo.configPorDefecto, dados: 1 });
  let reversiConfig: Editable<ConfigReversi> = $state({ ...JUEGOS.reversi.configPorDefecto });
  let molinoConfig: Editable<ConfigMolino> = $state({ ...JUEGOS.molino.configPorDefecto });
  let damasConfig: Editable<ConfigDamas> = $state({ ...JUEGOS.damas.configPorDefecto });
  let backgammonConfig: Editable<ConfigBackgammon> = $state({ salida: 'clasica', ...JUEGOS.backgammon.configPorDefecto });
  let plakotoConfig: Editable<ConfigPlakoto> = $state({ ...JUEGOS.plakoto.configPorDefecto });
  let fevgaConfig: Editable<ConfigFevga> = $state({ ...JUEGOS.fevga.configPorDefecto });
  let ajedrezConfig: Editable<ConfigAjedrez> = $state({ variante: 'clasico', ...JUEGOS.ajedrez.configPorDefecto });
  let continentalConfig: Editable<ConfigContinental> = $state({ ...JUEGOS.continental.configPorDefecto });
  let tamalouConfig: Editable<ConfigTamalou> = $state({ ...JUEGOS.tamalou.configPorDefecto });
  let eleusisConfig: Editable<ConfigEleusis> = $state({ ...JUEGOS.eleusis.configPorDefecto });
  let gileyConfig: Editable<ConfigGiley> = $state({ ...JUEGOS.giley.configPorDefecto });
  let tomateConfig: Editable<ConfigTomate> = $state({ ...JUEGOS.tomate.configPorDefecto });
  let pokerChinoConfig: Editable<ConfigPokerChino> = $state({ ...JUEGOS.pokerChino.configPorDefecto });
  let omahaConfig: Editable<ConfigOmaha> = $state({ ...JUEGOS.omaha.configPorDefecto });
  /** Jugadores del Dominó: «4p» en parejas, «4i» cada uno por su cuenta; «5» y «6», con doble 9. */
  let dominoModo: '2' | '3' | '4p' | '4i' | '5' | '6' = $state('4p');
  /**
   * Con doble 6 no se puede jugar de 5 o 6: se vuelve a 4 en parejas (change opciones-domino), o
   * a 4 cada uno por su cuenta en el Gana-pierde.
   */
  $effect(() => {
    if ((dominoConfig.fichas ?? 6) === 6 && (dominoModo === '5' || dominoModo === '6')) {
      dominoModo = dominoConfig.puntuacion === 'ganaPierde' ? '4i' : '4p';
    }
  });
  const dominoJugadores = $derived(
    (dominoModo === '4p' || dominoModo === '4i' ? 4 : Number(dominoModo)) as ConfigDomino['jugadores'],
  );
  /** El modo de robo solo importa si queda pozo tras el reparto. */
  const dominoHayPozo = $derived(
    fichasPorMano({
      jugadores: dominoJugadores,
      fichas: dominoConfig.fichas ?? 6,
      puntuacion: dominoConfig.puntuacion ?? 'clasica',
    }) *
      dominoJugadores <
      fichasDomino(dominoConfig.fichas ?? 6).length,
  );
  let bostonConfig: Editable<ConfigBoston> = $state({ ...JUEGOS.boston.configPorDefecto });
  let escaleraCuarentaConfig: Editable<ConfigEscaleraCuarenta> = $state({
    ...JUEGOS.escaleraCuarenta.configPorDefecto,
  });
  let ecarteConfig: Editable<ConfigEcarte> = $state({ ...JUEGOS.ecarte.configPorDefecto });
  let tysiachaConfig: Editable<ConfigTysiacha> = $state({ ...JUEGOS.tysiacha.configPorDefecto });
  let sheepsheadConfig: Editable<ConfigSheepshead> = $state({ ...JUEGOS.sheepshead.configPorDefecto });
  let rentzConfig: Editable<ConfigRentz> = $state({ ...JUEGOS.rentz.configPorDefecto });
  let polignacConfig: Editable<ConfigPolignac> = $state({ ...JUEGOS.polignac.configPorDefecto });
  let pokerCincoConfig: Editable<ConfigPokerCinco> = $state({ ...JUEGOS.pokerCinco.configPorDefecto });
  let bourreConfig: Editable<ConfigBourre> = $state({ ...JUEGOS.bourre.configPorDefecto });
  let tresilloConfig: Editable<ConfigTresillo> = $state({ ...JUEGOS.tresillo.configPorDefecto });
  let conquianConfig: Editable<ConfigConquian> = $state({ ...JUEGOS.conquian.configPorDefecto });
  let treintaConfig: Editable<ConfigTreintaYUno> = $state({ ...JUEGOS.treintaYUno.configPorDefecto });
  let twentyNineConfig: Editable<ConfigTwentyNine> = $state({ ...JUEGOS.twentyNine.configPorDefecto });
  let briscolaChiamataConfig: Editable<ConfigBriscolaChiamata> = $state({
    ...JUEGOS.briscolaChiamata.configPorDefecto,
  });
  let handAndFootConfig: Editable<ConfigHandAndFoot> = $state({
    ...JUEGOS.handAndFoot.configPorDefecto,
  });
  let preferenceConfig: Editable<ConfigPreference> = $state({
    ...JUEGOS.preference.configPorDefecto,
  });
  let fiveHundredConfig: Editable<ConfigFiveHundred> = $state({
    ...JUEGOS.fiveHundred.configPorDefecto,
  });
  let klaverjasConfig: Editable<ConfigKlaverjas> = $state({
    ...JUEGOS.klaverjas.configPorDefecto,
  });
  let ohHellConfig: Editable<ConfigOhHell> = $state({ ...JUEGOS.ohHell.configPorDefecto });
  let spiteMaliceConfig: Editable<ConfigSpiteMalice> = $state({
    ...JUEGOS.spiteMalice.configPorDefecto,
  });
  let subastado: Editable<ConfigTuteSubastado> = $state({
    ...JUEGOS.tuteSubastado.configPorDefecto,
  });
  let freecellModo: 'azar' | 'numero' = $state('azar');
  let freecellNumero = $state(1);

  /** Nivel de la IA, recordado por juego; los solitarios no tienen. */
  const conIA = $derived(JUEGOS[juego].ia !== null);
  // Basta con el valor inicial: las opciones se montan de nuevo al elegir otro juego.
  // svelte-ignore state_referenced_locally
  let nivel: NivelIA = $state(leerNivel(juego));
  /** Modo asistido, recordado por juego: solo contra la IA en local, no en red. */
  // svelte-ignore state_referenced_locally
  let asistido = $state(leerAsistido(juego));
  /** Permiso del modo asistido para la sala en red: desactivado por defecto. */
  let permitirAsistido = $state(false);
  let nombreRed = $state(nombreGuardado());
  let avisoNombre = $state(false);
  /** Se envía para crear la sala (botón «Empezar en red»), no para jugar en local. */
  let enRed = false;

  const VUELTAS: readonly (number | null)[] = [null, 3, 1, 0];

  let verAyuda = $state(false);

  /**
   * El habanero solo es con 2 jugadores; con 3, el cambio del pinte es sí (`libre`) o no, y
   * `trasGanarBaza` no tiene sentido.
   */
  /** El Mus de 4 (en parejas) no lleva `jugadores`: así siguen las partidas y salas de antes. */
  function musEnviado(): Editable<ConfigMus> {
    return musJugadores === 4 ? musConfig : { ...musConfig, jugadores: musJugadores };
  }

  function guinoteEnviado(): Editable<ConfigGuinote> {
    if (guinoteModalidad === 'clasico') return { ...guinote, modalidad: 'clasico' };
    return { ...guinote, modalidad: 'arrastrado', jugadores: guinoteArrastradoJugadores };
  }

  function tuteEnviado(): Editable<ConfigTute> {
    if (tute.jugadores === 2) return tute;
    const cambioSiete = tute.jugadores === 3 && tute.cambioSiete !== 'no' ? 'libre' : tute.cambioSiete;
    return { ...tute, modalidad: 'clasico', cambioSiete };
  }

  function enviar(ev: SubmitEvent) {
    ev.preventDefault();
    const partida = freecellModo === 'numero' ? freecellNumero : null;
    const configs = {
      klondike,
      brisca,
      tute: tuteEnviado(),
      escoba: { ...escoba, ...segunModo(escobaModo) },
      chinchon,
      guinote: guinoteEnviado(),
      sieteYMedia,
      freecell: { ...freecell, partida },
      cinquillo,
      pocha,
      mus: musEnviado(),
      spider,
      piramide: piramideConfig,
      golf: golfConfig,
      tripeaks: tripeaksConfig,
      yukon: yukonConfig,
      canfield: canfieldConfig,
      cuarentaLadrones: cuarentaLadronesConfig,
      scorpion: scorpionConfig,
      belleLucie: belleLucieConfig,
      corazones,
      burro,
      pinacle,
      butifarra,
      truc: trucConfig,
      julepe: julepeConfig,
      remigio: remigioConfig,
      tuteSubastado: subastado,
      cuatrola: cuatrolaConfig,
      mentiroso: mentirosoConfig,
      ochoLoco: ochoLocoConfig,
      picas: picasConfig,
      blackjack: blackjackConfig,
      ginRummy: ginRummyConfig,
      rummy500: rummy500Config,
      holdem: holdemConfig,
      culo: culoConfig,
      canasta: canastaConfig,
      whist: whistConfig,
      sevens: sevensConfig,
      durak: durakConfig,
      euchre: euchreConfig,
      bigTwo: bigTwoConfig,
      cribbage: cribbageConfig,
      belote: beloteConfig,
      schnapsen: schnapsenConfig,
      sixtySix: sixtySixConfig,
      skat: skatConfig,
      bridge: bridgeConfig,
      pesca: pescaConfig,
      kingsCorner: kingsConfig,
      bezique: beziqueConfig,
      doppelkopf: doppelkopfConfig,
      tarot: tarotConfig,
      sueca: suecaConfig,
      piquet: piquetConfig,
      jass: jassConfig,
      klaverjas: klaverjasConfig,
      barbu: barbuConfig,
      fiveHundred: fiveHundredConfig,
      scopa: scopaConfig,
      tressette: tressetteConfig,
      schafkopf: schafkopfConfig,
      truco: trucoConfig,
      preference: preferenceConfig,
      cuarenta: cuarentaConfig,
      pishti: { ...pishtiConfig, ...segunModo(pishtiModo) },
      casitaRobada: casitaConfig,
      burroBazas: burroBazasConfig,
      manilla: manillaConfig,
      // Con las reglas de Núñez se juega siempre de 3.
      tuteGanaPierde: {
        ...tuteGanaPierdeConfig,
        jugadores: tuteGanaPierdeConfig.reglas === 'cabron' ? (tuteGanaPierdeConfig.jugadores ?? 3) : 3,
      },
      cuarentaYTres: cuarentaYTresConfig,
      cuatroSeises: cuatroSeisesConfig,
      cirulla: cirullaConfig,
      rams: ramsConfig,
      escaleraCuarenta: escaleraCuarentaConfig,
      boston: bostonConfig,
      crapette: crapetteConfig,
      cuatroEnRaya: cuatroConfig,
      generala: generalaConfig,
      poquerDados: poquerConfig,
      dudo: dudoConfig,
      farkle: farkleConfig,
      cerdo: cerdoConfig,
      reversi: reversiConfig,
      molino: molinoConfig,
      damas: damasConfig,
      backgammon: backgammonConfig,
      plakoto: plakotoConfig,
      fevga: fevgaConfig,
      ajedrez: ajedrezConfig,
      continental: continentalConfig,
      tamalou: tamalouConfig,
      eleusis: eleusisConfig,
      giley: gileyConfig,
      tomate: tomateConfig,
      pokerChino: pokerChinoConfig,
      omaha: omahaConfig,
      domino: {
        ...dominoConfig,
        jugadores: dominoJugadores,
        parejas: dominoModo === '4p',
        // La capicúa es solo de la puntuación clásica.
        capicua: dominoClasica && (dominoConfig.capicua ?? false),
      },
      matador: matadorConfig,
      trenMexicano: trenConfig,
      garrafina: garrafinaConfig,
      ecarte: ecarteConfig,
      tysiacha: tysiachaConfig,
      sheepshead: sheepsheadConfig,
      rentz: rentzConfig,
      polignac: polignacConfig,
      pokerCinco: pokerCincoConfig,
      bourre: bourreConfig,
      tresillo: tresilloConfig,
      conquian: conquianConfig,
      treintaYUno: treintaConfig,
      twentyNine: twentyNineConfig,
      briscolaChiamata: briscolaChiamataConfig,
      handAndFoot: handAndFootConfig,
      ohHell: ohHellConfig,
      spiteMalice: spiteMaliceConfig,
      // Las parejas, solo con 4 jugadores.
      casino: { ...casinoConfig, parejas: casinoConfig.jugadores === 4 && casinoConfig.parejas },
    };
    if (enRed && empezarEnRed) {
      enRed = false;
      const nombre = nombreRed.trim();
      if (nombre.length < 1 || nombre.length > NOMBRE_MAXIMO) {
        avisoNombre = true;
        return;
      }
      avisoNombre = false;
      guardarNombre(nombre);
      guardarNivel(juego, nivel);
      empezarEnRed({ ...configs[juego] }, nivel, permitirAsistido);
      return;
    }
    if (conIA) guardarNivel(juego, nivel);
    if (conIA && !red) guardarAsistido(juego, asistido);
    if (red) empezar({ ...configs[juego] }, nivel, conIA && permitirAsistido);
    else empezar({ ...configs[juego] }, nivel, conIA && asistido);
  }
</script>

<main class="opciones">
  <div class="titulo">
    <h1>{T.opciones.titulo(JUEGOS[juego].nombre)}</h1>
    <button type="button" class="ayuda" onclick={() => (verAyuda = true)} data-testid="ver-ayuda">
      📖 {T.ayuda.boton}
    </button>
    <BotonFavorito {juego} />
  </div>
  {#if verAyuda}
    <ComoSeJuega {juego} cerrar={() => (verAyuda = false)} />
  {/if}

  <form onsubmit={enviar}>
    {#if conIA}
      <Eleccion titulo={T.opciones.nivelIA} testid="nivel-ia">
        {#each NIVELES_IA as n (n)}
          <label>
            <input type="radio" bind:group={nivel} value={n} />
            <span><b>{T.opciones.nivel[n]}</b> · {T.opciones.nivelDesc[n]}</span>
          </label>
        {/each}
      </Eleccion>
      {#if !red}
        <Interruptor titulo={T.asistente.opcion} descripcion={T.asistente.opcionDesc}>
          <input type="checkbox" role="switch" bind:checked={asistido} data-testid="modo-asistido" />
        </Interruptor>
      {/if}
      {#if red || empezarEnRed}
        <Interruptor titulo={T.red.permitirAsistido} descripcion={T.red.permitirAsistidoDesc}>
          <input type="checkbox" role="switch" bind:checked={permitirAsistido} data-testid="permitir-asistido" />
        </Interruptor>
      {/if}
    {/if}
    {#if juego === 'klondike'}
      <Eleccion titulo={T.opciones.robo}>
        <label><input type="radio" bind:group={klondike.robo} value={1} /> {T.opciones.robo1}</label>
        <label><input type="radio" bind:group={klondike.robo} value={3} /> {T.opciones.robo3}</label>
      </Eleccion>
      <Eleccion titulo={T.opciones.vueltas}>
        {#each VUELTAS as v (v)}
          <label>
            <input type="radio" bind:group={klondike.reciclajes} value={v} />
            {v === null ? T.opciones.ilimitadas : T.opciones.vueltasN(v)}
          </label>
        {/each}
      </Eleccion>
    {:else if juego === 'canfield'}
      <Eleccion titulo={T.opciones.robo}>
        <label><input type="radio" bind:group={canfieldConfig.robo} value={3} /> {T.opciones.robo3}</label>
        <label><input type="radio" bind:group={canfieldConfig.robo} value={1} /> {T.opciones.robo1}</label>
      </Eleccion>
    {:else if juego === 'yukon'}
      <Eleccion titulo={T.opciones.construccion}>
        <label><input type="radio" bind:group={yukonConfig.construccion} value="colores" /> {T.opciones.construccionColores}</label>
        <label><input type="radio" bind:group={yukonConfig.construccion} value="palo" /> {T.opciones.construccionPalo}</label>
      </Eleccion>
    {:else if juego === 'chinchon'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as n (n)}
          <label><input type="radio" bind:group={chinchon.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.baraja}>
        <label><input type="radio" bind:group={chinchon.baraja} value="espanola40" /> {T.opciones.baraja40}</label>
        <label><input type="radio" bind:group={chinchon.baraja} value="espanola48" /> {T.opciones.baraja48}</label>
      </Eleccion>
      <Interruptor titulo={T.opciones.comodines} descripcion={T.opciones.comodinesDesc}>
        <input type="checkbox" role="switch" bind:checked={chinchon.comodines} />
      </Interruptor>
      <Eleccion titulo={T.opciones.limite}>
        {#each [100, 50] as l (l)}
          <label><input type="radio" bind:group={chinchon.limite} value={l} /> {T.opciones.limiteN(l)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.cierreMaximo}>
        {#each [3, 5, 0] as m (m)}
          <label><input type="radio" bind:group={chinchon.cierreMaximo} value={m} /> {T.opciones.cierreN(m)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.colocarSueltas} descripcion={T.opciones.colocarSueltasDesc}>
        <input type="checkbox" role="switch" bind:checked={chinchon.colocarSueltas} data-testid="opcion-colocar" />
      </Interruptor>
      <Interruptor titulo={T.opciones.reenganche} descripcion={T.opciones.reengancheDesc}>
        <input type="checkbox" role="switch" bind:checked={chinchon.reenganche} data-testid="opcion-reenganche" />
      </Interruptor>
    {:else if juego === 'escoba'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={escobaModo} value="2" /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={escobaModo} value="3" data-testid="escoba-tres" />
          {T.opciones.tresJugadores}</label
        >
        <label><input type="radio" bind:group={escobaModo} value="4p" /> {T.opciones.cuatroJugadores}</label>
        <label
          ><input type="radio" bind:group={escobaModo} value="4i" data-testid="escoba-cuatro-sin-parejas" />
          {T.opciones.cuatroSinParejas}</label
        >
      </Eleccion>
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each [15, 21, 31] as p (p)}
          <label><input type="radio" bind:group={escoba.puntosPartida} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.capturaObligatoria} descripcion={T.opciones.capturaObligatoriaDesc}>
        <input type="checkbox" role="switch" bind:checked={escoba.capturaObligatoria} />
      </Interruptor>
      <Interruptor titulo={T.opciones.escobaInicial} descripcion={T.opciones.escobaInicialDesc}>
        <input type="checkbox" role="switch" bind:checked={escoba.escobaInicial} />
      </Interruptor>
      <Interruptor titulo={T.opciones.premiosEscoba} descripcion={T.opciones.premiosEscobaDesc}>
        <input type="checkbox" role="switch" bind:checked={escoba.premios} data-testid="opcion-premios" />
      </Interruptor>
    {:else if juego === 'scopa'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={scopaConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={scopaConfig.jugadores} value={3} data-testid="scopa-tres" />
          {T.opciones.tresJugadores}</label
        >
        <label
          ><input type="radio" bind:group={scopaConfig.jugadores} value={4} data-testid="scopa-cuatro" />
          {T.opciones.scopone}</label
        >
      </Eleccion>
    {:else if juego === 'cirulla'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label
          ><input type="radio" bind:group={cirullaConfig.jugadores} value={2} data-testid="cirulla-dos" />
          {T.opciones.dosJugadores}</label
        >
        <label
          ><input type="radio" bind:group={cirullaConfig.jugadores} value={3} data-testid="cirulla-tres" />
          {T.opciones.tresJugadores}</label
        >
        <label
          ><input type="radio" bind:group={cirullaConfig.jugadores} value={4} data-testid="cirulla-cuatro" />
          {T.opciones.cuatroParejas}</label
        >
      </Eleccion>
    {:else if juego === 'cuarenta'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={cuarentaConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={cuarentaConfig.jugadores} value={4} data-testid="cuarenta-cuatro" />
          {T.opciones.cuatroJugadores}</label
        >
      </Eleccion>
    {:else if juego === 'casitaRobada'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as const as n (n)}
          <label
            ><input type="radio" bind:group={casitaConfig.jugadores} value={n} data-testid="casita-jugadores-{n}" />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'burroBazas'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label
            ><input
              type="radio"
              bind:group={burroBazasConfig.jugadores}
              value={n}
              data-testid="burro-bazas-jugadores-{n}"
            />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.limiteBurroBazas}>
        {#each [3, 5] as const as l (l)}
          <label
            ><input
              type="radio"
              bind:group={burroBazasConfig.limite}
              value={l}
              data-testid="burro-bazas-limite-{l}"
            />
            {T.opciones.limiteBurroBazasN(l)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'pishti'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={pishtiModo} value="2" /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={pishtiModo} value="3" data-testid="pishti-tres" />
          {T.opciones.tresJugadores}</label
        >
        <label
          ><input type="radio" bind:group={pishtiModo} value="4p" data-testid="pishti-cuatro" />
          {T.opciones.cuatroJugadores}</label
        >
        <label
          ><input type="radio" bind:group={pishtiModo} value="4i" data-testid="pishti-cuatro-sin-parejas" />
          {T.opciones.cuatroSinParejas}</label
        >
      </Eleccion>
    {:else if juego === 'rams'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [4, 3, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={ramsConfig.jugadores} value={j} data-testid="rams-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'boston'}
      <Eleccion titulo={T.opciones.manosPartida}>
        {#each [8, 4, 12] as const as m (m)}
          <label
            ><input type="radio" bind:group={bostonConfig.manos} value={m} data-testid="boston-manos-{m}" />
            {T.opciones.manosPartidaN(m)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'cuatroEnRaya'}
      <Eleccion titulo={T.opciones.rondasGanar} testid="cuatro-rondas">
        {#each [1, 3, 5] as const as r (r)}
          <label
            ><input type="radio" bind:group={cuatroConfig.rondasParaGanar} value={r} data-testid="cuatro-rondas-{r}" />
            {T.opciones.rondasGanarN(r)}</label
          >
        {/each}
      </Eleccion>
      <!-- En red no hay «yo» ni «la IA»: se elige el asiento. -->
      <Eleccion titulo={T.opciones.empieza} testid="cuatro-empieza">
        {#each [0, 1, 'azar'] as const as e (e)}
          <label
            ><input type="radio" bind:group={cuatroConfig.empieza} value={e} data-testid="cuatro-empieza-{e}" />
            {e === 'azar'
              ? T.opciones.empiezaAzar
              : red || empezarEnRed
                ? T.opciones.empiezaAsiento(e + 1)
                : e === 0
                  ? T.opciones.empiezaYo
                  : T.opciones.empiezaIA}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'omaha'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={omahaConfig.jugadores} value={j} data-testid="omaha-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.apuestasOmaha}>
        <label
          ><input type="radio" bind:group={omahaConfig.limite} value="bote" data-testid="omaha-limite-bote" />
          {T.opciones.limiteBote}</label
        >
        <label
          ><input type="radio" bind:group={omahaConfig.limite} value="sin" data-testid="omaha-limite-sin" />
          {T.opciones.sinLimite}</label
        >
      </Eleccion>
    {:else if juego === 'pokerChino'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as const as j (j)}
          <label
            ><input type="radio" bind:group={pokerChinoConfig.jugadores} value={j} data-testid="poker-chino-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosJulepe}>
        {#each [8, 4, 12] as const as m (m)}
          <label><input type="radio" bind:group={pokerChinoConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.naturalesPokerChino} descripcion={T.opciones.naturalesPokerChinoDesc}>
        <input type="checkbox" role="switch" bind:checked={pokerChinoConfig.naturales} data-testid="poker-chino-naturales" />
      </Interruptor>
    {:else if juego === 'tomate'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={tomateConfig.jugadores} value={j} data-testid="tomate-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosJulepe}>
        {#each [12, 6, 20] as const as m (m)}
          <label><input type="radio" bind:group={tomateConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.bacetaTomate}>
        <label
          ><input type="radio" bind:group={tomateConfig.baceta} value="mesa" data-testid="tomate-baceta-mesa" />
          {T.opciones.bacetaMesa}</label
        >
        <label
          ><input type="radio" bind:group={tomateConfig.baceta} value="propia" data-testid="tomate-baceta-propia" />
          {T.opciones.bacetaPropia}</label
        >
      </Eleccion>
    {:else if juego === 'giley'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5] as const as j (j)}
          <label
            ><input type="radio" bind:group={gileyConfig.jugadores} value={j} data-testid="giley-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'eleusis'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={eleusisConfig.jugadores} value={j} data-testid="eleusis-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.reglas} testid="eleusis-reglas">
        <label
          ><input type="radio" bind:group={eleusisConfig.reglas} value="sencillas" data-testid="eleusis-reglas-sencillas" />
          {T.opciones.reglasSencillas}</label
        >
        <label
          ><input type="radio" bind:group={eleusisConfig.reglas} value="todas" data-testid="eleusis-reglas-todas" />
          {T.opciones.reglasTodas}</label
        >
      </Eleccion>
    {:else if juego === 'tamalou'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={tamalouConfig.jugadores} value={j} data-testid="tamalou-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.igualarDescartes} descripcion={T.opciones.igualarDescartesDesc}>
        <input type="checkbox" role="switch" bind:checked={tamalouConfig.igualar} data-testid="tamalou-igualar" />
      </Interruptor>
      <Interruptor titulo={T.opciones.recordarVistas} descripcion={T.opciones.recordarVistasDesc}>
        <input type="checkbox" role="switch" bind:checked={tamalouConfig.recordar} data-testid="tamalou-recordar" />
      </Interruptor>
    {:else if juego === 'continental'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={continentalConfig.jugadores} value={j} data-testid="continental-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.reglas} testid="continental-reglas">
        <label
          ><input type="radio" bind:group={continentalConfig.reglas} value="continental" data-testid="continental-reglas-continental" />
          {T.opciones.reglasContinental}</label
        >
        <label
          ><input type="radio" bind:group={continentalConfig.reglas} value="carioca" data-testid="continental-reglas-carioca" />
          {T.opciones.reglasCarioca}</label
        >
      </Eleccion>
    {:else if juego === 'ajedrez'}
      <Eleccion titulo={T.opciones.varianteAjedrez} testid="ajedrez-variante">
        {#each ['clasico', '960'] as const as v (v)}
          <label
            ><input type="radio" bind:group={ajedrezConfig.variante} value={v} data-testid="ajedrez-variante-{v}" />
            {T.opciones.varianteAjedrezN[v]}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.blancas} testid="ajedrez-blancas">
        {#each [0, 1, 'azar'] as const as e (e)}
          <label
            ><input type="radio" bind:group={ajedrezConfig.blancas} value={e} data-testid="ajedrez-blancas-{e}" />
            {e === 'azar'
              ? T.opciones.empiezaAzar
              : red || empezarEnRed
                ? T.opciones.empiezaAsiento(e + 1)
                : e === 0
                  ? T.opciones.empiezaYo
                  : T.opciones.empiezaIA}</label
          >
        {/each}
      </Eleccion>
      <!-- El reloj lo mide la sesión local contra la IA y el servidor en red. -->
      <Eleccion titulo={T.opciones.reloj} testid="ajedrez-reloj">
        {#each [0, 5, 10, 15] as const as m (m)}
          <label
            ><input type="radio" bind:group={ajedrezConfig.reloj} value={m} data-testid="ajedrez-reloj-{m}" />
            {T.opciones.relojN(m)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'backgammon'}
      <Eleccion titulo={T.opciones.salidaBackgammon} testid="backgammon-salida">
        {#each ['clasica', 'nackgammon'] as const as s (s)}
          <label
            ><input type="radio" bind:group={backgammonConfig.salida} value={s} data-testid="backgammon-salida-{s}" />
            {T.opciones.salidaBackgammonN[s]}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.puntosMatch} testid="backgammon-puntos">
        {#each [1, 3, 5, 7] as const as p (p)}
          <label
            ><input type="radio" bind:group={backgammonConfig.puntos} value={p} data-testid="backgammon-puntos-{p}" />
            {T.opciones.puntosMatchN(p)}</label
          >
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.cubo} descripcion={T.opciones.cuboDesc}>
        <input type="checkbox" role="switch" bind:checked={backgammonConfig.cubo} data-testid="opcion-cubo" />
      </Interruptor>
    {:else if juego === 'plakoto'}
      <Eleccion titulo={T.opciones.puntosMatch} testid="plakoto-puntos">
        {#each [1, 3, 5, 7] as const as p (p)}
          <label
            ><input type="radio" bind:group={plakotoConfig.puntos} value={p} data-testid="plakoto-puntos-{p}" />
            {T.opciones.puntosMatchN(p)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'fevga'}
      <Eleccion titulo={T.opciones.puntosMatch} testid="fevga-puntos">
        {#each [1, 3, 5, 7] as const as p (p)}
          <label
            ><input type="radio" bind:group={fevgaConfig.puntos} value={p} data-testid="fevga-puntos-{p}" />
            {T.opciones.puntosMatchN(p)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'damas'}
      <Eleccion titulo={T.opciones.variante} testid="damas-variante">
        <label
          ><input type="radio" bind:group={damasConfig.variante} value="espanola" data-testid="damas-espanola" />
          {T.opciones.damasEspanolas}</label
        >
        <label
          ><input type="radio" bind:group={damasConfig.variante} value="internacional" data-testid="damas-internacional" />
          {T.opciones.damasInternacionales}</label
        >
        <label
          ><input type="radio" bind:group={damasConfig.variante} value="brasilena" data-testid="damas-brasilena" />
          {T.opciones.damasBrasilenas}</label
        >
        <label
          ><input type="radio" bind:group={damasConfig.variante} value="rusa" data-testid="damas-rusa" />
          {T.opciones.damasRusas}</label
        >
      </Eleccion>
      <Eleccion titulo={T.opciones.blancas} testid="damas-blancas">
        {#each [0, 1, 'azar'] as const as e (e)}
          <label
            ><input type="radio" bind:group={damasConfig.blancas} value={e} data-testid="damas-blancas-{e}" />
            {e === 'azar'
              ? T.opciones.empiezaAzar
              : red || empezarEnRed
                ? T.opciones.empiezaAsiento(e + 1)
                : e === 0
                  ? T.opciones.empiezaYo
                  : T.opciones.empiezaIA}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'molino'}
      <Eleccion titulo={T.opciones.empieza} testid="molino-empieza">
        {#each [0, 1, 'azar'] as const as e (e)}
          <label
            ><input type="radio" bind:group={molinoConfig.empieza} value={e} data-testid="molino-empieza-{e}" />
            {e === 'azar'
              ? T.opciones.empiezaAzar
              : red || empezarEnRed
                ? T.opciones.empiezaAsiento(e + 1)
                : e === 0
                  ? T.opciones.empiezaYo
                  : T.opciones.empiezaIA}</label
          >
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.volar} descripcion={T.opciones.volarDesc}>
        <input type="checkbox" role="switch" bind:checked={molinoConfig.volar} data-testid="opcion-volar" />
      </Interruptor>
    {:else if juego === 'reversi'}
      <!-- En red no hay «yo» ni «la IA»: se elige el asiento. -->
      <Eleccion titulo={T.opciones.negras} testid="reversi-negras">
        {#each [0, 1, 'azar'] as const as e (e)}
          <label
            ><input type="radio" bind:group={reversiConfig.negras} value={e} data-testid="reversi-negras-{e}" />
            {e === 'azar'
              ? T.opciones.empiezaAzar
              : red || empezarEnRed
                ? T.opciones.empiezaAsiento(e + 1)
                : e === 0
                  ? T.opciones.empiezaYo
                  : T.opciones.empiezaIA}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'generala'}
      <Eleccion titulo={T.opciones.jugadores} testid="generala-jugadores">
        {#each [2, 3, 4] as const as j (j)}
          <label><input type="radio" bind:group={generalaConfig.jugadores} value={j} data-testid="generala-jugadores-{j}" /> {T.opciones.jugadoresN(j)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.reglasGenerala} testid="generala-reglas">
        {#each ['generala', 'yacht'] as const as r (r)}
          <label><input type="radio" bind:group={generalaConfig.reglas} value={r} data-testid="generala-reglas-{r}" /> {T.opciones.reglasGeneralaN[r]}</label>
        {/each}
      </Eleccion>
      {#if generalaConfig.reglas !== 'yacht'}
        <Interruptor titulo={T.opciones.servidaGana} descripcion={T.opciones.servidaGanaDesc}>
          <input type="checkbox" role="switch" bind:checked={generalaConfig.servidaGana} data-testid="opcion-servida" />
        </Interruptor>
      {/if}
    {:else if juego === 'poquerDados'}
      <Eleccion titulo={T.opciones.jugadores} testid="poquer-jugadores">
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label><input type="radio" bind:group={poquerConfig.jugadores} value={j} data-testid="poquer-jugadores-{j}" /> {T.opciones.jugadoresN(j)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.rondasGanar} testid="poquer-rondas">
        {#each RONDAS_POQUER as r (r)}
          <label><input type="radio" bind:group={poquerConfig.rondas} value={r} data-testid="poquer-rondas-{r}" /> {T.opciones.rondasGanarN(r)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.asesComodin} descripcion={T.opciones.asesComodinDesc}>
        <input type="checkbox" role="switch" bind:checked={poquerConfig.comodin} data-testid="poquer-comodin" />
      </Interruptor>
    {:else if juego === 'dudo'}
      <Eleccion titulo={T.opciones.jugadores} testid="dudo-jugadores">
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label><input type="radio" bind:group={dudoConfig.jugadores} value={j} data-testid="dudo-jugadores-{j}" /> {T.opciones.jugadoresN(j)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.calzar} descripcion={T.opciones.calzarDesc}>
        <input type="checkbox" role="switch" bind:checked={dudoConfig.calzar} data-testid="dudo-calzar" />
      </Interruptor>
    {:else if juego === 'farkle'}
      <Eleccion titulo={T.opciones.jugadores} testid="farkle-jugadores">
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label><input type="radio" bind:group={farkleConfig.jugadores} value={j} data-testid="farkle-jugadores-{j}" /> {T.opciones.jugadoresN(j)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.metaFarkle} testid="farkle-meta">
        {#each METAS_FARKLE as m (m)}
          <label><input type="radio" bind:group={farkleConfig.meta} value={m} data-testid="farkle-meta-{m}" /> {T.opciones.metaFarkleN(m)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.robarFarkle} descripcion={T.opciones.robarFarkleDesc}>
        <input type="checkbox" role="switch" bind:checked={farkleConfig.robar} data-testid="farkle-robar" />
      </Interruptor>
    {:else if juego === 'cerdo'}
      <Eleccion titulo={T.opciones.jugadores} testid="cerdo-jugadores">
        {#each [2, 3, 4, 5, 6] as const as j (j)}
          <label><input type="radio" bind:group={cerdoConfig.jugadores} value={j} data-testid="cerdo-jugadores-{j}" /> {T.opciones.jugadoresN(j)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.metaCerdo} testid="cerdo-meta">
        {#each METAS_CERDO as m (m)}
          <label><input type="radio" bind:group={cerdoConfig.meta} value={m} data-testid="cerdo-meta-{m}" /> {T.opciones.metaCerdoN(m)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.dadosCerdo} testid="cerdo-dados">
        {#each [1, 2] as const as n (n)}
          <label><input type="radio" bind:group={cerdoConfig.dados} value={n} data-testid="cerdo-dados-{n}" /> {T.opciones.dadosCerdoN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'domino'}
      {#if !dominoGanaPierde}
        <Eleccion titulo={T.opciones.fichasDomino} testid="domino-fichas">
          <label><input type="radio" bind:group={dominoConfig.fichas} value={6} data-testid="domino-fichas-6" /> {T.opciones.dobleSeis}</label>
          <label><input type="radio" bind:group={dominoConfig.fichas} value={9} data-testid="domino-fichas-9" /> {T.opciones.dobleNueve}</label>
        </Eleccion>
      {/if}
      <Eleccion titulo={T.opciones.jugadores} testid="domino-jugadores">
        {#if !dominoGanaPierde}
          <label><input type="radio" bind:group={dominoModo} value="4p" data-testid="domino-4p" /> {T.opciones.cuatroJugadores}</label>
          <label><input type="radio" bind:group={dominoModo} value="2" data-testid="domino-2" /> {T.opciones.dosJugadores}</label>
        {/if}
        <label><input type="radio" bind:group={dominoModo} value="3" data-testid="domino-3" /> {T.opciones.tresJugadores}</label>
        <label><input type="radio" bind:group={dominoModo} value="4i" data-testid="domino-4i" /> {T.opciones.cuatroSinParejas}</label>
        {#if (dominoConfig.fichas ?? 6) === 9}
          <label><input type="radio" bind:group={dominoModo} value="5" data-testid="domino-5" /> {T.opciones.cincoCadaUno}</label>
          <label><input type="radio" bind:group={dominoModo} value="6" data-testid="domino-6" /> {T.opciones.seisCadaUno}</label>
        {/if}
      </Eleccion>
      <Eleccion titulo={T.opciones.puntuacionDomino} testid="domino-puntuacion">
        {#each ['clasica', 'cinco', 'tresCinco', 'bergen', 'ganaPierde'] as const as p (p)}
          <label><input type="radio" bind:group={dominoConfig.puntuacion} value={p} data-testid="domino-puntuacion-{p}" /> {T.opciones.puntuacionesDomino[p]}</label>
        {/each}
      </Eleccion>
      {#if dominoHayPozo}
        <Eleccion titulo={T.opciones.roboDomino} testid="domino-robo">
          <label><input type="radio" bind:group={dominoConfig.robo} value="hastaPoder" data-testid="domino-robo-hastaPoder" /> {T.opciones.roboHastaPoder}</label>
          <label><input type="radio" bind:group={dominoConfig.robo} value="una" data-testid="domino-robo-una" /> {T.opciones.roboUna}</label>
          <label><input type="radio" bind:group={dominoConfig.robo} value="sinRobo" data-testid="domino-robo-sinRobo" /> {T.opciones.sinRobo}</label>
        </Eleccion>
      {/if}
      {#if dominoClasica}
        <Interruptor titulo={T.opciones.capicua} descripcion={T.opciones.capicuaDesc}>
          <input type="checkbox" role="switch" bind:checked={dominoConfig.capicua} data-testid="domino-capicua" />
        </Interruptor>
      {/if}
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each PUNTOS_PARTIDA_DOMINO[dominoConfig.puntuacion ?? 'clasica'] as p (p)}
          <label><input type="radio" bind:group={dominoConfig.puntosPartida} value={p} data-testid="domino-puntos-{p}" /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'matador'}
      <Eleccion titulo={T.opciones.fichasDomino} testid="matador-fichas">
        <label><input type="radio" bind:group={matadorConfig.fichas} value={6} data-testid="matador-fichas-6" /> {T.opciones.matadorDobleSeis}</label>
        <label><input type="radio" bind:group={matadorConfig.fichas} value={9} data-testid="matador-fichas-9" /> {T.opciones.matadorDobleNueve}</label>
      </Eleccion>
      <Eleccion titulo={T.opciones.jugadores} testid="matador-jugadores">
        <label><input type="radio" bind:group={matadorConfig.jugadores} value={2} data-testid="matador-2" /> {T.opciones.dosJugadores}</label>
        <label><input type="radio" bind:group={matadorConfig.jugadores} value={3} data-testid="matador-3" /> {T.opciones.tresJugadores}</label>
        <label><input type="radio" bind:group={matadorConfig.jugadores} value={4} data-testid="matador-4" /> {T.opciones.cuatroSinParejas}</label>
        {#if (matadorConfig.fichas ?? 6) === 9}
          <label><input type="radio" bind:group={matadorConfig.jugadores} value={5} data-testid="matador-5" /> {T.opciones.cincoCadaUno}</label>
          <label><input type="radio" bind:group={matadorConfig.jugadores} value={6} data-testid="matador-6" /> {T.opciones.seisCadaUno}</label>
        {/if}
      </Eleccion>
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each PUNTOS_MATADOR as p (p)}
          <label><input type="radio" bind:group={matadorConfig.puntosPartida} value={p} data-testid="matador-puntos-{p}" /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'trenMexicano'}
      <Eleccion titulo={T.opciones.jugadores} testid="tren-jugadores">
        {#each [2, 3, 4, 5, 6, 7, 8] as const as j (j)}
          <label><input type="radio" bind:group={trenConfig.jugadores} value={j} data-testid="tren-{j}" /> {T.opciones.jugadoresTren(j)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosTren} testid="tren-manos">
        <label><input type="radio" bind:group={trenConfig.manos} value={13} data-testid="tren-manos-13" /> {T.opciones.manosTrenCompleta}</label>
        <label><input type="radio" bind:group={trenConfig.manos} value={7} data-testid="tren-manos-7" /> {T.opciones.manosTrenCorta}</label>
      </Eleccion>
    {:else if juego === 'garrafina'}
      <Eleccion titulo={T.opciones.jugadores} testid="garrafina-jugadores">
        <label><input type="radio" bind:group={garrafinaConfig.jugadores} value={3} data-testid="garrafina-3" /> {T.opciones.tresJugadores}</label>
        <label><input type="radio" bind:group={garrafinaConfig.jugadores} value={4} data-testid="garrafina-4" /> {T.opciones.cuatroSinParejas}</label>
      </Eleccion>
      {#if garrafinaConfig.jugadores === 3}
        <Interruptor titulo={T.opciones.truequeGarrafina} descripcion={T.opciones.truequeGarrafinaDesc}>
          <input type="checkbox" role="switch" bind:checked={garrafinaConfig.trueque} data-testid="garrafina-trueque" />
        </Interruptor>
      {/if}
      <Eleccion titulo={T.opciones.puntosPartida} testid="garrafina-puntos">
        {#each PUNTOS_GARRAFINA as p (p)}
          <label><input type="radio" bind:group={garrafinaConfig.puntosPartida} value={p} data-testid="garrafina-puntos-{p}" /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'escaleraCuarenta'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as const as j (j)}
          <label
            ><input
              type="radio"
              bind:group={escaleraCuarentaConfig.jugadores}
              value={j}
              data-testid="escalera-jugadores-{j}"
            />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'treintaYUno'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as n (n)}
          <label
            ><input
              type="radio"
              bind:group={treintaConfig.jugadores}
              value={n}
              data-testid="treinta-jugadores-{n}"
            />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.viudaTreinta} descripcion={T.opciones.viudaTreintaDesc}>
        <input type="checkbox" role="switch" bind:checked={treintaConfig.viuda} data-testid="opcion-viuda" />
      </Interruptor>
    {:else if juego === 'polignac'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label
            ><input
              type="radio"
              bind:group={polignacConfig.jugadores}
              value={n}
              data-testid="polignac-jugadores-{n}"
            />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
      {#if polignacConfig.jugadores !== 4}
        <p class="nota">{T.opciones.sietesPolignac}</p>
      {/if}
      <Eleccion titulo={T.opciones.limitePolignac}>
        {#each [10, 20, 30] as const as l (l)}
          <label
            ><input type="radio" bind:group={polignacConfig.limite} value={l} data-testid="polignac-limite-{l}" />
            {T.opciones.limitePolignacN(l)}</label
          >
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.generalPolignac} descripcion={T.opciones.generalPolignacDesc}>
        <input type="checkbox" role="switch" bind:checked={polignacConfig.general} data-testid="polignac-general" />
      </Interruptor>
      <Interruptor titulo={T.opciones.ordenAntiguoPolignac} descripcion={T.opciones.ordenAntiguoPolignacDesc}>
        <input type="checkbox" role="switch" bind:checked={polignacConfig.ordenAntiguo} data-testid="polignac-orden-antiguo" />
      </Interruptor>
    {:else if juego === 'barbu'}
      <Interruptor titulo={T.opciones.dominoElegidoBarbu} descripcion={T.opciones.dominoElegidoBarbuDesc}>
        <input type="checkbox" role="switch" bind:checked={barbuConfig.dominoElegido} data-testid="barbu-domino-elegido" />
      </Interruptor>
    {:else if juego === 'corazones'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as n (n)}
          <label
            ><input
              type="radio"
              bind:group={corazones.jugadores}
              value={n}
              data-testid="corazones-jugadores-{n}"
            />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
      {#if (corazones.jugadores ?? 4) === 4}
        <Interruptor titulo={T.opciones.paseCorazones} descripcion={T.opciones.paseCorazonesDesc}>
        <input type="checkbox" role="switch" bind:checked={corazones.pase} data-testid="corazones-pase" />
      </Interruptor>
      {:else}
        <p class="nota" data-testid="corazones-black-lady">{T.opciones.blackLady}</p>
      {/if}
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each [100, 50] as p (p)}
          <label><input type="radio" bind:group={corazones.fin} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'burro'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5] as n (n)}
          <label><input type="radio" bind:group={burro.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'pinacle'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={pinacle.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label><input type="radio" bind:group={pinacle.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </Eleccion>
    {:else if juego === 'remigio'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5] as const as n (n)}
          <label><input type="radio" bind:group={remigioConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.variantesRemigio} descripcion={T.opciones.diezCartasRemigioDesc}>
        <input type="checkbox" role="switch" bind:checked={remigioConfig.diezCartas} data-testid="remigio-diez" />
      </Interruptor>
    {:else if juego === 'durak'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={durakConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'casino'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as const as n (n)}
          <label><input type="radio" bind:group={casinoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      {#if casinoConfig.jugadores === 4}
        <Interruptor titulo={T.opciones.enParejas}>
          <input type="checkbox" role="switch" bind:checked={casinoConfig.parejas} data-testid="parejas" />
        </Interruptor>
      {/if}
    {:else if juego === 'sevens'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={sevensConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'culo'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={culoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'holdem'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={holdemConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'pokerCinco'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as const as n (n)}
          <label
            ><input type="radio" bind:group={pokerCincoConfig.jugadores} value={n} data-testid="poker-cinco-jugadores-{n}" />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'rummy500'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as const as n (n)}
          <label><input type="radio" bind:group={rummy500Config.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'blackjack'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [1, 2, 3, 4] as const as n (n)}
          <label><input type="radio" bind:group={blackjackConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosJulepe}>
        {#each [5, 10, 20] as const as m (m)}
          <label><input type="radio" bind:group={blackjackConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'ochoLoco'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5] as const as n (n)}
          <label><input type="radio" bind:group={ochoLocoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.cartasEspeciales} descripcion={T.opciones.cartasEspecialesDesc}>
        <input type="checkbox" role="switch" bind:checked={ochoLocoConfig.cartasEspeciales} data-testid="opcion-especiales" />
      </Interruptor>
    {:else if juego === 'mentiroso'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={mentirosoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'cuatrola'}
      <p class="nota-opciones">{T.opciones.siempreCuatro}</p>
      <Eleccion titulo={T.opciones.manosJulepe}>
        {#each [8, 4, 12] as const as m (m)}
          <label><input type="radio" bind:group={cuatrolaConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'tuteSubastado'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [4, 3] as const as n (n)}
          <label>
            <input type="radio" bind:group={subastado.jugadores} value={n} data-testid="subastado-jugadores-{n}" />
            {T.opciones.jugadoresN(n)}
          </label>
        {/each}
        <p class="nota-opciones">{T.opciones.subastadoTresDesc}</p>
      </Eleccion>
      <Eleccion titulo={T.opciones.manosJulepe}>
        {#each [8, 4, 12] as const as m (m)}
          <label><input type="radio" bind:group={subastado.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'julepe'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={julepeConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosJulepe}>
        {#each [12, 6, 20] as const as m (m)}
          <label><input type="radio" bind:group={julepeConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.bailarlaJulepe} descripcion={T.opciones.bailarlaJulepeDesc}>
        <input type="checkbox" role="switch" bind:checked={julepeConfig.bailarla} data-testid="julepe-bailarla" />
      </Interruptor>
      <Interruptor titulo={T.opciones.defensaJulepe} descripcion={T.opciones.defensaJulepeDesc}>
        <input type="checkbox" role="switch" bind:checked={julepeConfig.defensa} data-testid="julepe-defensa" />
      </Interruptor>
    {:else if juego === 'truc'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={trucConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label><input type="radio" bind:group={trucConfig.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </Eleccion>
      <Eleccion titulo={T.opciones.puntosPartida}>
        <label><input type="radio" bind:group={trucConfig.cames} value={2} /> {T.opciones.dosCames}</label>
        <label><input type="radio" bind:group={trucConfig.cames} value={1} /> {T.opciones.unaCame}</label>
      </Eleccion>
    {:else if juego === 'truco'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={trucoConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={trucoConfig.jugadores} value={4} data-testid="truco-cuatro" />
          {T.opciones.cuatroJugadores}</label
        >
      </Eleccion>
    {:else if juego === 'manilla'}
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each [40, 20] as const as p (p)}
          <label
            ><input type="radio" bind:group={manillaConfig.objetivo} value={p} data-testid="manilla-objetivo-{p}" />
            {T.opciones.puntosN(p)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'tuteGanaPierde'}
      <Eleccion titulo={T.opciones.reglas} testid="tute-gana-pierde-reglas">
        <label
          ><input
            type="radio"
            bind:group={tuteGanaPierdeConfig.reglas}
            value="ganaPierde"
            data-testid="tute-gana-pierde-reglas-ganaPierde"
          />
          {T.opciones.reglasGanaPierde}</label
        >
        <label
          ><input
            type="radio"
            bind:group={tuteGanaPierdeConfig.reglas}
            value="cabron"
            data-testid="tute-gana-pierde-reglas-cabron"
          />
          {T.opciones.reglasCabron}</label
        >
      </Eleccion>
      {#if tuteGanaPierdeConfig.reglas === 'cabron'}
        <Eleccion titulo={T.opciones.jugadores}>
          {#each [3, 4] as const as j (j)}
            <label
              ><input
                type="radio"
                bind:group={tuteGanaPierdeConfig.jugadores}
                value={j}
                data-testid="tute-gana-pierde-jugadores-{j}"
              />
              {T.opciones.jugadoresN(j)}</label
            >
          {/each}
        </Eleccion>
      {/if}
      <Eleccion titulo={T.opciones.limiteBurroBazas}>
        {#each [6, 3] as const as l (l)}
          <label
            ><input
              type="radio"
              bind:group={tuteGanaPierdeConfig.limite}
              value={l}
              data-testid="tute-gana-pierde-limite-{l}"
            />
            {T.opciones.limiteBurroBazasN(l)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'cuarentaYTres'}
      <Eleccion titulo={T.opciones.manosPartida}>
        {#each [6, 3] as const as m (m)}
          <label
            ><input
              type="radio"
              bind:group={cuarentaYTresConfig.manos}
              value={m}
              data-testid="cuarenta-y-tres-manos-{m}"
            />
            {T.opciones.manosPartidaN(m)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'cuatroSeises'}
      <Eleccion titulo={T.opciones.baraja}>
        {#each [40, 48] as const as b (b)}
          <label
            ><input
              type="radio"
              bind:group={cuatroSeisesConfig.baraja}
              value={b}
              data-testid="cuatro-seises-baraja-{b}"
              onchange={() => {
                const posibles: readonly number[] = JUGADORES_CUATRO_SEISES[b];
                if (!posibles.includes(cuatroSeisesConfig.jugadores)) cuatroSeisesConfig.jugadores = 4;
              }}
            />
            {b === 40 ? T.opciones.baraja40 : T.opciones.baraja48}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.jugadores}>
        {#each JUGADORES_CUATRO_SEISES[cuatroSeisesConfig.baraja] as n (n)}
          <label
            ><input
              type="radio"
              bind:group={cuatroSeisesConfig.jugadores}
              value={n}
              data-testid="cuatro-seises-jugadores-{n}"
            />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosPartida}>
        {#each [3, 1, 5] as const as m (m)}
          <label
            ><input type="radio" bind:group={cuatroSeisesConfig.manos} value={m} data-testid="cuatro-seises-manos-{m}" />
            {T.opciones.manosPartidaN(m)}</label
          >
        {/each}
      </Eleccion>
    {:else if juego === 'butifarra'}
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each [101, 51, 151] as const as p (p)}
          <label><input type="radio" bind:group={butifarra.objetivo} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.sobrefallo} descripcion={T.opciones.sobrefalloDesc}>
        <input type="checkbox" role="switch" bind:checked={butifarra.sobrefalloLibre} data-testid="opcion-sobrefallo" />
      </Interruptor>
    {:else if juego === 'golf'}
      <Interruptor titulo={T.opciones.vueltaGolf} descripcion={T.opciones.vueltaGolfDesc}>
        <input type="checkbox" role="switch" bind:checked={golfConfig.vuelta} data-testid="vuelta-golf" />
      </Interruptor>
    {:else if juego === 'piramide'}
      <Eleccion titulo={T.opciones.pasadas}>
        {#each [3, 1, null] as const as p (p)}
          <label><input type="radio" bind:group={piramideConfig.pasadas} value={p} /> {T.opciones.pasadasN(p)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'spider'}
      <Eleccion titulo={T.opciones.palosSpider}>
        {#each [1, 2, 4] as p (p)}
          <label><input type="radio" bind:group={spider.palos} value={p} /> {T.opciones.palosN(p)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.repartirConVacias} descripcion={T.opciones.repartirConVaciasDesc}>
        <input type="checkbox" role="switch" bind:checked={spider.repartirConVacias} />
      </Interruptor>
    {:else if juego === 'mus'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [4, 2, 3] as const as n (n)}
          <label
            ><input type="radio" bind:group={musJugadores} value={n} data-testid="mus-jugadores-{n}" />
            {n === 4 ? T.opciones.cuatroParejas : T.opciones.jugadoresCadaUno(n)}</label
          >
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.reyesMus}>
        <label><input type="radio" bind:group={musConfig.reyes} value={8} /> {T.opciones.ochoReyes}</label>
        <label><input type="radio" bind:group={musConfig.reyes} value={4} /> {T.opciones.cuatroReyes}</label>
      </Eleccion>
      <Eleccion titulo={T.opciones.puntosJuegoMus}>
        {#each [40, 30] as p (p)}
          <label><input type="radio" bind:group={musConfig.puntos} value={p} /> {T.opciones.piedrasN(p)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.juegosMus}>
        {#each [3, 1, 5] as j (j)}
          <label><input type="radio" bind:group={musConfig.juegos} value={j} /> {T.opciones.juegosN(j)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'pocha'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [4, 3] as n (n)}
          <label><input type="radio" bind:group={pocha.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.duracionPocha}>
        <label><input type="radio" bind:group={pocha.duracion} value="corta" /> {T.opciones.duracionCorta}</label>
        <label><input type="radio" bind:group={pocha.duracion} value="completa" /> {T.opciones.duracionCompleta}</label>
      </Eleccion>
      <Interruptor titulo={T.opciones.restriccionRepartidor} descripcion={T.opciones.restriccionRepartidorDesc}>
        <input type="checkbox" role="switch" bind:checked={pocha.restriccionRepartidor} data-testid="restriccion-repartidor" />
      </Interruptor>
    {:else if juego === 'cinquillo'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [4, 3, 2] as n (n)}
          <label><input type="radio" bind:group={cinquillo.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosPartida}>
        {#each [3, 1, 5] as m (m)}
          <label><input type="radio" bind:group={cinquillo.manos} value={m} /> {T.opciones.manosPartidaN(m)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'freecell'}
      <Eleccion titulo={T.opciones.partidaFreeCell}>
        <label><input type="radio" bind:group={freecellModo} value="azar" /> {T.opciones.partidaAzar}</label>
        <label><input type="radio" bind:group={freecellModo} value="numero" /> {T.opciones.partidaNumero}</label>
      </Eleccion>
      <!-- Fuera de la fila: plegada no se vería. -->
      {#if freecellModo === 'numero'}
        <label class="numero">
          {T.opciones.numeroPartida}
          <input
            type="number"
            min="1"
            max="32000"
            step="1"
            required
            bind:value={freecellNumero}
            data-testid="numero-partida"
          />
        </label>
      {/if}
      <Eleccion titulo={T.opciones.celdas}>
        {#each [4, 3, 2, 1] as c (c)}
          <label><input type="radio" bind:group={freecell.celdas} value={c} /> {T.opciones.celdasN(c)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.autoFundacion} descripcion={T.opciones.autoFundacionDesc}>
        <input type="checkbox" role="switch" bind:checked={freecell.autoFundacion} />
      </Interruptor>
    {:else if juego === 'sieteYMedia'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as n (n)}
          <label><input type="radio" bind:group={sieteYMedia.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.manosPartida}>
        {#each [10, 5, 20] as m (m)}
          <label><input type="radio" bind:group={sieteYMedia.manos} value={m} /> {T.opciones.manosPartidaN(m)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.fichasIniciales}>
        {#each [50, 20, 100] as f (f)}
          <label><input type="radio" bind:group={sieteYMedia.fichasIniciales} value={f} /> {T.opciones.fichasN(f)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.apuestaMaxima}>
        {#each [10, 5, 20] as a (a)}
          <label><input type="radio" bind:group={sieteYMedia.apuestaMaxima} value={a} /> {T.opciones.apuestaN(a)}</label>
        {/each}
      </Eleccion>
      <Eleccion titulo={T.opciones.cambioBanca}>
        <label><input type="radio" bind:group={sieteYMedia.cambioBanca} value="rotar" /> {T.opciones.bancaRotar}</label>
        <label><input type="radio" bind:group={sieteYMedia.cambioBanca} value="sieteYMedia" /> {T.opciones.bancaSieteYMedia}</label>
      </Eleccion>
      <Interruptor titulo={T.opciones.pagoDoble} descripcion={T.opciones.pagoDobleDesc}>
        <input type="checkbox" role="switch" bind:checked={sieteYMedia.pagoDoble} data-testid="opcion-pago-doble" />
      </Interruptor>
      <Interruptor titulo={T.opciones.dobleCualquiera} descripcion={T.opciones.dobleCualquieraDesc}>
        <input
          type="checkbox"
          role="switch"
          bind:checked={sieteYMedia.dobleCualquiera}
          disabled={!sieteYMedia.pagoDoble}
          data-testid="opcion-doble-cualquiera"
        />
      </Interruptor>
      <Interruptor titulo={T.opciones.tapadasSieteYMedia} descripcion={T.opciones.tapadasSieteYMediaDesc}>
        <input type="checkbox" role="switch" bind:checked={sieteYMedia.tapadas} data-testid="opcion-tapadas" />
      </Interruptor>
    {:else if juego === 'ohHell'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5, 6, 7] as n (n)}
          <label><input type="radio" bind:group={ohHellConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
      <Interruptor titulo={T.opciones.subiendoOhHell} descripcion={T.opciones.subiendoOhHellDesc}>
        <input type="checkbox" role="switch" bind:checked={ohHellConfig.subiendo} data-testid="opcion-subiendo" />
      </Interruptor>
    {:else if juego === 'tarot'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [3, 4, 5] as n (n)}
          <label><input type="radio" bind:group={tarotConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'kingsCorner'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4] as n (n)}
          <label><input type="radio" bind:group={kingsConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'pesca'}
      <Eleccion titulo={T.opciones.jugadores}>
        {#each [2, 3, 4, 5, 6] as n (n)}
          <label><input type="radio" bind:group={pescaConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'bridge'}
      <Eleccion titulo={T.opciones.ciclos}>
        {#each [1, 2, 3] as n (n)}
          <label><input type="radio" bind:group={bridgeConfig.ciclos} value={n} /> {T.opciones.ciclosN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'skat'}
      <Eleccion titulo={T.opciones.rondas}>
        {#each [1, 2, 3] as n (n)}
          <label><input type="radio" bind:group={skatConfig.rondas} value={n} /> {T.opciones.rondasN(n)}</label>
        {/each}
      </Eleccion>
    {:else if juego === 'guinote'}
      <Eleccion titulo={T.opciones.modalidadGuinote}>
        <label
          ><input type="radio" bind:group={guinoteModalidad} value="clasico" data-testid="guinote-clasico" />
          {T.opciones.guinoteClasico}</label
        >
        <label
          ><input type="radio" bind:group={guinoteModalidad} value="arrastrado" data-testid="guinote-arrastrado" />
          {T.opciones.guinoteArrastrado}</label
        >
      </Eleccion>
      {#if guinoteModalidad === 'arrastrado'}
        <Eleccion titulo={T.opciones.jugadores}>
          {#each [3, 4, 5] as const as n (n)}
            <label
              ><input type="radio" bind:group={guinoteArrastradoJugadores} value={n} data-testid="guinote-jugadores-{n}" />
              {T.opciones.jugadoresCadaUno(n)}</label
            >
          {/each}
        </Eleccion>
      {:else}
        <Eleccion titulo={T.opciones.jugadores}>
          <label><input type="radio" bind:group={guinote.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
          <label><input type="radio" bind:group={guinote.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
        </Eleccion>
      {/if}
      <Eleccion titulo={T.opciones.puntosPartida}>
        {#each [101, 51, 151] as p (p)}
          <label><input type="radio" bind:group={guinote.meta} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </Eleccion>
      {#if guinoteModalidad === 'clasico'}
        <Eleccion titulo={T.opciones.cambioSieteGuinote}>
          <label><input type="radio" bind:group={guinote.cambioSiete} value="trasGanarBaza" /> {T.opciones.cambioSieteTrasBaza}</label>
          <label><input type="radio" bind:group={guinote.cambioSiete} value="libre" /> {T.opciones.cambioSieteLibre}</label>
          <label><input type="radio" bind:group={guinote.cambioSiete} value="no" /> {T.opciones.cambioNo}</label>
        </Eleccion>
        <Interruptor titulo={T.opciones.montar} descripcion={T.opciones.montarArrastreDesc}>
          <input type="checkbox" role="switch" bind:checked={guinote.montarSobreCompanero} />
        </Interruptor>
      {/if}
      <Interruptor
        titulo={guinoteModalidad === 'arrastrado' ? T.opciones.contrafallo : T.opciones.sobrefallo}
        descripcion={guinoteModalidad === 'arrastrado' ? T.opciones.contrafalloDesc : T.opciones.sobrefalloDesc}
      >
        <input type="checkbox" role="switch" bind:checked={guinote.sobrefalloLibre} data-testid="opcion-sobrefallo" />
      </Interruptor>
    {:else if juego === 'tute'}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={tute.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={tute.jugadores} value={3} data-testid="tute-tres" />
          {T.opciones.tresArrastrado}</label
        >
        <label><input type="radio" bind:group={tute.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </Eleccion>
      {#if tute.jugadores === 2}
        <Eleccion titulo={T.opciones.modalidadTute}>
          <label><input type="radio" bind:group={tute.modalidad} value="clasico" data-testid="tute-clasico" /> {T.opciones.tuteClasico}</label>
          <label><input type="radio" bind:group={tute.modalidad} value="habanero" data-testid="tute-habanero" /> {T.opciones.tuteHabanero}</label>
        </Eleccion>
      {/if}
      {#if tute.jugadores === 3}
        <Eleccion titulo={T.opciones.cambioPinte}>
          <label
            ><input
              type="radio"
              checked={tute.cambioSiete !== 'no'}
              onchange={() => (tute.cambioSiete = 'libre')}
              name="tute-pinte"
              data-testid="tute-pinte-si"
            />
            {T.opciones.cambioPinteSi}</label
          >
          <label
            ><input
              type="radio"
              checked={tute.cambioSiete === 'no'}
              onchange={() => (tute.cambioSiete = 'no')}
              name="tute-pinte"
              data-testid="tute-pinte-no"
            />
            {T.opciones.cambioNo}</label
          >
        </Eleccion>
      {:else}
        <Eleccion titulo={T.opciones.cambioSiete}>
          <label><input type="radio" bind:group={tute.cambioSiete} value="trasGanarBaza" /> {T.opciones.cambioSieteTrasBaza}</label>
          <label><input type="radio" bind:group={tute.cambioSiete} value="libre" /> {T.opciones.cambioSieteLibre}</label>
          <label><input type="radio" bind:group={tute.cambioSiete} value="no" /> {T.opciones.cambioNo}</label>
        </Eleccion>
      {/if}
      <Eleccion titulo={T.opciones.manos}>
        {#each [1, 3, 5] as m (m)}
          <label><input type="radio" bind:group={tute.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
      {#if tute.jugadores === 4}
        <Interruptor titulo={T.opciones.montar} descripcion={T.opciones.montarDesc}>
        <input type="checkbox" role="switch" bind:checked={tute.montarSobreCompanero} />
      </Interruptor>
      {/if}
      <Interruptor
        titulo={tute.jugadores === 3 ? T.opciones.contrafallo : T.opciones.sobrefallo}
        descripcion={tute.jugadores === 3 ? T.opciones.contrafalloDesc : T.opciones.sobrefalloDesc}
      >
        <input type="checkbox" role="switch" bind:checked={tute.sobrefalloLibre} data-testid="opcion-sobrefallo" />
      </Interruptor>
    {:else}
      <Eleccion titulo={T.opciones.jugadores}>
        <label><input type="radio" bind:group={brisca.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={brisca.jugadores} value={3} data-testid="brisca-tres" />
          {T.opciones.tresBrisca}</label
        >
        <label><input type="radio" bind:group={brisca.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </Eleccion>
      <Interruptor titulo={T.opciones.briscaAlReves} descripcion={T.opciones.briscaAlRevesDesc}>
        <input type="checkbox" role="switch" bind:checked={brisca.alReves} data-testid="brisca-al-reves" />
      </Interruptor>
      <Interruptor titulo={T.opciones.briscaCiegas} descripcion={T.opciones.briscaCiegasDesc}>
        <input type="checkbox" role="switch" bind:checked={brisca.ciegas} data-testid="brisca-ciegas" />
      </Interruptor>
      {#if !brisca.ciegas}
        <Eleccion titulo={T.opciones.cambioMuestra}>
          <label><input type="radio" bind:group={brisca.cambioMuestra} value="libre" /> {T.opciones.cambioLibre}</label>
          <label><input type="radio" bind:group={brisca.cambioMuestra} value="trasGanarBaza" /> {T.opciones.cambioTrasBaza}</label>
          <label><input type="radio" bind:group={brisca.cambioMuestra} value="no" /> {T.opciones.cambioNo}</label>
        </Eleccion>
      {/if}
      <Eleccion titulo={T.opciones.manos}>
        {#each [1, 3, 5] as m (m)}
          <label><input type="radio" bind:group={brisca.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </Eleccion>
      {#if !brisca.ciegas}
        <Interruptor titulo={T.opciones.arrastre} descripcion={T.opciones.arrastreDesc}>
          <input type="checkbox" role="switch" bind:checked={brisca.arrastreFinal} />
        </Interruptor>
      {/if}
      {#if brisca.jugadores === 4 && !brisca.ciegas}
        <Interruptor titulo={T.opciones.senasBrisca} descripcion={T.opciones.senasBriscaDesc}>
        <input type="checkbox" role="switch" bind:checked={brisca.senas} data-testid="opcion-senas" />
      </Interruptor>
      {/if}
    {/if}

    {#if empezarEnRed}
      <label class="nombre-red">
        {T.red.nombreEnRed}
        <input bind:value={nombreRed} maxlength={NOMBRE_MAXIMO} autocomplete="nickname" data-testid="nombre-red" />
      </label>
      {#if avisoNombre}
        <p class="aviso" role="alert" data-testid="aviso-nombre">{T.red.faltaNombre}</p>
      {/if}
    {/if}

    <div class="botones">
      <button type="button" onclick={volver}>{T.opciones.volver}</button>
      <!-- «Empezar» va antes: es el botón que usa la tecla Intro. -->
      <button type="submit" class="principal" onclick={() => (enRed = false)} data-testid="empezar"
        >{red ? T.red.crear : T.opciones.empezar}</button
      >
      {#if empezarEnRed}
        <button type="submit" onclick={() => (enRed = true)} data-testid="empezar-en-red">{T.red.empezarEnRed}</button>
      {/if}
    </div>
    {#if descargarApp}
      <DescargarApp />
    {/if}
  </form>
</main>

<style>
  .opciones {
    max-width: 560px;
    margin: 0 auto;
    padding: 12px 16px 0;
  }

  .titulo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
  }

  h1 {
    flex: 1;
    min-width: 0;
    font-size: 1.35rem;
  }

  .ayuda {
    flex: none;
    min-height: 40px;
    padding: 6px 12px;
    border-color: rgb(242 193 78 / 0.6);
    font-weight: 600;
    font-size: 0.9rem;
  }

  /* Las filas de las opciones, una debajo de otra. */
  form {
    display: grid;
    gap: 8px;
  }

  label {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 40px;
  }

  input {
    width: 20px;
    height: 20px;
    accent-color: var(--acento);
    flex: none;
  }

  /* Los botones quedan siempre a la vista, abajo. */
  .botones {
    position: sticky;
    bottom: 0;
    z-index: 10;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;
    margin: 8px -16px 0;
    padding: 10px 16px calc(10px + var(--zona-abajo));
    background: linear-gradient(to top, var(--tapete-oscuro) 70%, transparent);
  }

  .botones > :first-child {
    margin-right: auto;
  }

  .botones .principal {
    flex: 1 1 160px;
  }

  .nombre-red {
    flex-wrap: wrap;
    gap: 6px 10px;
    margin-top: 6px;
  }

  .nombre-red input {
    flex: 1 1 180px;
    width: auto;
    height: auto;
    min-height: 40px;
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid rgb(255 255 255 / 0.3);
    background: rgb(0 0 0 / 0.3);
    color: inherit;
    font: inherit;
  }

  .aviso {
    margin: 6px 0 0;
    color: var(--acento);
    font-weight: 600;
  }

  .nota-opciones {
    margin: 0;
    font-size: 0.9rem;
    color: var(--texto-suave);
  }
</style>
