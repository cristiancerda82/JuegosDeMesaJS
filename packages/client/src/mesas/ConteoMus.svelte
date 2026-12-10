<script lang="ts">
  import { bandoMus, jugadoresMus, type ConfigMus, type ResultadoManoMus } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { T } from '../textos';
  import type { InfoRed } from '../sesion/sesion-mesa';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    resultado: ResultadoManoMus;
    config: ConfigMus;
    /** Enseñar las cartas de todos los jugadores. */
    conCartas?: boolean;
    /** Asiento del jugador: su pareja (o él, sin parejas) va primero. */
    yo?: number;
    red?: InfoRed | null;
  }

  let { resultado, config, conCartas = true, yo = 0, red = null }: Props = $props();

  const n = $derived(jugadoresMus(config));
  const parejas = $derived(n === 4);
  const mia = $derived(bandoMus(config, yo));
  /** Bandos en el orden de las columnas: el del jugador primero (con 2 o 3, cada jugador es un bando). */
  const orden = $derived(
    parejas ? [mia, 1 - mia] : Array.from({ length: n }, (_, i) => (yo + i) % n),
  );
  const pareja = (b: number) =>
    parejas ? (b === mia ? T.mus.nosotros : T.mus.ellos) : nombreAsiento(b, n, yo, red);
  const parejaEn = (b: number) =>
    parejas ? (b === mia ? T.mus.nosotrosEn : T.mus.ellosEn) : nombreAsiento(b, n, yo, red);
  const suma = (valores: readonly number[]) => valores.reduce((a, b) => a + b, 0);
  const celda = (n: number) => (n === 0 ? '–' : `${n}`);

  function estado(l: ResultadoManoMus['lances'][number]): string {
    switch (l.estado) {
      case 'paso':
        return T.mus.estadoLance.paso;
      case 'querido':
        return T.mus.estadoLance.querido(suma(l.apuesta));
      case 'noQuerido':
        return T.mus.estadoLance.noQuerido(
          suma(l.apuesta),
          parejaEn(l.apuesta.findIndex((p) => p > 0)),
        );
      case 'ordago':
        return T.mus.estadoLance.ordago;
      case 'sinApuesta':
        return T.mus.estadoLance.sinApuesta(l.ganador === null ? '' : parejaEn(l.ganador));
      case 'noSeJuega':
        return T.mus.estadoLance.noSeJuega;
    }
  }
</script>

<div class="conteo" data-testid="conteo-mus">
  {#if conCartas}
    <ul class="manos">
      {#each resultado.manos as cartas, a (a)}
        <li data-testid="cartas-{a}">
          <span class="quien">
            {nombreAsiento(a, n, yo, red)}{#if a === resultado.mano}<small>{' · '}{T.mus.mano}</small>{/if}
          </span>
          <span class="cartas">
            {#each cartas as id (id)}
              <span class="mini"><Carta {id} /></span>
            {/each}
          </span>
        </li>
      {/each}
    </ul>
  {/if}

  {#if resultado.ordago}
    <p class="nota" data-testid="por-ordago">{T.mus.porOrdago(T.mus.lances[resultado.ordago])}</p>
  {/if}

  <table>
    <thead>
      <tr>
        <th scope="col">{T.mus.lance}</th>
        <th scope="col">{T.mus.gana}</th>
        {#each orden as b (b)}
          <th scope="col">{pareja(b)}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each resultado.lances as l (l.lance)}
        <tr data-testid="lance-{l.lance}">
          <th scope="row">
            {T.mus.lances[l.lance]}
            <small>{estado(l)}</small>
          </th>
          <td>{l.ganador === null ? '–' : pareja(l.ganador)}</td>
          {#each orden as b (b)}
            <td>{celda(l.apuesta[b]! + l.jugadas[b]!)}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
    <tfoot>
      <tr>
        <th scope="row" colspan="2">{T.mus.total} · {T.opciones.piedrasN(config.puntos).toLowerCase()}</th>
        {#each orden as b, i (b)}
          <td data-testid="piedras-{i}">{resultado.piedrasTras[b]}</td>
        {/each}
      </tr>
    </tfoot>
  </table>

  {#if resultado.juegoGanado !== null}
    <p class="juego" data-testid="juego-ganado">
      {parejas
        ? T.mus.ganaJuego(pareja(resultado.juegoGanado))
        : T.mus.ganaJuegoJugador(pareja(resultado.juegoGanado))}
    </p>
  {/if}
  <p class="nota">
    {parejas
      ? T.mus.juegos(resultado.juegosTras[orden[0]!]!, resultado.juegosTras[orden[1]!]!)
      : T.mus.juegosLista(orden.map((b) => resultado.juegosTras[b]!))}
  </p>
</div>

<style>
  .conteo {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .manos {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 10px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .manos li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .quien {
    font-size: 0.85rem;
    font-weight: 600;
  }

  .quien small {
    font-weight: 400;
    color: var(--acento);
  }

  .cartas {
    display: flex;
    gap: 2px;
  }

  .mini {
    display: block;
    width: 30px;
    aspect-ratio: 100 / 140;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
    font-size: 0.95rem;
  }

  th,
  td {
    padding: 3px 5px;
  }

  thead th {
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--texto-suave);
  }

  tbody th {
    text-align: left;
    font-weight: 600;
  }

  tbody th small {
    display: block;
    font-weight: 400;
    font-size: 0.75rem;
    color: var(--texto-suave);
  }

  td {
    text-align: center;
  }

  tfoot {
    border-top: 1px solid rgb(255 255 255 / 0.25);
    font-weight: 800;
  }

  tfoot th {
    text-align: left;
  }

  .juego {
    margin: 0;
    font-weight: 800;
    color: var(--acento);
  }

  .nota {
    margin: 0;
    font-size: 0.85rem;
    color: var(--texto-suave);
  }
</style>
