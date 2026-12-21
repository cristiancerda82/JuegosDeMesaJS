<script lang="ts">
  import Dado from './Dado.svelte';
  import Ficha from './Ficha.svelte';

  /**
   * El tablero del Backgammon (design de juego-backgammon, decisión 6), visto por un jugador: su
   * casa abajo a la derecha. No sabe de reglas: la mesa dice qué se puede tocar. Los puntos van
   * en la numeración del que mira; 25 es su barra y 0, sus fichas fuera.
   */
  interface Props {
    /** Fichas por punto, índices 1 a 24: positivas las propias y negativas las del rival. */
    puntos: readonly number[];
    /** Fichas en la barra: las propias y las del rival (el Plakoto no tiene barra). */
    barra?: readonly [number, number];
    /** Fichas fuera: las propias y las del rival. */
    fuera: readonly [number, number];
    /** Color de las fichas propias y de las del rival. */
    colores: readonly [string, string];
    dados?: readonly number[];
    /** Los dados ya usados en el turno, por posición. */
    usados?: readonly boolean[];
    /**
     * Fichas atrapadas debajo de cada punto (índices 1 a 24), como en el Plakoto: 1 si es propia,
     * −1 si es del rival, 0 si no hay.
     */
    atrapadas?: readonly number[];
    /** Puntos donde está la madre de alguien (Plakoto): su ficha lleva una marca. */
    madres?: readonly number[];
    /** El cubo: su valor y dónde está. */
    cubo?: { readonly valor: number; readonly lado: 'centro' | 'propio' | 'rival' } | null;
    /** Puntos con una ficha que se puede mover, y destinos de la ficha elegida. */
    elegibles?: readonly number[];
    destinos?: readonly number[];
    elegido?: number | null;
    /** Puntos de la última jugada, resaltados. */
    resaltados?: readonly number[];
    /** El siguiente paso que sugiere el modo asistido. */
    sugeridos?: readonly number[];
    tocar?: (punto: number) => void;
    nombreDe: (punto: number) => string;
    soloVer?: boolean;
    nombre?: string;
    testid?: string;
  }

  let {
    puntos,
    barra = [0, 0],
    fuera,
    colores,
    dados = [],
    usados = [],
    atrapadas = [],
    madres = [],
    cubo = null,
    elegibles = [],
    destinos = [],
    elegido = null,
    resaltados = [],
    sugeridos = [],
    tocar = () => {},
    nombreDe,
    soloVer = false,
    nombre,
    testid = 'tablero-backgammon',
  }: Props = $props();

  /** Fichas que se dibujan en una columna; con más, la última lleva el número. */
  const VISIBLES = 5;

  const ARRIBA = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
  const ABAJO = [12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  /** Columna de la rejilla de cada posición de una fila (la 7 es la barra). */
  const columna = (i: number) => (i < 6 ? i + 1 : i + 2);

  const elegiblesSet = $derived(new Set(elegibles));
  const destinosSet = $derived(new Set(destinos));
  const resaltadosSet = $derived(new Set(resaltados));
  const sugeridosSet = $derived(new Set(sugeridos));
  const madresSet = $derived(new Set(madres));
  const jugable = (p: number) => elegiblesSet.has(p) || destinosSet.has(p);
</script>

{#snippet pila(n: number, color: string, arriba: boolean, debajo: string | null = null, madre = false)}
  {@const visibles = debajo === null ? VISIBLES : VISIBLES - 1}
  <span class="pila" class:arriba>
    <!-- La ficha atrapada, al pie de la pila: debajo de la que la atrapa. -->
    {#if debajo !== null}<span class="hueco atrapada"><Ficha color={debajo} /></span>{/if}
    {#each Array.from({ length: Math.min(n, visibles) }, (_, i) => i) as i (i)}
      <span class="hueco">
        <Ficha {color} />
        {#if i === visibles - 1 && n > visibles}<span class="cuenta">{n}</span>{/if}
        {#if madre && i === 0}<span class="marca-madre" aria-hidden="true"></span>{/if}
      </span>
    {/each}
  </span>
{/snippet}

{#snippet punto(p: number, fila: 'arriba' | 'abajo', i: number)}
  {@const n = puntos[p] ?? 0}
  {@const a = atrapadas[p] ?? 0}
  {@const debajo = a === 0 ? null : colores[a > 0 ? 0 : 1]}
  {@const clase = `punto ${fila} ${(i + (fila === 'arriba' ? 1 : 0)) % 2 === 0 ? 'oscuro' : 'claro'}`}
  {#if soloVer}
    <span class={clase} style:grid-column={columna(i)}>
      {#if n !== 0}{@render pila(Math.abs(n), colores[n > 0 ? 0 : 1], fila === 'arriba', debajo, madresSet.has(p))}{/if}
    </span>
  {:else}
    <button
      class={clase}
      class:jugable={jugable(p)}
      class:destino={destinosSet.has(p)}
      class:elegido={elegido === p}
      class:resaltado={resaltadosSet.has(p)}
      class:sugerido={sugeridosSet.has(p)}
      style:grid-column={columna(i)}
      aria-label={nombreDe(p)}
      aria-disabled={!jugable(p)}
      data-testid="{testid}-punto-{p}"
      data-fichas={n}
      data-atrapada={a === 0 ? undefined : a > 0 ? 'propia' : 'rival'}
      data-madre={madresSet.has(p) ? '' : undefined}
      onclick={() => tocar(p)}
    >
      {#if n !== 0}{@render pila(Math.abs(n), colores[n > 0 ? 0 : 1], fila === 'arriba', debajo, madresSet.has(p))}{/if}
      <span class="numero" aria-hidden="true">{p}</span>
    </button>
  {/if}
{/snippet}

<div class="bg" class:solo-ver={soloVer} role={soloVer ? 'img' : 'group'} aria-label={nombre} data-testid={testid}>
  {#each ARRIBA as p, i (p)}{@render punto(p, 'arriba', i)}{/each}
  {#each ABAJO as p, i (p)}{@render punto(p, 'abajo', i)}{/each}

  <!-- La barra: arriba las fichas comidas del rival, abajo las propias (que se tocan para entrar). -->
  <span class="barra-fondo" aria-hidden="true"></span>
  <span class="barra rival" data-testid="{testid}-barra-rival" data-fichas={barra[1]}>
    {#if barra[1] > 0}{@render pila(barra[1], colores[1], true)}{/if}
  </span>
  {#if soloVer}
    <span class="barra propia"></span>
  {:else}
    <button
      class="barra propia"
      class:jugable={jugable(25)}
      class:elegido={elegido === 25}
      class:sugerido={sugeridosSet.has(25)}
      aria-label={nombreDe(25)}
      aria-disabled={!jugable(25)}
      data-testid="{testid}-punto-25"
      data-fichas={barra[0]}
      onclick={() => tocar(25)}
    >
      {#if barra[0] > 0}{@render pila(barra[0], colores[0], false)}{/if}
    </button>
  {/if}

  <!-- Las fichas fuera: arriba las del rival, abajo las propias, que es donde se sacan. -->
  <span class="fuera rival" data-testid="{testid}-fuera-rival" data-fichas={fuera[1]}>
    {#each Array.from({ length: fuera[1] }, (_, i) => i) as i (i)}<span class="canto" style:--color-ficha="var(--ficha-{colores[1]})"></span>{/each}
  </span>
  {#if soloVer}
    <span class="fuera propia"></span>
  {:else}
    <button
      class="fuera propia"
      class:jugable={jugable(0)}
      class:destino={destinosSet.has(0)}
      class:sugerido={sugeridosSet.has(0)}
      aria-label={nombreDe(0)}
      aria-disabled={!jugable(0)}
      data-testid="{testid}-punto-0"
      data-fichas={fuera[0]}
      onclick={() => tocar(0)}
    >
      {#each Array.from({ length: fuera[0] }, (_, i) => i) as i (i)}<span class="canto" style:--color-ficha="var(--ficha-{colores[0]})"></span>{/each}
    </button>
  {/if}

  <!-- En medio, el cubo sobre la barra y los dados en la mitad derecha. -->
  {#if cubo}
    <span class="cubo {cubo.lado}" data-testid="cubo" data-lado={cubo.lado}>{cubo.valor}</span>
  {/if}
  <span class="dados" data-testid="dados">
    {#each dados as valor, i (i)}
      <span class="dado" class:usado={usados[i]} data-testid="dado-{i}" data-valor={valor} data-usado={usados[i] ?? false}>
        <Dado {valor} />
      </span>
    {/each}
  </span>
</div>

<style>
  .bg {
    /* El ancho de un punto: lo da quien usa el tablero. */
    --c: var(--lado-bg, 26px);
    position: relative;
    display: grid;
    grid-template-columns: repeat(6, var(--c)) calc(var(--c) * 0.9) repeat(6, var(--c)) calc(var(--c) * 1.1);
    grid-template-rows: calc(var(--c) * 5) calc(var(--c) * 2) calc(var(--c) * 5);
    padding: calc(var(--c) * 0.2);
    border-radius: 12px;
    background:
      repeating-linear-gradient(96deg, rgb(255 255 255 / 0.04) 0 3px, transparent 3px 11px),
      linear-gradient(160deg, var(--madera-clara), var(--madera) 55%, var(--madera-oscura));
    box-shadow:
      inset 0 2px 0 rgb(255 255 255 / 0.18),
      var(--sombra-alta);
    user-select: none;
    -webkit-user-select: none;
  }

  .solo-ver {
    box-shadow: var(--sombra);
  }

  .punto,
  .barra,
  .fuera {
    position: relative;
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    color: inherit;
  }

  button.punto:hover,
  button.punto:active,
  button.barra:hover,
  button.fuera:hover {
    background: transparent;
  }

  .punto.arriba {
    grid-row: 1;
  }

  .punto.abajo {
    grid-row: 3;
  }

  /* El triángulo del punto. */
  .punto::before {
    content: '';
    position: absolute;
    inset: 0 4%;
    background: var(--color-punto);
    clip-path: polygon(0 0, 100% 0, 50% 92%);
  }

  .punto.abajo::before {
    clip-path: polygon(50% 8%, 100% 100%, 0 100%);
  }

  .oscuro {
    --color-punto: #6b2f1d;
  }

  .claro {
    --color-punto: #e9d3a6;
  }

  .numero {
    position: absolute;
    left: 0;
    right: 0;
    font-size: calc(var(--c) * 0.36);
    line-height: 1;
    color: rgb(255 255 255 / 0.55);
    pointer-events: none;
  }

  .arriba .numero {
    bottom: calc(var(--c) * -0.48);
  }

  .abajo .numero {
    top: calc(var(--c) * -0.48);
  }

  .pila {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column-reverse;
    align-items: center;
  }

  .pila.arriba {
    flex-direction: column;
  }

  .hueco {
    position: relative;
    display: block;
    flex: none;
    width: calc(var(--c) * 0.94);
    height: calc(var(--c) * 0.94);
    margin: calc(var(--c) * 0.03) 0;
  }

  /* La ficha atrapada: más pequeña y con borde, al pie de la pila. */
  .hueco.atrapada {
    width: calc(var(--c) * 0.7);
    height: calc(var(--c) * 0.7);
    margin: calc(var(--c) * 0.15) 0;
    border-radius: 50%;
    box-shadow: 0 0 0 2px #c0392b;
  }

  /* La madre: un punto rojo en el centro de la ficha. */
  .marca-madre {
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(var(--c) * 0.26);
    height: calc(var(--c) * 0.26);
    border: 2px solid #fff;
    border-radius: 50%;
    background: #c0392b;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .cuenta {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: calc(var(--c) * 0.45);
    font-weight: 700;
    color: #1f2328;
    text-shadow: 0 0 3px #fff;
  }

  .barra-fondo {
    grid-column: 7;
    grid-row: 1 / 4;
    margin: 0 8%;
    border-radius: 6px;
    background: rgb(40 22 8 / 0.55);
  }

  .barra {
    grid-column: 7;
  }

  .barra.rival {
    grid-row: 1;
  }

  .barra.propia {
    grid-row: 3;
  }

  .fuera {
    grid-column: 14;
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-start;
    gap: 1px;
    margin-left: 12%;
    padding: 3px;
    border-radius: 6px;
    background: rgb(40 22 8 / 0.45);
  }

  .fuera.rival {
    grid-row: 1;
    flex-direction: column;
  }

  .fuera.propia {
    grid-row: 3;
  }

  .canto {
    display: block;
    flex: none;
    height: calc(var(--c) * 0.24);
    border-radius: 3px;
    background: var(--color-ficha);
    box-shadow: inset 0 -1px 0 rgb(0 0 0 / 0.35);
  }

  .jugable {
    cursor: pointer;
  }

  .jugable:not(.destino) .pila :global(.ficha) {
    box-shadow:
      0 0 0 2px #ffd666,
      0 0 8px #ffd666;
  }

  .destino::after,
  .fuera.destino {
    outline: 3px dashed rgb(255 255 255 / 0.85);
    outline-offset: -3px;
  }

  .destino::after {
    content: '';
    position: absolute;
    inset: 0 8%;
    border-radius: 6px;
  }

  .elegido .pila :global(.ficha) {
    box-shadow:
      0 0 0 2px #fff,
      0 0 0 5px var(--acento);
  }

  .resaltado::after {
    content: '';
    position: absolute;
    inset: 0 10%;
    border-radius: 6px;
    background: rgb(255 214 102 / 0.22);
  }

  .sugerido {
    outline: 3px solid var(--acento);
    outline-offset: -2px;
  }

  .punto:focus-visible,
  .barra:focus-visible,
  .fuera:focus-visible {
    outline: 3px solid var(--acento);
  }

  .cubo {
    grid-column: 7;
    grid-row: 2;
    place-self: center;
    display: grid;
    place-items: center;
    z-index: 1;
    width: calc(var(--c) * 0.85);
    height: calc(var(--c) * 0.85);
    border-radius: 5px;
    font-weight: 800;
    font-size: calc(var(--c) * 0.5);
    background: #fbf7ec;
    color: #1f2328;
    box-shadow: 0 2px 3px rgb(0 0 0 / 0.45);
  }

  .cubo.propio {
    align-self: end;
  }

  .cubo.rival {
    align-self: start;
  }

  .dados {
    grid-column: 8 / 14;
    grid-row: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--c) * 0.2);
  }

  .dado {
    display: block;
    width: var(--c);
    height: var(--c);
  }

  .usado {
    opacity: 0.35;
  }
</style>
