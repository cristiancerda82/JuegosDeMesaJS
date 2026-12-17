<script lang="ts">
  import type { EnLinea } from '@juegos/engine';
  import FichaDominoSvg from './FichaDomino.svelte';

  // Las últimas fichas de una fila (un tren del Tren mexicano o un brazo de la Garrafina): las que
  // caben en el ancho, con «…» delante si hay más y la del extremo destacada. Cada ficha ocupa una
  // fila de 2 unidades (`u` píxeles, que el padre da también como `--u`).

  interface Props {
    fichas: readonly EnLinea[];
    /** Lado corto de una ficha, en píxeles. */
    u: number;
    /** Prefijo del `data-testid` de cada ficha. */
    testid: string;
    /** El texto de la fila vacía. */
    vacio: string;
  }

  let { fichas, u, testid, vacio }: Props = $props();

  let ancho = $state(240);
  /** Anchura de una ficha en la fila: los dobles van atravesados. */
  const anchura = (izq: number, der: number) => (izq === der ? u : 2 * u);

  /** Las últimas fichas que caben, y si quedan más por delante. */
  const ultimas = $derived.by(() => {
    let ocupado = 0;
    let desde = fichas.length;
    while (desde > 0) {
      const f = fichas[desde - 1]!;
      // Si no caben todas, se reserva sitio para los puntos suspensivos.
      const reserva = desde > 1 ? u : 0;
      if (ocupado + anchura(f.izq, f.der) + reserva > ancho) break;
      ocupado += anchura(f.izq, f.der);
      desde--;
    }
    return { vistas: fichas.slice(desde), cortado: desde > 0 };
  });
</script>

<span class="fichas" bind:clientWidth={ancho}>
  {#if ultimas.cortado}<span class="mas" aria-hidden="true">…</span>{/if}
  {#each ultimas.vistas as l, i (l.ficha)}
    <span
      class="en-fila"
      class:doble={l.izq === l.der}
      class:extremo={i === ultimas.vistas.length - 1}
      data-testid="{testid}-{l.ficha}"
    >
      <FichaDominoSvg a={l.izq} b={l.der} dePie={l.izq === l.der} />
    </span>
  {/each}
  {#if fichas.length === 0}<span class="vacio">{vacio}</span>{/if}
</span>

<style>
  .fichas {
    display: flex;
    align-items: center;
    flex: 1 1 auto;
    min-width: 0;
    height: calc(var(--u) * 2);
    overflow: hidden;
  }

  .mas {
    width: var(--u);
    text-align: center;
    color: var(--texto-suave);
  }

  .en-fila {
    display: block;
    flex: 0 0 auto;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .en-fila.doble {
    width: var(--u);
    height: calc(var(--u) * 2);
  }

  .en-fila.extremo {
    outline: 2px solid var(--acento);
    outline-offset: 1px;
    border-radius: 3px;
  }

  .vacio {
    font-size: 0.75rem;
    color: var(--texto-suave);
  }
</style>
