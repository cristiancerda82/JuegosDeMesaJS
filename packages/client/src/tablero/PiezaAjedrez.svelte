<script lang="ts">
  /**
   * Una pieza de ajedrez dibujada por la app (design de juego-ajedrez, decisión 7): siluetas
   * sencillas de diseño propio. El tamaño lo da el contenedor.
   */
  interface Props {
    /** El código de la pieza: 1 peón, 2 caballo, 3 alfil, 4 torre, 5 dama, 6 rey. */
    tipo: number;
    blanca: boolean;
  }

  let { tipo, blanca }: Props = $props();
</script>

<svg class="pieza-ajedrez" class:blanca viewBox="0 0 40 40" aria-hidden="true" data-tipo={tipo}>
  <!-- La peana, común a todas. -->
  <path class="cuerpo" d="M9 35 h22 a2 2 0 0 0 2 -2 v-1 a2 2 0 0 0 -2 -2 h-22 a2 2 0 0 0 -2 2 v1 a2 2 0 0 0 2 2 z" />
  {#if tipo === 1}
    <path class="cuerpo" d="M14 30 C14 24 16.5 22 17.5 20 h5 C23.5 22 26 24 26 30 z" />
    <circle class="cuerpo" cx="20" cy="15" r="5.5" />
  {:else if tipo === 2}
    <path
      class="cuerpo"
      d="M12 30 C12 25 14 22 17 19.5 L13 20.5 C11 21 9.5 19.5 10.5 17.5 L16 9.5 L16.5 6 L19 8.5 C25 8.5 29 13 29 20 C29 24 28 27 28 30 z"
    />
    <circle class="detalle" cx="18.5" cy="12.5" r="1.3" />
  {:else if tipo === 3}
    <path class="cuerpo" d="M13 30 C13 26 15 24 16.5 23 C13.5 20.5 13.5 15 20 9 C26.5 15 26.5 20.5 23.5 23 C25 24 27 26 27 30 z" />
    <circle class="cuerpo" cx="20" cy="6.5" r="2.2" />
    <path class="detalle-linea" d="M20.5 13 L17.5 18" />
    <path class="detalle-linea" d="M15.5 23 h9" />
  {:else if tipo === 4}
    <path class="cuerpo" d="M12 30 L13.5 15 h13 L28 30 z" />
    <path class="cuerpo" d="M11 15 v-7 h4 v3 h3 v-3 h4 v3 h3 v-3 h4 v7 z" />
    <path class="detalle-linea" d="M13.4 17 h13.2" />
  {:else if tipo === 5}
    <path class="cuerpo" d="M11 30 C12 25 12.5 21 10 13 L15 19 L17 10 L20 18 L23 10 L25 19 L30 13 C27.5 21 28 25 29 30 z" />
    {#each [10, 17, 23, 30] as x, i (i)}
      <circle class="cuerpo" cx={x} cy={i === 0 || i === 3 ? 12 : 9} r="2" />
    {/each}
    <path class="detalle-linea" d="M12.5 25.5 h15" />
  {:else}
    <path class="cuerpo" d="M11 30 C11 24 12 20 14 17.5 h12 C28 20 29 24 29 30 z" />
    <path class="cuerpo" d="M14 17.5 C13 13 16 11 20 13.5 C24 11 27 13 26 17.5 z" />
    <path class="cuerpo" d="M18.6 3 h2.8 v2.6 h2.6 v2.8 h-2.6 v3.6 h-2.8 v-3.6 h-2.6 v-2.8 h2.6 z" />
    <path class="detalle-linea" d="M12.4 25 h15.2" />
  {/if}
</svg>

<style>
  .pieza-ajedrez {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    filter: drop-shadow(0 1.5px 1px rgb(0 0 0 / 0.45));
  }

  .cuerpo {
    fill: #2b2724;
    stroke: #d9cdb8;
    stroke-width: 1.3;
    stroke-linejoin: round;
  }

  .blanca .cuerpo {
    fill: #fbf6ea;
    stroke: #3a3029;
  }

  .detalle {
    fill: #d9cdb8;
  }

  .blanca .detalle {
    fill: #3a3029;
  }

  .detalle-linea {
    fill: none;
    stroke: #d9cdb8;
    stroke-width: 1.3;
    stroke-linecap: round;
  }

  .blanca .detalle-linea {
    stroke: #3a3029;
  }
</style>
