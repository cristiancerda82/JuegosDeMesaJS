<script lang="ts">
  import FichaDomino from './FichaDomino.svelte';
  import { MINIATURAS, type IdJuegoTablero } from './miniaturas';
  import Tablero from './Tablero.svelte';

  interface Props {
    juego: IdJuegoTablero;
  }

  let { juego }: Props = $props();

  const m = $derived(MINIATURAS[juego]);
</script>

<!-- Ocupa el ancho de su contenedor: las casillas (o las fichas) se miden con él. -->
<span class="miniatura" aria-hidden="true" data-testid="miniatura-{juego}">
  {#if m.tipo === 'rejilla'}
    <span class="rejilla" style:--columnas-mini={m.columnas}>
      <Tablero
        filas={m.filas}
        columnas={m.columnas}
        fichas={m.fichas}
        ganadoras={m.ganadoras}
        nombreDe={() => ''}
        soloVer
      />
    </span>
  {:else}
    <span class="domino">
      {#each m.fichas as [a, b], i (i)}
        <span class="ficha" class:doble={a === b}><FichaDomino {a} {b} dePie={a === b} /></span>
      {/each}
    </span>
  {/if}
</span>

<style>
  .miniatura {
    display: block;
    width: 100%;
    container-type: inline-size;
  }

  /* El tablero suma un 24 % de una casilla de marco: el resto del ancho, para las casillas. */
  .rejilla :global(.tablero) {
    --lado: calc(100cqw / (var(--columnas-mini) + 0.24));
  }

  /* En miniatura, la ficha ganadora no parpadea. */
  .rejilla :global(.ganadora) {
    animation: none;
    outline-width: 1.5px;
  }

  /* Tres fichas: dos tumbadas (2 unidades) y un doble de pie (1 unidad) caben en 5 unidades. */
  .domino {
    --u: calc(100cqw / 5);
    display: flex;
    align-items: center;
    justify-content: center;
    height: calc(var(--u) * 2);
  }

  .ficha {
    display: block;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .ficha.doble {
    width: var(--u);
    height: calc(var(--u) * 2);
  }
</style>
