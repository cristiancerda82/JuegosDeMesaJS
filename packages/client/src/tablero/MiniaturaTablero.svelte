<script lang="ts">
  import Dado from './Dado.svelte';
  import FichaDomino from './FichaDomino.svelte';
  import { MINIATURAS, type IdJuegoTablero } from './miniaturas';
  import Tablero from './Tablero.svelte';
  import TableroMolino from './TableroMolino.svelte';
  import TableroBackgammon from './TableroBackgammon.svelte';
  import PiezaAjedrez from './PiezaAjedrez.svelte';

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
        estilo={m.estilo ?? 'huecos'}
        colorDe={(d) => m.colores?.[d] ?? d}
        coronas={m.coronas ?? []}
        soloVer
      />
    </span>
  {:else if m.tipo === 'molino'}
    <span class="molino">
      <TableroMolino puntos={m.puntos} resaltados={m.molino} nombreDe={() => ''} soloVer />
    </span>
  {:else if m.tipo === 'ajedrez'}
    {@const tablero = m.tablero}
    <span class="rejilla" style:--columnas-mini={8}>
      <Tablero
        filas={8}
        columnas={8}
        fichas={tablero.map((p) => (p === 0 ? null : p > 0 ? 0 : 1))}
        nombreDe={() => ''}
        estilo="ajedrez"
        soloVer
      >
        {#snippet contenido(casilla)}
          <PiezaAjedrez tipo={Math.abs(tablero[casilla]!)} blanca={tablero[casilla]! > 0} />
        {/snippet}
      </Tablero>
    </span>
  {:else if m.tipo === 'backgammon'}
    <span class="backgammon">
      <TableroBackgammon
        puntos={m.puntos}
        barra={[0, 0]}
        fuera={[0, 0]}
        colores={['blanca', 'negra']}
        dados={m.dados}
        atrapadas={m.atrapadas ?? []}
        nombreDe={() => ''}
        soloVer
      />
    </span>
  {:else if m.tipo === 'dados'}
    <span class="dados">
      {#each m.valores as valor, i (i)}
        <span class="dado" style:--giro="{(i - 1) * 9}deg"><Dado {valor} figuras={m.figuras ?? false} /></span>
      {/each}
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

  .molino :global(.molino) {
    --lado-molino: 100cqw;
  }

  .molino :global(.ganadora) {
    animation: none;
    outline-width: 1.5px;
  }

  /* El tablero mide 14,4 puntos de ancho. */
  .backgammon :global(.bg) {
    --lado-bg: calc(100cqw / 14.4);
  }

  .dados {
    --u: calc(100cqw / 3.4);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--u) * 0.1);
  }

  .dado {
    display: block;
    width: var(--u);
    height: var(--u);
    rotate: var(--giro);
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
