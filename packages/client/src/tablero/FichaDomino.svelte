<script lang="ts" module>
  /** Posición de los puntos de cada número en una mitad de 100 × 100, como en las fichas de verdad. */
  const PUNTOS: Readonly<Record<number, readonly (readonly [number, number])[]>> = {
    0: [],
    1: [[50, 50]],
    2: [
      [27, 27],
      [73, 73],
    ],
    3: [
      [27, 27],
      [50, 50],
      [73, 73],
    ],
    4: [
      [27, 27],
      [73, 27],
      [27, 73],
      [73, 73],
    ],
    5: [
      [27, 27],
      [73, 27],
      [50, 50],
      [27, 73],
      [73, 73],
    ],
    6: [
      [27, 24],
      [27, 50],
      [27, 76],
      [73, 24],
      [73, 50],
      [73, 76],
    ],
  };
</script>

<script lang="ts">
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
    {#each [...puntos(a, 0), ...puntos(b, 1)] as [x, y], i (i)}
      <circle class="punto" cx={x} cy={y} r="9" />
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
