<script lang="ts">
  import {
    extremoBrazo,
    numeroCentro,
    numerosFicha,
    vecinoGarrafina,
    type AccionGarrafina,
    type Asiento,
    type ConfigGarrafina,
    type EstadoGarrafina,
    type FichaDomino,
    type PonerGarrafina,
    type VistaGarrafina,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import FichaDominoSvg from '../tablero/FichaDomino.svelte';
  import FilaFichas from '../tablero/FilaFichas.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigGarrafina, EstadoGarrafina, AccionGarrafina, VistaGarrafina>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última ficha de la mano antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 900 * FACTOR_PAUSAS;
  /** Lado corto de una ficha en los brazos, en píxeles: cada brazo ocupa una fila de 2 unidades. */
  const U = 18;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  /** Los brazos en el orden en que se ven: el propio y los de los rivales, en el orden en que juegan. */
  const filas = $derived(Array.from({ length: n }, (_, k) => ((yo + k) % n) as Asiento));
  const vecino = $derived(vecinoGarrafina(yo, n));

  /** La mano terminada cuyo resumen se ve, y si está a punto de salir. */
  let resumen: number | null = $state(null);
  let resumenPendiente = $state(false);
  // Mientras sale o se ve el resumen de la mano, la mano siguiente aún no se juega.
  const miTurno = $derived(
    vista.turno === yo && sesion.fin === null && !sesion.bloqueada && !resumenPendiente && resumen === null,
  );

  // ── Jugadas ────────────────────────────────────────────────────────────────

  /** Las jugadas de una ficha: salir con ella o ponerla en un brazo. */
  const jugadasDe = (ficha: FichaDomino): (PonerGarrafina | Extract<AccionGarrafina, { tipo: 'salir' }>)[] =>
    miTurno
      ? sesion.legales.filter(
          (a): a is PonerGarrafina | Extract<AccionGarrafina, { tipo: 'salir' }> =>
            (a.tipo === 'poner' || a.tipo === 'salir') && a.ficha === ficha,
        )
      : [];
  const puedePoner = $derived(miTurno && sesion.legales.some((a) => a.tipo === 'poner'));
  const enMiBrazo = $derived(miTurno && sesion.legales.some((a) => a.tipo === 'poner' && a.brazo === yo));
  const legal = (tipo: AccionGarrafina['tipo']) => (miTurno ? (sesion.legales.find((a) => a.tipo === tipo) ?? null) : null);
  const pasar = $derived(legal('pasar'));
  const cambiar = $derived(legal('cambiar'));
  const quedarse = $derived(legal('quedarse'));
  /** Los botones del turno, en este orden. */
  const botones = $derived([cambiar, quedarse, pasar].filter((a) => a !== null));
  const saliendo =$derived(miTurno && vista.fase === 'salir');

  /** La ficha que se puede poner en dos brazos, a la espera de que se elija uno. */
  let eleccion: FichaDomino | null = $state(null);
  $effect(() => {
    if (!miTurno) eleccion = null;
  });

  function tocar(ficha: FichaDomino) {
    const jugadas = jugadasDe(ficha);
    if (jugadas.length === 1) {
      eleccion = null;
      sesion.jugar(jugadas[0]!);
    } else if (jugadas.length > 1) eleccion = eleccion === ficha ? null : ficha;
  }

  function jugar(accion: AccionGarrafina) {
    eleccion = null;
    sesion.jugar(accion);
  }

  const puestasEleccion = $derived(
    eleccion === null ? [] : jugadasDe(eleccion).filter((a): a is PonerGarrafina => a.tipo === 'poner'),
  );
  /** Los brazos donde puede ir la ficha elegida, para marcarlos. */
  const destinosEleccion = $derived(puestasEleccion.map((a) => a.brazo));

  // ── Textos ─────────────────────────────────────────────────────────────────

  const nombreBrazo = (a: Asiento) => (a === yo ? T.garrafina.tuBrazo : T.garrafina.brazoDe(nombre(a)));

  /** Dónde ha puesto alguien una ficha, contado desde quien mira. */
  function dondePone(quien: Asiento, b: Asiento): string {
    if (b === quien) return T.garrafina.enSuBrazo;
    if (b === yo) return T.garrafina.enTuBrazo;
    return T.garrafina.enBrazoDe(nombre(b));
  }

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.domino.turnoDe(nombre(vista.turno));
    if (vista.fase === 'salir') return T.garrafina.sales;
    if (vista.fase === 'cambiar') return T.garrafina.trueque;
    if (eleccion !== null) return T.garrafina.eligeBrazo;
    if (!puedePoner) return T.garrafina.debesPasar;
    if (!enMiBrazo) return T.garrafina.puedesPasar;
    if (cambiar !== null) return T.garrafina.trueque;
    return vista.brazos[vecino]!.libre ? T.garrafina.tuTurnoVecino : T.garrafina.tuTurno;
  });

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    const a = hecha.accion;
    switch (a.tipo) {
      case 'salir':
        return T.garrafina.sale(quien, a.ficha);
      case 'poner':
        return T.garrafina.pone(quien, a.ficha, dondePone(hecha.asiento, a.brazo));
      case 'pasar':
        return T.garrafina.pasa(quien);
      case 'cambiar':
        return T.garrafina.cambia(quien);
      case 'quedarse':
        return T.garrafina.seQueda(quien);
    }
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

  function motivoResumen(r: VistaGarrafina['resultadosManos'][number]) {
    if (r.motivo === 'domino' && r.quien !== null)
      return r.quien === yo ? T.garrafina.dominoTuyo : T.garrafina.dominoDe(nombre(r.quien));
    if (r.ganador === null) return T.garrafina.cierreEmpate;
    return r.ganador === yo ? T.garrafina.cierreGanas : T.garrafina.cierreGana(nombre(r.ganador));
  }

  const manoActual = $derived(vista.resultadosManos.length + 1);
</script>

{#snippet ficha(a: number, b: number, dePie = false)}
  <FichaDominoSvg {a} {b} {dePie} />
{/snippet}

<div class="garrafina" style:--u="{U}px">
  <div class="cabecera" data-testid="marcador-garrafina">
    {#if vista.centro !== null}
      {@const c = numeroCentro(vista.centro)}
      <span class="centro" aria-label={T.garrafina.centro(c)} data-testid="centro">{@render ficha(c, c)}</span>
    {:else}
      <span class="suave" data-testid="sin-salir">{T.garrafina.sinSalir}</span>
    {/if}
    <span>{T.garrafina.aPuntos(vista.config.puntosPartida)}</span>
    {#if vista.monton > 0}<span class="suave" data-testid="monton">{T.garrafina.monton(vista.monton)}</span>{/if}
  </div>

  <section class="brazos" aria-label={T.garrafina.brazos}>
    {#each filas as a (a)}
      {@const b = vista.brazos[a]!}
      {@const extremo = extremoBrazo(b, vista.centro)}
      <div
        class="fila"
        class:del-vecino={a === vecino && b.libre && a !== yo}
        class:destino={destinosEleccion.includes(a)}
        data-testid="brazo-{a}"
        aria-label={T.garrafina.filaBrazo(nombreBrazo(a), b.fichas.length, extremo, b.libre)}
      >
        <span class="rotulo">
          <span class="jugador" class:activo={vista.turno === a && sesion.fin === null} data-testid="asiento-{a}">
            <span class="nombre">{nombreBrazo(a)}</span>
            {#if b.libre}<span class="libre" title={T.garrafina.libre} data-testid="libre-{a}">●</span>{/if}
          </span>
          <span class="datos suave">
            <span data-testid="fichas-{a}">{T.domino.fichas(vista.fichasEnMano[a]!)}</span>
            · <span data-testid="puntos-{a}">{vista.marcador[a]}</span>
          </span>
        </span>
        <FilaFichas
          fichas={b.fichas}
          u={U}
          testid="brazo-{a}"
          vacio={vista.centro === null ? '' : T.garrafina.vacio(numeroCentro(vista.centro))}
        />
      </div>
    {/each}
  </section>

  {#if eleccion !== null}
    <div class="puestas">
      {#each puestasEleccion as p (p.brazo)}
        <button class="principal" data-testid="puesta-{p.brazo}" data-jugada={JSON.stringify(p)} onclick={() => jugar(p)}
          >{nombreBrazo(p.brazo)}</button
        >
      {/each}
    </div>
  {:else if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <footer class="propio">
    <div class="estado">
      <span class="turno" role="status" data-testid="turno">{turno}</span>
      {#each botones as accion (accion.tipo)}
        <button
          data-testid={accion.tipo}
          data-accion={accion.tipo}
          data-jugada={JSON.stringify(accion)}
          onclick={() => jugar(accion)}
          >{accion.tipo === 'cambiar'
            ? T.garrafina.cambiar
            : accion.tipo === 'quedarse'
              ? T.garrafina.quedarse
              : T.domino.pasar}</button
        >
      {/each}
    </div>
    <div class="mano" data-testid="mano-garrafina">
      {#each vista.miMano ?? [] as f (f)}
        {@const jugadas = jugadasDe(f)}
        {@const [a, b] = numerosFicha(f)}
        <button
          class="ficha-mano"
          class:jugable={jugadas.length > 0}
          class:marcada={eleccion === f}
          class:saliendo
          disabled={jugadas.length === 0}
          aria-label={T.domino.ficha(f)}
          data-testid="mano-{f}"
          data-jugada={jugadas[0] ? JSON.stringify(jugadas[0]) : undefined}
          onclick={() => tocar(f)}
        >
          {@render ficha(a, b, true)}
          <!-- Las otras jugadas de la ficha, para que el modo asistido las encuentre también. -->
          {#each jugadas.slice(1) as otra, i (i)}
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
      <h2 id="fin-mano">{T.garrafina.finMano(resumen + 1)}</h2>
      <p class="motivo" data-testid="motivo-mano">{motivoResumen(r)}</p>
      {#if r.cambio !== null && r.ganador !== null && r.cambio !== r.ganador}
        <p data-testid="doble-mano">{r.cambio === yo ? T.garrafina.dobleTuyo : T.garrafina.doble(nombre(r.cambio))}</p>
      {/if}
      <table class="manos">
        <tbody>
          {#each r.manos as mano, a (a)}
            <tr class:ganador={a === r.ganador}>
              <th scope="row">{nombre(a)}</th>
              <td class="restantes">
                {#each mano as f (f)}
                  {@const [x, y] = numerosFicha(f)}
                  <span class="mini">{@render ficha(x, y)}</span>
                {/each}
                {#if mano.length === 0}<span class="suave">{T.domino.sinFichas}</span>{/if}
              </td>
              <td data-testid="suma-{a}">{a === r.ganador ? `+${r.puntos}` : ''}</td>
            </tr>
          {/each}
        </tbody>
      </table>
      {#if r.ganador !== null}<p data-testid="puntos-mano">{T.garrafina.puntosMano(r.puntos)}</p>{/if}
      <p class="total">
        {#each r.marcadorTras as puntos, b (b)}<span><b>{nombre(b)}</b> {puntos}</span>{/each}
      </p>
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">{T.domino.siguienteMano}</button>
    </div>
  </div>
{/if}

<style>
  .garrafina {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: min(100%, 720px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .cabecera,
  .estado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 12px;
    font-size: 0.88rem;
  }

  .centro {
    display: block;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .suave {
    color: var(--texto-suave);
  }

  .brazos {
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 100%;
    padding: 4px;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.12);
  }

  .fila {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: calc(var(--u) * 2);
    padding: 0 4px;
    border-radius: 10px;
  }

  .fila.del-vecino {
    background: rgb(127 224 138 / 0.12);
  }

  .fila.destino {
    box-shadow: inset 0 0 0 2px rgb(255 255 255 / 0.7);
  }

  .rotulo {
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    width: 112px;
    font-size: 0.78rem;
    line-height: 1.2;
  }

  .nombre {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-weight: 600;
  }

  .jugador {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
    padding: 1px 6px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.22);
  }

  .activo {
    background: var(--acento);
    color: #2b2005;
  }

  .libre {
    color: #7fe08a;
    font-size: 0.7rem;
  }

  .activo .libre {
    color: #1f6b28;
  }

  .datos {
    padding-left: 6px;
    font-size: 0.72rem;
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
    gap: 6px;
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
    width: clamp(26px, calc(8 * var(--vw)), 38px);
    height: calc(clamp(26px, calc(8 * var(--vw)), 38px) * 2);
    min-height: 0;
    padding: 0;
    border: 0;
    border-radius: 5px;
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

  .ficha-mano.jugable.saliendo {
    outline-color: var(--acento);
  }

  .ficha-mano.marcada {
    outline: 3px solid var(--acento);
    transform: translateY(-6px);
  }

  .otra {
    position: absolute;
    inset: 0;
    border-radius: 5px;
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

  .ganador th {
    color: var(--acento);
  }

  .restantes {
    display: flex;
    flex-wrap: wrap;
    gap: 3px;
    padding: 4px 0;
  }

  .mini {
    display: block;
    width: 30px;
    height: 15px;
  }

  .total {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 14px;
  }

  .dialogo > button {
    margin-top: 14px;
    width: 100%;
  }
</style>
