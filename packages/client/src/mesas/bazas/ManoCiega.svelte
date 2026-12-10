<script lang="ts">
  import Carta from '../../cartas/Carta.svelte';
  import { T } from '../../textos';

  /** La mano propia boca abajo (la Brisca a ciegas): tocar una carta la juega sin verla. */
  interface Props {
    cartas: number;
    /** Si ahora se puede jugar. */
    puede: boolean;
    jugar: (posicion: number) => void;
  }

  let { cartas, puede, jugar }: Props = $props();
</script>

<div class="mano" data-testid="mano-ciega">
  {#each { length: cartas }, i (i)}
    <button
      class="ciega"
      class:jugable={puede}
      disabled={!puede}
      aria-label={T.brisca.cartaCiega(i + 1)}
      data-testid="ciega-{i}"
      onclick={() => jugar(i)}
    >
      <Carta />
    </button>
  {/each}
</div>

<style>
  .mano {
    display: flex;
    justify-content: center;
    gap: clamp(4px, calc(2 * var(--vw)), 12px);
    padding-top: 10px;
  }

  .ciega {
    width: var(--ancho-carta);
    height: var(--alto-carta);
    padding: 0;
    border: none;
    border-radius: 7%;
    background: none;
    transition: translate 120ms;
  }

  .ciega:disabled {
    opacity: 1;
    cursor: default;
  }

  .ciega.jugable {
    cursor: pointer;
  }

  .ciega.jugable:hover {
    translate: 0 -8px;
  }
</style>
