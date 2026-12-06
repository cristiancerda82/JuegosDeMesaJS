<script lang="ts">
  import { COLUMNAS_CUATRO, FILAS_CUATRO, LADO_REVERSI } from '@juegos/engine';
  import Tablero from '../tablero/Tablero.svelte';
  import { despuesEjemplo } from './posicion-tablero';
  import type { EjemploTablero } from './tipos';

  interface Props {
    ejemplo: EjemploTablero;
  }

  let { ejemplo }: Props = $props();

  // La posición con la jugada marcada ya hecha: la ficha nueva (y las volteadas) resaltadas.
  const despues = $derived(despuesEjemplo(ejemplo));
  const reversi = $derived(ejemplo.juego === 'reversi');
</script>

<div class="tablero-ejemplo" class:reversi>
  <Tablero
    filas={reversi ? LADO_REVERSI : FILAS_CUATRO}
    columnas={reversi ? LADO_REVERSI : COLUMNAS_CUATRO}
    fichas={despues.tablero}
    ganadoras={despues.resaltadas}
    nombreDe={() => ''}
    estilo={reversi ? 'cuadros' : 'huecos'}
    colorDe={(d) => (reversi ? (d === 0 ? 'negra' : 'blanca') : d)}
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

  .tablero-ejemplo.reversi :global(.tablero) {
    --lado: min(30px, calc(80 * var(--vw) / 8));
  }
</style>
