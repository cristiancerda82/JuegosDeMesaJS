<script lang="ts">
  import type {
    AccionTomate,
    Asiento,
    ConfigTomate,
    EstadoTomate,
    IdCarta,
    VistaTomate,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado, type VistaBazas } from './bazas/asientos';
  import MesaBazas from './bazas/MesaBazas.svelte';
  import ResumenTomate from './ResumenTomate.svelte';

  interface Props {
    sesion: SesionMesa<ConfigTomate, EstadoTomate, AccionTomate, VistaTomate>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última baza de la mano antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 1100 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);

  const jugable = (carta: IdCarta) =>
    legales.some((a) => a.tipo === 'carta' && a.carta === carta);
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, sesion.asiento, sesion.red, T.julepe.rivalN);
  const detalle = (asiento: Asiento) =>
    T.tomate.detalle(
      vista.juega[asiento] ?? null,
      vista.baceta === asiento,
      vista.bazas[asiento] ?? 0,
      vista.fichas[asiento] ?? 0,
      vista.eliminados[asiento] ?? false,
    );
  /** La muestra que tomó quien da se ve en su sitio mientras no la juegue. */
  const cartaVisible = (asiento: Asiento) =>
    asiento === vista.repartidor ? vista.muestraEnMano : null;

  const puede = (tipo: AccionTomate['tipo']) => legales.some((a) => a.tipo === tipo);
  /** Lo que todos deben saber de esta mano: quién tomó la muestra o la baceta. */
  const marca = $derived(
    vista.baceta !== null
      ? T.tomate.marcaBaceta(nombre(vista.baceta))
      : vista.tomoMuestra
        ? T.tomate.marcaMuestra(nombre(vista.repartidor))
        : null,
  );

  /** La última baza se ve hasta que empieza a decidirse la mano siguiente. */
  const vistaMesa: VistaBazas = $derived({
    ...vista,
    ultimaBaza:
      vista.fase === 'jugar' || vista.juega.every((j) => j === null) ? vista.ultimaBaza : null,
    resultadosManos: [],
  });

  // ── Avisos de lo que deciden los demás ─────────────────────────────────────

  let anunciado: string | null = $state(null);
  let antes: VistaTomate | null = null;
  $effect(() => {
    const ahora = vista;
    const previa = antes;
    antes = ahora;
    if (previa === null || previa.turno === null) return;
    const quien = previa.turno;
    const yo = quien === sesion.asiento;
    const r = ahora.resultadosManos.at(-1);
    if (ahora.resultadosManos.length > previa.resultadosManos.length && r?.fin !== 'bazas') {
      anunciado = r?.fin === 'nadie' ? T.tomate.nadieJuega : null;
    } else if (previa.fase === 'muestra') {
      anunciado = yo ? null : ahora.tomoMuestra ? T.tomate.tomaMuestra(nombre(quien)) : T.julepe.mira(nombre(quien));
    } else if (previa.fase === 'decidir') {
      anunciado = yo ? null : ahora.juega[quien] === false ? T.julepe.pasa(nombre(quien)) : T.julepe.juega(nombre(quien));
    } else if (previa.fase === 'baceta') {
      anunciado = yo ? null : ahora.baceta === quien ? T.tomate.tomaBaceta(nombre(quien)) : T.tomate.dejaBaceta(nombre(quien));
    } else if (ahora.mesa.length > 0) {
      anunciado = null;
    }
  });

  const enPausa = $derived(sesion.bloqueada && sesion.pensando === null);
  const aviso = $derived(enPausa && vista.mesa.length === 0 ? anunciado : null);

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      sesion.pausar();
      // Primero se ve la última baza en la mesa y después el resumen.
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

  const accion = (cancelar: () => void, a: AccionTomate) => {
    cancelar();
    sesion.jugar(a);
  };
</script>

<MesaBazas
  vista={vistaMesa}
  {sesion}
  {jugable}
  jugar={(carta) => sesion.jugar({ tipo: 'carta', carta })}
  {cartaVisible}
  {aviso}
  {nombre}
  {detalle}
>
  {#snippet info()}
    <span>{T.julepe.triunfo}: <b class="triunfo">{T.cartas.palos[vista.triunfo] ?? vista.triunfo}</b></span>
    <b class="bote" data-testid="plato">{T.tomate.plato(vista.plato)}</b>
    <span data-testid="mano-tomate">
      {T.julepe.mano(Math.min(vista.numeroMano + 1, vista.config.manos), vista.config.manos)}
    </span>
    {#if marca !== null}
      <span class="marca" data-testid="marca-tomate">{marca}</span>
    {/if}
  {/snippet}

  {#snippet acciones(cancelar: () => void)}
    {#if puede('tomarMuestra')}
      <div class="decision" role="group" aria-label={T.tomate.aCiegas}>
        <span class="obligado">{T.tomate.aCiegas}</span>
        <button data-accion="tomarMuestra" class="principal" data-testid="tomate-tomar-muestra" onclick={() => accion(cancelar, { tipo: 'tomarMuestra' })}>{T.tomate.tomoMuestra}</button>
        <button data-accion="mirar" data-testid="tomate-mirar" onclick={() => accion(cancelar, { tipo: 'mirar' })}>{T.julepe.miro}</button>
      </div>
    {/if}
    {#if puede('jugar')}
      <div class="decision" role="group" aria-label={T.julepe.decidir}>
        <button data-accion="jugar" class="principal" data-testid="tomate-jugar" onclick={() => accion(cancelar, { tipo: 'jugar' })}>{T.julepe.juego}</button>
        <button data-accion="pasar" data-testid="tomate-pasar" onclick={() => accion(cancelar, { tipo: 'pasar' })}>{T.julepe.paso}</button>
      </div>
    {/if}
    {#if puede('tomarBaceta')}
      <div class="decision" role="group" aria-label={T.tomate.bacetaPregunta}>
        <span class="obligado">{T.tomate.bacetaPregunta}</span>
        <button data-accion="tomarBaceta" class="principal" data-testid="tomate-tomar-baceta" onclick={() => accion(cancelar, { tipo: 'tomarBaceta' })}>{T.tomate.tomoBaceta}</button>
        <button data-accion="dejarBaceta" data-testid="tomate-dejar-baceta" onclick={() => accion(cancelar, { tipo: 'dejarBaceta' })}>{T.tomate.noLaTomo}</button>
      </div>
    {/if}
  {/snippet}
</MesaBazas>

{#if puede('descartar') && resumen === null && sesion.fin === null}
  <div class="velo descarte">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="titulo-descarte" data-testid="panel-descarte">
      <h2 id="titulo-descarte">{T.tomate.sueltaUna}</h2>
      <div class="cartas-descarte">
        {#each vista.miMano ?? [] as id (id)}
          <button class="carta-descarte" data-testid="descarte-{id}" onclick={() => sesion.jugar({ tipo: 'descartar', carta: id })}>
            <Carta {id} />
          </button>
        {/each}
      </div>
    </div>
  </div>
{/if}

{#if resumen !== null && vista.resultadosManos[resumen]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.julepe.finMano(resumen + 1)}</h2>
      <ResumenTomate resultado={vista.resultadosManos[resumen]!} {nombre} />
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.julepe.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .triunfo {
    color: var(--acento);
    text-transform: capitalize;
  }

  .bote {
    padding: 0 8px;
    border-radius: 10px;
    color: #2b2005;
    background: var(--acento);
  }

  .decision {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  .marca {
    font-weight: 700;
    color: var(--acento);
  }

  .obligado {
    font-size: 0.85rem;
    color: var(--texto-suave);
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

  /* El descarte deja libre la cabecera: el menú y la guía siguen a mano. */
  .velo.descarte {
    top: 60px;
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
    font-size: 1.1rem;
    margin-bottom: 10px;
  }

  .cartas-descarte {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 4px;
  }

  .carta-descarte {
    display: block;
    width: min(calc(18 * var(--vw)), 72px);
    aspect-ratio: 100 / 140;
    padding: 0;
    border: none;
    border-radius: 7%;
    background: none;
  }

  .dialogo > button {
    margin-top: 14px;
    width: 100%;
  }
</style>
