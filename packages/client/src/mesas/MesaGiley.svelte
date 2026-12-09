<script lang="ts">
  import {
    cartaDeId,
    esGiley,
    valorGiley,
    type AccionGiley,
    type Asiento,
    type ConfigGiley,
    type EstadoGiley,
    type IdCarta,
    type ResultadoManoGiley,
    type VistaGiley,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigGiley, EstadoGiley, AccionGiley, VistaGiley>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver las cartas enseñadas antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 700 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const rivales = $derived(Array.from({ length: n }, (_, a) => (yo + 1 + a) % n).slice(0, n - 1));

  // ── Envites ────────────────────────────────────────────────────────────────

  let cerrando = $state(false);
  const miTurno = $derived(
    vista.turno === yo && sesion.fin === null && !sesion.bloqueada && !cerrando,
  );
  const puede = (tipo: AccionGiley['tipo']) => legales.some((a) => a.tipo === tipo);
  const subidas = $derived(legales.flatMap((a) => (a.tipo === 'subir' ? [a.hasta] : [])));
  const minimo = $derived(subidas[0] ?? 0);
  const maximo = $derived(subidas.at(-1) ?? 0);
  const aIgualar = $derived(Math.min(vista.apuestaMaxima - (vista.apuestas[yo] ?? 0), vista.fichas[yo] ?? 0));
  const bote = $derived(vista.botes.reduce((s, b) => s + b.cantidad, 0));

  let cantidad = $state(0);
  // Al cambiar las acciones posibles, la cantidad vuelve al mínimo legal.
  $effect(() => {
    cantidad = minimo;
  });
  const ajustar = (x: number) => (cantidad = Math.max(minimo, Math.min(maximo, Math.round(x))));
  /** Envidar lo que hay en el bote después de aceptar. */
  const subidaBote = (fraccion: number) => vista.apuestaMaxima + (bote + aIgualar) * fraccion;

  function jugar(accion: AccionGiley | undefined) {
    if (accion) sesion.jugar(accion);
  }
  const subir = () => jugar(legales.find((a) => a.tipo === 'subir' && a.hasta === cantidad));

  /** La mano por palos y, en cada palo, de más a menos puntos. */
  const manoOrdenada = $derived(
    [...(vista.miMano ?? [])].sort(
      (a, b) =>
        cartaDeId(a)!.palo.localeCompare(cartaDeId(b)!.palo) ||
        valorGiley(b) - valorGiley(a) ||
        a.localeCompare(b),
    ),
  );
  const giley = $derived(esGiley(vista.miMano ?? []));

  // ── Descarte ───────────────────────────────────────────────────────────────

  const descartando = $derived(miTurno && vista.fase === 'descarte');
  let marcadas: IdCarta[] = $state([]);
  // Cada mano y cada fase empiezan sin cartas marcadas.
  $effect(() => {
    void vista.numeroMano;
    void vista.fase;
    marcadas = [];
  });
  function tocar(c: IdCarta) {
    if (!descartando) return;
    marcadas = marcadas.includes(c) ? marcadas.filter((x) => x !== c) : [...marcadas, c];
  }
  const cambio = $derived({ tipo: 'cambiar', cartas: [...marcadas].sort() } as const);
  const cambiadas = (a: Asiento) => {
    const k = vista.cambiadas[a];
    if (k === null || k === undefined) return '';
    return T.giley.cambia(k);
  };

  const turnoTexto = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    if (vista.turno !== yo) return T.brisca.turnoDe(nombre(vista.turno));
    return vista.fase === 'descarte' ? T.giley.marca : T.giley.tuTurno;
  });

  const avisoRival = $derived.by(() => {
    const u = vista.ultimaAccion;
    if (u === null || u.asiento === yo) return null;
    return T.giley.accion(nombre(u.asiento), u.tipo, u.cantidad);
  });

  const estado = (a: Asiento) => {
    if (vista.eliminados[a]) return T.holdem.eliminado;
    if (vista.retirados[a]) return T.giley.fuera;
    if (vista.allIn[a]) return T.giley.conTodo;
    return '';
  };

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      sesion.pausar();
      cerrando = true;
      espera = setTimeout(() => (resumen = total - 1), ESPERA_RESUMEN_MS);
    }
    manosVistas = total;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });

  function siguienteMano() {
    resumen = null;
    cerrando = false;
    sesion.reanudar();
  }
</script>

{#snippet resumenMano(r: ResultadoManoGiley)}
  <div data-testid="resumen-giley">
    {#if r.sinEnsenar !== null}
      <p class="titular" data-testid="sin-ensenar">
        {T.holdem.sinShowdown(nombre(r.sinEnsenar), r.botes[0]?.cantidad ?? 0)}
      </p>
    {:else}
      <ul class="manos">
        {#each r.ensenadas as m (m.asiento)}
          <li data-testid="ensenada-{m.asiento}">
            <b>{nombre(m.asiento)}</b>
            <span class="cartas">
              {#each m.cartas as id (id)}
                <span class="mini"><Carta {id} /></span>
              {/each}
            </span>
            <span class="jugada" data-testid="puntos-{m.asiento}">{T.giley.puntos(m.puntos, esGiley(m.cartas))}</span>
          </li>
        {/each}
      </ul>
      <ul class="botes-fin">
        {#each r.botes as b, i (i)}
          <li data-testid="bote-{i}">
            {i === 0 ? T.holdem.bote(b.cantidad) : T.holdem.boteN(i + 1, b.cantidad)}:
            <b>{b.ganadores.map(nombre).join(', ')}</b>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
{/snippet}

<div class="holdem giley" class:muchos={n >= 5}>
  <p class="info" data-testid="info-mano">
    {T.holdem.mano(vista.numeroMano)} · {T.giley.postura(vista.postura)} ·
    <span data-testid="fase">{T.giley.fase(vista.fase)}</span>
  </p>

  <div class="rivales">
    {#each rivales as a (a)}
      <section
        class="puesto"
        class:activo={vista.turno === a && sesion.fin === null}
        class:fuera={vista.eliminados[a] || vista.retirados[a]}
        data-testid="puesto-{a}"
      >
        <header>
          <b>{nombre(a)}</b>
          {#if vista.dador === a}<span class="boton" title={T.giley.daTitulo}>{T.giley.da}</span>{/if}
        </header>
        <div class="cartas-rival">
          {#each { length: vista.cartasEnMano[a] ?? 0 }, k (k)}
            <span class="mini"><Carta /></span>
          {/each}
        </div>
        <span class="fichas" data-testid="fichas-{a}">{T.holdem.fichas(vista.fichas[a] ?? 0)}</span>
        {#if vista.fase !== 'descarte' && (vista.apuestas[a] ?? 0) > 0}
          <span class="apuesta" data-testid="apuesta-{a}">{T.giley.envite(vista.apuestas[a]!)}</span>
        {/if}
        {#if estado(a)}<span class="estado">{estado(a)}</span>{/if}
        {#if cambiadas(a)}<span class="cambio" data-testid="cambio-{a}">{cambiadas(a)}</span>{/if}
      </section>
    {/each}
  </div>

  <div class="centro">
    <p class="botes" data-testid="botes">
      {#each vista.botes as b, i (i)}
        <span>{i === 0 ? T.holdem.bote(b.cantidad) : T.holdem.boteN(i + 1, b.cantidad)}</span>
      {:else}
        <span>{T.holdem.bote(0)}</span>
      {/each}
    </p>
    {#if avisoRival}<p class="aviso" role="status" data-testid="aviso">{avisoRival}</p>{/if}
  </div>

  <section class="propio" class:activo={miTurno} data-testid="puesto-{yo}">
    <div class="estado-propio">
      <span class="nombre">{T.brisca.tu}</span>
      {#if vista.dador === yo}<span class="boton" title={T.giley.daTitulo}>{T.giley.da}</span>{/if}
      <span data-testid="fichas-{yo}">{T.holdem.fichas(vista.fichas[yo] ?? 0)}</span>
      {#if vista.fase !== 'descarte'}
        <span data-testid="apuesta-{yo}">{T.giley.envite(vista.apuestas[yo] ?? 0)}</span>
      {/if}
      {#if estado(yo)}<span class="estado">{estado(yo)}</span>{/if}
      {#if cambiadas(yo)}<span class="cambio" data-testid="cambio-{yo}">{cambiadas(yo)}</span>{/if}
    </div>
    <div class="mis-cartas" data-testid="mano">
      {#each manoOrdenada as carta (carta)}
        <button
          class="naipe grande"
          class:marcada={marcadas.includes(carta)}
          data-carta={carta}
          data-testid="carta-{carta}"
          aria-pressed={marcadas.includes(carta)}
          disabled={!descartando}
          onclick={() => tocar(carta)}
        >
          <Carta id={carta} />
        </button>
      {/each}
    </div>
    {#if vista.misPuntos > 0}
      <p class="puntos" data-testid="mis-puntos">{T.giley.puntos(vista.misPuntos, giley)}</p>
    {/if}
    <p class="turno" role="status" data-testid="turno">{turnoTexto}</p>
    {#if descartando}
      <div class="botones">
        <button
          class="principal"
          data-accion="cambiar"
          data-jugada={JSON.stringify(cambio)}
          data-testid="cambiar"
          onclick={() => jugar(cambio)}>{T.giley.descartar(marcadas.length)}</button
        >
      </div>
    {:else if miTurno}
      <div class="botones">
        <button data-accion="retirarse" data-testid="retirarse" onclick={() => jugar({ tipo: 'retirarse' })}>{T.giley.noQuiero}</button>
        {#if puede('pasar')}
          <button data-accion="pasar" data-testid="pasar" onclick={() => jugar({ tipo: 'pasar' })}>{T.giley.paso}</button>
        {:else}
          <button data-accion="igualar" data-testid="igualar" onclick={() => jugar({ tipo: 'igualar' })}>{T.giley.acepto(aIgualar)}</button>
        {/if}
      </div>
      {#if subidas.length > 0}
        <div class="subir">
          {#if subidas.length > 1}
            <input
              type="range"
              min={minimo}
              max={maximo}
              step="1"
              bind:value={cantidad}
              data-testid="cantidad"
              aria-label={T.holdem.cantidad}
            />
          {/if}
          <div class="atajos">
            <button data-testid="atajo-minimo" onclick={() => ajustar(minimo)}>{T.holdem.minimo}</button>
            <button data-testid="atajo-medio" onclick={() => ajustar(subidaBote(0.5))}>{T.holdem.medioBote}</button>
            <button data-testid="atajo-bote" onclick={() => ajustar(subidaBote(1))}>{T.holdem.boteAtajo}</button>
            <button data-testid="atajo-allin" onclick={() => ajustar(maximo)}>{T.giley.conTodo}</button>
          </div>
          <button class="principal" data-testid="subir" onclick={subir}>
            {vista.apuestaMaxima === 0 ? T.giley.envido(cantidad) : T.giley.reenvido(cantidad)}
          </button>
        </div>
      {/if}
    {/if}
  </section>
</div>

{#if resumen !== null && vista.resultadosManos[resumen]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.holdem.finMano(vista.resultadosManos[resumen]!.numeroMano)}</h2>
      {@render resumenMano(vista.resultadosManos[resumen]!)}
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.holdem.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .holdem {
    --ancho-carta: min(calc(14 * var(--vw)), calc(8 * var(--vh)), 64px);
    --ancho-mini: min(calc(6 * var(--vw)), calc(3.6 * var(--vh)), 26px);
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: min(100%, 760px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .info {
    margin: 0;
    text-align: center;
    font-size: 0.85rem;
    color: var(--texto-suave);
  }

  .rivales {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
    gap: 6px;
  }

  .puesto {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 6px 4px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.18);
    font-size: 0.82rem;
    min-width: 0;
  }

  .puesto.activo,
  .propio.activo {
    outline: 2px solid var(--acento);
  }

  .puesto.fuera {
    opacity: 0.5;
  }

  header {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .boton {
    display: inline-grid;
    place-items: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    font-size: 0.7rem;
    font-weight: 800;
    color: #2b2005;
    background: #f5f0e1;
  }

  .cartas-rival {
    display: flex;
    gap: 2px;
    min-height: calc(var(--ancho-mini) * 1.4);
  }

  .mini {
    display: block;
    width: var(--ancho-mini);
    aspect-ratio: 100 / 140;
  }

  .apuesta {
    color: var(--acento);
    font-weight: 700;
  }

  .estado {
    font-size: 0.75rem;
    color: var(--texto-suave);
  }

  .centro {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    flex: 1;
    justify-content: center;
  }

  .naipe {
    display: block;
    width: var(--ancho-carta);
    aspect-ratio: 100 / 140;
    border-radius: 7%;
  }

  .botes {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px 12px;
    margin: 0;
    font-weight: 700;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    background: rgb(0 0 0 / 0.35);
  }

  .propio {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 8px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.12);
  }

  .estado-propio {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 2px 10px;
    font-size: 0.9rem;
  }

  .nombre {
    padding: 2px 10px;
    border-radius: 12px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.2);
  }

  .activo .nombre {
    background: var(--acento);
    color: #2b2005;
  }

  .mis-cartas {
    display: flex;
    gap: 6px;
  }

  .naipe.grande {
    width: calc(var(--ancho-carta) * 1.25);
    padding: 0;
    border: 0;
    background: none;
    transition: translate 120ms;
  }

  .naipe.grande:disabled {
    opacity: 1;
    cursor: default;
  }

  .naipe.grande.marcada {
    translate: 0 -10px;
  }

  .naipe.grande.marcada :global(.carta) {
    outline: 3px solid var(--resalte);
    border-radius: 7%;
  }

  .cambio {
    font-size: 0.78rem;
    font-weight: 600;
  }

  .puntos {
    margin: 0;
    font-weight: 700;
    color: var(--acento);
  }

  .titular {
    margin: 4px 0;
    font-weight: 700;
  }

  .manos,
  .botes-fin {
    list-style: none;
    margin: 6px 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .manos li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  .cartas {
    display: flex;
    gap: 2px;
  }

  .manos .mini {
    width: 30px;
  }

  .jugada {
    font-weight: 600;
  }

  .turno {
    margin: 0;
    min-height: 1.3em;
    font-weight: 600;
    text-align: center;
  }

  .botones,
  .atajos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
  }

  .subir {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    width: min(100%, 360px);
  }

  .atajos button {
    padding: 0.3rem 0.6rem;
    font-size: 0.85rem;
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
    padding: 16px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .dialogo h2 {
    font-size: 1.15rem;
    margin-bottom: 6px;
  }

  .dialogo > button {
    margin-top: 12px;
    width: 100%;
  }
</style>
