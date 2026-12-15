<script lang="ts">
  import type { IdCarta } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';

  /**
   * Cartas extendidas sobre la mesa. Sin `tocar` solo se miran (pensar una carta sin tocarla);
   * con `tocar`, cada carta es un botón. Una carta `null` está boca abajo.
   */
  interface Props {
    cartas: readonly (IdCarta | null)[];
    tocar?: (i: number) => void;
    /** Cartas resaltadas, por su posición. */
    marcadas?: readonly number[];
    /** Un número bajo cada carta: su lugar al contarlas. */
    numeradas?: boolean;
    /** Cartas más pequeñas, para extender una baraja entera. */
    pequenas?: boolean;
    /** Ancho de cada carta en píxeles, para las cartas que se descubren. */
    ancho?: number;
    etiqueta?: string;
    /** Un rótulo visible debajo de las cartas. */
    leyenda?: string;
    testid?: string;
  }

  let {
    cartas,
    tocar,
    marcadas = [],
    numeradas = false,
    pequenas = false,
    ancho,
    etiqueta,
    leyenda,
    testid = 'abanico',
  }: Props = $props();
</script>

<div class="abanico" class:pequenas style:--ancho={ancho ? `${ancho}px` : undefined} role="group" aria-label={etiqueta} data-testid={testid}>
  {#each cartas as carta, i (i)}
    {#if tocar}
      <button
        type="button"
        class="hueco"
        class:marcada={marcadas.includes(i)}
        onclick={() => tocar(i)}
        data-testid="{testid}-{i}"
        data-carta={carta ?? ''}
      >
        <Carta id={carta} />
        {#if numeradas}<span class="lugar">{i + 1}</span>{/if}
      </button>
    {:else}
      <span class="hueco" class:marcada={marcadas.includes(i)} data-testid="{testid}-{i}" data-carta={carta ?? ''}>
        <Carta id={carta} />
        {#if numeradas}<span class="lugar">{i + 1}</span>{/if}
      </span>
    {/if}
  {/each}
  {#if leyenda}<span class="leyenda">{leyenda}</span>{/if}
</div>

<style>
  .abanico {
    --ancho: 52px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 4px;
    max-width: 100%;
  }

  .pequenas {
    --ancho: 40px;
    gap: 4px 3px;
  }

  .hueco {
    position: relative;
    display: block;
    width: var(--ancho);
    aspect-ratio: 100 / 140;
    padding: 0;
    border: 0;
    border-radius: 7%;
    background: none;
    min-height: 0;
  }

  button.hueco:hover:not(:disabled) {
    translate: 0 -3px;
    background: none;
  }

  .leyenda {
    flex-basis: 100%;
    text-align: center;
    font-weight: 700;
  }

  .marcada {
    outline: 3px solid var(--acento);
    outline-offset: 1px;
  }

  .lugar {
    position: absolute;
    left: 50%;
    bottom: -4px;
    translate: -50% 50%;
    min-width: 20px;
    padding: 0 4px;
    border-radius: 999px;
    font-size: 0.7rem;
    font-weight: 700;
    color: #1b1b1b;
    background: var(--acento);
  }
</style>
