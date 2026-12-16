<script lang="ts">
  import {
    numerosFicha,
    puntosMano,
    type AccionDomino,
    type Asiento,
    type ConfigDomino,
    type EnLinea,
    type EstadoDomino,
    type FichaDomino,
    type LadoDomino,
    type VistaDomino,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import FichaDominoSvg from '../tablero/FichaDomino.svelte';
  import { T } from '../textos';
  import { nombreAsiento, nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigDomino, EstadoDomino, AccionDomino, VistaDomino>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última ficha de la mano antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 900 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const parejas = $derived(vista.config.parejas);
  const nombre = (a: Asiento) =>
    parejas
      ? nombreAsiento(a, n, yo, sesion.red)
      : nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const nombreBando = (b: number) =>
    parejas ? (b === yo % 2 ? T.brisca.nosotros : T.brisca.ellos) : nombre(b);
  /** Los rivales en el orden en que juegan después del jugador. */
  const otros = $derived(Array.from({ length: n - 1 }, (_, k) => (yo + 1 + k) % n));
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);

  // ── Jugadas ────────────────────────────────────────────────────────────────

  type Poner = Extract<AccionDomino, { tipo: 'poner' }>;
  const puestasDe = (ficha: FichaDomino): Poner[] =>
    miTurno
      ? sesion.legales.filter((a): a is Poner => a.tipo === 'poner' && a.ficha === ficha)
      : [];
  const robarOPasar = $derived(
    miTurno ? (sesion.legales.find((a) => a.tipo === 'robar' || a.tipo === 'pasar') ?? null) : null,
  );

  /** La ficha que casa por los dos lados, a la espera de que se elija el extremo. */
  let eleccion: FichaDomino | null = $state(null);
  $effect(() => {
    if (!miTurno) eleccion = null;
  });

  function tocar(ficha: FichaDomino) {
    const puestas = puestasDe(ficha);
    if (puestas.length === 1) {
      eleccion = null;
      sesion.jugar(puestas[0]!);
    } else if (puestas.length === 2) eleccion = eleccion === ficha ? null : ficha;
  }

  function ponerEn(lado: LadoDomino) {
    const accion = eleccion === null ? undefined : puestasDe(eleccion).find((a) => a.lado === lado);
    eleccion = null;
    if (accion) sesion.jugar(accion);
  }

  // ── La línea en serpiente (design de juego-domino, decisión 7) ─────────────

  let ancho = $state(320);
  /** Lado corto de una ficha de la línea, en píxeles. */
  const unidad = $derived(Math.min(26, Math.max(14, Math.floor(ancho / 15))));
  const porFila = $derived(Math.max(4, Math.floor(ancho / unidad)));
  const esDobleEn = (l: EnLinea) => l.izq === l.der;

  /** Las fichas de la línea repartidas en filas por su anchura (2 unidades, o 1 los dobles). */
  const filas = $derived.by(() => {
    const resultado: { ficha: EnLinea; i: number }[][] = [];
    let fila: { ficha: EnLinea; i: number }[] = [];
    let ocupado = 0;
    vista.linea.forEach((ficha, i) => {
      const w = esDobleEn(ficha) ? 1 : 2;
      if (ocupado + w > porFila && fila.length > 0) {
        resultado.push(fila);
        fila = [];
        ocupado = 0;
      }
      fila.push({ ficha, i });
      ocupado += w;
    });
    if (fila.length > 0) resultado.push(fila);
    return resultado;
  });
  const extremos = $derived(
    vista.linea.length === 0 ? null : [vista.linea[0]!.izq, vista.linea.at(-1)!.der],
  );

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.domino.turnoDe(nombre(vista.turno));
    if (eleccion !== null) return T.domino.eligeExtremo;
    // Con «robar una», la ficha robada que casa es la única marcada (change opciones-domino).
    if (vista.robada) return T.domino.debesPonerRobada;
    if (robarOPasar?.tipo === 'robar') return T.domino.debesRobar;
    if (robarOPasar?.tipo === 'pasar') return T.domino.debesPasar;
    return vista.linea.length === 0 ? T.domino.sales : T.domino.tuTurno;
  });

  /** Los puntos de la última jugada, junto a quien la hizo (change puntuacion-domino). */
  const puntosJugada = $derived(
    vista.ultimaAccion?.puntos ? { asiento: vista.ultimaAccion.asiento, puntos: vista.ultimaAccion.puntos } : null,
  );

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    const a = hecha.accion;
    if (a.tipo === 'robar') return T.domino.roba(quien);
    if (a.tipo === 'pasar') return T.domino.pasa(quien);
    return T.domino.pone(quien, a.ficha);
  });

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      sesion.pausar();
      espera = setTimeout(() => (resumen = total - 1), ESPERA_RESUMEN_MS);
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

  const motivoResumen = (r: VistaDomino['resultadosManos'][number]) => {
    if (r.ganador === null) return T.domino.cierreEmpatado;
    const quien = r.motivo === 'domino' && r.quien !== null ? nombre(r.quien) : nombreBando(r.ganador);
    return r.motivo === 'domino'
      ? T.domino.ganaDomino(quien, r.puntos)
      : T.domino.ganaCierre(nombreBando(r.ganador), r.puntos);
  };
</script>

{#snippet ficha(f: FichaDomino, dePie = false)}
  {@const [a, b] = numerosFicha(f)}
  <FichaDominoSvg {a} {b} {dePie} />
{/snippet}

{#snippet globo(a: Asiento)}
  {#if puntosJugada?.asiento === a}
    <span class="puntos-jugada" data-testid="puntos-jugada" aria-label={T.domino.haceN(puntosJugada.puntos)}
      >+{puntosJugada.puntos}</span
    >
  {/if}
{/snippet}

<div class="domino" style:--u="{unidad}px">
  <header class="rivales">
    {#each otros as a (a)}
      <span class="jugador" class:activo={vista.turno === a && sesion.fin === null} data-testid="asiento-{a}">
        <span class="nombre">{nombre(a)}</span>
        <span class="cuantas" data-testid="fichas-{a}">{T.domino.fichas(vista.fichasEnMano[a]!)}</span>
        {@render globo(a)}
      </span>
    {/each}
  </header>

  <div class="marcador" data-testid="marcador-domino">
    {#each vista.marcador as puntos, b (b)}
      <span><b>{nombreBando(b)}</b> {puntos}</span>
    {/each}
    <span class="suave">{T.domino.aPuntos(vista.config.puntosPartida)}</span>
    {#if vista.pozo > 0}<span class="suave" data-testid="pozo">{T.domino.pozo(vista.pozo)}</span>{/if}
  </div>

  <section
    class="linea"
    bind:clientWidth={ancho}
    aria-label={T.domino.linea(extremos)}
    data-testid="linea-domino"
  >
    {#if vista.linea.length === 0}
      <p class="vacia">{T.domino.lineaVacia}</p>
    {/if}
    {#each filas as fila, k (k)}
      <div class="fila" class:inversa={k % 2 === 1}>
        {#each fila as { ficha: l, i } (l.ficha)}
          {@const doble = esDobleEn(l)}
          <span
            class="en-linea"
            class:doble
            class:extremo={eleccion !== null && (i === 0 || i === vista.linea.length - 1)}
            data-testid="linea-{l.ficha}"
          >
            <!-- En las filas que van de derecha a izquierda, la ficha se ve girada. -->
            <FichaDominoSvg a={k % 2 === 1 ? l.der : l.izq} b={k % 2 === 1 ? l.izq : l.der} dePie={doble} />
          </span>
        {/each}
      </div>
    {/each}
  </section>

  {#if eleccion !== null && extremos}
    <div class="extremos">
      {#each [['izq', extremos[0]], ['der', extremos[1]]] as const as [lado, numero] (lado)}
        {@const accion = puestasDe(eleccion).find((a) => a.lado === lado)}
        <button
          class="principal"
          data-testid="extremo-{lado}"
          data-jugada={accion ? JSON.stringify(accion) : undefined}
          onclick={() => ponerEn(lado)}>{T.domino.junto(lado, numero ?? 0)}</button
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
        {@render globo(yo)}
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
    <div class="mano" data-testid="mano-domino">
      {#each vista.miMano ?? [] as f (f)}
        {@const puestas = puestasDe(f)}
        <button
          class="ficha-mano"
          class:jugable={puestas.length > 0}
          class:marcada={eleccion === f}
          disabled={puestas.length === 0}
          aria-label={T.domino.ficha(f)}
          data-testid="mano-{f}"
          data-jugada={puestas[0] ? JSON.stringify(puestas[0]) : undefined}
          onclick={() => tocar(f)}
        >
          {@render ficha(f, true)}
          {#if puestas[1]}
            <!-- La otra jugada de la ficha, para que el modo asistido la encuentre también. -->
            <span class="otra" data-jugada={JSON.stringify(puestas[1])}></span>
          {/if}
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
      {#if r.capicua}<p class="capicua" data-testid="capicua">{T.domino.capicua}</p>{/if}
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
      {#if r.tantos}
        <p class="tantos" data-testid="tantos-mano">
          <span class="suave">{T.domino.duranteMano}</span>
          {#each r.tantos as puntos, b (b)}<span><b>{nombreBando(b)}</b> {puntos}</span>{/each}
        </p>
        <p class="tantos" data-testid="final-mano">
          <span class="suave">{T.domino.alFinal}</span>
          {#each r.tantos as _, b (b)}<span><b>{nombreBando(b)}</b> {b === r.ganador ? r.puntos : 0}</span>{/each}
        </p>
      {/if}
      <p class="total">
        {#each r.marcadorTras as puntos, b (b)}<span><b>{nombreBando(b)}</b> {puntos}</span>{/each}
      </p>
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">{T.domino.siguienteMano}</button>
    </div>
  </div>
{/if}

<style>
  .domino {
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

  .linea {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: 100%;
    min-height: calc(var(--u) * 4.5);
    padding: 8px 0;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.12);
  }

  .vacia {
    margin: auto 0;
    color: var(--texto-suave);
    font-size: 0.9rem;
  }

  .fila {
    display: flex;
    align-items: center;
    height: calc(var(--u) * 2);
  }

  .fila.inversa {
    flex-direction: row-reverse;
  }

  .en-linea {
    display: block;
    width: calc(var(--u) * 2);
    height: var(--u);
  }

  .en-linea.doble {
    width: var(--u);
    height: calc(var(--u) * 2);
  }

  .extremo {
    outline: 3px dashed var(--acento);
    outline-offset: 1px;
    border-radius: 4px;
  }

  .extremos {
    display: flex;
    gap: 10px;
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

  .capicua {
    margin: 0;
    color: var(--acento);
    font-weight: 700;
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

  .puntos-jugada {
    padding: 0 7px;
    border-radius: 10px;
    font-size: 0.8rem;
    font-weight: 700;
    color: #2b2005;
    background: var(--acento);
  }

  .activo .puntos-jugada {
    color: var(--acento);
    background: #2b2005;
  }

  .tantos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    margin: 6px 0 0;
    font-size: 0.9rem;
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
