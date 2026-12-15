<script lang="ts">
  import type { IdCarta } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { T } from '../textos';

  /**
   * La carta que el usuario mira en secreto: empieza boca abajo y se da la vuelta al tocarla
   * (y otra vez, para taparla), como quien la mira sin enseñarla.
   */
  interface Props {
    carta: IdCarta;
    etiqueta?: string;
    testid?: string;
  }

  let { carta, etiqueta, testid = 'carta-secreta' }: Props = $props();

  let vista = $state(false);
</script>

<button
  type="button"
  class="secreta"
  onclick={() => (vista = !vista)}
  aria-pressed={vista}
  data-testid={testid}
  data-carta={vista ? carta : ''}
>
  <span class="hueco"><Carta id={vista ? carta : null} /></span>
  {#if etiqueta}<span class="etiqueta">{etiqueta}</span>{/if}
  <span class="ayuda">{vista ? T.magia.tocaParaTapar : T.magia.tocaParaVer}</span>
</button>

<style>
  .secreta {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 6px;
    background: none;
    border: 1px dashed rgb(255 255 255 / 0.35);
    border-radius: var(--radio);
  }

  .hueco {
    display: block;
    width: 84px;
    aspect-ratio: 100 / 140;
  }

  .etiqueta {
    font-weight: 700;
  }

  .ayuda {
    font-size: 0.8rem;
    color: var(--texto-suave);
  }
</style>
