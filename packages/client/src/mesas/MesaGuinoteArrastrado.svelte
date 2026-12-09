<script lang="ts">
  import {
    cartaDeCambio,
    VALORES_GUINOTE,
    type AccionGuinoteArrastrado,
    type Asiento,
    type CanteGuinote,
    type ConfigGuinote,
    type EstadoGuinoteArrastrado,
    type IdCarta,
    type VistaGuinoteArrastrado,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';
  import MesaBazas from './bazas/MesaBazas.svelte';
  import ResumenGuinoteArrastrado from './ResumenGuinoteArrastrado.svelte';

  interface Props {
    sesion: SesionMesa<
      ConfigGuinote,
      EstadoGuinoteArrastrado,
      AccionGuinoteArrastrado,
      VistaGuinoteArrastrado
    >;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);

  const jugable = (carta: IdCarta) =>
    legales.some((a) => a.tipo === 'jugar' && a.carta === carta);

  const cantes = $derived(
    legales.filter(
      (a): a is Extract<AccionGuinoteArrastrado, { tipo: 'cantar' }> => a.tipo === 'cantar',
    ),
  );
  const tute = $derived(legales.find((a) => a.tipo === 'cantarTute'));
  const cambio = $derived(legales.find((a) => a.tipo === 'cambiarSiete'));

  const puntosCante = (palo: string) => (palo === vista.triunfo ? 40 : 20);
  // Cada uno por su cuenta: los rivales se numeran, sin compañero.
  const nombre = (asiento: Asiento) => nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN);

  /** Con 3 jugadores, el pinte se ve donde va la muestra, con su nombre; sin mazo. */
  const vistaMesa = $derived({
    ...vista,
    mazo: 0,
    muestra: vista.pinte ?? null,
    rotuloMuestra: vista.pinte === undefined ? null : T.tute.pinte,
    resultadosManos: [],
  });

  /** Con 4 y 5, la carta de triunfo del que reparte se ve en su mano. */
  const cartaVisible = (asiento: Asiento) =>
    asiento === vista.repartidor ? vista.cartaTriunfo : null;

  const detalle = (asiento: Asiento) => {
    const marcas = [T.tuteGanaPierde.tantosCortos(vista.totales[asiento] ?? 0)];
    const bazas = vista.bazas[asiento] ?? 0;
    marcas.push(T.tuteGanaPierde.bazasCortas(bazas));
    if (asiento === vista.repartidor) marcas.push(T.burroBazas.reparte);
    return marcas.join(' · ');
  };

  // ── Avisos de cantes y del tute ────────────────────────────────────────────

  let anunciado: CanteGuinote | null = $state(null);
  let cantesVistos = 0;
  $effect(() => {
    const total = vista.cantes.length;
    if (total > cantesVistos) anunciado = vista.cantes.at(-1)!;
    else if (total < cantesVistos) anunciado = null;
    cantesVistos = total;
  });

  const enPausa = $derived(sesion.bloqueada && sesion.pensando === null);
  const tuteDe = $derived(vista.resultadosManos.at(-1)?.tute ?? null);
  const aviso = $derived.by(() => {
    if (tuteDe !== null && sesion.fin !== null) return T.guinote.tuteGanaPartida(nombre(tuteDe));
    if (!enPausa || anunciado === null || vista.mesa.length > 0) return null;
    return T.guinote.canta(
      nombre(anunciado.asiento),
      anunciado.puntos,
      T.cartas.palos[anunciado.palo] ?? anunciado.palo,
    );
  });

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      resumen = total - 1;
      sesion.pausar();
    }
    manosVistas = total;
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
  {cartaVisible}
  {nombre}
  {detalle}
  {aviso}
>
  {#snippet info()}
    <span>{T.brisca.triunfo}: <b class="triunfo">{T.cartas.palos[vista.triunfo] ?? vista.triunfo}</b></span>
    <span data-testid="marcador">{T.guinote.tusTantos(vista.totales[yo] ?? 0, vista.config.meta)}</span>
    {#if vista.cantes.length > 0}
      <span class="cantes" data-testid="cantes">
        {T.tute.cantes}:
        {#each vista.cantes as c, i (c.palo)}
          {i > 0 ? ' · ' : ''}{T.tute.cante(nombre(c.asiento), c.puntos, T.cartas.palos[c.palo] ?? c.palo)}
        {/each}
      </span>
    {/if}
  {/snippet}

  {#snippet detalleAviso()}
    {#if anunciado && tuteDe === null}
      <span class="pareja" aria-hidden="true">
        <span class="mini"><Carta id={`${anunciado.palo}-12`} /></span>
        <span class="mini"><Carta id={`${anunciado.palo}-10`} /></span>
      </span>
    {/if}
  {/snippet}

  {#snippet acciones(cancelar: () => void)}
    {#if tute}
      <button data-accion={tute.tipo} data-jugada={JSON.stringify(tute)}
        class="principal"
        data-testid="cantar-tute"
        onclick={() => {
          cancelar();
          sesion.jugar(tute);
        }}>{T.tute.cantarTute}</button
      >
    {/if}
    {#each cantes as c (c.palo)}
      <button data-accion={c.tipo} data-jugada={JSON.stringify(c)}
        class="principal"
        data-testid="cantar-{c.palo}"
        onclick={() => {
          cancelar();
          sesion.jugar(c);
        }}>{T.tute.cantar(puntosCante(c.palo), T.cartas.palos[c.palo] ?? c.palo)}</button
      >
    {/each}
    {#if cambio && vista.pinte}
      <button data-accion={cambio.tipo} data-jugada={JSON.stringify(cambio)}
        class="principal"
        data-testid="cambiar-pinte"
        onclick={() => {
          cancelar();
          sesion.jugar(cambio);
        }}
      >
        {T.tute.cambiarPinte(nombreCarta(cartaDeCambio(vista.pinte, VALORES_GUINOTE)).toLowerCase())}
      </button>
    {/if}
  {/snippet}
</MesaBazas>

{#if resumen !== null && vista.resultadosManos[resumen]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.guinote.finMano(resumen + 1)}</h2>
      <ResumenGuinoteArrastrado resultado={vista.resultadosManos[resumen]!} {yo} {nombre} />
      <p class="vueltas" data-testid="de-vueltas">{T.guinote.deVueltas(vista.config.meta)}</p>
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.guinote.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .triunfo {
    color: var(--acento);
    text-transform: capitalize;
  }

  .cantes {
    color: var(--texto);
  }

  .pareja {
    display: inline-flex;
    gap: 2px;
  }

  .mini {
    display: block;
    width: 26px;
    aspect-ratio: 100 / 140;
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

  .vueltas {
    margin: 8px 0 0;
    color: var(--texto-suave);
  }

  .dialogo > button {
    margin-top: 14px;
    width: 100%;
  }
</style>
