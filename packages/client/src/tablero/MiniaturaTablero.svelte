<script lang="ts">
  import { MINIATURAS, type IdJuegoTablero } from './miniaturas';
  import Tablero from './Tablero.svelte';

  interface Props {
    juego: IdJuegoTablero;
  }

  let { juego }: Props = $props();

  const m = $derived(MINIATURAS[juego]);
</script>

<!-- Ocupa el ancho de su contenedor: las casillas se miden con él. -->
<span class="miniatura" style:--columnas-mini={m.columnas} aria-hidden="true">
  <Tablero
    filas={m.filas}
    columnas={m.columnas}
    fichas={m.fichas}
    ganadoras={m.ganadoras}
    nombreDe={() => ''}
    soloVer
    testid="miniatura-{juego}"
  />
</span>

<style>
  .miniatura {
    display: block;
    width: 100%;
    container-type: inline-size;
  }

  /* El tablero suma un 24 % de una casilla de marco: el resto del ancho, para las casillas. */
  .miniatura :global(.tablero) {
    --lado: calc(100cqw / (var(--columnas-mini) + 0.24));
  }

  /* En miniatura, la ficha ganadora no parpadea. */
  .miniatura :global(.ganadora) {
    animation: none;
    outline-width: 1.5px;
  }
</style>
