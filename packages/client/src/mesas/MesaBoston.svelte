<script lang="ts">
  import {
    bandoBoston,
    bazasPedidasBoston,
    bostonDe,
    JUGADORES_BOSTON,
    paloBoston,
    rangoBoston,
    type AccionBoston,
    type Asiento,
    type ConfigBoston,
    type DichoBoston,
    type EstadoBoston,
    type IdCarta,
    type VistaBoston,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado, type VistaBazas } from './bazas/asientos';
  import MesaBazas from './bazas/MesaBazas.svelte';
  import ResumenBoston from './ResumenBoston.svelte';

  interface Props {
    sesion: SesionMesa<ConfigBoston, EstadoBoston, AccionBoston, VistaBoston>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última baza de la mano antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 1100 * FACTOR_PAUSAS;
  const PALOS = ['picas', 'corazones', 'treboles', 'diamantes'];
  const DICHOS: readonly DichoBoston[] = ['paso', 'pido', 'sostengo', 'independencia'];

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const yo = $derived(sesion.asiento);
  const t = $derived(vista.triunfo);

  const jugable = (carta: IdCarta) => legales.some((a) => a.tipo === 'jugar' && a.carta === carta);
  // Sin parejas fijas: «Rival 1», «Rival 2» y «Rival 3», no «Compañero».
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, JUGADORES_BOSTON, sesion.asiento, sesion.red, T.brisca.rivalN);
  const bando = $derived(vista.contrato ? bandoBoston(vista.contrato) : []);

  const detalle = (asiento: Asiento) => {
    const marcas: string[] = [];
    if (asiento === vista.repartidor) marcas.push(T.boston.reparte);
    const d = vista.dichos[asiento];
    if (d) marcas.push(T.boston.dichos[d]!);
    if (vista.fase === 'bazas') {
      if (bando.includes(asiento)) marcas.push(T.boston.enBando);
      marcas.push(T.boston.bazas(vista.bazas[asiento] ?? 0));
    }
    return marcas.join(' · ');
  };

  /** La mano por palos (el triunfo primero, con el boston delante) y de la más alta a la más baja. */
  const manoOrdenada = $derived.by(() => {
    const orden = [t, ...PALOS.filter((p) => p !== t)];
    return [...(vista.miMano ?? [])].sort(
      (a, b) =>
        orden.indexOf(paloBoston(a, t)) - orden.indexOf(paloBoston(b, t)) ||
        rangoBoston(b, t) - rangoBoston(a, t),
    );
  });

  /** La carta del triunfo se ve junto a la mesa mientras está en la mano de otro. */
  const vistaMesa: VistaBazas = $derived({
    ...vista,
    config: { jugadores: JUGADORES_BOSTON },
    miMano: manoOrdenada,
    mazo: 0,
    muestra: vista.repartidor !== yo ? vista.cartaTriunfo : null,
    rotuloMuestra: T.boston.cartaTriunfo,
    resultadosManos: [],
  });

  const contrato = $derived.by(() => {
    const c = vista.contrato;
    if (c === null) return T.boston.sinContrato;
    const quien = nombre(c.declarante);
    if (c.tipo === 'independencia') return T.boston.contratoIndependencia(quien);
    return c.sosten === null
      ? T.boston.contratoPido(quien)
      : T.boston.contratoSosten(quien, nombre(c.sosten), bazasPedidasBoston(c));
  });

  /** Al hablar: si todos pasaron en el reparto anterior, se avisa. */
  const aviso = $derived(
    vista.fase === 'hablar' && vista.repartos > 0 && vista.dichos.every((d) => d === null)
      ? T.boston.todosPasan
      : null,
  );

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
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
</script>

<MesaBazas
  vista={vistaMesa}
  {sesion}
  {jugable}
  jugar={(carta) => sesion.jugar({ tipo: 'jugar', carta })}
  {nombre}
  {detalle}
  {aviso}
>
  {#snippet info()}
    <span data-testid="triunfo-boston"
      >{T.boston.triunfo}: <b class="triunfo">{T.cartas.palos[t] ?? t}</b></span
    >
    <span class="suave" data-testid="el-boston">{T.boston.elBoston(nombreCarta(bostonDe(t)).toLowerCase())}</span>
    <span data-testid="contrato">{contrato}</span>
    <span class="suave" data-testid="plato">{T.boston.plato(vista.plato)}</span>
    <span class="suave" data-testid="fichas-propias">{T.boston.tusFichas(vista.saldos[yo] ?? 0)}</span>
    <span class="suave" data-testid="mano-boston"
      >{T.boston.manoDe(Math.min(vista.manosJugadas + 1, vista.config.manos), vista.config.manos)}</span
    >
  {/snippet}
  {#snippet acciones(cancelar)}
    {#each DICHOS as tipo (tipo)}
      {@const a = legales.find((x) => x.tipo === tipo)}
      {#if a}
        <button
          data-accion={a.tipo}
          data-jugada={JSON.stringify(a)}
          class:principal={tipo !== 'paso'}
          data-testid="hablar-{tipo}"
          onclick={() => {
            cancelar();
            sesion.jugar(a);
          }}>{T.boston.dichos[tipo]}</button
        >
      {/if}
    {/each}
  {/snippet}
</MesaBazas>

{#if resumen !== null && vista.resultadosManos[resumen]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.whist.finMano(resumen + 1)}</h2>
      <ResumenBoston resultado={vista.resultadosManos[resumen]!} {yo} {nombre} />
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.whist.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .triunfo {
    color: var(--acento);
    text-transform: capitalize;
  }

  .suave {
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
    font-size: 1.1rem;
    margin-bottom: 6px;
  }

  .dialogo > button {
    margin-top: 10px;
    width: 100%;
  }
</style>
