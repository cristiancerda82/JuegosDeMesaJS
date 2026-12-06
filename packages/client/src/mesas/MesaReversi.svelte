<script lang="ts">
  import {
    LADO_REVERSI,
    type AccionReversi,
    type Asiento,
    type ConfigReversi,
    type EstadoReversi,
    type VistaReversi,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Ficha from '../tablero/Ficha.svelte';
  import Tablero from '../tablero/Tablero.svelte';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigReversi, EstadoReversi, AccionReversi, VistaReversi>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, 2, yo, sesion.red);
  /** El color de las fichas de cada asiento: el de las negras y el otro. */
  const color = (asiento: number) => (asiento === vista.negras ? 'negra' : 'blanca');
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);

  function accionDe(casilla: number): AccionReversi | null {
    if (!miTurno) return null;
    return sesion.legales.find((a) => a.tipo === 'poner' && a.casilla === casilla) ?? null;
  }
  const pasar = $derived(miTurno ? (sesion.legales.find((a) => a.tipo === 'pasar') ?? null) : null);

  /** «d3»: la columna con su letra y la fila desde abajo. */
  const coordenada = (casilla: number) =>
    `${String.fromCharCode(97 + (casilla % LADO_REVERSI))}${Math.floor(casilla / LADO_REVERSI) + 1}`;

  function nombreDe(casilla: number): string {
    const d = vista.tablero[casilla];
    const contenido =
      d === null || d === undefined ? T.reversi.vacia : T.reversi.fichaColor(color(d));
    return T.reversi.casilla(coordenada(casilla), contenido);
  }

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.reversi.turnoDe(nombre(vista.turno));
    return pasar ? T.reversi.debesPasar : T.reversi.tuTurno;
  });

  const aviso = $derived.by(() => {
    const u = vista.ultima;
    if (u === null || u.asiento === yo) return null;
    if (u.accion.tipo === 'pasar') return T.reversi.pasa(nombre(u.asiento));
    return T.reversi.juega(nombre(u.asiento), coordenada(u.accion.casilla), u.volteadas.length);
  });
</script>

{#snippet jugador(asiento: Asiento)}
  <span
    class="jugador"
    class:activo={sesion.fin === null && vista.turno === asiento}
    data-testid="asiento-{asiento}"
  >
    <span class="color" aria-hidden="true"><Ficha color={color(asiento)} /></span>
    <span class="nombre">{nombre(asiento)}</span>
    <span class="cuenta" data-testid="fichas-{asiento}">{vista.fichas[asiento]}</span>
  </span>
{/snippet}

<div class="reversi">
  <header class="marcador">{@render jugador(rival)}</header>

  <div class="mesa">
    <Tablero
      filas={LADO_REVERSI}
      columnas={LADO_REVERSI}
      fichas={vista.tablero}
      {accionDe}
      jugar={(a) => sesion.jugar(a)}
      {nombreDe}
      ultima={vista.ultima?.accion.tipo === 'poner' ? vista.ultima.accion.casilla : null}
      girando={vista.ultima?.volteadas ?? []}
      estilo="cuadros"
      colorDe={color}
      nombre={T.reversi.tablero}
      testid="tablero-reversi"
    />
  </div>

  {#if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <footer class="propio">
    {@render jugador(yo)}
    <span class="turno" role="status" data-testid="turno">{turno}</span>
    {#if pasar}
      <button
        class="principal"
        data-testid="pasar"
        data-accion="pasar"
        data-jugada={JSON.stringify(pasar)}
        onclick={() => sesion.jugar(pasar)}>{T.reversi.pasar}</button
      >
    {/if}
  </footer>
</div>

<style>
  .reversi {
    --lado: min(
      calc(94 * var(--vw) / (8 + 0.16)),
      calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 170px) / (8 + 0.16)),
      64px
    );
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: min(100%, 640px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 4px 8px 12px;
  }

  .marcador,
  .propio {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 12px;
    min-height: 36px;
  }

  .propio {
    margin-top: auto;
  }

  .jugador {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px 3px 4px;
    border-radius: 16px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.22);
  }

  .activo {
    background: var(--acento);
    color: #2b2005;
  }

  .color {
    display: block;
    width: 22px;
    height: 22px;
  }

  .cuenta {
    min-width: 26px;
    padding: 0 6px;
    border-radius: 10px;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
    color: var(--texto);
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  /* Con el móvil de lado, los marcadores a la derecha y el tablero con todo el alto. */
  @media (orientation: landscape) and (max-height: 520px) {
    .reversi {
      --lado: min(
        calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 16px) / (8 + 0.16)),
        calc(60 * var(--vw) / (8 + 0.16))
      );
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        'mesa marcador'
        'mesa aviso'
        'mesa propio';
      align-items: center;
      column-gap: 16px;
      width: 100%;
      min-height: 0;
    }

    .mesa {
      grid-area: mesa;
    }

    .marcador {
      grid-area: marcador;
    }

    .aviso {
      grid-area: aviso;
    }

    .propio {
      grid-area: propio;
      margin-top: 0;
    }
  }
</style>
