<script lang="ts">
  import {
    LINEAS_MOLINO,
    type AccionMolino,
    type Asiento,
    type ConfigMolino,
    type EstadoMolino,
    type VistaMolino,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Ficha from '../tablero/Ficha.svelte';
  import TableroMolino from '../tablero/TableroMolino.svelte';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigMolino, EstadoMolino, AccionMolino, VistaMolino>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, 2, yo, sesion.red);
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);

  // ── Elegir la ficha que se mueve y su destino ──────────────────────────────

  let elegido: number | null = $state(null);
  $effect(() => {
    if (!miTurno) elegido = null;
  });

  type Mover = Extract<AccionMolino, { tipo: 'mover' }>;
  const movimientos = $derived(
    miTurno ? sesion.legales.filter((a): a is Mover => a.tipo === 'mover') : [],
  );
  /** Las fichas propias que se pueden mover. */
  const elegibles = $derived([...new Set(movimientos.map((m) => m.desde))]);

  function accionDe(punto: number): AccionMolino | null {
    if (!miTurno) return null;
    if (elegido !== null) {
      return movimientos.find((m) => m.desde === elegido && m.hasta === punto) ?? null;
    }
    return (
      sesion.legales.find(
        (a) => (a.tipo === 'poner' || a.tipo === 'quitar') && a.punto === punto,
      ) ?? null
    );
  }

  function elegir(punto: number) {
    elegido = elegido === punto ? null : punto;
  }

  function jugar(accion: AccionMolino) {
    elegido = null;
    sesion.jugar(accion);
  }

  // ── Textos ─────────────────────────────────────────────────────────────────

  const fase = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.molino.turnoDe(nombre(vista.turno));
    if (vista.quitando === yo) return T.molino.quita;
    if (vista.porPoner[yo]! > 0) return T.molino.pon(vista.porPoner[yo]!);
    if (elegido !== null) return T.molino.destino;
    return vista.config.volar && vista.puntos.filter((d) => d === yo).length === 3
      ? T.molino.vuela
      : T.molino.mueve;
  });

  const aviso = $derived.by(() => {
    const u = vista.ultima;
    if (u === null) return null;
    const quien = nombre(u.asiento);
    if (u.molino) return T.molino.haceMolino(quien, u.asiento === yo);
    if (u.asiento === yo) return null;
    if (u.accion.tipo === 'quitar') return T.molino.quitaUna(quien);
    return null;
  });

  /** El molino que acaba de formarse, para resaltarlo. */
  const resaltados = $derived.by(() => {
    const u = vista.ultima;
    if (u === null || !u.molino) return [];
    const destino = u.accion.tipo === 'mover' ? u.accion.hasta : u.accion.tipo === 'poner' ? u.accion.punto : -1;
    return LINEAS_MOLINO.filter((l) => l.includes(destino) && l.every((q) => vista.puntos[q] === u.asiento)).flat();
  });

  const ultima = $derived.by(() => {
    const u = vista.ultima;
    if (u === null) return null;
    return u.accion.tipo === 'mover' ? u.accion.hasta : u.accion.tipo === 'poner' ? u.accion.punto : null;
  });

  function nombreDe(punto: number): string {
    const d = vista.puntos[punto];
    const contenido = d === null || d === undefined ? T.molino.vacio : T.molino.fichaDe(nombre(d));
    return T.molino.punto(punto + 1, contenido);
  }
</script>

{#snippet jugador(asiento: Asiento)}
  <span class="jugador" class:activo={sesion.fin === null && vista.turno === asiento} data-testid="asiento-{asiento}">
    <span class="color" aria-hidden="true"><Ficha color={asiento} /></span>
    <span class="nombre">{nombre(asiento)}</span>
    {#if vista.porPoner[asiento]! > 0}
      <span class="dato" data-testid="por-poner-{asiento}">{T.molino.porPoner(vista.porPoner[asiento]!)}</span>
    {/if}
    <span class="dato" data-testid="quitadas-{asiento}">{T.molino.quitadas(vista.quitadas[asiento]!)}</span>
  </span>
{/snippet}

<div class="mesa-molino">
  <header class="marcador">{@render jugador(rival)}</header>

  <div class="tablero">
    <TableroMolino
      puntos={vista.puntos}
      {accionDe}
      {elegir}
      {jugar}
      {elegibles}
      {elegido}
      {resaltados}
      {ultima}
      {nombreDe}
      nombre={T.molino.tablero}
    />
  </div>

  {#if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <footer class="propio">
    {@render jugador(yo)}
    <span class="turno" role="status" data-testid="turno">{fase}</span>
  </footer>
</div>

<style>
  .mesa-molino {
    --lado-molino: min(
      94 * var(--vw),
      calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 180px),
      480px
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

  .dato {
    font-size: 0.78rem;
    font-weight: 500;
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

  @media (orientation: landscape) and (max-height: 520px) {
    .mesa-molino {
      --lado-molino: min(calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 16px), 60 * var(--vw));
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto 1fr auto;
      grid-template-areas:
        'tablero marcador'
        'tablero aviso'
        'tablero propio';
      align-items: center;
      column-gap: 16px;
      width: 100%;
      min-height: 0;
    }

    .tablero {
      grid-area: tablero;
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
