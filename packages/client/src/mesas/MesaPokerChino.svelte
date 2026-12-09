<script lang="ts">
  import {
    categoriaFila,
    FILAS_POKER_CHINO,
    HUECOS_POKER_CHINO,
    rangoPoker,
    type AccionPokerChino,
    type Asiento,
    type ConfigPokerChino,
    type EstadoPokerChino,
    type FilaPokerChino,
    type IdCarta,
    type ResultadoManoPokerChino,
    type VistaPokerChino,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigPokerChino, EstadoPokerChino, AccionPokerChino, VistaPokerChino>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver que todos han confirmado antes de que salga la comparación. */
  const ESPERA_RESUMEN_MS = 500 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const rivales = $derived(Array.from({ length: n }, (_, a) => (yo + 1 + a) % n).slice(0, n - 1));

  const filas = $derived(vista.misFilas ?? { arriba: [], medio: [], abajo: [] });
  /** La mano de mayor a menor, con las repetidas juntas. */
  const mano = $derived(
    [...(vista.miMano ?? [])].sort((a, b) => rangoPoker(b) - rangoPoker(a) || a.localeCompare(b)),
  );
  const confirmado = $derived(vista.confirmado[yo] ?? false);
  const puedeConfirmar = $derived(legales.some((a) => a.tipo === 'confirmar'));
  /** Con un natural de 13 cartas no se colocan las filas: solo se confirma. */
  const sinColocar = $derived(
    !confirmado && puedeConfirmar && !legales.some((a) => a.tipo === 'poner') && mano.length > 0,
  );

  // ── Colocar: tocar una carta y después una fila ────────────────────────────

  let elegida: IdCarta | null = $state(null);
  $effect(() => {
    if (elegida !== null && !mano.includes(elegida)) elegida = null;
  });
  const cabe = (fila: FilaPokerChino) =>
    elegida !== null &&
    legales.some((a) => a.tipo === 'poner' && a.carta === elegida && a.fila === fila);

  function tocarCarta(c: IdCarta) {
    if (confirmado) return;
    elegida = elegida === c ? null : c;
  }

  function tocarFila(fila: FilaPokerChino) {
    if (elegida === null || !cabe(fila)) return;
    sesion.jugar({ tipo: 'poner', carta: elegida, fila });
    elegida = null;
  }

  function quitar(c: IdCarta) {
    if (legales.some((a) => a.tipo === 'quitar' && a.carta === c)) {
      sesion.jugar({ tipo: 'quitar', carta: c });
    }
  }

  const llena = (fila: FilaPokerChino) => filas[fila].length === HUECOS_POKER_CHINO[fila];

  // ── Comparación al terminar cada mano ──────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos comparadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      sesion.pausar();
      espera = setTimeout(() => (resumen = total - 1), ESPERA_RESUMEN_MS);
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

  const conSigno = (x: number) => (x > 0 ? `+${x}` : `${x}`);
</script>

{#snippet comparacion(r: ResultadoManoPokerChino)}
  <div class="comparacion" data-testid="resumen-poker-chino">
    {#each [yo, ...rivales] as a (a)}
      <section class="jugador" data-testid="comparado-{a}">
        <header>
          <b>{nombre(a)}</b>
          {#if r.naturales[a]}
            <span class="etiqueta natural">{T.pokerChino.naturales[r.naturales[a]!]}</span>
          {:else if r.faltas[a]}
            <span class="etiqueta falta">{T.pokerChino.falta}</span>
          {/if}
          {#if a === yo}
            <span class="puntos" data-testid="puntos-mano">{conSigno(r.puntosMano[a]!)}</span>
          {:else}
            <span class="puntos" data-testid="contra-{a}">{T.pokerChino.conTigo(conSigno(r.entre[yo]![a]!))}</span>
          {/if}
        </header>
        {#if r.filas[a]!.arriba.length === 0}
          <div class="fila-mini">
            {#each r.cartas[a]! as id (id)}<span class="mini"><Carta {id} /></span>{/each}
          </div>
        {:else}
          {#each FILAS_POKER_CHINO as fila (fila)}
            <div class="fila-mini">
              {#each r.filas[a]![fila] as id (id)}<span class="mini"><Carta {id} /></span>{/each}
              <small>{T.manosPoker[categoriaFila(r.filas[a]![fila])]}</small>
            </div>
          {/each}
        {/if}
      </section>
    {/each}
  </div>
{/snippet}

<div class="poker-chino">
  <p class="info" data-testid="info-mano">
    {T.pokerChino.mano(Math.min(vista.numeroMano + 1, vista.config.manos), vista.config.manos)} ·
    {T.pokerChino.tusPuntos(vista.puntos[yo] ?? 0)}
  </p>

  <div class="rivales">
    {#each rivales as a (a)}
      <div class="rival" class:listo={vista.confirmado[a]} data-testid="rival-{a}">
        <b>{nombre(a)}</b>
        <span>{T.pokerChino.puntos(vista.puntos[a] ?? 0)}</span>
        <span class="estado">{vista.confirmado[a] ? T.pokerChino.listo : T.pokerChino.colocando}</span>
      </div>
    {/each}
  </div>

  <div class="filas">
    {#each FILAS_POKER_CHINO as fila (fila)}
      <div
        class="fila"
        class:destino={cabe(fila)}
        role="button"
        tabindex="0"
        aria-label={T.pokerChino.filas[fila]}
        data-testid="fila-{fila}"
        onclick={() => tocarFila(fila)}
        onkeydown={(ev) => (ev.key === 'Enter' || ev.key === ' ') && tocarFila(fila)}
      >
        <span class="nombre-fila">{T.pokerChino.filas[fila]}</span>
        <div class="huecos">
          {#each { length: HUECOS_POKER_CHINO[fila] }, i (i)}
            {@const id = filas[fila][i]}
            {#if id}
              <button
                class="naipe"
                data-carta={id}
                data-testid="puesta-{id}"
                disabled={confirmado}
                onclick={(ev) => {
                  ev.stopPropagation();
                  // Con una carta elegida, tocar la fila (también sus cartas) la pone.
                  if (elegida !== null) tocarFila(fila);
                  else quitar(id);
                }}><Carta {id} /></button
              >
            {:else}
              <span class="naipe hueco"></span>
            {/if}
          {/each}
        </div>
        <span class="jugada" data-testid="jugada-{fila}">
          {llena(fila) ? T.manosPoker[categoriaFila(filas[fila])] : ''}
        </span>
      </div>
    {/each}
  </div>

  {#if vista.natural}
    <p class="aviso natural" role="status" data-testid="aviso-natural">
      {T.pokerChino.tienesNatural(T.pokerChino.naturales[vista.natural])}
    </p>
  {:else if vista.falta}
    <p class="aviso falta" role="status" data-testid="aviso-falta">{T.pokerChino.avisoFalta}</p>
  {/if}

  <div class="mano" data-testid="mano">
    {#each mano as id (id)}
      <button
        class="naipe"
        class:elegida={elegida === id}
        data-carta={id}
        data-testid="carta-{id}"
        aria-pressed={elegida === id}
        disabled={confirmado || sinColocar}
        onclick={() => tocarCarta(id)}><Carta {id} /></button
      >
    {/each}
  </div>

  <p class="turno" role="status" data-testid="turno">
    {confirmado
      ? T.pokerChino.esperando
      : sinColocar
        ? T.pokerChino.sinColocar
        : elegida
          ? T.pokerChino.eligeFila
          : T.pokerChino.tocaCarta}
  </p>
  {#if !confirmado}
    <button class="principal" data-testid="confirmar" disabled={!puedeConfirmar} onclick={() => sesion.jugar({ tipo: 'confirmar' })}>
      {T.pokerChino.confirmar}
    </button>
  {/if}
</div>

{#if resumen !== null && vista.resultadosManos[resumen]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.holdem.finMano(vista.resultadosManos[resumen]!.numeroMano)}</h2>
      {@render comparacion(vista.resultadosManos[resumen]!)}
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.holdem.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .poker-chino {
    --ancho-carta: min(calc(12.5 * var(--vw)), calc(7.2 * var(--vh)), 60px);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(100%, 760px);
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .info {
    margin: 0;
    font-size: 0.85rem;
    color: var(--texto-suave);
  }

  .rivales {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
  }

  .rival {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 0.8rem;
    background: rgb(0 0 0 / 0.18);
  }

  .rival.listo {
    outline: 2px solid var(--acento);
  }

  .estado {
    color: var(--texto-suave);
  }

  .filas {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    align-items: center;
  }

  .fila {
    display: grid;
    grid-template-columns: 4.5em auto 1fr;
    align-items: center;
    gap: 6px;
    width: min(100%, 520px);
    padding: 4px 6px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.15);
    cursor: default;
  }

  .fila.destino {
    outline: 2px dashed var(--acento);
    cursor: pointer;
  }

  .nombre-fila {
    font-size: 0.8rem;
    color: var(--texto-suave);
  }

  .huecos {
    display: flex;
    gap: 3px;
  }

  .jugada {
    font-size: 0.8rem;
    font-weight: 600;
    text-align: right;
  }

  .naipe {
    display: block;
    width: var(--ancho-carta);
    aspect-ratio: 100 / 140;
    padding: 0;
    border: 0;
    border-radius: 7%;
    background: none;
  }

  .naipe:disabled {
    opacity: 1;
    cursor: default;
  }

  .hueco {
    border: 1px dashed rgb(255 255 255 / 0.3);
  }

  .mano {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 3px;
    max-width: 100%;
  }

  .mano .naipe {
    transition: translate 120ms;
  }

  .naipe.elegida {
    translate: 0 -8px;
    outline: 3px solid var(--resalte);
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.85rem;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
  }

  .aviso.falta {
    color: #ff9a9a;
  }

  .aviso.natural {
    color: var(--acento);
  }

  .turno {
    margin: 0;
    min-height: 1.3em;
    font-weight: 600;
    text-align: center;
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
    width: min(100%, 520px);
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
    font-size: 1.1rem;
    margin-bottom: 8px;
  }

  .dialogo > button {
    margin-top: 12px;
    width: 100%;
  }

  .comparacion {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .jugador header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-bottom: 2px;
  }

  .puntos {
    font-weight: 700;
    color: var(--acento);
  }

  .etiqueta {
    padding: 0 6px;
    border-radius: 8px;
    font-size: 0.75rem;
    background: rgb(0 0 0 / 0.3);
  }

  .etiqueta.falta {
    color: #ff9a9a;
  }

  .fila-mini {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 2px;
  }

  .fila-mini small {
    margin-left: 6px;
    color: var(--texto-suave);
  }

  .mini {
    display: block;
    width: 32px;
    aspect-ratio: 100 / 140;
  }
</style>
