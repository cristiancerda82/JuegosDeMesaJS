<script lang="ts">
  import { PUNTOS } from './puntos';

  interface Props {
    /** El valor del dado, de 1 a 6; 0 es un dado sin tirar, en blanco. */
    valor: number;
    guardado?: boolean;
  }

  let { valor, guardado = false }: Props = $props();
</script>

<!-- Dado dibujado por la app (design de juego-generala, decisión 5); el tamaño lo da el contenedor. -->
<svg class="dado" class:guardado class:blanco={valor === 0} viewBox="0 0 100 100" aria-hidden="true" data-valor={valor}>
  <rect class="cuerpo" x="4" y="4" width="92" height="92" rx="18" />
  {#each PUNTOS[valor] ?? [] as [x, y], i (i)}
    <circle class="punto" cx={x} cy={y} r="9.5" />
  {/each}
</svg>

<style>
  .dado {
    display: block;
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 2px 2px rgb(0 0 0 / 0.45));
  }

  .cuerpo {
    fill: #fbf7ec;
    stroke: #b9b0a0;
    stroke-width: 3;
  }

  .guardado .cuerpo {
    fill: #ffe9a8;
    stroke: var(--acento);
    stroke-width: 6;
  }

  .blanco .cuerpo {
    fill: rgb(255 255 255 / 0.18);
    stroke: rgb(255 255 255 / 0.35);
    stroke-dasharray: 8 6;
  }

  .punto {
    fill: #1f2328;
  }
</style>
