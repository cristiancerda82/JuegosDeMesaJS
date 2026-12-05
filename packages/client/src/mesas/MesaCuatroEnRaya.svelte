<script lang="ts">
  import {
    COLUMNAS_CUATRO,
    FILAS_CUATRO,
    type AccionCuatroEnRaya,
    type Asiento,
    type ConfigCuatroEnRaya,
    type EstadoCuatroEnRaya,
    type VistaCuatroEnRaya,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Ficha from '../tablero/Ficha.svelte';
  import Tablero from '../tablero/Tablero.svelte';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigCuatroEnRaya, EstadoCuatroEnRaya, AccionCuatroEnRaya, VistaCuatroEnRaya>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver caer la última ficha antes de que se quede la ronda en la mesa. */
  const ESPERA_FIN_RONDA_MS = 500 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, 2, yo, sesion.red);

  // ── Fin de cada ronda: el tablero final se queda en la mesa hasta «Siguiente ronda» ──

  /** La ronda terminada que se enseña, o `null` mientras se juega. */
  let mostrando: number | null = $state(null);
  /** Rondas terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let rondasVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.rondas.length;
    if (rondasVistas !== null && total > rondasVistas && sesion.fin === null) {
      sesion.pausar();
      mostrando = total - 1;
    }
    rondasVistas = total;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });

  /** Se puede pulsar «Siguiente ronda» cuando ha caído la última ficha. */
  let listo = $state(false);
  $effect(() => {
    if (mostrando === null) return;
    listo = false;
    espera = setTimeout(() => (listo = true), ESPERA_FIN_RONDA_MS);
  });

  function siguienteRonda() {
    mostrando = null;
    sesion.reanudar();
  }

  /** La ronda que se ve en la mesa: la que se enseña o, al terminar la partida, la última. */
  const ronda = $derived(
    mostrando !== null
      ? vista.rondas[mostrando]!
      : sesion.fin !== null
        ? (vista.rondas.at(-1) ?? null)
        : null,
  );
  const tablero = $derived(ronda?.tablero ?? vista.tablero);
  const ultima = $derived(ronda ? ronda.ultima : vista.ultima);

  const miTurno = $derived(
    ronda === null && vista.turno === yo && sesion.fin === null && !sesion.bloqueada,
  );

  /** Tocar cualquier casilla de una columna con hueco suelta la ficha en esa columna. */
  function accionDe(casilla: number): AccionCuatroEnRaya | null {
    if (!miTurno) return null;
    const columna = casilla % COLUMNAS_CUATRO;
    return sesion.legales.find((a) => a.columna === columna) ?? null;
  }

  function nombreDe(casilla: number): string {
    const d = tablero[casilla];
    const contenido = d === null || d === undefined ? T.cuatroEnRaya.vacia : T.cuatroEnRaya.fichaColor(d);
    return T.cuatroEnRaya.casilla(
      (casilla % COLUMNAS_CUATRO) + 1,
      Math.floor(casilla / COLUMNAS_CUATRO) + 1,
      contenido,
    );
  }

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || ronda !== null || vista.turno === null) return '';
    return vista.turno === yo ? T.cuatroEnRaya.tuTurno : T.cuatroEnRaya.turnoDe(nombre(vista.turno));
  });

  /** La última ficha del rival en la ronda en curso. */
  const aviso = $derived.by(() => {
    if (ronda !== null || vista.ultima === null) return null;
    const d = vista.tablero[vista.ultima];
    if (d === null || d === undefined || d === yo) return null;
    return T.cuatroEnRaya.juega(nombre(d), (vista.ultima % COLUMNAS_CUATRO) + 1);
  });

  const resultadoRonda = $derived.by(() => {
    if (ronda === null) return null;
    if (ronda.ganador === null) return T.cuatroEnRaya.tablas;
    return T.cuatroEnRaya.ganaRonda(nombre(ronda.ganador), ronda.ganador === yo);
  });
</script>

{#snippet jugador(asiento: Asiento)}
  <span
    class="jugador"
    class:activo={ronda === null && sesion.fin === null && vista.turno === asiento}
    data-testid="asiento-{asiento}"
  >
    <span class="color" aria-hidden="true"><Ficha color={asiento} /></span>
    <span class="nombre">{nombre(asiento)}</span>
    <span class="rondas" data-testid="rondas-{asiento}">{vista.marcador[asiento]}</span>
  </span>
{/snippet}

<div class="cuatro">
  <header class="marcador">
    {@render jugador(rival)}
    <span class="a-rondas" data-testid="a-rondas">{T.cuatroEnRaya.aRondas(vista.config.rondasParaGanar)}</span>
  </header>

  <div class="mesa">
    <Tablero
      filas={FILAS_CUATRO}
      columnas={COLUMNAS_CUATRO}
      fichas={tablero}
      {accionDe}
      jugar={(a) => sesion.jugar(a)}
      {nombreDe}
      {ultima}
      ganadoras={ronda?.linea ?? []}
      caida
      nombre={T.cuatroEnRaya.tablero}
      testid="tablero-cuatro"
    />
  </div>

  {#if resultadoRonda !== null}
    <div class="fin-ronda" role="status" data-testid="fin-ronda">
      <span class="resultado">{resultadoRonda}</span>
      {#if mostrando !== null}
        <button class="principal" disabled={!listo} onclick={siguienteRonda} data-testid="siguiente-ronda">
          {T.cuatroEnRaya.siguienteRonda}
        </button>
      {/if}
    </div>
  {:else if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <footer class="propio">
    {@render jugador(yo)}
    <span class="turno" role="status" data-testid="turno">{turno}</span>
  </footer>
</div>

<style>
  .cuatro {
    /* El lado de la casilla: lo que quepa a lo ancho y a lo alto, con sitio para los marcadores. */
    --lado: min(
      calc(94 * var(--vw) / (7 + 0.24)),
      calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 190px) / (6 + 0.24)),
      76px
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

  .rondas {
    min-width: 22px;
    padding: 0 6px;
    border-radius: 10px;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
    color: var(--texto);
  }

  .a-rondas {
    color: var(--texto-suave);
    font-size: 0.85rem;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .aviso,
  .fin-ronda {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .fin-ronda {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 14px;
    padding: 8px 14px;
    font-size: 1rem;
  }

  .resultado {
    font-weight: 700;
  }

  /* Con el móvil de lado no hay alto para el tablero y los marcadores apilados: los
     marcadores van a la derecha y el tablero usa todo el alto. */
  @media (orientation: landscape) and (max-height: 520px) {
    .cuatro {
      --lado: min(
        calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 16px) / (6 + 0.24)),
        calc(60 * var(--vw) / (7 + 0.24))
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
    .fin-ronda {
      grid-area: aviso;
    }

    .propio {
      grid-area: propio;
      margin-top: 0;
    }
  }
</style>
