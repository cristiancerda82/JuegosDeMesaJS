<script lang="ts">
  import { numerosFicha, type EnLinea } from '@juegos/engine';
  import FichaDominoSvg from './FichaDomino.svelte';

  interface Props {
    linea: readonly EnLinea[];
    /** Descripción de la línea para los lectores de pantalla. */
    etiqueta: string;
    /** Lo que se lee con la línea vacía. */
    vacia: string;
    /** Marca las fichas de los dos extremos, mientras se elige dónde poner. */
    marcarExtremos?: boolean;
    /** Las fichas que van atravesadas: por defecto, los dobles (como en el Dominó). */
    atravesada?: (l: EnLinea) => boolean;
  }

  let { linea, etiqueta, vacia, marcarExtremos = false, atravesada = (l) => l.izq === l.der }: Props =
    $props();

  // ── La línea en serpiente (design de juego-domino, decisión 7) ─────────────

  let ancho = $state(320);
  /** Lado corto de una ficha de la línea, en píxeles. */
  const unidad = $derived(Math.min(26, Math.max(14, Math.floor(ancho / 15))));
  const porFila = $derived(Math.max(4, Math.floor(ancho / unidad)));

  /** Las fichas de la línea repartidas en filas por su anchura (2 unidades, o 1 las atravesadas). */
  const filas = $derived.by(() => {
    const resultado: { ficha: EnLinea; i: number }[][] = [];
    let fila: { ficha: EnLinea; i: number }[] = [];
    let ocupado = 0;
    linea.forEach((ficha, i) => {
      const w = atravesada(ficha) ? 1 : 2;
      if (ocupado + w > porFila && fila.length > 0) {
        resultado.push(fila);
        fila = [];
        ocupado = 0;
      }
      fila.push({ ficha, i });
      ocupado += w;
    });
    if (fila.length > 0) resultado.push(fila);
    return resultado;
  });

  /** Los dos números que se ven en la ficha: atravesada, los suyos; si no, los de cada lado. */
  function caras(l: EnLinea, inversa: boolean): [number, number] {
    if (l.cruzada) return numerosFicha(l.ficha);
    return inversa ? [l.der, l.izq] : [l.izq, l.der];
  }
</script>

<section
  class="linea"
  style:--u="{unidad}px"
  bind:clientWidth={ancho}
  aria-label={etiqueta}
  data-testid="linea-domino"
>
  {#if linea.length === 0}
    <p class="vacia">{vacia}</p>
  {/if}
  {#each filas as fila, k (k)}
    <div class="fila" class:inversa={k % 2 === 1}>
      {#each fila as { ficha: l, i } (l.ficha)}
        {@const doble = atravesada(l)}
        {@const [a, b] = caras(l, k % 2 === 1)}
        <span
          class="en-linea"
          class:doble
          class:extremo={marcarExtremos && (i === 0 || i === linea.length - 1)}
          data-testid="linea-{l.ficha}"
        >
          <!-- En las filas que van de derecha a izquierda, la ficha se ve girada. -->
          <FichaDominoSvg {a} {b} dePie={doble} />
        </span>
      {/each}
    </div>
  {/each}
</section>

<style>
  .linea {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: 100%;
    min-height: calc(var(--u) * 4.5);
    padding: 8px 0;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.12);
  }

  .vacia {
    margin: auto 0;
    color: var(--texto-suave);
    font-size: 0.9rem;
  }

  .fila {
    display: flex;
    align-items: center;
    height: calc(var(--u) * 2);
  }

  .fila.inversa {
    flex-direction: row-reverse;
  }

  .en-linea {
    display: block;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .en-linea.doble {
    width: var(--u);
    height: calc(var(--u) * 2);
  }

  .extremo {
    outline: 3px dashed var(--acento);
    outline-offset: 1px;
    border-radius: 4px;
  }
</style>
