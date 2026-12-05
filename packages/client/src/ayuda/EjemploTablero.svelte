<script lang="ts">
  import { casillaCuatro, COLUMNAS_CUATRO, filaLibre, FILAS_CUATRO } from '@juegos/engine';
  import Tablero from '../tablero/Tablero.svelte';
  import { posicionEjemplo } from './posicion-tablero';
  import type { EjemploTablero } from './tipos';

  interface Props {
    ejemplo: EjemploTablero;
  }

  let { ejemplo }: Props = $props();

  // La posición de partida con la ficha de la jugada marcada ya puesta y resaltada.
  const posicion = $derived(posicionEjemplo(ejemplo));
  const marcada = $derived(casillaCuatro(filaLibre(posicion.tablero, ejemplo.marcada) ?? 0, ejemplo.marcada));
  const fichas = $derived(posicion.tablero.map((d, i) => (i === marcada ? posicion.turno : d)));
</script>

<div class="tablero-ejemplo">
  <Tablero
    filas={FILAS_CUATRO}
    columnas={COLUMNAS_CUATRO}
    {fichas}
    ganadoras={[marcada]}
    nombreDe={() => ''}
    soloVer
    testid="tablero-ejemplo"
  />
</div>
<p class="nota">{ejemplo.explicacion}</p>

<style>
  .tablero-ejemplo {
    display: flex;
    justify-content: center;
  }

  .tablero-ejemplo :global(.tablero) {
    --lado: min(34px, calc(80 * var(--vw) / 7));
  }
</style>
