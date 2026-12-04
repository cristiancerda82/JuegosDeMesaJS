<script lang="ts">
  import {
    baseRemigio,
    CASILLAS_POR_JUGADOR,
    type AccionCrapette,
    type ConfigCrapette,
    type DestinoCrapette,
    type EstadoCrapette,
    type OrigenCrapette,
    type VistaCrapette,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigCrapette, EstadoCrapette, AccionCrapette, VistaCrapette>;
  }

  let { sesion }: Props = $props();

  /** Cartas de cada casilla que se ven solapadas (las de más abajo se tapan del todo). */
  const VISIBLES_CASILLA = 4;

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const nombre = (asiento: number) => nombreAsiento(asiento, 2, yo, sesion.red);
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);
  const nombreDe = (c: string) => nombreCarta(baseRemigio(c as never)).toLowerCase();

  // ── Selección de origen y destino ──────────────────────────────────────────

  let origen: OrigenCrapette | null = $state(null);
  $effect(() => {
    if (!miTurno) origen = null;
  });

  const mismoOrigen = (a: OrigenCrapette, b: OrigenCrapette) =>
    a.tipo === b.tipo && (a.tipo !== 'casilla' || (b.tipo === 'casilla' && a.i === b.i));
  const movimientosDe = (o: OrigenCrapette) =>
    legales.filter(
      (a): a is Extract<AccionCrapette, { tipo: 'mover' }> =>
        a.tipo === 'mover' && mismoOrigen(a.desde, o),
    );
  const puedeOrigen = (o: OrigenCrapette) => miTurno && movimientosDe(o).length > 0;
  const marcado = (o: OrigenCrapette) => origen !== null && mismoOrigen(origen, o);

  function elegir(o: OrigenCrapette) {
    if (!puedeOrigen(o)) return;
    origen = origen !== null && mismoOrigen(origen, o) ? null : o;
  }

  /**
   * La jugada hacia ese destino desde el origen marcado. Las casillas vacías valen todas igual,
   * y una carta que sube a las bases va a la que diga el motor.
   */
  function hacia(d: DestinoCrapette): AccionCrapette | null {
    if (origen === null) return null;
    const vaciaCasilla = (i: number) => vista.casillas[i]!.length === 0;
    return (
      movimientosDe(origen).find((a) => {
        const h = a.hacia;
        if (d.tipo === 'base') return h.tipo === 'base';
        if (d.tipo === 'casilla') {
          return h.tipo === 'casilla' && (h.i === d.i || (vaciaCasilla(d.i) && vaciaCasilla(h.i)));
        }
        return h.tipo === d.tipo;
      }) ?? null
    );
  }

  function hacer(accion: AccionCrapette | null) {
    if (accion === null) return;
    origen = null;
    sesion.jugar(accion);
  }

  /** Tocar una casilla: moverle la carta marcada o, si no, marcar la suya. */
  function tocarCasilla(i: number) {
    const a = hacia({ tipo: 'casilla', i });
    if (a !== null) hacer(a);
    else elegir({ tipo: 'casilla', i });
  }

  const cargaCrapette = () => hacia({ tipo: 'crapetteRival' });
  const cargaPozo = () => hacia({ tipo: 'pozoRival' });

  const volver = $derived(legales.find((a) => a.tipo === 'volver') ?? null);
  const alPozo = $derived(legales.find((a) => a.tipo === 'alPozo') ?? null);
  const pasar = $derived(legales.find((a) => a.tipo === 'pasar') ?? null);

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.crapette.turnoDe(nombre(vista.turno));
    if (origen !== null) return T.crapette.destino;
    if (vista.vuelta !== null) return T.crapette.colocaVuelta;
    return T.crapette.elige;
  });

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    const a = hecha.accion;
    const carta = hecha.carta ? nombreDe(hecha.carta) : '';
    if (a.tipo === 'pasar') return T.crapette.pasa(quien);
    if (a.tipo === 'volver') return T.crapette.vuelve(quien, carta);
    if (a.tipo === 'alPozo') return T.crapette.alPozoDe(quien, carta);
    return T.crapette.mueve(quien, carta, T.crapette.destinos[a.hacia.tipo]!);
  });

  /** Las casillas de cada lado: las del jugador a su izquierda, las del rival a la derecha. */
  const casillasDe = (a: number) =>
    Array.from({ length: CASILLAS_POR_JUGADOR }, (_, k) => a * CASILLAS_POR_JUGADOR + k);
</script>

{#snippet pila(cartas: number, arriba: string | null, testid: string, rotulo: string)}
  <span class="carta">
    {#if arriba}<Carta id={baseRemigio(arriba as never)} />{:else if cartas > 0}<Carta />{/if}
  </span>
  <span class="cuenta" data-testid="{testid}-cuenta">{cartas}</span>
  <span class="rotulo">{rotulo}</span>
{/snippet}

{#snippet casilla(i: number)}
  {@const cartas = vista.casillas[i]!}
  {@const destino = hacia({ tipo: 'casilla', i })}
  <button
    class="casilla"
    class:jugable={cartas.length > 0 && puedeOrigen({ tipo: 'casilla', i })}
    class:marcado={marcado({ tipo: 'casilla', i })}
    class:destino={destino !== null}
    data-testid="casilla-{i}"
    data-accion={destino?.tipo}
    data-jugada={destino ? JSON.stringify(destino) : undefined}
    aria-label={T.crapette.casilla(i + 1, cartas.length)}
    onclick={() => tocarCasilla(i)}
  >
    {#each cartas.slice(-VISIBLES_CASILLA) as carta, k (carta)}
      <span class="en-casilla" style="--k: {k}" data-carta={carta}><Carta id={baseRemigio(carta)} /></span>
    {/each}
    {#if cartas.length > VISIBLES_CASILLA}<span class="cuenta">{cartas.length}</span>{/if}
  </button>
{/snippet}

<div class="crapette">
  <!-- El rival -->
  <section class="lado" class:activo={vista.turno === rival} data-testid="asiento-{rival}">
    <span class="nombre">{nombre(rival)}</span>
    <div class="fila">
      <button
        class="hueco"
        class:destino={cargaCrapette() !== null}
        disabled={cargaCrapette() === null}
        data-testid="crapette-rival"
        onclick={() => hacer(cargaCrapette())}
      >
        {@render pila(vista.crapettes[rival]!.cartas, vista.crapettes[rival]!.arriba, 'crapette-rival', T.crapette.crapette)}
      </button>
      <div class="hueco tapado" data-testid="mazo-rival">
        {@render pila(vista.mazos[rival]!, null, 'mazo-rival', T.crapette.mazo)}
      </div>
      <button
        class="hueco"
        class:destino={cargaPozo() !== null}
        disabled={cargaPozo() === null}
        data-testid="pozo-rival"
        onclick={() => hacer(cargaPozo())}
      >
        {@render pila(vista.pozos[rival]!.length, vista.pozos[rival]!.at(-1) ?? null, 'pozo-rival', T.crapette.pozo)}
      </button>
    </div>
  </section>

  <!-- La mesa: casillas y bases -->
  <section class="mesa" data-testid="mesa-crapette">
    <div class="columna">
      {#each casillasDe(yo) as i (i)}{@render casilla(i)}{/each}
    </div>
    <div class="bases">
      {#each vista.bases as base, i (i)}
        {@const destino = hacia({ tipo: 'base', i })}
        <button
          class="hueco base"
          class:destino={destino !== null}
          disabled={destino === null}
          data-testid="base-{i}"
          aria-label={T.crapette.base(base.length)}
          onclick={() => hacer(destino)}
        >
          {#if base.length > 0}<span class="carta"><Carta id={baseRemigio(base.at(-1)!)} /></span>{/if}
        </button>
      {/each}
    </div>
    <div class="columna">
      {#each casillasDe(rival) as i (i)}{@render casilla(i)}{/each}
    </div>
  </section>

  {#if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <!-- El jugador -->
  <section class="lado propio" class:activo={vista.turno === yo}>
    <div class="fila">
      <button
        class="hueco"
        class:jugable={puedeOrigen({ tipo: 'crapette' })}
        class:marcado={marcado({ tipo: 'crapette' })}
        data-testid="crapette-propia"
        onclick={() => elegir({ tipo: 'crapette' })}
      >
        {@render pila(vista.crapettes[yo]!.cartas, vista.crapettes[yo]!.arriba, 'crapette-propia', T.crapette.crapette)}
      </button>
      <button
        class="hueco tapado"
        class:jugable={volver !== null && miTurno}
        disabled={volver === null || !miTurno}
        data-testid="mazo"
        aria-label={T.crapette.volver}
        onclick={() => hacer(volver)}
      >
        {@render pila(vista.mazos[yo]!, null, 'mazo', T.crapette.mazo)}
      </button>
      <button
        class="hueco"
        class:jugable={vista.vuelta !== null && puedeOrigen({ tipo: 'vuelta' })}
        class:marcado={marcado({ tipo: 'vuelta' })}
        disabled={vista.vuelta === null || vista.turno !== yo}
        data-testid="vuelta"
        onclick={() => elegir({ tipo: 'vuelta' })}
      >
        {#if vista.vuelta !== null && vista.turno === yo}
          <span class="carta"><Carta id={baseRemigio(vista.vuelta)} /></span>
        {/if}
        <span class="rotulo">{T.crapette.vuelta}</span>
      </button>
      <div class="hueco" data-testid="pozo-propio">
        {@render pila(vista.pozos[yo]!.length, vista.pozos[yo]!.at(-1) ?? null, 'pozo-propio', T.crapette.pozo)}
      </div>
    </div>
    <div class="estado">
      <span class="nombre">{nombre(yo)}</span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
      {#if alPozo && miTurno}
        <button data-testid="al-pozo" onclick={() => hacer(alPozo)}>{T.crapette.alPozo}</button>
      {/if}
      {#if pasar && miTurno}
        <button data-testid="pasar" onclick={() => hacer(pasar)}>{T.crapette.pasar}</button>
      {/if}
    </div>
  </section>
</div>

<style>
  .crapette {
    --ancho: min(calc(12 * var(--vw)), calc(7.5 * var(--vh)), 58px);
    --alto: calc(var(--ancho) * 1.4);
    --paso: calc(var(--ancho) * 0.32);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: min(100%, 640px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
    user-select: none;
    -webkit-user-select: none;
  }

  .lado {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: 100%;
  }

  .propio {
    margin-top: auto;
  }

  .fila {
    display: flex;
    justify-content: center;
    gap: 10px;
  }

  .estado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 12px;
    min-height: 36px;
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

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .hueco {
    position: relative;
    width: var(--ancho);
    height: var(--alto);
    margin-bottom: 14px;
    padding: 0;
    border: 1.5px dashed rgb(255 255 255 / 0.25);
    border-radius: 8px;
    background: rgb(0 0 0 / 0.12);
    min-height: 0;
  }

  .hueco:disabled {
    opacity: 1;
    cursor: default;
  }

  .hueco .carta {
    position: absolute;
    inset: 0;
  }

  .rotulo {
    position: absolute;
    left: 50%;
    top: 100%;
    translate: -50% 1px;
    font-size: 0.68rem;
    color: var(--texto-suave);
    white-space: nowrap;
  }

  .cuenta {
    position: absolute;
    right: -4px;
    bottom: -6px;
    padding: 0 5px;
    border-radius: 8px;
    font-size: 0.72rem;
    font-weight: 700;
    background: rgb(0 0 0 / 0.65);
    color: #fff;
    z-index: 5;
  }

  .mesa {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 8px;
    width: 100%;
  }

  .columna {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .columna:last-child {
    align-items: flex-end;
  }

  .bases {
    display: grid;
    grid-template-columns: repeat(2, var(--ancho));
    gap: 4px;
    align-content: start;
  }

  .base {
    margin-bottom: 0;
  }

  .casilla {
    position: relative;
    width: calc(var(--ancho) + var(--paso) * (4 - 1));
    height: var(--alto);
    padding: 0;
    border: 1.5px dashed rgb(255 255 255 / 0.2);
    border-radius: 8px;
    background: rgb(0 0 0 / 0.1);
    min-height: 0;
  }

  .en-casilla {
    position: absolute;
    top: 0;
    left: calc(var(--paso) * var(--k));
    width: var(--ancho);
    height: var(--alto);
  }

  .jugable {
    outline: 2px solid rgb(255 255 255 / 0.55);
    outline-offset: 1px;
  }

  .marcado {
    outline: 3px solid var(--acento);
    transform: translateY(-3px);
  }

  .destino {
    outline: 3px dashed var(--acento);
    outline-offset: 2px;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }
</style>
