<script module lang="ts">
  /** Un concepto del resumen: lo que tiene cada bando y los puntos que le da. */
  export interface FilaResumen {
    readonly concepto: string;
    readonly detalle: (b: number) => string;
    readonly puntos: (b: number) => number;
  }

  /** Una columna del resumen: un bando (pareja o jugador) y su nombre. */
  export interface ColumnaResumen {
    readonly b: number;
    readonly nombre: string;
  }
</script>

<script lang="ts">
  import type { ResultadoManoScopa } from '@juegos/engine';
  import { T } from '../textos';

  interface Props {
    resultado: ResultadoManoScopa;
    /** Los bandos en el orden de las columnas, el del jugador primero. */
    columnas: readonly ColumnaResumen[];
    /** Nombre de las escobas (la Cirulla las llama así). */
    nombreScopas?: string;
    /** Conceptos propios del juego, tras los de la Scopa (la cirulla grande y la pequeña). */
    extras?: readonly FilaResumen[];
    testid?: string;
  }

  let {
    resultado,
    columnas,
    nombreScopas = T.scopa.scopas,
    extras = [],
    testid = 'resumen-scopa',
  }: Props = $props();

  const filas = $derived([
    {
      concepto: nombreScopas,
      detalle: (b: number) => String(resultado.recuento[b]!.scopas),
      puntos: (b: number) => resultado.puntos[b]!.scopas,
    },
    {
      concepto: T.scopa.cartas,
      detalle: (b: number) => String(resultado.recuento[b]!.cartas),
      puntos: (b: number) => resultado.puntos[b]!.cartas,
    },
    {
      concepto: T.scopa.oros,
      detalle: (b: number) => String(resultado.recuento[b]!.oros),
      puntos: (b: number) => resultado.puntos[b]!.oros,
    },
    {
      concepto: T.scopa.settebello,
      detalle: (b: number) => (resultado.recuento[b]!.settebello ? '✓' : '–'),
      puntos: (b: number) => resultado.puntos[b]!.settebello,
    },
    {
      concepto: T.scopa.primiera,
      detalle: (b: number) => String(resultado.recuento[b]!.primiera),
      puntos: (b: number) => resultado.puntos[b]!.primiera,
    },
    ...extras,
  ]);
</script>

<table class="desglose" data-testid={testid}>
  <thead>
    <tr>
      <th scope="col">{T.scopa.concepto}</th>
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
      <th scope="row">{T.scopa.totalMano}</th>
      {#each columnas as { b } (b)}
        <td><b>{resultado.puntos[b]!.total}</b></td>
      {/each}
    </tr>
    <tr class="partida">
      <th scope="row">{T.scopa.totalPartida}</th>
      {#each columnas as { b }, k (b)}
        <td data-testid="total-{k}"><b>{resultado.puntosTras[b]}</b></td>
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
