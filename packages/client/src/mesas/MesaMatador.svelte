<script lang="ts">
  import {
    esMatadora,
    fichasMatador,
    numerosFicha,
    objetivoMatador,
    puntosMano,
    type AccionMatador,
    type Asiento,
    type ConfigMatador,
    type EstadoMatador,
    type FichaDomino,
    type PonerMatador,
    type VistaMatador,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import FichaDominoSvg from '../tablero/FichaDomino.svelte';
  import LineaDomino from '../tablero/LineaDomino.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigMatador, EstadoMatador, AccionMatador, VistaMatador>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última ficha de la mano antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 900 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const fichas = $derived(fichasMatador(vista.config));
  const objetivo = $derived(objetivoMatador(vista.config));
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  /** Los rivales en el orden en que juegan después del jugador. */
  const otros = $derived(Array.from({ length: n - 1 }, (_, k) => (yo + 1 + k) % n));
  /** La mano terminada cuyo resumen se ve, y si está a punto de salir. */
  let resumen: number | null = $state(null);
  let resumenPendiente = $state(false);
  // Mientras sale o se ve el resumen de la mano, la mano siguiente aún no se juega.
  const miTurno = $derived(
    vista.turno === yo && sesion.fin === null && !sesion.bloqueada && !resumenPendiente && resumen === null,
  );

  // ── Jugadas ────────────────────────────────────────────────────────────────

  const puestasDe = (ficha: FichaDomino): PonerMatador[] =>
    miTurno
      ? sesion.legales.filter((a): a is PonerMatador => a.tipo === 'poner' && a.ficha === ficha)
      : [];
  const puedePoner = $derived(miTurno && sesion.legales.some((a) => a.tipo === 'poner'));
  const robarOPasar = $derived(
    miTurno ? (sesion.legales.find((a) => a.tipo === 'robar' || a.tipo === 'pasar') ?? null) : null,
  );

  /** La ficha que se puede poner de varias formas, a la espera de que se elija una. */
  let eleccion: FichaDomino | null = $state(null);
  $effect(() => {
    if (!miTurno) eleccion = null;
  });

  function tocar(ficha: FichaDomino) {
    const puestas = puestasDe(ficha);
    if (puestas.length === 1) {
      eleccion = null;
      sesion.jugar(puestas[0]!);
    } else if (puestas.length > 1) eleccion = eleccion === ficha ? null : ficha;
  }

  function poner(accion: PonerMatador) {
    eleccion = null;
    sesion.jugar(accion);
  }

  const extremos = $derived(
    vista.linea.length === 0 ? null : [vista.linea[0]!.izq, vista.linea.at(-1)!.der],
  );

  /** El texto de cada forma de poner la ficha elegida: el extremo y, con una matadora, lo que deja. */
  function textoPuesta(a: PonerMatador): string {
    const extremo = (a.lado === 'izq' ? extremos?.[0] : extremos?.[1]) ?? 0;
    return a.abierto === undefined
      ? T.domino.junto(a.lado, extremo)
      : T.matador.juntoDeja(a.lado, extremo, a.abierto);
  }

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.domino.turnoDe(nombre(vista.turno));
    if (eleccion !== null) return T.matador.eligePuesta;
    if (vista.linea.length === 0) return T.domino.sales;
    if (!puedePoner && robarOPasar?.tipo === 'robar') return T.matador.debesRobar(objetivo);
    if (!puedePoner && robarOPasar?.tipo === 'pasar') return T.matador.debesPasar(objetivo);
    return T.matador.tuTurno(objetivo);
  });

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    const a = hecha.accion;
    if (a.tipo === 'robar') return T.domino.roba(quien);
    if (a.tipo === 'pasar') return T.domino.pasa(quien);
    return a.abierto === undefined
      ? T.domino.pone(quien, a.ficha)
      : T.matador.poneMatadora(quien, a.ficha, a.abierto);
  });

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      sesion.pausar();
      resumenPendiente = true;
      espera = setTimeout(() => {
        resumenPendiente = false;
        resumen = total - 1;
      }, ESPERA_RESUMEN_MS);
    }
    manosVistas = total;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });

  function siguienteMano() {
    resumen = null;
    sesion.reanudar();
  }

  const motivoResumen = (r: VistaMatador['resultadosManos'][number]) => {
    if (r.ganador === null) return T.domino.cierreEmpatado;
    return r.motivo === 'domino'
      ? T.domino.ganaDomino(nombre(r.quien ?? r.ganador), r.puntos)
      : T.domino.ganaCierre(nombre(r.ganador), r.puntos);
  };
</script>

{#snippet ficha(f: FichaDomino, dePie = false)}
  {@const [a, b] = numerosFicha(f)}
  <FichaDominoSvg {a} {b} {dePie} />
{/snippet}

<div class="matador">
  <header class="rivales">
    {#each otros as a (a)}
      <span class="jugador" class:activo={vista.turno === a && sesion.fin === null} data-testid="asiento-{a}">
        <span class="nombre">{nombre(a)}</span>
        <span class="cuantas" data-testid="fichas-{a}">{T.domino.fichas(vista.fichasEnMano[a]!)}</span>
      </span>
    {/each}
  </header>

  <div class="marcador" data-testid="marcador-matador">
    {#each vista.marcador as puntos, b (b)}
      <span><b>{nombre(b)}</b> {puntos}</span>
    {/each}
    <span class="suave">{T.domino.aPuntos(vista.config.puntosPartida)}</span>
    {#if vista.pozo > 0}<span class="suave" data-testid="pozo">{T.domino.pozo(vista.pozo)}</span>{/if}
  </div>

  <LineaDomino
    linea={vista.linea}
    etiqueta={T.domino.linea(extremos)}
    vacia={T.domino.lineaVacia}
    marcarExtremos={eleccion !== null}
    atravesada={(l) => l.cruzada === true}
  />

  {#if eleccion !== null}
    <div class="puestas">
      {#each puestasDe(eleccion) as a, i (i)}
        <button
          class="principal"
          data-testid="puesta-{a.lado}{a.abierto === undefined ? '' : `-${a.abierto}`}"
          data-jugada={JSON.stringify(a)}
          onclick={() => poner(a)}>{textoPuesta(a)}</button
        >
      {/each}
    </div>
  {:else if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <footer class="propio">
    <div class="estado">
      <span class="jugador" class:activo={vista.turno === yo && sesion.fin === null}>
        <span class="nombre">{nombre(yo)}</span>
      </span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
      {#if robarOPasar}
        <button
          data-testid={robarOPasar.tipo}
          data-accion={robarOPasar.tipo}
          data-jugada={JSON.stringify(robarOPasar)}
          onclick={() => sesion.jugar(robarOPasar)}
          >{robarOPasar.tipo === 'robar' ? T.domino.robar : T.domino.pasar}</button
        >
      {/if}
    </div>
    <div class="mano" data-testid="mano-matador">
      {#each vista.miMano ?? [] as f (f)}
        {@const puestas = puestasDe(f)}
        {@const matadora = esMatadora(f, fichas)}
        <button
          class="ficha-mano"
          class:jugable={puestas.length > 0}
          class:marcada={eleccion === f}
          class:matadora
          disabled={puestas.length === 0}
          aria-label={matadora ? T.matador.fichaMatadora(f) : T.domino.ficha(f)}
          data-testid="mano-{f}"
          data-jugada={puestas[0] ? JSON.stringify(puestas[0]) : undefined}
          onclick={() => tocar(f)}
        >
          {@render ficha(f, true)}
          <!-- Las otras jugadas de la ficha, para que el modo asistido las encuentre también. -->
          {#each puestas.slice(1) as otra, i (i)}
            <span class="otra" data-jugada={JSON.stringify(otra)}></span>
          {/each}
        </button>
      {/each}
    </div>
  </footer>
</div>

{#if resumen !== null && vista.resultadosManos[resumen]}
  {@const r = vista.resultadosManos[resumen]!}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.domino.finMano(resumen + 1)}</h2>
      <p class="motivo" data-testid="motivo-mano">{motivoResumen(r)}</p>
      <table class="manos">
        <tbody>
          {#each r.manos as mano, a (a)}
            <tr>
              <th scope="row">{nombre(a)}</th>
              <td class="restantes">
                {#each mano as f (f)}<span class="mini">{@render ficha(f)}</span>{/each}
                {#if mano.length === 0}<span class="suave">{T.domino.sinFichas}</span>{/if}
              </td>
              <td>{puntosMano(mano)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
      <p class="total">
        {#each r.marcadorTras as puntos, b (b)}<span><b>{nombre(b)}</b> {puntos}</span>{/each}
      </p>
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">{T.domino.siguienteMano}</button>
    </div>
  </div>
{/if}

<style>
  .matador {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(100%, 720px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .rivales,
  .marcador,
  .estado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
  }

  .jugador {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    border-radius: 14px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.22);
  }

  .activo {
    background: var(--acento);
    color: #2b2005;
  }

  .cuantas {
    font-size: 0.8rem;
    font-weight: 500;
  }

  .marcador {
    font-size: 0.88rem;
  }

  .suave {
    color: var(--texto-suave);
  }

  .puestas {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 10px;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .propio {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 100%;
    margin-top: auto;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .mano {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
  }

  .ficha-mano {
    position: relative;
    width: clamp(26px, calc(9 * var(--vw)), 40px);
    height: calc(clamp(26px, calc(9 * var(--vw)), 40px) * 2);
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: transparent;
  }

  .ficha-mano:disabled {
    opacity: 1;
    cursor: default;
  }

  .ficha-mano.jugable {
    outline: 2px solid rgb(255 255 255 / 0.6);
    outline-offset: 1px;
    cursor: pointer;
  }

  /* Las matadoras, con una marca dorada abajo para reconocerlas de un vistazo. */
  .ficha-mano.matadora::after {
    content: '';
    position: absolute;
    left: 20%;
    right: 20%;
    bottom: -5px;
    height: 3px;
    border-radius: 2px;
    background: var(--acento);
  }

  .ficha-mano.marcada {
    outline: 3px solid var(--acento);
    transform: translateY(-6px);
  }

  .otra {
    position: absolute;
    inset: 0;
    border-radius: 6px;
    pointer-events: none;
  }

  .velo {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 0.5);
    z-index: 1500;
  }

  .dialogo {
    width: min(100%, 460px);
    max-height: calc(var(--alto-pantalla) - 32px);
    overflow-y: auto;
    padding: 14px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .dialogo h2 {
    font-size: 1.2rem;
    margin-bottom: 8px;
  }

  .motivo {
    font-weight: 600;
  }

  .manos {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  .manos th {
    text-align: left;
    padding: 4px 6px 4px 0;
  }

  .restantes {
    display: flex;
    flex-wrap: wrap;
    gap: 3px;
    padding: 4px 0;
  }

  .mini {
    display: block;
    width: 34px;
    height: 17px;
  }

  .total {
    display: flex;
    justify-content: center;
    gap: 14px;
  }

  .dialogo > button {
    margin-top: 14px;
    width: 100%;
  }
</style>
