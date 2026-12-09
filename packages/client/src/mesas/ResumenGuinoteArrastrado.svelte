<script lang="ts">
  import type { Asiento, ResultadoManoGuinoteArrastrado } from '@juegos/engine';
  import { T } from '../textos';

  interface Props {
    resultado: ResultadoManoGuinoteArrastrado;
    yo: Asiento;
    nombre: (asiento: Asiento) => string;
  }

  let { resultado, yo, nombre }: Props = $props();

  const n = $derived(resultado.puntos.length);
  /** El jugador primero y los demás en el orden de la mesa. */
  const orden = $derived(Array.from({ length: n }, (_, i) => (yo + i) % n));
  const ultimas = (a: Asiento) => (a === resultado.ultimas ? 10 : 0);
</script>

<table data-testid="resumen-guinote-arrastrado">
  <thead>
    <tr>
      <th scope="col">{T.burroBazas.jugadorCol}</th>
      <th scope="col">{T.tuteGanaPierde.cartasCol}</th>
      <th scope="col">{T.tuteGanaPierde.cantesCol}</th>
      <th scope="col">{T.tuteGanaPierde.ultimasCol}</th>
      <th scope="col">{T.guinote.manoCol}</th>
      <th scope="col">{T.guinote.totalCol}</th>
    </tr>
  </thead>
  <tbody>
    {#each orden as a, i (a)}
      <tr class:nuestro={i === 0} class:tute={resultado.tute === a}>
        <th scope="row">{nombre(a)}</th>
        <td>{resultado.bazas[a]}</td>
        <td>{resultado.cantes[a]}</td>
        <td>{ultimas(a)}</td>
        <td data-testid="mano-{i}">{resultado.puntos[a]}</td>
        <td class="total" data-testid="total-{i}">{resultado.totalesTras[a]}</td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 3px 4px;
  }

  thead th {
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--texto-suave);
  }

  tbody th {
    text-align: left;
    font-weight: 500;
    white-space: nowrap;
  }

  td {
    text-align: center;
  }

  .total {
    font-weight: 700;
  }

  .nuestro th,
  .nuestro td {
    color: var(--acento);
  }

  .tute td {
    text-decoration: underline;
  }
</style>
