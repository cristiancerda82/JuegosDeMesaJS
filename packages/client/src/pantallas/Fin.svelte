<script lang="ts">
  import {
    valorPartidaPiquet,
    clasificacionCulo,
    marcadorFinal,
    notacionAjedrez,
    OBJETIVO_GIN_RUMMY,
    totalGenerala,
    esArrastrado,
    vistaArrastrada,
    jugadoresMus,
  } from '@juegos/engine';
  import { columnasBandos, nombresBandos } from '../mesas/bandos';
  import { nombreAsiento, nombreNumerado } from '../mesas/bazas/asientos';
  import { bandoDe, porBando } from '../sesion/sesion-mesa';
  import type { Partida } from '../sesion/partida';
  import DesgloseEscoba from '../mesas/DesgloseEscoba.svelte';
  import ConteoMus from '../mesas/ConteoMus.svelte';
  import ResultadoChinchon from '../mesas/ResultadoChinchon.svelte';
  import ResumenGuinote from '../mesas/ResumenGuinote.svelte';
  import ResumenGuinoteArrastrado from '../mesas/ResumenGuinoteArrastrado.svelte';
  import ResumenHoldem from '../mesas/ResumenHoldem.svelte';
  import ResumenCulo from '../mesas/ResumenCulo.svelte';
  import ResumenCanasta from '../mesas/ResumenCanasta.svelte';
  import ResumenWhist from '../mesas/ResumenWhist.svelte';
  import ResumenSevens from '../mesas/ResumenSevens.svelte';
  import ResumenCasino from '../mesas/ResumenCasino.svelte';
  import ResumenEuchre from '../mesas/ResumenEuchre.svelte';
  import ResumenBigTwo from '../mesas/ResumenBigTwo.svelte';
  import ResumenCribbage from '../mesas/ResumenCribbage.svelte';
  import ResumenBelote from '../mesas/ResumenBelote.svelte';
  import ResumenSchnapsen from '../mesas/ResumenSchnapsen.svelte';
  import ResumenSkat from '../mesas/ResumenSkat.svelte';
  import ResumenBezique from '../mesas/ResumenBezique.svelte';
  import ResumenDoppelkopf from '../mesas/ResumenDoppelkopf.svelte';
  import ResumenTarot from '../mesas/ResumenTarot.svelte';
  import ResumenSueca from '../mesas/ResumenSueca.svelte';
  import ResumenPiquet from '../mesas/ResumenPiquet.svelte';
  import ResumenJass from '../mesas/ResumenJass.svelte';
  import ResumenKlaverjas from '../mesas/ResumenKlaverjas.svelte';
  import ResumenBarbu from '../mesas/ResumenBarbu.svelte';
  import ResumenFiveHundred from '../mesas/ResumenFiveHundred.svelte';
  import ResumenScopa from '../mesas/ResumenScopa.svelte';
  import ResumenCuarenta from '../mesas/ResumenCuarenta.svelte';
  import ResumenPishti from '../mesas/ResumenPishti.svelte';
  import ResumenEcarte from '../mesas/ResumenEcarte.svelte';
  import ResumenTysiacha from '../mesas/ResumenTysiacha.svelte';
  import ResumenSheepshead from '../mesas/ResumenSheepshead.svelte';
  import ResumenRentz from '../mesas/ResumenRentz.svelte';
  import ResumenPolignac from '../mesas/ResumenPolignac.svelte';
  import ResumenBurroBazas from '../mesas/ResumenBurroBazas.svelte';
  import ResumenManilla from '../mesas/ResumenManilla.svelte';
  import ResumenTuteGanaPierde from '../mesas/ResumenTuteGanaPierde.svelte';
  import ResumenCuarentaYTres from '../mesas/ResumenCuarentaYTres.svelte';
  import ResumenCuatroSeises from '../mesas/ResumenCuatroSeises.svelte';
  import ResumenCirulla from '../mesas/ResumenCirulla.svelte';
  import ResumenRams from '../mesas/ResumenRams.svelte';
  import ResumenBourre from '../mesas/ResumenBourre.svelte';
  import ResumenTresillo from '../mesas/ResumenTresillo.svelte';
  import ResumenConquian from '../mesas/ResumenConquian.svelte';
  import ResumenTreintaYUno from '../mesas/ResumenTreintaYUno.svelte';
  import ResumenTwentyNine from '../mesas/ResumenTwentyNine.svelte';
  import ResumenBriscolaChiamata from '../mesas/ResumenBriscolaChiamata.svelte';
  import ResumenHandAndFoot from '../mesas/ResumenHandAndFoot.svelte';
  import ResumenTressette from '../mesas/ResumenTressette.svelte';
  import ResumenSchafkopf from '../mesas/ResumenSchafkopf.svelte';
  import ResumenTruco from '../mesas/ResumenTruco.svelte';
  import ResumenPreference from '../mesas/ResumenPreference.svelte';
  import ResumenBridge from '../mesas/ResumenBridge.svelte';
  import ResumenOhHell from '../mesas/ResumenOhHell.svelte';
  import { nombresBandoCasino } from '../mesas/casino';
  import ResumenRummy500 from '../mesas/ResumenRummy500.svelte';
  import ResumenGinRummy from '../mesas/ResumenGinRummy.svelte';
  import ResumenBlackjack from '../mesas/ResumenBlackjack.svelte';
  import ResumenPicas from '../mesas/ResumenPicas.svelte';
  import ResumenOchoLoco from '../mesas/ResumenOchoLoco.svelte';
  import ResultadoSieteYMedia from '../mesas/ResultadoSieteYMedia.svelte';
  import ResumenPinacle from '../mesas/ResumenPinacle.svelte';
  import ResumenButifarra from '../mesas/ResumenButifarra.svelte';
  import ResumenTruc from '../mesas/ResumenTruc.svelte';
  import ResumenJulepe from '../mesas/ResumenJulepe.svelte';
  import ResumenTomate from '../mesas/ResumenTomate.svelte';
  import ResumenTuteSubastado from '../mesas/ResumenTuteSubastado.svelte';
  import ResumenCuatrola from '../mesas/ResumenCuatrola.svelte';
  import ResumenRemigio from '../mesas/ResumenRemigio.svelte';
  import ResumenBoston from '../mesas/ResumenBoston.svelte';
  import { formatoTiempo } from '../mesas/tiempo';
  import { anuncios } from '../anuncios/anuncios.svelte';
  import type { Continuacion } from '../anuncios/reglas';
  import { T } from '../textos';

  interface Props {
    partida: Partida;
    revancha: () => void;
    menu: () => void;
    /** En red, solo el anfitrión pide la revancha: los demás la esperan. */
    esperaRevancha?: boolean;
  }

  let { partida, revancha, menu, esperaRevancha = false }: Props = $props();

  /** El intersticial, si toca, va entre el botón y lo que hace (spec anuncios). */
  async function continuar(continuacion: Continuacion, seguir: () => void) {
    await anuncios.antesDeContinuar(continuacion, partida.sesion.red !== null);
    seguir();
  }

  const fin = $derived(partida.sesion.fin!);
  /** Asiento y bando del jugador: el fin se ve desde él. */
  const yo = $derived(partida.sesion.asiento);
  const mio = $derived(bandoDe(yo) as 0 | 1);

  const titulo = $derived.by(() => {
    if (
      partida.id === 'klondike' ||
      partida.id === 'freecell' ||
      partida.id === 'spider' ||
      partida.id === 'piramide' ||
      partida.id === 'golf' ||
      partida.id === 'tripeaks' ||
      partida.id === 'yukon' ||
      partida.id === 'canfield' ||
      partida.id === 'cuarentaLadrones' ||
      partida.id === 'scorpion' ||
      partida.id === 'belleLucie'
    ) {
      return partida.sesion.vista.situacion === 'victoria' ? T.fin.solitarioGanado : T.fin.abandono;
    }
    if (partida.id === 'burro') {
      return fin.ganadores.includes(yo) ? T.burro.librado : T.burro.eresBurro;
    }
    if (partida.id === 'burroBazas') {
      const vista = partida.sesion.vista;
      if ((vista.penalizaciones[yo] ?? 0) >= vista.config.limite) return T.burro.eresBurro;
      return fin.ganadores.includes(yo) ? T.fin.victoria : T.burro.librado;
    }
    if (fin.empate) return T.fin.empate;
    return fin.ganadores.includes(yo) ? T.fin.victoria : T.fin.derrota;
  });

  // En el Chinchón y la Siete y media cada uno juega por su cuenta: no hay parejas.
  const parejas = $derived(
    partida.id === 'bridge' ||
    partida.id === 'twentyNine' ||
    partida.id === 'handAndFoot' ||
    (partida.id !== 'klondike' &&
      partida.id !== 'freecell' &&
      partida.id !== 'spider' &&
      partida.id !== 'piramide' &&
      partida.id !== 'golf' &&
      partida.id !== 'tripeaks' &&
      partida.id !== 'yukon' &&
      partida.id !== 'canfield' &&
      partida.id !== 'cuarentaLadrones' &&
      partida.id !== 'scorpion' &&
      partida.id !== 'belleLucie' &&
      partida.id !== 'chinchon' &&
      partida.id !== 'sieteYMedia' &&
      partida.id !== 'cinquillo' &&
      partida.id !== 'sevens' &&
      partida.id !== 'casino' &&
      partida.id !== 'durak' &&
      partida.id !== 'bigTwo' &&
      partida.id !== 'cribbage' &&
      partida.id !== 'ohHell' &&
      partida.id !== 'pesca' &&
      partida.id !== 'kingsCorner' &&
      partida.id !== 'bezique' &&
      partida.id !== 'doppelkopf' &&
      partida.id !== 'tarot' &&
      partida.id !== 'piquet' &&
      partida.id !== 'ecarte' &&
      partida.id !== 'tysiacha' &&
      partida.id !== 'sheepshead' &&
      partida.id !== 'rentz' &&
      partida.id !== 'polignac' &&
      partida.id !== 'bourre' &&
      partida.id !== 'tresillo' &&
      partida.id !== 'conquian' &&
      partida.id !== 'treintaYUno' &&
      partida.id !== 'briscolaChiamata' &&
      partida.id !== 'barbu' &&
      partida.id !== 'schafkopf' &&
      partida.id !== 'preference' &&
      partida.id !== 'pocha' &&
      partida.id !== 'mus' &&
      partida.id !== 'corazones' &&
      partida.id !== 'burro' &&
      partida.id !== 'burroBazas' &&
      partida.id !== 'tuteGanaPierde' &&
      partida.id !== 'cuarentaYTres' &&
      partida.id !== 'cuatroSeises' &&
      partida.id !== 'rams' &&
      partida.id !== 'julepe' &&
      partida.id !== 'remigio' &&
      partida.id !== 'escaleraCuarenta' &&
      partida.id !== 'boston' &&
      partida.id !== 'tuteSubastado' &&
      partida.id !== 'cuatrola' &&
      partida.id !== 'mentiroso' &&
      partida.id !== 'ochoLoco' &&
      partida.id !== 'blackjack' &&
      partida.id !== 'ginRummy' &&
      partida.id !== 'rummy500' &&
      partida.id !== 'holdem' &&
      partida.id !== 'pokerCinco' &&
      partida.id !== 'casitaRobada' &&
      partida.id !== 'culo' &&
      partida.id !== 'cuatroEnRaya' &&
      partida.id !== 'domino' &&
      partida.id !== 'matador' &&
      partida.id !== 'trenMexicano' &&
      partida.id !== 'garrafina' &&
      partida.id !== 'generala' &&
      partida.id !== 'poquerDados' &&
      partida.id !== 'dudo' &&
      partida.id !== 'farkle' &&
      partida.id !== 'cerdo' &&
      partida.id !== 'reversi' &&
      partida.id !== 'molino' &&
      partida.id !== 'damas' &&
      partida.id !== 'backgammon' &&
      partida.id !== 'plakoto' &&
      partida.id !== 'fevga' &&
      partida.id !== 'ajedrez' &&
      partida.id !== 'continental' &&
      partida.id !== 'tamalou' &&
      partida.id !== 'eleusis' &&
      partida.id !== 'giley' &&
      partida.id !== 'tomate' &&
      partida.id !== 'pokerChino' &&
      partida.id !== 'omaha' &&
      !(partida.id === 'guinote' && esArrastrado(partida.sesion.vista.config)) &&
      partida.sesion.vista.config.jugadores === 4),
  );

  /** En el Chinchón: nombres por asiento y clasificación por puntos. */
  const nombreChinchon = (asiento: number, jugadores: number) =>
    nombreNumerado(asiento, jugadores, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival);
  const lados = $derived(
    parejas ? [T.brisca.nosotros, T.brisca.ellos] : [T.brisca.tu, T.brisca.rival],
  );

  /** En el Tute, la mano que terminó por tute y el bando que lo cantó. */
  const tuteFinal = $derived.by(() => {
    if (partida.id !== 'tute') return null;
    const ultima = partida.sesion.vista.resultadosManos.at(-1);
    if (!ultima?.tute || ultima.ganador === null) return null;
    return nombresBandos(partida.sesion.vista.config, yo, partida.sesion.red)[ultima.ganador]!;
  });
</script>

<div class="velo">
  <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-titulo" data-testid="fin">
    <h2 id="fin-titulo">{titulo}</h2>
    {#if fin.anticipado}
      <p class="nota anticipada" data-testid="fin-anticipado">
        <b>{T.fin.anticipada}</b>. {T.fin.anticipadaExplica}
      </p>
    {/if}

    {#if partida.id === 'klondike' || partida.id === 'yukon' || partida.id === 'canfield' || partida.id === 'cuarentaLadrones' || partida.id === 'scorpion' || partida.id === 'belleLucie'}
      <p>{T.fin.resumenKlondike(partida.sesion.vista.movimientos, formatoTiempo(partida.sesion.tiempoMs()))}</p>
    {:else if partida.id === 'tripeaks'}
      {@const vista = partida.sesion.vista}
      <p data-testid="puntos-tripeaks">{T.tripeaks.puntosFin(vista.puntos)}</p>
      {#if vista.situacion === 'victoria'}
        <p data-testid="resumen-tripeaks">
          {T.fin.resumenGolf(vista.movimientos, formatoTiempo(partida.sesion.tiempoMs()))}
        </p>
      {/if}
    {:else if partida.id === 'golf'}
      <p data-testid="resumen-golf">
        {T.fin.resumenGolf(partida.sesion.vista.movimientos, formatoTiempo(partida.sesion.tiempoMs()))}
      </p>
    {:else if partida.id === 'piramide'}
      <p data-testid="resumen-piramide">
        {T.fin.resumenPiramide(partida.sesion.vista.movimientos, formatoTiempo(partida.sesion.tiempoMs()))}
      </p>
    {:else if partida.id === 'spider'}
      {@const vista = partida.sesion.vista}
      <p data-testid="resumen-spider">
        {T.fin.resumenSpider(vista.completadas.length, vista.movimientos, formatoTiempo(partida.sesion.tiempoMs()))}
      </p>
    {:else if partida.id === 'freecell'}
      {@const vista = partida.sesion.vista}
      <p data-testid="resumen-freecell">
        {T.fin.resumenFreeCell(vista.numero, vista.movimientos, formatoTiempo(partida.sesion.tiempoMs()))}
      </p>
    {:else if partida.id === 'escoba'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <DesgloseEscoba
          resultado={ultima}
          columnas={columnasBandos(vista.config, yo, partida.sesion.red)}
          totales={vista.puntosPartida}
        />
      {/if}
    {:else if partida.id === 'scopa'}
      {@const ultima = partida.sesion.vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenScopa
          resultado={ultima}
          columnas={columnasBandos(partida.sesion.vista.config, yo, partida.sesion.red)}
        />
      {/if}
    {:else if partida.id === 'cirulla'}
      {@const ultima = partida.sesion.vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCirulla
          resultado={ultima}
          columnas={columnasBandos(partida.sesion.vista.config, yo, partida.sesion.red)}
        />
      {/if}
    {:else if partida.id === 'cuarenta'}
      {@const ultima = partida.sesion.vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCuarenta resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
    {:else if partida.id === 'pishti'}
      {@const ultima = partida.sesion.vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenPishti
          resultado={ultima}
          columnas={columnasBandos(partida.sesion.vista.config, yo, partida.sesion.red)}
        />
      {/if}
    {:else if partida.id === 'tressette'}
      {@const ultima = partida.sesion.vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenTressette resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
    {:else if partida.id === 'guinote'}
      {@const vista = partida.sesion.vista}
      {#if vistaArrastrada(vista)}
        {@const ultima = vista.resultadosManos.at(-1)}
        {@const n = vista.config.jugadores}
        {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN)}
        {#if ultima}
          <ResumenGuinoteArrastrado resultado={ultima} {yo} {nombre} />
        {/if}
        <table data-testid="clasificacion-guinote-arrastrado">
          <caption>{T.guinote.clasificacion}</caption>
          <tbody>
            {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.totales[b]! - vista.totales[a]!) as a, i (a)}
              <tr><th scope="row">{nombre(a)}</th><td data-testid="tantos-fin-{i}">{vista.totales[a]}</td></tr>
            {/each}
          </tbody>
        </table>
        <p class="nota" data-testid="fin-guinote">
          {T.fin.manosJugadasDeVueltas(vista.resultadosManos.length)}
        </p>
      {:else}
        {@const ultima = vista.resultadosManos.at(-1)}
        {#if ultima}
          <ResumenGuinote resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
        {/if}
        <p class="nota" data-testid="fin-guinote">
          {T.fin.manosJugadasDeVueltas(vista.resultadosManos.length)}
        </p>
      {/if}
    {:else if partida.id === 'mus'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ConteoMus resultado={ultima} config={vista.config} conCartas={false} {yo} red={partida.sesion.red} />
      {/if}
      {#if jugadoresMus(vista.config) === 4}
        <table>
          <caption>{T.mus.clasificacion}</caption>
          <tbody>
            <tr><th scope="row">{T.mus.nosotros}</th><td data-testid="juegos-0">{vista.juegos[mio]}</td></tr>
            <tr><th scope="row">{T.mus.ellos}</th><td data-testid="juegos-1">{vista.juegos[1 - mio]}</td></tr>
          </tbody>
        </table>
      {:else}
        {@const n = jugadoresMus(vista.config)}
        <table data-testid="clasificacion-mus">
          <caption>{T.mus.clasificacion}</caption>
          <tbody>
            {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.juegos[b]! - vista.juegos[a]!) as a, i (a)}
              <tr
                ><th scope="row">{nombreAsiento(a, n, yo, partida.sesion.red)}</th><td data-testid="juegos-{i}"
                  >{vista.juegos[a]}</td
                ></tr
              >
            {/each}
          </tbody>
        </table>
      {/if}
    {:else if partida.id === 'pocha'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table>
        <caption>{T.pocha.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.totales[b]! - vista.totales[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.totales[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'corazones'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.totales.length}
      <table>
        <caption>{T.corazones.clasificacion}</caption>
        <tbody>
          {#each vista.totales.map((_, a) => a).sort((a, b) => vista.totales[a]! - vista.totales[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.totales[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'burro'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const burro = vista.letras.findIndex((l) => l >= T.burro.palabra.length)}
      {#if burro !== -1 && burro !== yo}
        <p data-testid="quien-burro">{T.burro.esBurro(nombreChinchon(burro, n))}</p>
      {/if}
      <table>
        <caption>{T.burro.letrasCol}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.letras[a]! - vista.letras[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td class="letras" data-testid="letras-{a}">{T.burro.letras(vista.letras[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'burroBazas'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const n = vista.config.jugadores}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenBurroBazas resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="penalizaciones-burro-bazas">
        <caption>{T.burroBazas.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.penalizaciones[a]! - vista.penalizaciones[b]!) as a, i (a)}
            <tr
              ><th scope="row">{nombre(a)}</th><td data-testid="penalizaciones-fin-{i}">{vista.penalizaciones[a]}</td></tr
            >
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'tuteGanaPierde'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const n = vista.config.jugadores}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenTuteGanaPierde resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="penalizaciones-tute-gana-pierde">
        <caption>{T.burroBazas.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.penalizaciones[a]! - vista.penalizaciones[b]!) as a, i (a)}
            <tr
              ><th scope="row">{nombre(a)}</th><td data-testid="penalizaciones-fin-{i}">{vista.penalizaciones[a]}</td></tr
            >
          {/each}
        </tbody>
      </table>
      <p class="nota" data-testid="fin-tute-gana-pierde">{T.fin.manosJugadas(vista.resultadosManos.length)}</p>
    {:else if partida.id === 'cuarentaYTres'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 3, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenCuarentaYTres resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="saldos-cuarenta-y-tres">
        <caption>{T.cuarentaYTres.clasificacion}</caption>
        <tbody>
          {#each [0, 1, 2].sort((a, b) => vista.saldos[b]! - vista.saldos[a]!) as a, i (a)}
            <tr
              ><th scope="row">{nombre(a)}</th><td data-testid="saldo-fin-{i}">{T.cuarentaYTres.saldo(vista.saldos[a]!)}</td></tr
            >
          {/each}
        </tbody>
      </table>
      <p class="nota" data-testid="fin-cuarenta-y-tres">{T.cuarentaYTres.manosJugadas(vista.resultadosManos.length)}</p>
    {:else if partida.id === 'cuatroSeises'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}
      {#if ultima}
        <ResumenCuatroSeises resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="fichas-cuatro-seises">
        <caption>{T.cuatroSeises.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.saldos[b]! - vista.saldos[a]!) as a, i (a)}
            <tr
              ><th scope="row">{nombre(a)}</th><td data-testid="fichas-fin-{i}">{T.cuatroSeises.signo(vista.saldos[a]!)}</td></tr
            >
          {/each}
        </tbody>
      </table>
      <p class="nota" data-testid="fin-cuatro-seises">{T.cuatroSeises.manosJugadas(vista.resultadosManos.length)}</p>
    {:else if partida.id === 'rams'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN)}
      {@const orden = (a: number) => vista.terminoEn[a] ?? Number.POSITIVE_INFINITY}
      {#if ultima}
        <ResumenRams resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="clasificacion-rams">
        <caption>{T.rams.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => orden(a) - orden(b)) as a, i (a)}
            <tr
              ><th scope="row">{nombre(a)}</th><td data-testid="termino-{i}">{T.rams.manoFin(vista.terminoEn[a] ?? null)}</td></tr
            >
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'cinquillo'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table>
        <caption>{T.cinquillo.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.totales[a]! - vista.totales[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.totales[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'sieteYMedia'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResultadoSieteYMedia resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.sieteYMedia.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="fichas-{a}">{T.sieteYMedia.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'remigio'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenRemigio resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.remigio.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[a]! - vista.puntos[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="clasificacion-{a}">
                {vista.eliminados[a] ? T.remigio.eliminado : T.remigio.puntos(vista.puntos[a]!)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'crapette'}
      {@const vista = partida.sesion.vista}
      {#if vista.bloqueada}<p class="nota" data-testid="crapette-bloqueada">{T.crapette.bloqueada}</p>{/if}
      <table data-testid="clasificacion-crapette">
        <caption>{T.crapette.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="quedan-{i}">{T.crapette.quedan(vista.crapettes[a]!.cartas + vista.mazos[a]! + vista.pozos[a]!.length)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'giley'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ganador = vista.eliminados.findIndex((x) => !x)}
      <table data-testid="clasificacion-giley">
        <caption>{T.holdem.clasificacion}</caption>
        <tbody>
          {#each [ganador, ...[...vista.eliminacion].reverse()] as a, i (a)}
            <tr>
              <th scope="row">{i + 1}.º</th>
              <td data-testid="posicion-{a}">{nombreChinchon(a, n)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'eleusis'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="tabla-eleusis">
        <caption>{T.remigio.clasificacion}</caption>
        <thead>
          <tr>
            <th scope="col">{T.eleusis.regla}</th>
            {#each Array.from({ length: n }, (_, a) => a) as a (a)}<th scope="col">{nombreChinchon(a, n)}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each vista.resultadosRondas as r, i (i)}
            <tr>
              <th scope="row">{T.eleusis.reglas[r.regla]}</th>
              {#each r.puntosRonda as p, a (a)}<td>{p}</td>{/each}
            </tr>
          {/each}
          <tr>
            <th scope="row">{T.continental.total}</th>
            {#each vista.puntos as p, a (a)}<td data-testid="total-{a}"><strong>{p}</strong></td>{/each}
          </tr>
        </tbody>
      </table>
    {:else if partida.id === 'tamalou'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="tabla-tamalou">
        <caption>{T.remigio.clasificacion}</caption>
        <thead>
          <tr>
            <th scope="col">{T.tamalou.rondaCorta}</th>
            {#each Array.from({ length: n }, (_, a) => a) as a (a)}<th scope="col">{nombreChinchon(a, n)}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each vista.resultadosRondas as r, i (i)}
            <tr>
              <th scope="row">{i + 1}</th>
              {#each r.puntosRonda as p, a (a)}<td>{p}</td>{/each}
            </tr>
          {/each}
          <tr>
            <th scope="row">{T.continental.total}</th>
            {#each vista.puntos as p, a (a)}<td data-testid="total-{a}"><strong>{p}</strong></td>{/each}
          </tr>
        </tbody>
      </table>
    {:else if partida.id === 'continental'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="tabla-continental">
        <caption>{T.remigio.clasificacion}</caption>
        <thead>
          <tr>
            <th scope="col">{T.continental.manoCorta}</th>
            {#each Array.from({ length: n }, (_, a) => a) as a (a)}<th scope="col">{nombreChinchon(a, n)}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each vista.resultadosManos as r, i (i)}
            <tr>
              <th scope="row">{T.continental.contrato(r.contrato.join(''))}</th>
              {#each r.puntosMano as p, a (a)}<td>{p}</td>{/each}
            </tr>
          {/each}
          <tr>
            <th scope="row">{T.continental.total}</th>
            {#each vista.puntos as p, a (a)}<td data-testid="total-{a}"><strong>{p}</strong></td>{/each}
          </tr>
        </tbody>
      </table>
    {:else if partida.id === 'ajedrez'}
      {@const vista = partida.sesion.vista}
      <p class="motivo-ajedrez" data-testid="motivo-ajedrez">{T.ajedrez.motivo(vista.fin?.motivo ?? 'acuerdo')}</p>
      <ol class="jugadas-ajedrez" data-testid="jugadas-final">
        {#each vista.jugadas as j, i (i)}
          <li>{i % 2 === 0 ? `${i / 2 + 1}. ` : ''}{notacionAjedrez(j.notacion, T.ajedrez.letras)}</li>
        {/each}
      </ol>
    {:else if partida.id === 'backgammon' || partida.id === 'plakoto' || partida.id === 'fevga'}
      {@const vista = partida.sesion.vista}
      <table data-testid="clasificacion-backgammon">
        <caption>{T.backgammon.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="puntos-final-{i}">{T.backgammon.puntos(vista.marcador[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'damas'}
      {@const vista = partida.sesion.vista}
      <table data-testid="clasificacion-damas">
        <caption>{T.damas.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="piezas-final-{i}">{T.damas.piezas(vista.piezas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'molino'}
      {@const vista = partida.sesion.vista}
      <table data-testid="clasificacion-molino">
        <caption>{T.molino.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="fichas-final-{i}">{T.molino.fichas(vista.puntos.filter((d) => d === a).length + vista.porPoner[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'reversi'}
      {@const vista = partida.sesion.vista}
      <table data-testid="clasificacion-reversi">
        <caption>{T.reversi.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="fichas-final-{i}">{T.reversi.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'generala'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {#if vista.servida !== null}
        <p class="nota" data-testid="generala-servida">{T.generala.ganoServida(nombreNumerado(vista.servida, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival))}</p>
      {/if}
      <table data-testid="clasificacion-generala">
        <caption>{T.generala.clasificacion}</caption>
        <tbody>
          {#each vista.hojas as hoja, a (a)}
            <tr>
              <th scope="row">{nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="total-{a}">{T.generala.puntos(totalGenerala(hoja))}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'domino'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="clasificacion-domino">
        <caption>{T.domino.clasificacion}</caption>
        <tbody>
          {#each vista.marcador as puntos, b (b)}
            <tr>
              <th scope="row"
                >{vista.config.parejas
                  ? b === yo % 2
                    ? T.brisca.nosotros
                    : T.brisca.ellos
                  : nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th
              >
              <td data-testid="puntos-bando-{b}">{T.domino.puntos(puntos)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'matador'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="clasificacion-matador">
        <caption>{T.domino.clasificacion}</caption>
        <tbody>
          {#each vista.marcador as puntos, b (b)}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="puntos-bando-{b}">{T.domino.puntos(puntos)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'poquerDados'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <!-- Gana quien llega antes a las rondas: de más a menos rondas ganadas. -->
      {@const orden = vista.rondasGanadas.map((_, b) => b).sort((x, y) => vista.rondasGanadas[y]! - vista.rondasGanadas[x]!)}
      <table data-testid="clasificacion-poquer">
        <caption>{T.poquerDados.clasificacion}</caption>
        <tbody>
          {#each orden as b (b)}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="rondas-{b}">{T.poquerDados.rondasN(vista.rondasGanadas[b]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'dudo'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <!-- Primero los que conservan dados, de más a menos, y luego los eliminados, del último al primero. -->
      {@const vivos = vista.cuantos.map((_, b) => b).filter((b) => vista.cuantos[b]! > 0).sort((x, y) => vista.cuantos[y]! - vista.cuantos[x]!)}
      {@const orden = [...vivos, ...[...vista.eliminados].reverse()]}
      <table data-testid="clasificacion-dudo">
        <caption>{T.dudo.clasificacion}</caption>
        <tbody>
          {#each orden as b (b)}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="dados-{b}">{vista.cuantos[b]! > 0 ? T.dudo.dadosN(vista.cuantos[b]!) : T.dudo.fuera}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'farkle'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <!-- Gana quien llega a la meta: de más a menos puntos. -->
      {@const orden = vista.marcador.map((_, b) => b).sort((x, y) => vista.marcador[y]! - vista.marcador[x]!)}
      <table data-testid="clasificacion-farkle">
        <caption>{T.farkle.clasificacion}</caption>
        <tbody>
          {#each orden as b (b)}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="puntos-{b}">{T.farkle.puntos(vista.marcador[b]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'cerdo'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ganador = fin.ganadores[0]}
      <!-- De más a menos puntos, con el ganador primero (con empate, el que llegó antes). -->
      {@const orden = vista.marcador
        .map((_, b) => b)
        .sort((x, y) => Number(y === ganador) - Number(x === ganador) || vista.marcador[y]! - vista.marcador[x]!)}
      <table data-testid="clasificacion-cerdo">
        <caption>{T.cerdo.clasificacion}</caption>
        <tbody>
          {#each orden as b (b)}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="puntos-{b}">{T.cerdo.puntos(vista.marcador[b]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'garrafina'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <!-- Gana quien más suma: de más a menos. -->
      {@const orden = vista.marcador.map((_, b) => b).sort((x, y) => vista.marcador[y]! - vista.marcador[x]!)}
      <table data-testid="clasificacion-garrafina">
        <caption>{T.domino.clasificacion}</caption>
        <tbody>
          {#each orden as b (b)}
            {@const puntos = vista.marcador[b]!}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="puntos-bando-{b}">{T.domino.puntos(puntos)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'trenMexicano'}      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <!-- Gana quien menos suma: de menos a más. -->
      {@const orden = vista.marcador.map((_, b) => b).sort((x, y) => vista.marcador[x]! - vista.marcador[y]!)}
      <table data-testid="clasificacion-tren">
        <caption>{T.domino.clasificacion}</caption>
        <tbody>
          {#each orden as b (b)}
            {@const puntos = vista.marcador[b]!}
            <tr>
              <th scope="row">{nombreNumerado(b, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}</th>
              <td data-testid="puntos-bando-{b}">{T.domino.puntos(puntos)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'cuatroEnRaya'}
      {@const vista = partida.sesion.vista}
      <table data-testid="clasificacion-cuatro">
        <caption>{T.cuatroEnRaya.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="rondas-ganadas-{i}">{T.cuatroEnRaya.rondasN(vista.marcador[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'boston'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 4, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenBoston resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="clasificacion-boston">
        <caption>{T.boston.clasificacion}</caption>
        <tbody>
          {#each [0, 1, 2, 3].sort((a, b) => vista.saldos[b]! - vista.saldos[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="fichas-fin-{i}">{T.boston.saldo(vista.saldos[a]!)}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'escaleraCuarenta'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenRemigio resultado={{ ...ultima, remigio: false }} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table data-testid="clasificacion-escalera">
        <caption>{T.remigio.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[a]! - vista.puntos[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="clasificacion-{a}">
                {vista.eliminados[a] ? T.remigio.eliminado : T.remigio.puntos(vista.puntos[a]!)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'sevens'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenSevens resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.sevens.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.totales[a]! - vista.totales[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.totales[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'durak'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <p class="durak" data-testid="quien-durak">
        {vista.durak === null ? T.durak.sinDurak : T.durak.esDurak(nombreChinchon(vista.durak, n))}
      </p>
      <table>
        <caption>{T.durak.ordenSalida}</caption>
        <tbody>
          {#each vista.salidos as a, i (a)}
            <tr>
              <th scope="row">{i + 1}.º</th>
              <td data-testid="salida-{i}">{nombreChinchon(a, n)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'casino'}
      {@const vista = partida.sesion.vista}
      {@const nombres = nombresBandoCasino(vista.config, yo, partida.sesion.red)}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCasino resultado={ultima} {nombres} />
      {/if}
      <table>
        <caption>{T.casino.clasificacion}</caption>
        <tbody>
          {#each nombres.map((_, b) => b).sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as b (b)}
            <tr>
              <th scope="row">{nombres[b]}</th>
              <td data-testid="total-{b}">{vista.puntos[b]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'cribbage'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCribbage resultado={ultima} nombre={(a) => nombreChinchon(a, 2)} />
      {/if}
      <table>
        <caption>{T.cribbage.clasificacion}</caption>
        <tbody>
          {#each [yo, 1 - yo] as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, 2)}</th>
              <td data-testid="total-{a}">{vista.puntos[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'bigTwo'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenBigTwo resultado={ultima} nombre={(a) => nombreChinchon(a, 4)} />
      {/if}
      <table>
        <caption>{T.bigTwo.clasificacion}</caption>
        <tbody>
          {#each [0, 1, 2, 3].sort((a, b) => vista.totales[a]! - vista.totales[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, 4)}</th>
              <td data-testid="total-{a}">{vista.totales[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'spiteMalice'}
      {@const vista = partida.sesion.vista}
      <table data-testid="montones-fin">
        <caption>{T.spite.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr>
              <th scope="row">{nombreAsiento(a, 2, yo, partida.sesion.red)}</th>
              <td data-testid="monton-fin-{i}">{vista.montones[a]!.cartas}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'ohHell'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenOhHell resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.ohHell.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.puntos[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'skat'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreAsiento(a, 3, yo, partida.sesion.red)}
      {#if ultima}
        <ResumenSkat resultado={ultima} {yo} {nombre} />
      {/if}
      <table>
        <caption>{T.skat.clasificacion}</caption>
        <tbody>
          {#each [0, 1, 2].sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as a (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{a}">{vista.puntos[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'schnapsen' || partida.id === 'sixtySix'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreAsiento(a, 2, yo, partida.sesion.red)}
      {#if ultima}
        <ResumenSchnapsen resultado={ultima} {yo} {nombre} />
      {/if}
      <table>
        <caption>{T.schnapsen.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.puntos[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'bezique'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreAsiento(a, 2, yo, partida.sesion.red)}
      {#if ultima}
        <ResumenBezique resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-bezique">
        <caption>{T.bezique.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.puntos[a as 0 | 1]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'doppelkopf'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 4, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenDoppelkopf resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-doppelkopf">
        <caption>{T.doppelkopf.clasificacion}</caption>
        <tbody>
          {#each [0, 1, 2, 3].sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as a (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{a}">{vista.puntos[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'tarot'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenTarot resultado={ultima} {yo} {n} {nombre} />
      {/if}
      <table data-testid="puntos-tarot">
        <caption>{T.tarot.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as a (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{a}">{vista.puntos[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'piquet'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreAsiento(a, 2, yo, partida.sesion.red)}
      {#if ultima}
        <ResumenPiquet resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-piquet">
        <caption>{T.piquet.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.puntos[a as 0 | 1]}</td></tr>
          {/each}
        </tbody>
      </table>
      {#if vista.puntos[0] !== vista.puntos[1]}
        <p data-testid="valor-partida">{T.piquet.valorPartida(valorPartidaPiquet(vista.puntos))}</p>
      {/if}
    {:else if partida.id === 'ecarte'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreAsiento(a, 2, yo, partida.sesion.red)}
      {#if ultima}
        <ResumenEcarte resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-ecarte">
        <caption>{T.ecarte.clasificacion}</caption>
        <tbody>
          {#each [yo, yo === 0 ? 1 : 0] as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.puntos[a as 0 | 1]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'bourre'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 5, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenBourre resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-bourre">
        <caption>{T.bourre.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2, 3, 4]].sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.fichas[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'treintaYUno'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosRondas.at(-1)}
      {@const n = vista.config.jugadores}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}
      {#if ultima}
        <ResumenTreintaYUno resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-treinta">
        <caption>{T.treinta.clasificacion}</caption>
        <tbody>
          {#each vista.vidas.map((_, a) => a).sort((a, b) => vista.vidas[b]! - vista.vidas[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.vidas[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'conquian'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 2, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}
      {#if ultima}
        <ResumenConquian resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-conquian">
        <caption>{T.conquian.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1]].sort((a, b) => vista.ganadas[b]! - vista.ganadas[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.ganadas[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'tresillo'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 3, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenTresillo resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-tresillo">
        <caption>{T.tresillo.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2]].sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.fichas[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'rentz'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 4, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenRentz resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-rentz">
        <caption>{T.rentz.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2, 3]].sort((a, b) => vista.totales[b]! - vista.totales[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.totales[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'polignac'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const n = vista.config.jugadores}
      {@const nombre = (a: number) => nombreNumerado(a, n, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenPolignac resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-polignac">
        <caption>{T.polignac.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.totales[b]! - vista.totales[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.totales[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'sheepshead'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 5, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenSheepshead resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-sheepshead">
        <caption>{T.sheepshead.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2, 3, 4]].sort((a, b) => vista.marcador[b]! - vista.marcador[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.marcador[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'tysiacha'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 3, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenTysiacha resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-tysiacha">
        <caption>{T.tysiacha.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2]].sort((a, b) => vista.marcador[b]! - vista.marcador[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.marcador[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'barbu'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 4, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenBarbu resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-barbu">
        <caption>{T.barbu.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2, 3]].sort((a, b) => vista.totales[b]! - vista.totales[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.totales[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'preference'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 3, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenPreference resultado={ultima} {yo} {nombre} cierre />
      {/if}
    {:else if partida.id === 'schafkopf'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 4, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenSchafkopf resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="fichas-schafkopf">
        <caption>{T.schafkopf.clasificacion}</caption>
        <tbody>
          {#each [...[0, 1, 2, 3]].sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="fichas-fin-{i}">{vista.fichas[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'kingsCorner'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="cartas-fin">
        <caption>{T.kings.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.cartasEnMano[a]! - vista.cartasEnMano[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.cartasEnMano[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'pesca'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="cuartetos-fin">
        <caption>{T.pesca.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.cuartetos[b]!.length - vista.cuartetos[a]!.length) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{vista.cuartetos[a]!.length}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'bridge'}
      {@const vista = partida.sesion.vista}
      <ResumenBridge
        resultados={vista.resultadosManos}
        lados={[lados[0]!, lados[1]!]}
        bando={mio}
        nombre={(a) => nombreAsiento(a, 4, yo, partida.sesion.red)}
      />
      <table>
        <caption>{T.bridge.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'belote'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenBelote
          resultado={ultima}
          lados={[lados[0]!, lados[1]!]}
          bando={mio}
          nombre={(a) => nombreAsiento(a, 4, yo, partida.sesion.red)}
        />
      {/if}
      <table>
        <caption>{T.belote.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'euchre'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenEuchre
          resultado={ultima}
          lados={[lados[0]!, lados[1]!]}
          bando={mio}
          nombre={(a) => nombreAsiento(a, 4, yo, partida.sesion.red)}
        />
      {/if}
      <table>
        <caption>{T.euchre.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'whist'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenWhist resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <table>
        <caption>{T.whist.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="juegos-fin-0">{T.whist.juegos(vista.juegos[mio])}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="juegos-fin-1">{T.whist.juegos(vista.juegos[1 - mio]!)}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'fiveHundred'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenFiveHundred
          resultado={ultima}
          lados={[lados[0]!, lados[1]!]}
          bando={mio}
          nombre={(a) => nombreAsiento(a, 4, yo, partida.sesion.red)}
        />
      {/if}
      <table data-testid="puntos-500">
        <caption>{T.fiveHundred.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'klaverjas'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenKlaverjas resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <table data-testid="puntos-klaverjas">
        <caption>{T.klaverjas.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'jass'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenJass
          resultado={ultima}
          lados={[lados[0]!, lados[1]!]}
          bando={mio}
          nombre={(a) => nombreAsiento(a, 4, yo, partida.sesion.red)}
        />
      {/if}
      <table data-testid="puntos-jass">
        <caption>{T.jass.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'twentyNine'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 4, yo, partida.sesion.red, T.brisca.rivalN)}
      {#if ultima}
        <ResumenTwentyNine resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-twenty">
        <caption>{T.twentyNine.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-fin-0">{vista.marcador[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-fin-1">{vista.marcador[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'briscolaChiamata'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const nombre = (a: number) => nombreNumerado(a, 5, yo, partida.sesion.red, T.brisca.rivalN, T.brisca.rival)}
      {#if ultima}
        <ResumenBriscolaChiamata resultado={ultima} {yo} {nombre} />
      {/if}
      <table data-testid="puntos-chiamata">
        <caption>{T.briscolaChiamata.clasificacion}</caption>
        <tbody>
          {#each vista.marcador.map((_, a) => a).sort((a, b) => vista.marcador[b]! - vista.marcador[a]!) as a, i (a)}
            <tr><th scope="row">{nombre(a)}</th><td data-testid="puntos-fin-{i}">{vista.marcador[a]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'sueca'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenSueca resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <table data-testid="juegos-sueca">
        <caption>{T.sueca.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="juegos-fin-0">{T.sueca.juegos(vista.juegos[mio])}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="juegos-fin-1">{T.sueca.juegos(vista.juegos[1 - mio]!)}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'canasta'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCanasta resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <table>
        <caption>{T.canasta.clasificacion}</caption>
        <tbody>
          {#each lados as lado, i (lado)}
            <tr><th scope="row">{lado}</th><td data-testid="puntos-{i}">{porBando(vista.puntos, yo)[i]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'handAndFoot'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosRondas.at(-1)}
      {#if ultima}
        <ResumenHandAndFoot resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <table data-testid="puntos-hand-and-foot">
        <caption>{T.handAndFoot.clasificacion}</caption>
        <tbody>
          {#each lados as lado, i (lado)}
            <tr><th scope="row">{lado}</th><td data-testid="puntos-{i}">{porBando(vista.puntos, yo)[i]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'culo'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCulo resultado={ultima} numero={vista.resultadosManos.length} nombre={(a) => nombreChinchon(a, n)} />
        <table>
          <caption>{T.culo.clasificacion}</caption>
          <tbody>
            {#each clasificacionCulo(vista.puntos, ultima.orden) as a, i (a)}
              <tr>
                <th scope="row">{i + 1}.º</th>
                <td data-testid="posicion-{a}">{nombreChinchon(a, n)}</td>
                <td data-testid="puntos-fin-{a}">{T.culo.puntos(vista.puntos[a]!)}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      {/if}
    {:else if partida.id === 'casitaRobada'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="cartas-casita">
        <caption>{T.casitaRobada.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.casitas[b]!.length - vista.casitas[a]!.length) as a, i (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="cartas-fin-{i}">{T.casitaRobada.cartas(vista.casitas[a]!.length)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'pokerCinco'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const ganador = vista.eliminados.findIndex((x) => !x)}
      {#if ultima}
        <ResumenHoldem resultado={{ ...ultima, comunes: [] }} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table data-testid="clasificacion-poker-cinco">
        <caption>{T.holdem.clasificacion}</caption>
        <tbody>
          {#each [ganador, ...[...vista.eliminacion].reverse()] as a, i (a)}
            <tr>
              <th scope="row">{i + 1}.º</th>
              <td data-testid="posicion-{a}">{nombreChinchon(a, n)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'omaha'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const ganador = vista.eliminados.findIndex((x) => !x)}
      {#if ultima}
        <ResumenHoldem resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table data-testid="clasificacion-omaha">
        <caption>{T.holdem.clasificacion}</caption>
        <tbody>
          {#each [ganador, ...[...vista.eliminacion].reverse()] as a, i (a)}
            <tr>
              <th scope="row">{i + 1}.º</th>
              <td data-testid="posicion-{a}">{nombreChinchon(a, n)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'holdem'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const ganador = vista.eliminados.findIndex((x) => !x)}
      {#if ultima}
        <ResumenHoldem resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.holdem.clasificacion}</caption>
        <tbody>
          {#each [ganador, ...[...vista.eliminacion].reverse()] as a, i (a)}
            <tr>
              <th scope="row">{i + 1}.º</th>
              <td data-testid="posicion-{a}">{nombreChinchon(a, n)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'rummy500'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenRummy500 resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.rummy500.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="puntos-fin-{a}">{T.rummy500.puntos(vista.puntos[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'ginRummy'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const ganador = vista.puntos.findIndex((p) => p >= OBJETIVO_GIN_RUMMY)}
      {#if ultima}
        <ResumenGinRummy resultado={ultima} nombre={(a) => nombreChinchon(a, 2)} />
      {/if}
      <table class="marcador-gin">
        <caption>{T.ginRummy.marcadorFinal}</caption>
        <thead>
          <tr>
            <th></th>
            <th scope="col">{T.ginRummy.colPuntos}</th>
            <th scope="col">{T.ginRummy.colManos}</th>
            <th scope="col">{T.ginRummy.colPartida}</th>
            <th scope="col">{T.ginRummy.colTotal}</th>
          </tr>
        </thead>
        <tbody>
          {#each marcadorFinal(vista.puntos, vista.manosGanadas, ganador < 0 ? null : ganador) as m, a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, 2)}</th>
              <td>{m.puntos}</td>
              <td>{m.bonoManos}</td>
              <td>{m.bonoPartida}</td>
              <td data-testid="marcador-fin-{a}"><b>{m.total}</b>{#if m.doble}<small> {T.ginRummy.doble}</small>{/if}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'blackjack'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenBlackjack resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.blackjack.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="fichas-fin-{a}">{T.blackjack.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'picas'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenPicas resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} nombre={(a) => nombreChinchon(a, 4)} />
      {/if}
      <table>
        <caption>{T.picas.clasificacion}</caption>
        <tbody>
          <tr><th scope="row">{lados[0]}</th><td data-testid="puntos-0">{vista.puntos[mio]}</td></tr>
          <tr><th scope="row">{lados[1]}</th><td data-testid="puntos-1">{vista.puntos[1 - mio]}</td></tr>
        </tbody>
      </table>
    {:else if partida.id === 'ochoLoco'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenOchoLoco resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.ochoLoco.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.totales[b]! - vista.totales[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="total-{a}">{T.ochoLoco.puntos(vista.totales[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'mentiroso'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {#if vista.ganador !== null}
        <p data-testid="sin-cartas">{T.mentiroso.sinCartas(nombreChinchon(vista.ganador, n))}</p>
      {/if}
      <table>
        <caption>{T.mentiroso.quedan}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.cartasEnMano[a]! - vista.cartasEnMano[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="quedan-{a}">{T.mentiroso.cartas(vista.cartasEnMano[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'cuatrola'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenCuatrola resultado={ultima} nombre={(a) => nombreChinchon(a, 4)} />
      {/if}
      <table>
        <caption>{T.cuatrola.clasificacion}</caption>
        <tbody>
          {#each [0, 1, 2, 3].sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, 4)}</th>
              <td data-testid="fichas-{a}">{T.cuatrola.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'tuteSubastado'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {@const n = vista.fichas.length}
      {#if ultima}
        <ResumenTuteSubastado resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.tuteSubastado.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="fichas-{a}">{T.tuteSubastado.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'pokerChino'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      <table data-testid="clasificacion-poker-chino">
        <caption>{T.pokerChino.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[b]! - vista.puntos[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="puntos-{a}">{T.pokerChino.puntos(vista.puntos[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'tomate'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenTomate resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table data-testid="clasificacion-tomate">
        <caption>{T.julepe.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="fichas-{a}">{T.julepe.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'julepe'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenJulepe resultado={ultima} nombre={(a) => nombreChinchon(a, n)} />
      {/if}
      <table>
        <caption>{T.julepe.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.fichas[b]! - vista.fichas[a]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="fichas-{a}">{T.julepe.fichas(vista.fichas[a]!)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'truc'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenTruc resultado={ultima} lados={[lados[0]!, lados[1]!]} {yo} jugadores={vista.config.jugadores} red={partida.sesion.red} />
      {/if}
      <table>
        <caption>{T.truc.camesTitulo}</caption>
        <tbody>
          {#each lados as lado, i (lado)}
            <tr><th scope="row">{lado}</th><td data-testid="cames-{i}">{porBando(vista.cames, yo)[i]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'truco'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenTruco resultado={ultima} lados={[lados[0]!, lados[1]!]} {yo} jugadores={vista.config.jugadores} red={partida.sesion.red} />
      {/if}
    {:else if partida.id === 'butifarra'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenButifarra resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} {yo} red={partida.sesion.red} />
      {/if}
      <p class="nota" data-testid="fin-butifarra">{T.fin.manosJugadas(vista.resultadosManos.length)}</p>
    {:else if partida.id === 'manilla'}
      {@const vista = partida.sesion.vista}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResumenManilla resultado={ultima} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <p class="nota" data-testid="fin-manilla">{T.fin.manosJugadas(vista.resultadosManos.length)}</p>
    {:else if partida.id === 'pinacle'}
      {@const vista = partida.sesion.vista}
      {#if vista.ultimaMano}
        <ResumenPinacle resultado={vista.ultimaMano} lados={[lados[0]!, lados[1]!]} bando={mio} />
      {/if}
      <table>
        <caption>{T.pinacle.clasificacion}</caption>
        <tbody>
          {#each lados as lado, i (lado)}
            <tr><th scope="row">{lado}</th><td data-testid="puntos-{i}">{porBando(vista.puntos, yo)[i]}</td></tr>
          {/each}
        </tbody>
      </table>
    {:else if partida.id === 'chinchon'}
      {@const vista = partida.sesion.vista}
      {@const n = vista.config.jugadores}
      {@const ultima = vista.resultadosManos.at(-1)}
      {#if ultima}
        <ResultadoChinchon
          resultado={ultima}
          nombre={(a) => nombreChinchon(a, n)}
          eliminadosAntes={vista.resultadosManos.at(-2)?.eliminadosTras ?? new Array<boolean>(n).fill(false)}
        />
      {/if}
      <table>
        <caption>{T.chinchon.clasificacion}</caption>
        <tbody>
          {#each Array.from({ length: n }, (_, a) => a).sort((a, b) => vista.puntos[a]! - vista.puntos[b]!) as a (a)}
            <tr>
              <th scope="row">{nombreChinchon(a, n)}</th>
              <td data-testid="clasificacion-{a}">
                {vista.eliminados[a] ? T.chinchon.eliminado : T.chinchon.puntos(vista.puntos[a]!)}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else}
      {@const vista = partida.sesion.vista}
      {@const columnas = columnasBandos(vista.config, yo, partida.sesion.red)}
      {#if vista.config.manos === 1}
        {@const puntos = vista.resultadosManos[0]?.puntos ?? []}
        <table>
          <caption>{T.fin.puntos}</caption>
          <tbody>
            {#each columnas as { b, nombre }, i (b)}
              <tr><th scope="row">{nombre}</th><td data-testid="puntos-{i}">{puntos[b] ?? 0}</td></tr>
            {/each}
          </tbody>
        </table>
      {:else}
        <table>
          <caption>{T.fin.manos}</caption>
          <tbody>
            {#each columnas as { b, nombre } (b)}
              <tr><th scope="row">{nombre}</th><td>{vista.manosGanadas[b]}</td></tr>
            {/each}
          </tbody>
        </table>
        <ol class="manos">
          {#each vista.resultadosManos as r, i (i)}
            <li>{columnas.map(({ b }) => r.puntos[b]).join(' – ')}</li>
          {/each}
        </ol>
      {/if}
      {#if partida.id === 'brisca' && partida.sesion.vista.config.alReves}
        <p class="nota" data-testid="fin-al-reves">{T.brisca.alReves}</p>
      {/if}
      {#if partida.id === 'tute'}
        {#if tuteFinal}
          <p class="nota" data-testid="fin-tute">{T.fin.porTute(tuteFinal)}</p>
        {:else}
          <p class="nota">{T.fin.detallePuntos}</p>
        {/if}
      {/if}
    {/if}

    {#if partida.sesion.def.pista}
      <p class="nota" data-testid="pistas-usadas">{T.partida.pistasUsadas(partida.sesion.pistas)}</p>
    {/if}

    {#if partida.sesion.novedades}
      {@const n = partida.sesion.novedades}
      {#if n.racha >= 2 || n.mejorRacha || n.mejorTiempo || n.menosMovimientos || n.mejorPuntuacion}
        <ul class="novedades" data-testid="novedades">
          {#if n.racha >= 2}<li data-testid="racha-en-curso">{T.estadisticas.rachaEnCurso(n.racha)}</li>{/if}
          {#if n.mejorRacha}<li>{T.estadisticas.nuevaMejorRacha}</li>{/if}
          {#if n.mejorTiempo}<li data-testid="record-tiempo">{T.estadisticas.recordTiempo}</li>{/if}
          {#if n.menosMovimientos}<li data-testid="record-movimientos">{T.estadisticas.recordMovimientos}</li>{/if}
          {#if n.mejorPuntuacion}<li data-testid="record-puntos">{T.estadisticas.recordPuntos}</li>{/if}
        </ul>
      {/if}
    {/if}

    <div class="botones">
      {#if esperaRevancha}
        <p class="nota" role="status" data-testid="espera-revancha">{T.red.esperandoRevancha}</p>
      {:else}
        <button
          class="principal"
          disabled={anuncios.ocupado}
          onclick={() => continuar('revancha', revancha)}
          data-testid="revancha">{T.fin.revancha}</button
        >
      {/if}
      <button disabled={anuncios.ocupado} onclick={() => continuar('menu', menu)} data-testid="fin-menu"
        >{partida.sesion.red ? T.red.salir : T.fin.menu}</button
      >
    </div>
  </div>
</div>

<style>
  .motivo-ajedrez {
    margin: 0 0 8px;
    font-weight: 600;
  }

  .jugadas-ajedrez {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 8px;
    max-width: 520px;
    max-height: 8em;
    margin: 0 auto;
    padding: 0;
    overflow-y: auto;
    list-style: none;
    font-size: 0.85rem;
  }

  .velo {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 0.5);
    z-index: 2000;
    animation: aparecer var(--duracion) ease-out;
  }

  .dialogo {
    width: min(100%, 380px);
    padding: 22px 20px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  h2 {
    font-size: 1.6rem;
    margin-bottom: 10px;
  }

  table {
    margin: 10px auto;
    border-collapse: collapse;
    font-size: 1.1rem;
  }

  caption {
    color: var(--texto-suave);
    font-size: 0.9rem;
    margin-bottom: 4px;
  }

  th,
  td {
    padding: 4px 14px;
  }

  th {
    text-align: left;
    font-weight: 500;
  }

  /* El marcador del Gin Rummy tiene cinco columnas: más compacto para que quepa en el móvil. */
  .marcador-gin {
    font-size: 0.95rem;
  }

  .marcador-gin th,
  .marcador-gin td {
    padding: 4px 6px;
  }

  .marcador-gin thead th {
    font-size: 0.8rem;
    color: var(--texto-suave);
    text-align: center;
  }

  td {
    font-weight: 800;
    font-variant-numeric: tabular-nums;
  }

  .letras {
    font-family: ui-monospace, monospace;
    letter-spacing: 0.15em;
  }

  .manos {
    margin: 0 auto 6px;
    padding: 0;
    list-style-position: inside;
    color: var(--texto-suave);
  }

  .nota {
    margin: 4px 0 0;
    font-size: 0.85rem;
    color: var(--texto-suave);
  }

  .novedades {
    margin: 10px 0 0;
    padding: 0;
    list-style: none;
    font-weight: 700;
    color: var(--acento);
  }

  .botones {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
  }

  @keyframes aparecer {
    from {
      opacity: 0;
    }
  }
</style>
