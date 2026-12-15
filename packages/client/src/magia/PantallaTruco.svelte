<script lang="ts">
  import type { magia } from '@juegos/engine';
  import type { Component } from 'svelte';
  import { abrirCapa } from '../interfaz/capas';
  import { preferencias } from '../menu/preferencias.svelte';
  import { T } from '../textos';
  import ExplicacionTruco from './ExplicacionTruco.svelte';
  import type { IdTruco, PropsTruco } from './trucos';
  import Afinidad from './trucos/Afinidad.svelte';
  import Frase from './trucos/Frase.svelte';
  import HazLoMismo from './trucos/HazLoMismo.svelte';
  import Piano from './trucos/Piano.svelte';
  import SiemprePosible from './trucos/SiemprePosible.svelte';
  import Simpaticas from './trucos/Simpaticas.svelte';
  import Transmision from './trucos/Transmision.svelte';
  import TresPaquetes from './trucos/TresPaquetes.svelte';

  /**
   * Un truco de magia (design, decisión 4): su nombre y descripción, la baraja, y los dos modos,
   * «Hazme magia» y «Aprende el truco». El botón atrás cierra el modo abierto antes de volver.
   */
  interface Props {
    truco: IdTruco;
    volver: () => void;
  }

  let { truco, volver }: Props = $props();

  const COMPONENTES: Record<IdTruco, Component<PropsTruco>> = {
    afinidad: Afinidad,
    piano: Piano,
    simpaticas: Simpaticas,
    frase: Frase,
    tresPaquetes: TresPaquetes,
    siemprePosible: SiemprePosible,
    hazLoMismo: HazLoMismo,
    transmision: Transmision,
  };

  const textos = $derived(T.magia.trucos[truco]);
  const Truco = $derived(COMPONENTES[truco]);

  let modo = $state<'inicio' | 'magia' | 'aprende'>('inicio');
  // La baraja del filtro del menú, si es una; con «Todas» u «Otros», la española.
  let baraja = $state<magia.BarajaMagia>(preferencias.filtro === 'francesa' ? 'francesa' : 'espanola');
  /** Cuántas veces se ha empezado: cada una monta el truco de nuevo, con otra baraja. */
  let vez = $state(0);

  $effect(() => {
    if (modo === 'inicio') return undefined;
    return abrirCapa(() => (modo = 'inicio'));
  });

  function hazmeMagia() {
    vez++;
    modo = 'magia';
  }
</script>

<main class="pantalla-truco" data-testid="pantalla-truco">
  <header>
    <button onclick={() => (modo === 'inicio' ? volver() : (modo = 'inicio'))} data-testid="volver"
      >← {T.opciones.volver}</button
    >
    <h1>{textos.nombre}</h1>
  </header>

  {#if modo === 'inicio'}
    <p class="desc">{textos.desc}</p>
    <div class="barajas" role="group" aria-label={T.magia.baraja}>
      <span>{T.magia.baraja}</span>
      {#each ['espanola', 'francesa'] as const as b (b)}
        <button
          type="button"
          class="filtro"
          aria-pressed={baraja === b}
          onclick={() => (baraja = b)}
          data-testid="baraja-{b}">{T.magia.barajas[b]}</button
        >
      {/each}
    </div>
    <div class="modos">
      <button class="principal grande" onclick={hazmeMagia} data-testid="hazme-magia">
        <span aria-hidden="true">✨</span>
        {T.magia.hazmeMagia}
      </button>
      <button class="grande" onclick={() => (modo = 'aprende')} data-testid="aprende">
        <span aria-hidden="true">📖</span>
        {T.magia.aprende}
      </button>
    </div>
  {:else if modo === 'magia'}
    {#key vez}
      <Truco {baraja} otraVez={() => vez++} />
    {/key}
  {:else}
    <ExplicacionTruco {truco} />
    <div class="modos">
      <button class="principal" onclick={hazmeMagia} data-testid="hazme-magia">{T.magia.hazmeMagia}</button>
    </div>
  {/if}
</main>

<style>
  .pantalla-truco {
    max-width: 720px;
    margin: 0 auto;
    padding: 12px 16px 32px;
  }

  header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }

  h1 {
    font-size: 1.4rem;
  }

  .desc {
    color: var(--texto-suave);
    line-height: 1.4;
  }

  .barajas {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 8px;
    margin: 12px 0 18px;
  }

  .filtro {
    padding: 0.4rem 0.8rem;
    border-radius: 999px;
  }

  .filtro[aria-pressed='true'] {
    background: var(--acento);
    color: #2b2005;
    border-color: transparent;
    font-weight: 700;
  }

  .modos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin-top: 16px;
  }

  .grande {
    flex: 1 1 220px;
    min-height: 64px;
    font-size: 1.15rem;
    font-weight: 700;
  }
</style>
