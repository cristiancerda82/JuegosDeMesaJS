<script lang="ts">
  import {
    ladoDamas,
    type AccionDamas,
    type Asiento,
    type ConfigDamas,
    type EstadoDamas,
    type VistaDamas,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Ficha from '../tablero/Ficha.svelte';
  import Tablero from '../tablero/Tablero.svelte';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigDamas, EstadoDamas, AccionDamas, VistaDamas>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const n = $derived(ladoDamas(vista.config.variante));
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, 2, yo, sesion.red);
  const color = (asiento: number) => (asiento === vista.blancas ? 'blanca' : 'negra');
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);
  const legales = $derived(miTurno ? sesion.legales : []);
  const capturar = $derived(legales.some((a) => a.capturadas.length > 0));

  // ── Elegir la pieza y su destino ───────────────────────────────────────────

  let elegida: number | null = $state(null);
  /** Las jugadas de la pieza elegida que acaban en la misma casilla, a la espera de elegir recorrido. */
  let dudaRecorrido: AccionDamas[] | null = $state(null);
  $effect(() => {
    if (!miTurno) {
      elegida = null;
      dudaRecorrido = null;
    }
  });
  /** Las piezas que pueden jugar: si solo hay una, queda elegida. */
  const piezas = $derived([...new Set(legales.map((a) => a.camino[0]!))]);
  const origen = $derived(elegida ?? (piezas.length === 1 ? piezas[0]! : null));

  type Toque =
    | AccionDamas
    | { tipo: 'elegir'; casilla: number }
    | { tipo: 'recorridos'; opciones: AccionDamas[] };

  /** La jugada de la pieza elegida que acaba en `casilla`, o las varias que acaban allí. */
  function accionDe(casilla: number): Toque | null {
    if (origen === null) return null;
    const destinos = legales.filter((a) => a.camino[0] === origen && a.camino.at(-1) === casilla);
    if (destinos.length > 1) return { tipo: 'recorridos', opciones: destinos };
    return destinos[0] ?? null;
  }

  function tocar(accion: AccionDamas) {
    elegida = null;
    dudaRecorrido = null;
    sesion.jugar(accion);
  }

  /** Las piezas que se pueden elegir son botones jugables aunque aún no tengan acción. */
  const elegirAccion = (casilla: number): Toque | null => {
    if (dudaRecorrido) return null;
    const accion = accionDe(casilla);
    if (accion) return accion;
    return piezas.includes(casilla) ? { tipo: 'elegir' as const, casilla } : null;
  };

  function jugar(a: Toque) {
    if (a.tipo === 'elegir') elegida = elegida === a.casilla ? null : a.casilla;
    else if (a.tipo === 'recorridos') dudaRecorrido = a.opciones;
    else tocar(a);
  }

  const nombreVariante = $derived(
    vista.config.variante === 'espanola' ? null : T.damas.variantes[vista.config.variante],
  );

  // ── Vista ──────────────────────────────────────────────────────────────────

  const fichas = $derived(vista.tablero.map((p) => (p ? p.duenio : null)));
  const coronas = $derived(vista.tablero.flatMap((p, i) => (p?.dama ? [i] : [])));
  const recorrido = $derived(vista.ultima?.accion.camino ?? []);

  const coordenada = (casilla: number) =>
    `${String.fromCharCode(97 + (casilla % n))}${Math.floor(casilla / n) + 1}`;

  function nombreDe(casilla: number): string {
    const p = vista.tablero[casilla];
    const contenido = p ? T.damas.pieza(color(p.duenio), p.dama) : T.damas.vacia;
    return T.damas.casilla(coordenada(casilla), contenido);
  }

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.damas.turnoDe(nombre(vista.turno));
    if (dudaRecorrido) return T.damas.eligeRecorrido;
    if (origen !== null && elegida !== null) return T.damas.destino;
    return capturar ? T.damas.debesCapturar : T.damas.tuTurno;
  });

  const aviso = $derived.by(() => {
    const u = vista.ultima;
    if (u === null || u.asiento === yo) return null;
    const quien = nombre(u.asiento);
    const desde = coordenada(u.accion.camino[0]!);
    const hasta = coordenada(u.accion.camino.at(-1)!);
    return T.damas.juega(quien, desde, hasta, u.accion.capturadas.length, u.corona);
  });
</script>

{#snippet jugador(asiento: Asiento)}
  <span class="jugador" class:activo={sesion.fin === null && vista.turno === asiento} data-testid="asiento-{asiento}">
    <span class="color" aria-hidden="true"><Ficha color={color(asiento)} /></span>
    <span class="nombre">{nombre(asiento)}</span>
    <span class="cuenta" data-testid="piezas-{asiento}">{vista.piezas[asiento]}</span>
  </span>
{/snippet}

<div class="damas" style:--columnas-damas={n}>
  <header class="marcador">
    {#if nombreVariante}<span class="variante" data-testid="damas-nombre">{nombreVariante}</span>{/if}
    {@render jugador(rival)}
  </header>

  <div class="mesa">
    <Tablero
      filas={n}
      columnas={n}
      {fichas}
      accionDe={elegirAccion}
      {jugar}
      {nombreDe}
      ultima={recorrido.at(-1) ?? null}
      ganadoras={origen !== null && miTurno ? [origen] : recorrido}
      estilo="ajedrez"
      colorDe={color}
      {coronas}
      girado={yo !== vista.blancas}
      nombre={T.damas.tablero}
      testid="tablero-damas"
    />
  </div>

  {#if dudaRecorrido}
    <div class="recorridos" role="group" aria-label={T.damas.eligeRecorrido} data-testid="recorridos">
      {#each dudaRecorrido as a, i (a.camino.join('-'))}
        <button onclick={() => tocar(a)} data-testid="recorrido-{i}">
          {T.damas.recorrido(a.camino.map(coordenada).join(' → '), a.capturadas.length)}
        </button>
      {/each}
      <button onclick={() => (dudaRecorrido = null)} data-testid="recorrido-cancelar">{T.damas.cancelar}</button>
    </div>
  {:else if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <footer class="propio">
    {@render jugador(yo)}
    <span class="turno" role="status" data-testid="turno">{turno}</span>
  </footer>
</div>

<style>
  .damas {
    --lado: min(
      calc(94 * var(--vw) / (var(--columnas-damas) + 0.16)),
      calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 170px) / (var(--columnas-damas) + 0.16)),
      62px
    );
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: min(100%, 680px);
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

  .variante {
    flex-basis: 100%;
    font-size: 0.85rem;
    font-weight: 600;
    text-align: center;
    color: var(--texto-suave);
  }

  .recorridos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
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

  @media (orientation: landscape) and (max-height: 520px) {
    .damas {
      --lado: min(
        calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 16px) / (var(--columnas-damas) + 0.16)),
        calc(60 * var(--vw) / (var(--columnas-damas) + 0.16))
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

    .aviso,
    .recorridos {
      grid-area: aviso;
    }

    .propio {
      grid-area: propio;
      margin-top: 0;
    }
  }
</style>
