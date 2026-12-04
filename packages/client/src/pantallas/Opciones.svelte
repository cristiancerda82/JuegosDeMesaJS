<script lang="ts">
  import {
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
  let sieteYMedia: Editable<ConfigSieteYMedia> = $state({ ...JUEGOS.sieteYMedia.configPorDefecto });
  let freecell: Editable<ConfigFreeCell> = $state({ ...JUEGOS.freecell.configPorDefecto });
  let cinquillo: Editable<ConfigCinquillo> = $state({ ...JUEGOS.cinquillo.configPorDefecto });
  let pocha: Editable<ConfigPocha> = $state({ ...JUEGOS.pocha.configPorDefecto });
  let musConfig: Editable<ConfigMus> = $state({ ...JUEGOS.mus.configPorDefecto });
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

  function enviar(ev: SubmitEvent) {
    ev.preventDefault();
    const partida = freecellModo === 'numero' ? freecellNumero : null;
    const configs = {
      klondike,
      brisca,
      tute,
      escoba: { ...escoba, ...segunModo(escobaModo) },
      chinchon,
      guinote,
      sieteYMedia,
      freecell: { ...freecell, partida },
      cinquillo,
      pocha,
      mus: musConfig,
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
      tuteGanaPierde: tuteGanaPierdeConfig,
      cuarentaYTres: cuarentaYTresConfig,
      cuatroSeises: cuatroSeisesConfig,
      cirulla: cirullaConfig,
      rams: ramsConfig,
      escaleraCuarenta: escaleraCuarentaConfig,
      boston: bostonConfig,
      crapette: crapetteConfig,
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
    <BotonFavorito {juego} />
  </div>

  <button type="button" class="ayuda" onclick={() => (verAyuda = true)} data-testid="ver-ayuda">
    {T.ayuda.boton}
  </button>
  {#if verAyuda}
    <ComoSeJuega {juego} cerrar={() => (verAyuda = false)} />
  {/if}

  <form onsubmit={enviar}>
    {#if conIA}
      <fieldset data-testid="nivel-ia">
        <legend>{T.opciones.nivelIA}</legend>
        {#each NIVELES_IA as n (n)}
          <label>
            <input type="radio" bind:group={nivel} value={n} />
            <span><b>{T.opciones.nivel[n]}</b> · {T.opciones.nivelDesc[n]}</span>
          </label>
        {/each}
      </fieldset>
      {#if !red}
        <label class="asistido">
          <input type="checkbox" bind:checked={asistido} data-testid="modo-asistido" />
          <span><b>{T.asistente.opcion}</b> · {T.asistente.opcionDesc}</span>
        </label>
      {/if}
      {#if red || empezarEnRed}
        <label class="asistido">
          <input type="checkbox" bind:checked={permitirAsistido} data-testid="permitir-asistido" />
          <span><b>{T.red.permitirAsistido}</b> · {T.red.permitirAsistidoDesc}</span>
        </label>
      {/if}
    {/if}
    {#if juego === 'klondike'}
      <fieldset>
        <legend>{T.opciones.robo}</legend>
        <label><input type="radio" bind:group={klondike.robo} value={1} /> {T.opciones.robo1}</label>
        <label><input type="radio" bind:group={klondike.robo} value={3} /> {T.opciones.robo3}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.vueltas}</legend>
        {#each VUELTAS as v (v)}
          <label>
            <input type="radio" bind:group={klondike.reciclajes} value={v} />
            {v === null ? T.opciones.ilimitadas : T.opciones.vueltasN(v)}
          </label>
        {/each}
      </fieldset>
    {:else if juego === 'canfield'}
      <fieldset>
        <legend>{T.opciones.robo}</legend>
        <label><input type="radio" bind:group={canfieldConfig.robo} value={3} /> {T.opciones.robo3}</label>
        <label><input type="radio" bind:group={canfieldConfig.robo} value={1} /> {T.opciones.robo1}</label>
      </fieldset>
    {:else if juego === 'yukon'}
      <fieldset>
        <legend>{T.opciones.construccion}</legend>
        <label><input type="radio" bind:group={yukonConfig.construccion} value="colores" /> {T.opciones.construccionColores}</label>
        <label><input type="radio" bind:group={yukonConfig.construccion} value="palo" /> {T.opciones.construccionPalo}</label>
      </fieldset>
    {:else if juego === 'chinchon'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4] as n (n)}
          <label><input type="radio" bind:group={chinchon.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.baraja}</legend>
        <label><input type="radio" bind:group={chinchon.baraja} value="espanola40" /> {T.opciones.baraja40}</label>
        <label><input type="radio" bind:group={chinchon.baraja} value="espanola48" /> {T.opciones.baraja48}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.comodines}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={chinchon.comodines} />
          {T.opciones.comodinesDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.limite}</legend>
        {#each [100, 50] as l (l)}
          <label><input type="radio" bind:group={chinchon.limite} value={l} /> {T.opciones.limiteN(l)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.cierreMaximo}</legend>
        {#each [3, 5, 0] as m (m)}
          <label><input type="radio" bind:group={chinchon.cierreMaximo} value={m} /> {T.opciones.cierreN(m)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.colocarSueltas}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={chinchon.colocarSueltas} data-testid="opcion-colocar" />
          {T.opciones.colocarSueltasDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.reenganche}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={chinchon.reenganche} data-testid="opcion-reenganche" />
          {T.opciones.reengancheDesc}
        </label>
      </fieldset>
    {:else if juego === 'escoba'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
      <fieldset>
        <legend>{T.opciones.puntosPartida}</legend>
        {#each [15, 21, 31] as p (p)}
          <label><input type="radio" bind:group={escoba.puntosPartida} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.capturaObligatoria}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={escoba.capturaObligatoria} />
          {T.opciones.capturaObligatoriaDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.escobaInicial}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={escoba.escobaInicial} />
          {T.opciones.escobaInicialDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.premiosEscoba}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={escoba.premios} data-testid="opcion-premios" />
          {T.opciones.premiosEscobaDesc}
        </label>
      </fieldset>
    {:else if juego === 'scopa'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={scopaConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={scopaConfig.jugadores} value={3} data-testid="scopa-tres" />
          {T.opciones.tresJugadores}</label
        >
        <label
          ><input type="radio" bind:group={scopaConfig.jugadores} value={4} data-testid="scopa-cuatro" />
          {T.opciones.scopone}</label
        >
      </fieldset>
    {:else if juego === 'cirulla'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
    {:else if juego === 'cuarenta'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={cuarentaConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={cuarentaConfig.jugadores} value={4} data-testid="cuarenta-cuatro" />
          {T.opciones.cuatroJugadores}</label
        >
      </fieldset>
    {:else if juego === 'casitaRobada'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4] as const as n (n)}
          <label
            ><input type="radio" bind:group={casitaConfig.jugadores} value={n} data-testid="casita-jugadores-{n}" />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </fieldset>
    {:else if juego === 'burroBazas'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
      <fieldset>
        <legend>{T.opciones.limiteBurroBazas}</legend>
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
      </fieldset>
    {:else if juego === 'pishti'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
    {:else if juego === 'rams'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [4, 3, 5, 6] as const as j (j)}
          <label
            ><input type="radio" bind:group={ramsConfig.jugadores} value={j} data-testid="rams-jugadores-{j}" />
            {T.opciones.jugadoresN(j)}</label
          >
        {/each}
      </fieldset>
    {:else if juego === 'boston'}
      <fieldset>
        <legend>{T.opciones.manosPartida}</legend>
        {#each [8, 4, 12] as const as m (m)}
          <label
            ><input type="radio" bind:group={bostonConfig.manos} value={m} data-testid="boston-manos-{m}" />
            {T.opciones.manosPartidaN(m)}</label
          >
        {/each}
      </fieldset>
    {:else if juego === 'escaleraCuarenta'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
    {:else if juego === 'treintaYUno'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
      <fieldset>
        <legend>{T.opciones.viudaTreinta}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={treintaConfig.viuda} data-testid="opcion-viuda" />
          {T.opciones.viudaTreintaDesc}
        </label>
      </fieldset>
    {:else if juego === 'polignac'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
      {#if polignacConfig.jugadores !== 4}
        <p class="nota">{T.opciones.sietesPolignac}</p>
      {/if}
      <fieldset>
        <legend>{T.opciones.limitePolignac}</legend>
        {#each [10, 20, 30] as const as l (l)}
          <label
            ><input type="radio" bind:group={polignacConfig.limite} value={l} data-testid="polignac-limite-{l}" />
            {T.opciones.limitePolignacN(l)}</label
          >
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.generalPolignac}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={polignacConfig.general} data-testid="polignac-general" />
          {T.opciones.generalPolignacDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.ordenAntiguoPolignac}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={polignacConfig.ordenAntiguo} data-testid="polignac-orden-antiguo" />
          {T.opciones.ordenAntiguoPolignacDesc}
        </label>
      </fieldset>
    {:else if juego === 'barbu'}
      <fieldset>
        <legend>{T.opciones.dominoElegidoBarbu}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={barbuConfig.dominoElegido} data-testid="barbu-domino-elegido" />
          {T.opciones.dominoElegidoBarbuDesc}
        </label>
      </fieldset>
    {:else if juego === 'corazones'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
      {#if (corazones.jugadores ?? 4) === 4}
        <fieldset>
          <legend>{T.opciones.paseCorazones}</legend>
          <label class="casilla">
            <input type="checkbox" bind:checked={corazones.pase} data-testid="corazones-pase" />
            {T.opciones.paseCorazonesDesc}
          </label>
        </fieldset>
      {:else}
        <p class="nota" data-testid="corazones-black-lady">{T.opciones.blackLady}</p>
      {/if}
      <fieldset>
        <legend>{T.opciones.puntosPartida}</legend>
        {#each [100, 50] as p (p)}
          <label><input type="radio" bind:group={corazones.fin} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'burro'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5] as n (n)}
          <label><input type="radio" bind:group={burro.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'pinacle'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={pinacle.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label><input type="radio" bind:group={pinacle.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </fieldset>
    {:else if juego === 'remigio'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4, 5] as const as n (n)}
          <label><input type="radio" bind:group={remigioConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.variantesRemigio}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={remigioConfig.diezCartas} data-testid="remigio-diez" />
          {T.opciones.diezCartasRemigioDesc}
        </label>
      </fieldset>
    {:else if juego === 'durak'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={durakConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'casino'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4] as const as n (n)}
          <label><input type="radio" bind:group={casinoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
        {#if casinoConfig.jugadores === 4}
          <label><input type="checkbox" bind:checked={casinoConfig.parejas} data-testid="parejas" /> {T.opciones.enParejas}</label>
        {/if}
      </fieldset>
    {:else if juego === 'sevens'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={sevensConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'culo'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={culoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'holdem'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={holdemConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'pokerCinco'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4, 5, 6] as const as n (n)}
          <label
            ><input type="radio" bind:group={pokerCincoConfig.jugadores} value={n} data-testid="poker-cinco-jugadores-{n}" />
            {T.opciones.jugadoresN(n)}</label
          >
        {/each}
      </fieldset>
    {:else if juego === 'rummy500'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4] as const as n (n)}
          <label><input type="radio" bind:group={rummy500Config.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'blackjack'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [1, 2, 3, 4] as const as n (n)}
          <label><input type="radio" bind:group={blackjackConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manosJulepe}</legend>
        {#each [5, 10, 20] as const as m (m)}
          <label><input type="radio" bind:group={blackjackConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'ochoLoco'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4, 5] as const as n (n)}
          <label><input type="radio" bind:group={ochoLocoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.cartasEspeciales}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={ochoLocoConfig.cartasEspeciales} data-testid="opcion-especiales" />
          {T.opciones.cartasEspecialesDesc}
        </label>
      </fieldset>
    {:else if juego === 'mentiroso'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={mentirosoConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'cuatrola'}
      <p class="nota-opciones">{T.opciones.siempreCuatro}</p>
      <fieldset>
        <legend>{T.opciones.manosJulepe}</legend>
        {#each [8, 4, 12] as const as m (m)}
          <label><input type="radio" bind:group={cuatrolaConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'tuteSubastado'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [4, 3] as const as n (n)}
          <label>
            <input type="radio" bind:group={subastado.jugadores} value={n} data-testid="subastado-jugadores-{n}" />
            {T.opciones.jugadoresN(n)}
          </label>
        {/each}
        <p class="nota-opciones">{T.opciones.subastadoTresDesc}</p>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manosJulepe}</legend>
        {#each [8, 4, 12] as const as m (m)}
          <label><input type="radio" bind:group={subastado.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'julepe'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5, 6] as const as n (n)}
          <label><input type="radio" bind:group={julepeConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manosJulepe}</legend>
        {#each [12, 6, 20] as const as m (m)}
          <label><input type="radio" bind:group={julepeConfig.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.variantesJulepe}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={julepeConfig.bailarla} data-testid="julepe-bailarla" />
          {T.opciones.bailarlaJulepeDesc}
        </label>
        <label class="casilla">
          <input type="checkbox" bind:checked={julepeConfig.defensa} data-testid="julepe-defensa" />
          {T.opciones.defensaJulepeDesc}
        </label>
      </fieldset>
    {:else if juego === 'truc'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={trucConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label><input type="radio" bind:group={trucConfig.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.puntosPartida}</legend>
        <label><input type="radio" bind:group={trucConfig.cames} value={2} /> {T.opciones.dosCames}</label>
        <label><input type="radio" bind:group={trucConfig.cames} value={1} /> {T.opciones.unaCame}</label>
      </fieldset>
    {:else if juego === 'truco'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={trucoConfig.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={trucoConfig.jugadores} value={4} data-testid="truco-cuatro" />
          {T.opciones.cuatroJugadores}</label
        >
      </fieldset>
    {:else if juego === 'manilla'}
      <fieldset>
        <legend>{T.opciones.puntosPartida}</legend>
        {#each [40, 20] as const as p (p)}
          <label
            ><input type="radio" bind:group={manillaConfig.objetivo} value={p} data-testid="manilla-objetivo-{p}" />
            {T.opciones.puntosN(p)}</label
          >
        {/each}
      </fieldset>
    {:else if juego === 'tuteGanaPierde'}
      <fieldset>
        <legend>{T.opciones.limiteBurroBazas}</legend>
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
      </fieldset>
    {:else if juego === 'cuarentaYTres'}
      <fieldset>
        <legend>{T.opciones.manosPartida}</legend>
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
      </fieldset>
    {:else if juego === 'cuatroSeises'}
      <fieldset>
        <legend>{T.opciones.baraja}</legend>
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
      </fieldset>
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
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
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manosPartida}</legend>
        {#each [3, 1, 5] as const as m (m)}
          <label
            ><input type="radio" bind:group={cuatroSeisesConfig.manos} value={m} data-testid="cuatro-seises-manos-{m}" />
            {T.opciones.manosPartidaN(m)}</label
          >
        {/each}
      </fieldset>
    {:else if juego === 'butifarra'}
      <fieldset>
        <legend>{T.opciones.puntosPartida}</legend>
        {#each [101, 51, 151] as const as p (p)}
          <label><input type="radio" bind:group={butifarra.objetivo} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.sobrefallo}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={butifarra.sobrefalloLibre} data-testid="opcion-sobrefallo" />
          {T.opciones.sobrefalloDesc}
        </label>
      </fieldset>
    {:else if juego === 'golf'}
      <fieldset>
        <legend>{T.opciones.vueltaGolf}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={golfConfig.vuelta} data-testid="vuelta-golf" />
          {T.opciones.vueltaGolfDesc}
        </label>
      </fieldset>
    {:else if juego === 'piramide'}
      <fieldset>
        <legend>{T.opciones.pasadas}</legend>
        {#each [3, 1, null] as const as p (p)}
          <label><input type="radio" bind:group={piramideConfig.pasadas} value={p} /> {T.opciones.pasadasN(p)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'spider'}
      <fieldset>
        <legend>{T.opciones.palosSpider}</legend>
        {#each [1, 2, 4] as p (p)}
          <label><input type="radio" bind:group={spider.palos} value={p} /> {T.opciones.palosN(p)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.repartirConVacias}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={spider.repartirConVacias} />
          {T.opciones.repartirConVaciasDesc}
        </label>
      </fieldset>
    {:else if juego === 'mus'}
      <fieldset>
        <legend>{T.opciones.reyesMus}</legend>
        <label><input type="radio" bind:group={musConfig.reyes} value={8} /> {T.opciones.ochoReyes}</label>
        <label><input type="radio" bind:group={musConfig.reyes} value={4} /> {T.opciones.cuatroReyes}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.puntosJuegoMus}</legend>
        {#each [40, 30] as p (p)}
          <label><input type="radio" bind:group={musConfig.puntos} value={p} /> {T.opciones.piedrasN(p)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.juegosMus}</legend>
        {#each [3, 1, 5] as j (j)}
          <label><input type="radio" bind:group={musConfig.juegos} value={j} /> {T.opciones.juegosN(j)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'pocha'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [4, 3] as n (n)}
          <label><input type="radio" bind:group={pocha.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.duracionPocha}</legend>
        <label><input type="radio" bind:group={pocha.duracion} value="corta" /> {T.opciones.duracionCorta}</label>
        <label><input type="radio" bind:group={pocha.duracion} value="completa" /> {T.opciones.duracionCompleta}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.restriccionRepartidor}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={pocha.restriccionRepartidor} data-testid="restriccion-repartidor" />
          {T.opciones.restriccionRepartidorDesc}
        </label>
      </fieldset>
    {:else if juego === 'cinquillo'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [4, 3, 2] as n (n)}
          <label><input type="radio" bind:group={cinquillo.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manosPartida}</legend>
        {#each [3, 1, 5] as m (m)}
          <label><input type="radio" bind:group={cinquillo.manos} value={m} /> {T.opciones.manosPartidaN(m)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'freecell'}
      <fieldset>
        <legend>{T.opciones.partidaFreeCell}</legend>
        <label><input type="radio" bind:group={freecellModo} value="azar" /> {T.opciones.partidaAzar}</label>
        <label><input type="radio" bind:group={freecellModo} value="numero" /> {T.opciones.partidaNumero}</label>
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
      </fieldset>
      <fieldset>
        <legend>{T.opciones.celdas}</legend>
        {#each [4, 3, 2, 1] as c (c)}
          <label><input type="radio" bind:group={freecell.celdas} value={c} /> {T.opciones.celdasN(c)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.autoFundacion}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={freecell.autoFundacion} />
          {T.opciones.autoFundacionDesc}
        </label>
      </fieldset>
    {:else if juego === 'sieteYMedia'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4] as n (n)}
          <label><input type="radio" bind:group={sieteYMedia.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manosPartida}</legend>
        {#each [10, 5, 20] as m (m)}
          <label><input type="radio" bind:group={sieteYMedia.manos} value={m} /> {T.opciones.manosPartidaN(m)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.fichasIniciales}</legend>
        {#each [50, 20, 100] as f (f)}
          <label><input type="radio" bind:group={sieteYMedia.fichasIniciales} value={f} /> {T.opciones.fichasN(f)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.apuestaMaxima}</legend>
        {#each [10, 5, 20] as a (a)}
          <label><input type="radio" bind:group={sieteYMedia.apuestaMaxima} value={a} /> {T.opciones.apuestaN(a)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.cambioBanca}</legend>
        <label><input type="radio" bind:group={sieteYMedia.cambioBanca} value="rotar" /> {T.opciones.bancaRotar}</label>
        <label><input type="radio" bind:group={sieteYMedia.cambioBanca} value="sieteYMedia" /> {T.opciones.bancaSieteYMedia}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.pagoDoble}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={sieteYMedia.pagoDoble} data-testid="opcion-pago-doble" />
          {T.opciones.pagoDobleDesc}
        </label>
        <label class="casilla">
          <input
            type="checkbox"
            bind:checked={sieteYMedia.dobleCualquiera}
            disabled={!sieteYMedia.pagoDoble}
            data-testid="opcion-doble-cualquiera"
          />
          {T.opciones.dobleCualquieraDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.tapadasSieteYMedia}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={sieteYMedia.tapadas} data-testid="opcion-tapadas" />
          {T.opciones.tapadasSieteYMediaDesc}
        </label>
      </fieldset>
    {:else if juego === 'ohHell'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5, 6, 7] as n (n)}
          <label><input type="radio" bind:group={ohHellConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.subiendoOhHell}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={ohHellConfig.subiendo} data-testid="opcion-subiendo" />
          {T.opciones.subiendoOhHellDesc}
        </label>
      </fieldset>
    {:else if juego === 'tarot'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [3, 4, 5] as n (n)}
          <label><input type="radio" bind:group={tarotConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'kingsCorner'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4] as n (n)}
          <label><input type="radio" bind:group={kingsConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'pesca'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        {#each [2, 3, 4, 5, 6] as n (n)}
          <label><input type="radio" bind:group={pescaConfig.jugadores} value={n} /> {T.opciones.jugadoresN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'bridge'}
      <fieldset>
        <legend>{T.opciones.ciclos}</legend>
        {#each [1, 2, 3] as n (n)}
          <label><input type="radio" bind:group={bridgeConfig.ciclos} value={n} /> {T.opciones.ciclosN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'skat'}
      <fieldset>
        <legend>{T.opciones.rondas}</legend>
        {#each [1, 2, 3] as n (n)}
          <label><input type="radio" bind:group={skatConfig.rondas} value={n} /> {T.opciones.rondasN(n)}</label>
        {/each}
      </fieldset>
    {:else if juego === 'guinote'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={guinote.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label><input type="radio" bind:group={guinote.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.puntosPartida}</legend>
        {#each [101, 51, 151] as p (p)}
          <label><input type="radio" bind:group={guinote.meta} value={p} /> {T.opciones.puntosN(p)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.cambioSieteGuinote}</legend>
        <label><input type="radio" bind:group={guinote.cambioSiete} value="trasGanarBaza" /> {T.opciones.cambioSieteTrasBaza}</label>
        <label><input type="radio" bind:group={guinote.cambioSiete} value="libre" /> {T.opciones.cambioSieteLibre}</label>
        <label><input type="radio" bind:group={guinote.cambioSiete} value="no" /> {T.opciones.cambioNo}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.montar}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={guinote.montarSobreCompanero} />
          {T.opciones.montarArrastreDesc}
        </label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.sobrefallo}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={guinote.sobrefalloLibre} data-testid="opcion-sobrefallo" />
          {T.opciones.sobrefalloDesc}
        </label>
      </fieldset>
    {:else if juego === 'tute'}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={tute.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={tute.jugadores} value={3} data-testid="tute-tres" />
          {T.opciones.tresJugadores}</label
        >
        <label><input type="radio" bind:group={tute.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.cambioSiete}</legend>
        <label><input type="radio" bind:group={tute.cambioSiete} value="trasGanarBaza" /> {T.opciones.cambioSieteTrasBaza}</label>
        <label><input type="radio" bind:group={tute.cambioSiete} value="libre" /> {T.opciones.cambioSieteLibre}</label>
        <label><input type="radio" bind:group={tute.cambioSiete} value="no" /> {T.opciones.cambioNo}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manos}</legend>
        {#each [1, 3, 5] as m (m)}
          <label><input type="radio" bind:group={tute.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </fieldset>
      {#if tute.jugadores === 4}
        <fieldset>
          <legend>{T.opciones.montar}</legend>
          <label class="casilla">
            <input type="checkbox" bind:checked={tute.montarSobreCompanero} />
            {T.opciones.montarDesc}
          </label>
        </fieldset>
      {/if}
      <fieldset>
        <legend>{T.opciones.sobrefallo}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={tute.sobrefalloLibre} data-testid="opcion-sobrefallo" />
          {T.opciones.sobrefalloDesc}
        </label>
      </fieldset>
    {:else}
      <fieldset>
        <legend>{T.opciones.jugadores}</legend>
        <label><input type="radio" bind:group={brisca.jugadores} value={2} /> {T.opciones.dosJugadores}</label>
        <label
          ><input type="radio" bind:group={brisca.jugadores} value={3} data-testid="brisca-tres" />
          {T.opciones.tresBrisca}</label
        >
        <label><input type="radio" bind:group={brisca.jugadores} value={4} /> {T.opciones.cuatroJugadores}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.cambioMuestra}</legend>
        <label><input type="radio" bind:group={brisca.cambioMuestra} value="libre" /> {T.opciones.cambioLibre}</label>
        <label><input type="radio" bind:group={brisca.cambioMuestra} value="trasGanarBaza" /> {T.opciones.cambioTrasBaza}</label>
        <label><input type="radio" bind:group={brisca.cambioMuestra} value="no" /> {T.opciones.cambioNo}</label>
      </fieldset>
      <fieldset>
        <legend>{T.opciones.manos}</legend>
        {#each [1, 3, 5] as m (m)}
          <label><input type="radio" bind:group={brisca.manos} value={m} /> {T.opciones.manosJulepeN(m)}</label>
        {/each}
      </fieldset>
      <fieldset>
        <legend>{T.opciones.arrastre}</legend>
        <label class="casilla">
          <input type="checkbox" bind:checked={brisca.arrastreFinal} />
          {T.opciones.arrastreDesc}
        </label>
      </fieldset>
      {#if brisca.jugadores === 4}
        <fieldset>
          <legend>{T.opciones.senasBrisca}</legend>
          <label class="casilla">
            <input type="checkbox" bind:checked={brisca.senas} data-testid="opcion-senas" />
            {T.opciones.senasBriscaDesc}
          </label>
        </fieldset>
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
    padding: 24px 16px 32px;
  }

  .titulo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }

  h1 {
    font-size: 1.6rem;
  }

  .ayuda {
    width: 100%;
    margin-bottom: 16px;
    border-color: rgb(242 193 78 / 0.6);
    font-weight: 600;
  }

  fieldset {
    margin: 0 0 14px;
    padding: 10px 14px 12px;
    border: 1px solid rgb(255 255 255 / 0.2);
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.15);
  }

  legend {
    padding: 0 6px;
    font-weight: 700;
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

  .botones {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 12px;
    margin-top: 18px;
  }

  .botones > :first-child {
    margin-right: auto;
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
