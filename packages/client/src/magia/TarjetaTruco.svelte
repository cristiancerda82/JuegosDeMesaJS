<script lang="ts">
  import Carta from '../cartas/Carta.svelte';
  import { T } from '../textos';
  import type { EntradaTruco, IdTruco } from './trucos';

  /** La tarjeta de un truco en la familia «Magia»: como la de un juego, sin favorito. */
  interface Props {
    truco: EntradaTruco;
    abrir: (truco: IdTruco) => void;
  }

  let { truco, abrir }: Props = $props();

  const textos = $derived(T.magia.trucos[truco.id]);
</script>

<button class="truco" onclick={() => abrir(truco.id)} data-testid="truco-{truco.id}">
  <span class="abanico" aria-hidden="true">
    {#each truco.muestra as id (id)}
      <span class="hueco"><Carta {id} /></span>
    {/each}
  </span>
  <span class="titulo">{textos.nombre}</span>
  <span class="desc">{textos.desc}</span>
  <span class="ver">{T.magia.ver}</span>
</button>

<style>
  .truco {
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto auto;
    column-gap: 12px;
    align-items: center;
    min-height: 76px;
    padding: 8px 10px;
    text-align: left;
    background: rgb(0 0 0 / 0.22);
  }

  .abanico {
    grid-row: 1 / 3;
    display: flex;
    height: 52px;
    padding: 0 4px;
  }

  .hueco {
    width: 32px;
    aspect-ratio: 100 / 140;
    display: block;
  }

  .hueco + .hueco {
    margin-left: -18px;
  }

  .hueco:nth-child(1) {
    rotate: -10deg;
  }

  .hueco:nth-child(3) {
    rotate: 10deg;
  }

  .titulo {
    font-size: 1.05rem;
    font-weight: 700;
  }

  .desc {
    grid-column: 2;
    color: var(--texto-suave);
    font-size: 0.82rem;
    line-height: 1.25;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .ver {
    grid-column: 3;
    grid-row: 1 / 3;
    padding: 6px 12px;
    border-radius: var(--radio);
    background: var(--acento);
    color: #2b2005;
    font-weight: 700;
    font-size: 0.9rem;
  }
</style>
