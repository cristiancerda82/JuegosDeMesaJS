<script lang="ts">
  import { JUGADORES_BOSTON, type Asiento, type ResultadoManoBoston } from '@juegos/engine';
  import { T } from '../textos';

  interface Props {
    resultado: ResultadoManoBoston;
    yo: Asiento;
    nombre: (asiento: Asiento) => string;
  }

  let { resultado, yo, nombre }: Props = $props();

  /** El jugador primero y los demás en el orden de la mesa. */
  const orden = $derived(
    Array.from({ length: JUGADORES_BOSTON }, (_, i) => (yo + i) % JUGADORES_BOSTON),
  );
  const quienes = $derived(T.boston.juntar(resultado.bando.map(nombre)));
  const nota = $derived(
    resultado.capote
      ? T.boston.capote(quienes)
      : resultado.cumple
        ? T.boston.cumple(quienes, resultado.bazasBando, resultado.pedidas)
        : T.boston.noCumple(quienes, resultado.bazasBando, resultado.pedidas),
  );
</script>

<p class="nota" class:bien={resultado.cumple} data-testid="resumen-contrato">{nota}</p>
<table data-testid="resumen-boston">
  <thead>
    <tr>
      <th scope="col">{T.burroBazas.jugadorCol}</th>
      <th scope="col">{T.boston.bazasCol}</th>
      <th scope="col">{T.boston.manoCol}</th>
      <th scope="col">{T.boston.fichasCol}</th>
    </tr>
  </thead>
  <tbody>
    {#each orden as a, i (a)}
      <tr class:nuestro={i === 0} class:bando={resultado.bando.includes(a)}>
        <th scope="row">{nombre(a)}</th>
        <td>{resultado.bazas[a]}</td>
        <td data-testid="fichas-mano-{i}">{T.boston.saldo(resultado.fichasMano[a]!)}</td>
        <td data-testid="saldo-{i}">{T.boston.saldo(resultado.saldosTras[a]!)}</td>
      </tr>
    {/each}
  </tbody>
</table>
<p class="suave" data-testid="resumen-plato">{T.boston.platoTras(resultado.platoTras)}</p>

<style>
  .nota {
    margin: 0 0 8px;
  }

  .bien {
    color: var(--acento);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 3px 6px;
  }

  thead th {
    font-size: 0.78rem;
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

  .bando th::after {
    content: ' ★';
    color: var(--acento);
  }

  .suave {
    margin: 8px 0 0;
    color: var(--texto-suave);
    font-size: 0.88rem;
  }
</style>
