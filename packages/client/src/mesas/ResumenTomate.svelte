<script lang="ts">
  import { CARTAS_TOMATE, type Asiento, type ResultadoManoTomate } from '@juegos/engine';
  import { T } from '../textos';

  interface Props {
    resultado: ResultadoManoTomate;
    /** Nombre de cada asiento visto desde el jugador. */
    nombre: (asiento: Asiento) => string;
  }

  let { resultado, nombre }: Props = $props();

  /** Los asientos que estaban en la mano: los eliminados antes no deciden (`null`). */
  const filas = $derived(resultado.juega.flatMap((j, a) => (j === null ? [] : [a])));
  const solo = $derived(resultado.juega.findIndex((j) => j === true));
</script>

{#if resultado.fin === 'nadie'}
  <p class="nota" data-testid="nadie-juega">{T.tomate.nadieJuega}</p>
{:else if resultado.fin === 'sinBaceta'}
  <p class="nota" data-testid="sin-baceta">{T.tomate.sinBaceta(nombre(solo), resultado.cobrado[solo] ?? 0)}</p>
{:else}
  <p class="nota" data-testid="valor-baza">
    {T.tomate.platoMano(resultado.platoMano, Math.floor(resultado.platoMano / CARTAS_TOMATE))}
  </p>
{/if}
<table data-testid="resumen-tomate">
  <thead>
    <tr>
      <th scope="col">{T.julepe.jugador}</th>
      <th scope="col">{T.julepe.bazasCol}</th>
      <th scope="col">{T.julepe.cobraCol}</th>
      <th scope="col">{T.tomate.tomateCol}</th>
      <th scope="col">{T.julepe.fichasCol}</th>
    </tr>
  </thead>
  <tbody>
    {#each filas as a (a)}
      <tr class:pagan={resultado.tomate[a]! > 0} data-testid="fila-{a}">
        <th scope="row">
          {nombre(a)}
          {#if resultado.baceta === a}<span class="etiqueta">· {T.tomate.bacetaCelda}</span>{/if}
        </th>
        {#if resultado.juega[a] === true}
          <td>{resultado.fin === 'bazas' ? resultado.bazas[a] : ''}</td>
        {:else}
          <td class="paso">{T.julepe.pasoCelda}</td>
        {/if}
        <td>{resultado.cobrado[a] ? `+${resultado.cobrado[a]}` : ''}</td>
        <td data-testid="tomate-{a}">{resultado.tomate[a] ? `−${resultado.tomate[a]}` : ''}</td>
        <td>
          {resultado.eliminadosTras[a] ? T.julepe.eliminado : resultado.fichasTras[a]}
        </td>
      </tr>
    {/each}
  </tbody>
</table>

<style>
  .nota {
    margin: 0 0 8px;
    color: var(--texto-suave);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 4px 6px;
  }

  thead th {
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--texto-suave);
  }

  tbody th {
    text-align: left;
    font-weight: 500;
    white-space: nowrap;
  }

  .etiqueta {
    font-size: 0.8rem;
    color: var(--texto-suave);
  }

  td {
    text-align: center;
  }

  .paso {
    color: var(--texto-suave);
    font-size: 0.85rem;
  }

  .pagan td {
    color: #ff9a9a;
    font-weight: 700;
  }
</style>
