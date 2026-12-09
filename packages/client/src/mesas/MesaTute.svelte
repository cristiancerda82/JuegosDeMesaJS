<script lang="ts">
  import {
    cartaDeCambio,
    type AccionTute,
    type Asiento,
    type Cante,
    type ConfigTute,
    type EstadoTute,
    type IdCarta,
    type VistaTute,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { enOrden, nombresBandos } from './bandos';
  import { nombreAsiento } from './bazas/asientos';
  import MesaBazas from './bazas/MesaBazas.svelte';

  interface Props {
    sesion: SesionMesa<ConfigTute, EstadoTute, AccionTute, VistaTute>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);

  const jugable = (carta: IdCarta) =>
    legales.some((a) => a.tipo === 'jugar' && a.carta === carta);

  const cantes = $derived(
    legales.filter((a): a is Extract<AccionTute, { tipo: 'cantar' }> => a.tipo === 'cantar'),
  );
  const tute = $derived(legales.find((a) => a.tipo === 'cantarTute'));
  const cambio = $derived(legales.find((a) => a.tipo === 'cambiarSiete'));
  const capote = $derived(legales.find((a) => a.tipo === 'cantarCapote'));
  /** La carta que cambia por la muestra (con 2) o por el pinte (con 3). */
  const cartaCambiada = $derived(vista.pinte ?? vista.muestra);

  const puntosCante = (palo: string) => (palo === vista.triunfo ? 40 : 20);
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, n, sesion.asiento, sesion.red);
  const nombreBando = (bando: number) =>
    nombresBandos(vista.config, sesion.asiento, sesion.red)[bando] ?? '';
  /** Con 3 jugadores, el pinte se ve donde va la muestra, con su nombre. */
  const vistaMesa = $derived(
    vista.pinte === undefined
      ? vista
      : { ...vista, muestra: vista.pinte, rotuloMuestra: T.tute.pinte },
  );

  /** Con 4 jugadores, la carta de triunfo del repartidor se ve en su mano. */
  const cartaVisible = (asiento: Asiento) =>
    asiento === vista.repartidor ? vista.cartaTriunfo : null;

  // ── Avisos de cantes y del tute ────────────────────────────────────────────

  let anunciado: Cante | null = $state(null);
  let cantesVistos = 0;
  $effect(() => {
    const total = vista.cantes.length;
    if (total > cantesVistos) anunciado = vista.cantes.at(-1)!;
    else if (total < cantesVistos) anunciado = null;
    cantesVistos = total;
  });

  /** Se anuncia durante la pausa que sigue al cante o al cierre de la mano por tute. */
  const enPausa = $derived(sesion.bloqueada && sesion.pensando === null);
  const tuteCerrado = $derived.by(() => {
    const ultima = vista.resultadosManos.at(-1);
    const manoNueva = vista.bazas.every((b) => b === 0) && vista.mesa.length === 0;
    return (ultima?.tute || ultima?.capote) && (manoNueva || sesion.fin !== null) ? ultima : null;
  });

  const aviso = $derived.by(() => {
    if (!enPausa) return null;
    if (tuteCerrado && tuteCerrado.ganador !== null) {
      const quien = nombreBando(tuteCerrado.ganador);
      if (tuteCerrado.capote === 'hecho') return T.tute.capoteHecho(quien);
      if (tuteCerrado.capote === 'fallido') return T.tute.capoteFallido(quien);
      return T.tute.tuteGana(quien);
    }
    if (anunciado && vista.mesa.length === 0) {
      return T.tute.canta(nombre(anunciado.asiento), anunciado.puntos, T.cartas.palos[anunciado.palo] ?? anunciado.palo);
    }
    return null;
  });
</script>

<MesaBazas
  vista={vistaMesa}
  {sesion}
  {jugable}
  jugar={(carta) => sesion.jugar({ tipo: 'jugar', carta })}
  {cartaVisible}
  {aviso}
>
  {#snippet info()}
    <span>{T.brisca.triunfo}: <b class="triunfo">{T.cartas.palos[vista.triunfo] ?? vista.triunfo}</b></span>
    {#if vista.config.manos > 1}
      <span>{T.brisca.manosGanadas(enOrden(vista.config, vista.manosGanadas, sesion.asiento))}</span>
    {/if}
    {#if vista.capote !== undefined}
      <b class="capote" data-testid="capote">{T.tute.capoteDe(nombre(vista.capote))}</b>
    {/if}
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
    {#if anunciado && !tuteCerrado}
      <span class="pareja" aria-hidden="true">
        <span class="mini"><Carta id={`${anunciado.palo}-12`} /></span>
        <span class="mini"><Carta id={`${anunciado.palo}-11`} /></span>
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
    {#if capote}
      <button data-accion={capote.tipo} data-jugada={JSON.stringify(capote)}
        class="principal"
        data-testid="cantar-capote"
        onclick={() => {
          cancelar();
          sesion.jugar(capote);
        }}>{T.tute.cantarCapote}</button
      >
    {/if}
    {#if cambio && cartaCambiada}
      <button data-accion={cambio.tipo} data-jugada={JSON.stringify(cambio)}
        class="principal"
        data-testid={vista.pinte === undefined ? 'cambiar-muestra' : 'cambiar-pinte'}
        onclick={() => {
          cancelar();
          sesion.jugar(cambio);
        }}
      >
        {(vista.pinte === undefined ? T.tute.cambiarSiete : T.tute.cambiarPinte)(
          nombreCarta(cartaDeCambio(cartaCambiada)).toLowerCase(),
        )}
      </button>
    {/if}
  {/snippet}
</MesaBazas>

<style>
  .triunfo {
    color: var(--acento);
    text-transform: capitalize;
  }

  .cantes {
    color: var(--texto);
  }

  .capote {
    color: var(--acento);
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
</style>
