<script lang="ts">
  import { PUNTOS } from './puntos';

  interface Props {
    /** El número de la mitad izquierda (o de arriba, de pie). */
    a?: number;
    /** El número de la mitad derecha (o de abajo, de pie). */
    b?: number;
    /** Tumbada (por defecto) o de pie. */
    dePie?: boolean;
    /** Boca abajo: sin números. */
    oculta?: boolean;
  }

  let { a = 0, b = 0, dePie = false, oculta = false }: Props = $props();

  /** Los puntos de una mitad, desplazados a su sitio en la ficha. */
  /** El radio de los puntos: más pequeños cuantos más caben en la mitad. */
  const radio = (n: number) => (n > 9 ? 7 : n > 6 ? 8 : 9);
  const puntos = (n: number, mitad: 0 | 1) =>
    (PUNTOS[n] ?? []).map(([x, y]) => (dePie ? [x, y + mitad * 100] : [x + mitad * 100, y]));
</script>

<!-- Ficha de dominó dibujada por la app (design de juego-domino, decisión 7); el tamaño lo da el contenedor. -->
<svg
  class="ficha-domino"
  class:oculta
  viewBox={dePie ? '0 0 100 200' : '0 0 200 100'}
  aria-hidden="true"
  data-a={oculta ? undefined : a}
  data-b={oculta ? undefined : b}
>
  <rect class="cuerpo" x="3" y="3" width={dePie ? 94 : 194} height={dePie ? 194 : 94} rx="14" />
  {#if !oculta}
    {#if dePie}
      <line class="raya" x1="14" y1="100" x2="86" y2="100" />
    {:else}
      <line class="raya" x1="100" y1="14" x2="100" y2="86" />
    {/if}
    {#each puntos(a, 0) as [x, y], i (i)}
      <circle class="punto" cx={x} cy={y} r={radio(a)} />
    {/each}
    {#each puntos(b, 1) as [x, y], i (i)}
      <circle class="punto" cx={x} cy={y} r={radio(b)} />
    {/each}
  {/if}
</svg>

<style>
  .ficha-domino {
    display: block;
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / 0.45));
  }

  .cuerpo {
    fill: #fbf7ec;
    stroke: #b9b0a0;
    stroke-width: 3;
  }

  .oculta .cuerpo {
    fill: var(--dorso);
    stroke: var(--dorso-claro);
  }

  .raya {
    stroke: #9a9080;
    stroke-width: 4;
    stroke-linecap: round;
  }

  .punto {
    fill: #1f2328;
  }
</style>
