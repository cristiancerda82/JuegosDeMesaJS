<script lang="ts">
  import type { ResultadoManoEscoba } from '@juegos/engine';
  import { T } from '../textos';
  import type { ColumnaResumen } from './ResumenScopa.svelte';

  interface Props {
    resultado: ResultadoManoEscoba;
    /** Los bandos en el orden de las columnas, el del jugador primero. */
    columnas: readonly ColumnaResumen[];
    /** Puntos acumulados de la partida tras esta mano, por bando. */
    totales: readonly number[];
  }

  let { resultado, columnas, totales }: Props = $props();

  const filas = $derived([
    {
      concepto: T.escoba.escobas,
      detalle: (b: number) => String(resultado.recuento[b]!.escobas),
      puntos: (b: number) => resultado.puntos[b]!.escobas,
    },
    {
      concepto: T.escoba.cartas,
      detalle: (b: number) => String(resultado.recuento[b]!.cartas),
      puntos: (b: number) => resultado.puntos[b]!.cartas,
    },
    {
      concepto: T.escoba.oros,
      detalle: (b: number) =>
        resultado.puntos[b]!.oros === 2
          ? T.escoba.premio(resultado.recuento[b]!.oros)
          : String(resultado.recuento[b]!.oros),
      puntos: (b: number) => resultado.puntos[b]!.oros,
    },
    {
      concepto: T.escoba.sieteOros,
      detalle: (b: number) => (resultado.recuento[b]!.sieteOros ? '✓' : '–'),
      puntos: (b: number) => resultado.puntos[b]!.sieteOros,
    },
    {
      concepto: T.escoba.sietes,
      detalle: (b: number) =>
        resultado.puntos[b]!.sietes === 3
          ? T.escoba.premio(resultado.recuento[b]!.sietes)
          : String(resultado.recuento[b]!.sietes),
      puntos: (b: number) => resultado.puntos[b]!.sietes,
    },
  ]);
</script>

<table class="desglose" data-testid="desglose">
  <thead>
    <tr>
      <th scope="col">{T.escoba.concepto}</th>
      {#each columnas as c (c.b)}
        <th scope="col">{c.nombre}</th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each filas as fila (fila.concepto)}
      <tr>
        <th scope="row">{fila.concepto}</th>
        {#each columnas as { b } (b)}
          <td>
            <span class="detalle">{fila.detalle(b)}</span>
            <b class:gana={fila.puntos(b) > 0}>+{fila.puntos(b)}</b>
          </td>
        {/each}
      </tr>
    {/each}
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">{T.escoba.totalMano}</th>
      {#each columnas as { b } (b)}
        <td><b>{resultado.puntos[b]!.total}</b></td>
      {/each}
    </tr>
    <tr class="partida">
      <th scope="row">{T.escoba.totalPartida}</th>
      {#each columnas as { b }, k (b)}
        <td data-testid="total-{k}"><b>{totales[b]}</b></td>
      {/each}
    </tr>
  </tfoot>
</table>

<style>
  .desglose {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.92rem;
  }

  th,
  td {
    padding: 4px 6px;
    text-align: center;
  }

  th[scope='row'] {
    text-align: left;
    font-weight: 500;
  }

  thead th {
    color: var(--texto-suave);
    font-weight: 600;
  }

  td {
    font-variant-numeric: tabular-nums;
  }

  .detalle {
    color: var(--texto-suave);
    margin-right: 6px;
  }

  b {
    color: var(--texto-suave);
  }

  b.gana {
    color: var(--acento);
  }

  tfoot tr {
    border-top: 1px solid rgb(255 255 255 / 0.2);
  }

  tfoot b {
    color: var(--texto);
    font-size: 1.05rem;
  }

  .partida th,
  .partida b {
    font-weight: 800;
  }
</style>
