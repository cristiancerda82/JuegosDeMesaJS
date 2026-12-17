<script lang="ts">
  import { PUNTOS } from './puntos';

  interface Props {
    /** El valor del dado, de 1 a 6; 0 es un dado sin tirar, en blanco. */
    valor: number;
    guardado?: boolean;
    /** Dado de póquer: las caras son 9, 10, J, Q, K y A en lugar de puntos. */
    figuras?: boolean;
  }

  let { valor, guardado = false, figuras = false }: Props = $props();

  /** La figura de cada cara de un dado de póquer, igual en todos los idiomas. */
  const FIGURAS = ['', '9', '10', 'J', 'Q', 'K', 'A'];
</script>

<!-- Dado dibujado por la app (design de juego-generala, decisión 5); el tamaño lo da el contenedor. -->
<svg class="dado" class:guardado class:blanco={valor === 0} viewBox="0 0 100 100" aria-hidden="true" data-valor={valor}>
  <rect class="cuerpo" x="4" y="4" width="92" height="92" rx="18" />
  {#if figuras}
    {#if valor > 0}
      <text class="figura figura-{valor}" x="50" y="52" text-anchor="middle" dominant-baseline="central" textLength={valor === 2 ? 62 : undefined}
        >{FIGURAS[valor]}</text
      >
    {/if}
  {:else}
    {#each PUNTOS[valor] ?? [] as [x, y], i (i)}
      <circle class="punto" cx={x} cy={y} r="9.5" />
    {/each}
  {/if}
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

  .figura {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 62px;
    font-weight: 700;
    fill: #1f2328;
  }

  /* Como en los dados de póquer: el 10 y la Q en rojo, la J en azul. */
  .figura-2,
  .figura-4 {
    fill: #b3261e;
  }

  .figura-3 {
    fill: #1f4f9a;
  }
</style>
