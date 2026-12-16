<script lang="ts">
  import {
    extremoTren,
    manosTrenMexicano,
    numerosFicha,
    type AccionTrenMexicano,
    type Asiento,
    type ConfigTrenMexicano,
    type DestinoTren,
    type EstadoTrenMexicano,
    type FichaDomino,
    type PonerTren,
    type Tren,
    type VistaTrenMexicano,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import FichaDominoSvg from '../tablero/FichaDomino.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigTrenMexicano, EstadoTrenMexicano, AccionTrenMexicano, VistaTrenMexicano>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última ficha de la mano antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 900 * FACTOR_PAUSAS;
  /** Lado corto de una ficha en los trenes, en píxeles: cada tren ocupa una fila de 2 unidades. */
  const U = 17;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const totalManos = $derived(manosTrenMexicano(vista.config));
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  /** Los rivales en el orden en que juegan después del jugador. */
  const otros = $derived(Array.from({ length: n - 1 }, (_, k) => ((yo + 1 + k) % n) as Asiento));
  /** Los trenes en el orden en que se ven: el propio, el mexicano y los de los rivales. */
  const filas = $derived<DestinoTren[]>([yo, 'mexicano', ...otros]);
  const trenDe = (d: DestinoTren): Tren => (d === 'mexicano' ? vista.mexicano : vista.trenes[d]!);

  /** La mano terminada cuyo resumen se ve, y si está a punto de salir. */
  let resumen: number | null = $state(null);
  let resumenPendiente = $state(false);
  // Mientras sale o se ve el resumen de la mano, la mano siguiente aún no se juega.
  const miTurno = $derived(
    vista.turno === yo && sesion.fin === null && !sesion.bloqueada && !resumenPendiente && resumen === null,
  );

  // ── Jugadas ────────────────────────────────────────────────────────────────

  const puestasDe = (ficha: FichaDomino): PonerTren[] =>
    miTurno ? sesion.legales.filter((a): a is PonerTren => a.tipo === 'poner' && a.ficha === ficha) : [];
  const puedePoner = $derived(miTurno && sesion.legales.some((a) => a.tipo === 'poner'));
  const robarOPasar = $derived(
    miTurno ? (sesion.legales.find((a) => a.tipo === 'robar' || a.tipo === 'pasar') ?? null) : null,
  );

  /** La ficha que se puede poner en varios trenes, a la espera de que se elija uno. */
  let eleccion: FichaDomino | null = $state(null);
  $effect(() => {
    if (!miTurno) eleccion = null;
  });

  function tocar(ficha: FichaDomino) {
    const puestas = puestasDe(ficha);
    if (puestas.length === 1) {
      eleccion = null;
      sesion.jugar(puestas[0]!);
    } else if (puestas.length > 1) eleccion = eleccion === ficha ? null : ficha;
  }

  function poner(accion: PonerTren) {
    eleccion = null;
    sesion.jugar(accion);
  }

  /** Los trenes donde puede ir la ficha elegida, para marcarlos. */
  const destinosEleccion = $derived(eleccion === null ? [] : puestasDe(eleccion).map((a) => a.tren));

  // ── Textos ─────────────────────────────────────────────────────────────────

  /** El nombre de un tren tal como se lee en su fila. */
  const nombreTren = (d: DestinoTren) =>
    d === 'mexicano' ? T.trenMexicano.mexicano : d === yo ? T.trenMexicano.tuTren : T.trenMexicano.trenDe(nombre(d));

  /** Dónde ha puesto alguien una ficha, contado desde quien mira. */
  function dondePone(quien: Asiento, d: DestinoTren): string {
    if (d === 'mexicano') return T.trenMexicano.enMexicano;
    if (d === quien) return T.trenMexicano.enSuTren;
    if (d === yo) return T.trenMexicano.enTuTren;
    return T.trenMexicano.enTrenDe(nombre(d));
  }

  const dobleTexto = $derived(
    vista.dobleAbierto === null ? null : `${vista.dobleAbierto.numero}-${vista.dobleAbierto.numero}`,
  );

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.domino.turnoDe(nombre(vista.turno));
    if (eleccion !== null) return T.trenMexicano.eligeTren;
    if (!puedePoner && robarOPasar?.tipo === 'robar') return T.trenMexicano.debesRobar;
    if (!puedePoner && robarOPasar?.tipo === 'pasar') return T.trenMexicano.debesPasar;
    if (dobleTexto !== null) return T.trenMexicano.cubreTu(dobleTexto);
    return T.trenMexicano.tuTurno;
  });

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    const a = hecha.accion;
    if (a.tipo === 'robar') return T.domino.roba(quien);
    if (a.tipo === 'pasar') return T.trenMexicano.pasa(quien);
    return T.trenMexicano.pone(quien, a.ficha, dondePone(hecha.asiento, a.tren));
  });

  // ── Las fichas de cada tren que caben en su fila ───────────────────────────

  let anchoFichas = $state(240);
  /** Anchura de una ficha en un tren: los dobles van atravesados. */
  const anchura = (izq: number, der: number) => (izq === der ? U : 2 * U);

  /** Las últimas fichas del tren que caben, y si quedan más por delante. */
  function ultimas(t: Tren) {
    let ocupado = 0;
    let desde = t.fichas.length;
    while (desde > 0) {
      const f = t.fichas[desde - 1]!;
      // Si no caben todas, se reserva sitio para los puntos suspensivos.
      const reserva = desde > 1 ? U : 0;
      if (ocupado + anchura(f.izq, f.der) + reserva > anchoFichas) break;
      ocupado += anchura(f.izq, f.der);
      desde--;
    }
    return { fichas: t.fichas.slice(desde), cortado: desde > 0 };
  }

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      sesion.pausar();
      resumenPendiente = true;
      espera = setTimeout(() => {
        resumenPendiente = false;
        resumen = total - 1;
      }, ESPERA_RESUMEN_MS);
    }
    manosVistas = total;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });

  function siguienteMano() {
    resumen = null;
    sesion.reanudar();
  }

  const motivoResumen = (r: VistaTrenMexicano['resultadosManos'][number]) =>
    r.motivo === 'domino' && r.quien !== null
      ? r.quien === yo
        ? T.trenMexicano.dominoTuyo
        : T.trenMexicano.dominoDe(nombre(r.quien))
      : T.trenMexicano.cierre;

  const manoActual = $derived(Math.min(vista.resultadosManos.length + 1, totalManos));
</script>

{#snippet ficha(a: number, b: number, dePie = false)}
  <FichaDominoSvg {a} {b} {dePie} />
{/snippet}

<div class="tren-mexicano" style:--u="{U}px">
  <div class="cabecera" data-testid="marcador-tren">
    <span class="estacion" aria-label={T.trenMexicano.estacion(vista.estacion)} data-testid="estacion">
      {@render ficha(vista.estacion, vista.estacion)}
    </span>
    <span>{T.trenMexicano.manoDe(manoActual, totalManos)}</span>
    {#if vista.pozo > 0}<span class="suave" data-testid="pozo">{T.domino.pozo(vista.pozo)}</span>{/if}
  </div>

  <section class="trenes" aria-label={T.trenMexicano.trenes}>
    {#each filas as d (d)}
      {@const t = trenDe(d)}
      {@const { fichas, cortado } = ultimas(t)}
      {@const porCubrir = vista.dobleAbierto?.tren === d}
      {@const extremo = extremoTren(t, vista.estacion)}
      <div
        class="fila"
        class:por-cubrir={porCubrir}
        class:destino={destinosEleccion.includes(d)}
        data-testid="tren-{d}"
        aria-label={T.trenMexicano.filaTren(nombreTren(d), t.fichas.length, extremo, t.abierto && d !== 'mexicano')}
      >
        <span class="rotulo">
          {#if d === 'mexicano'}
            <span class="nombre">{nombreTren(d)}</span>
          {:else}
            <span class="jugador" class:activo={vista.turno === d && sesion.fin === null} data-testid="asiento-{d}">
              <span class="nombre">{nombreTren(d)}</span>
              {#if t.abierto}<span class="abierto" title={T.trenMexicano.abierto} data-testid="abierto-{d}">●</span>{/if}
            </span>
            <span class="datos suave">
              <span data-testid="fichas-{d}">{T.domino.fichas(vista.fichasEnMano[d]!)}</span>
              · <span data-testid="puntos-{d}">{vista.marcador[d]}</span>
            </span>
          {/if}
        </span>
        <span class="fichas" bind:clientWidth={anchoFichas}>
          {#if cortado}<span class="mas" aria-hidden="true">…</span>{/if}
          {#each fichas as l, i (l.ficha)}
            <span
              class="en-tren"
              class:doble={l.izq === l.der}
              class:extremo={i === fichas.length - 1}
              data-testid="tren-{d}-{l.ficha}"
            >
              {@render ficha(l.izq, l.der, l.izq === l.der)}
            </span>
          {/each}
          {#if fichas.length === 0}<span class="vacio suave">{T.trenMexicano.sale(vista.estacion)}</span>{/if}
        </span>
      </div>
    {/each}
  </section>

  {#if eleccion !== null}
    <div class="puestas">
      {#each puestasDe(eleccion) as a (a.tren)}
        <button class="principal" data-testid="puesta-{a.tren}" data-jugada={JSON.stringify(a)} onclick={() => poner(a)}
          >{nombreTren(a.tren)}</button
        >
      {/each}
    </div>
  {:else if dobleTexto !== null && vista.turno !== yo}
    <p class="aviso" role="status" data-testid="aviso">{T.trenMexicano.hayQueCubrir(dobleTexto)}</p>
  {:else if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <footer class="propio">
    <div class="estado">
      <span class="turno" role="status" data-testid="turno">{turno}</span>
      {#if robarOPasar}
        <button
          data-testid={robarOPasar.tipo}
          data-accion={robarOPasar.tipo}
          data-jugada={JSON.stringify(robarOPasar)}
          onclick={() => sesion.jugar(robarOPasar)}
          >{robarOPasar.tipo === 'robar' ? T.domino.robar : T.domino.pasar}</button
        >
      {/if}
    </div>
    <div class="mano" data-testid="mano-tren">
      {#each vista.miMano ?? [] as f (f)}
        {@const puestas = puestasDe(f)}
        {@const [a, b] = numerosFicha(f)}
        <button
          class="ficha-mano"
          class:jugable={puestas.length > 0}
          class:marcada={eleccion === f}
          disabled={puestas.length === 0}
          aria-label={T.domino.ficha(f)}
          data-testid="mano-{f}"
          data-jugada={puestas[0] ? JSON.stringify(puestas[0]) : undefined}
          onclick={() => tocar(f)}
        >
          {@render ficha(a, b, true)}
          <!-- Las otras jugadas de la ficha, para que el modo asistido las encuentre también. -->
          {#each puestas.slice(1) as otra (otra.tren)}
            <span class="otra" data-jugada={JSON.stringify(otra)}></span>
          {/each}
        </button>
      {/each}
    </div>
  </footer>
</div>

{#if resumen !== null && vista.resultadosManos[resumen]}
  {@const r = vista.resultadosManos[resumen]!}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.trenMexicano.finMano(resumen + 1, totalManos)}</h2>
      <p class="motivo" data-testid="motivo-mano">{motivoResumen(r)}</p>
      <table class="manos">
        <tbody>
          {#each r.manos as mano, a (a)}
            <tr>
              <th scope="row">{nombre(a)}</th>
              <td class="restantes">
                {#each mano as f (f)}
                  {@const [x, y] = numerosFicha(f)}
                  <span class="mini">{@render ficha(x, y)}</span>
                {/each}
                {#if mano.length === 0}<span class="suave">{T.domino.sinFichas}</span>{/if}
              </td>
              <td data-testid="suma-{a}">+{r.puntos[a]}</td>
            </tr>
          {/each}
        </tbody>
      </table>
      <p class="total">
        {#each r.marcadorTras as puntos, b (b)}<span><b>{nombre(b)}</b> {puntos}</span>{/each}
      </p>
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">{T.domino.siguienteMano}</button>
    </div>
  </div>
{/if}

<style>
  .tren-mexicano {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: min(100%, 720px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .cabecera,
  .estado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 12px;
    font-size: 0.88rem;
  }

  .estacion {
    display: block;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .suave {
    color: var(--texto-suave);
  }

  .trenes {
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 100%;
    padding: 4px;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.12);
  }

  .fila {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: calc(var(--u) * 2);
    padding: 0 4px;
    border-radius: 10px;
  }

  .fila.por-cubrir {
    background: rgb(255 200 60 / 0.18);
    box-shadow: inset 0 0 0 2px var(--acento);
  }

  .fila.destino {
    box-shadow: inset 0 0 0 2px rgb(255 255 255 / 0.7);
  }

  .rotulo {
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    width: 104px;
    font-size: 0.78rem;
    line-height: 1.2;
  }

  .nombre {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-weight: 600;
  }

  .jugador {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
    padding: 1px 6px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.22);
  }

  .activo {
    background: var(--acento);
    color: #2b2005;
  }

  .abierto {
    color: #7fe08a;
    font-size: 0.7rem;
  }

  .activo .abierto {
    color: #1f6b28;
  }

  .datos {
    padding-left: 6px;
    font-size: 0.72rem;
  }

  .fichas {
    display: flex;
    align-items: center;
    flex: 1 1 auto;
    min-width: 0;
    height: calc(var(--u) * 2);
    overflow: hidden;
  }

  .mas {
    width: var(--u);
    text-align: center;
    color: var(--texto-suave);
  }

  .en-tren {
    display: block;
    flex: 0 0 auto;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .en-tren.doble {
    width: var(--u);
    height: calc(var(--u) * 2);
  }

  .en-tren.extremo {
    outline: 2px solid var(--acento);
    outline-offset: 1px;
    border-radius: 3px;
  }

  .vacio {
    font-size: 0.75rem;
  }

  .puestas {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 10px;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .propio {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: 100%;
    margin-top: auto;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .mano {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
  }

  .ficha-mano {
    position: relative;
    width: clamp(22px, calc(7 * var(--vw)), 32px);
    height: calc(clamp(22px, calc(7 * var(--vw)), 32px) * 2);
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
  }

  .ficha-mano:disabled {
    opacity: 1;
    cursor: default;
  }

  .ficha-mano.jugable {
    outline: 2px solid rgb(255 255 255 / 0.6);
    outline-offset: 1px;
    cursor: pointer;
  }

  .ficha-mano.marcada {
    outline: 3px solid var(--acento);
    transform: translateY(-6px);
  }

  .otra {
    position: absolute;
    inset: 0;
    border-radius: 5px;
    pointer-events: none;
  }

  .velo {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 0.5);
    z-index: 1500;
  }

  .dialogo {
    width: min(100%, 460px);
    max-height: calc(var(--alto-pantalla) - 32px);
    overflow-y: auto;
    padding: 14px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .dialogo h2 {
    font-size: 1.2rem;
    margin-bottom: 8px;
  }

  .motivo {
    font-weight: 600;
  }

  .manos {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  .manos th {
    text-align: left;
    padding: 4px 6px 4px 0;
  }

  .restantes {
    display: flex;
    flex-wrap: wrap;
    gap: 3px;
    padding: 4px 0;
  }

  .mini {
    display: block;
    width: 30px;
    height: 15px;
  }

  .total {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 14px;
  }

  .dialogo > button {
    margin-top: 14px;
    width: 100%;
  }
</style>
