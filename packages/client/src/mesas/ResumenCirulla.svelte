<script lang="ts">
  import type { ResultadoManoCirulla } from '@juegos/engine';
  import { T } from '../textos';
  import ResumenScopa, { type ColumnaResumen } from './ResumenScopa.svelte';

  interface Props {
    resultado: ResultadoManoCirulla;
    /** Los bandos en el orden de las columnas, el del jugador primero. */
    columnas: readonly ColumnaResumen[];
  }

  let { resultado, columnas }: Props = $props();

  const extras = $derived([
    {
      concepto: T.cirulla.grande,
      detalle: (b: number) => (resultado.puntos[b]!.grande > 0 ? '✓' : '–'),
      puntos: (b: number) => resultado.puntos[b]!.grande,
    },
    {
      concepto: T.cirulla.pequena,
      detalle: (b: number) => (resultado.puntos[b]!.pequena > 0 ? '✓' : '–'),
      puntos: (b: number) => resultado.puntos[b]!.pequena,
    },
  ]);
</script>

<ResumenScopa
  {resultado}
  {columnas}
  nombreScopas={T.cirulla.escobas}
  {extras}
  testid="resumen-cirulla"
/>
{#if resultado.todosLosOros !== null}
  <p class="oros" data-testid="todos-los-oros">
    {T.cirulla.todosLosOros(columnas.find((c) => c.b === resultado.todosLosOros)?.nombre ?? '')}
  </p>
{/if}

<style>
  .oros {
    margin: 8px 0 0;
    font-weight: 700;
    color: var(--acento);
  }
</style>
