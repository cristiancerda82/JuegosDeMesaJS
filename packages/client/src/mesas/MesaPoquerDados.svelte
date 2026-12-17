<script lang="ts">
  import {
    comodinPoquer,
    mejoresPoquer,
    type AccionPoquerDados,
    type Asiento,
    type ConfigPoquerDados,
    type EstadoPoquerDados,
    type VistaPoquerDados,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Dado from '../tablero/Dado.svelte';
  import { figuraPoquer, textoJugadaPoquer } from '../tablero/jugada-poquer';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigPoquerDados, EstadoPoquerDados, AccionPoquerDados, VistaPoquerDados>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última tirada de la ronda antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 900 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const comodin = $derived(comodinPoquer(vista.config));
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const jugadaDe = (dados: readonly number[]) => textoJugadaPoquer(dados, comodin);

  /** La ronda terminada cuyo resumen se ve, y si está a punto de salir. */
  let resumen: number | null = $state(null);
  let resumenPendiente = $state(false);
  // Mientras sale o se ve el resumen de la ronda, la siguiente aún no se juega.
  const miTurno = $derived(
    vista.turno === yo && sesion.fin === null && !sesion.bloqueada && !resumenPendiente && resumen === null,
  );
  const tirado = $derived(vista.tiradas > 0);

  /** Los jugadores de la ronda, en el orden en que juegan: desde quien abre. */
  const filas = $derived(Array.from({ length: n }, (_, k) => ((vista.abre + k) % n) as Asiento));
  /** Las jugadas de la ronda que se ven en la lista: las de la vuelta en curso o, si no juega el desempate, la de la ronda. */
  const jugadaEnLista = (a: Asiento) =>
    vista.jugadas[a] ?? (vista.desempate && !vista.orden.includes(a) ? (vista.vueltasRonda[0]?.jugadas[a] ?? null) : null);
  const mejores = $derived(mejoresPoquer(vista.jugadas, comodin));

  // ── Dados guardados ────────────────────────────────────────────────────────

  /** Los dados que el jugador quiere guardar en la próxima tirada. */
  let guardar: number[] = $state([]);
  // Tras cada tirada, los que se guardaron siguen guardados; al cambiar de turno, ninguno.
  $effect(() => {
    void vista.tiradas;
    void vista.turno;
    guardar = vista.tiradas > 0 ? [...vista.guardados] : [];
  });

  function alternar(i: number) {
    if (!miTurno || !tirado) return;
    guardar = guardar.includes(i) ? guardar.filter((x) => x !== i) : [...guardar, i].sort();
  }

  const accionTirar = $derived.by((): AccionPoquerDados | null => {
    if (!miTurno) return null;
    const accion: AccionPoquerDados = { tipo: 'tirar', guardar: tirado ? guardar : [] };
    return sesion.legales.some((a) => a.tipo === 'tirar' && a.guardar.join() === accion.guardar.join())
      ? accion
      : null;
  });
  const plantarse = $derived(miTurno ? (sesion.legales.find((a) => a.tipo === 'plantarse') ?? null) : null);

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.poquerDados.turnoDe(nombre(vista.turno));
    if (vista.desempate) return T.poquerDados.tuTurnoDesempate;
    if (!tirado) return T.poquerDados.tuTurno;
    return T.poquerDados.guarda;
  });

  const quienesDesempate = $derived(vista.orden.map(nombre).join(T.poquerDados.y));

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    if (hecha.accion.tipo === 'plantarse') return T.poquerDados.sePlanta(quien, jugadaDe(hecha.dados));
    // Si con esa tirada llegó a su límite, su turno terminó.
    if (vista.turno !== hecha.asiento) return T.poquerDados.termina(quien, jugadaDe(hecha.dados));
    return T.poquerDados.tira(quien);
  });

  // ── Resumen al terminar cada ronda ─────────────────────────────────────────

  /** Rondas terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let rondasVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.resultadosRondas.length;
    if (rondasVistas !== null && total > rondasVistas && sesion.fin === null) {
      sesion.pausar();
      resumenPendiente = true;
      espera = setTimeout(() => {
        resumenPendiente = false;
        resumen = total - 1;
      }, ESPERA_RESUMEN_MS);
    }
    rondasVistas = total;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });

  function siguienteRonda() {
    resumen = null;
    sesion.reanudar();
  }
</script>

{#snippet dados(valores: readonly number[], clase: string)}
  <span class={clase} aria-hidden="true">
    {#each valores as valor, i (i)}<span class="mini-dado"><Dado {valor} figuras /></span>{/each}
  </span>
{/snippet}

<div class="poquer">
  <div class="cabecera" data-testid="marcador-poquer">
    <span data-testid="ronda">{T.poquerDados.ronda(vista.resultadosRondas.length + 1)}</span>
    <span data-testid="abre">{vista.abre === yo ? T.poquerDados.abresTu : T.poquerDados.abre(nombre(vista.abre))}</span>
    <span data-testid="limite">{T.poquerDados.limite(vista.limite)}</span>
    <span class="suave">{T.poquerDados.aRondas(vista.config.rondas)}</span>
  </div>

  {#if vista.desempate && sesion.fin === null}
    <p class="aviso desempate" role="status" data-testid="desempate">{T.poquerDados.desempate(quienesDesempate)}</p>
  {/if}

  <section class="lista" aria-label={T.poquerDados.jugadores}>
    {#each filas as a (a)}
      {@const jugada = jugadaEnLista(a)}
      <div
        class="fila"
        class:fuera={vista.desempate && !vista.orden.includes(a)}
        class:mejor={mejores.length === 1 && mejores[0] === a}
        data-testid="fila-{a}"
      >
        <span class="jugador" class:activo={vista.turno === a && sesion.fin === null}>
          <span class="nombre">{nombre(a)}</span>
          <span class="rondas suave" data-testid="rondas-{a}">{T.poquerDados.rondasN(vista.rondasGanadas[a]!)}</span>
        </span>
        <span class="jugada" data-testid="jugada-{a}">
          {#if jugada}
            {@render dados(jugada, 'fila-dados')}
            <span class="texto">{jugadaDe(jugada)}</span>
          {:else}
            <span class="suave">{T.poquerDados.sinJugar}</span>
          {/if}
        </span>
        {#if mejores.length === 1 && mejores[0] === a}<span class="lider" title={T.poquerDados.vaGanando}>★</span>{/if}
      </div>
    {/each}
  </section>

  {#if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <footer class="propio">
    <p class="turno" role="status" data-testid="turno">{turno}</p>
    <div class="dados" data-testid="dados">
      {#each vista.dados as valor, i (i)}
        <button
          class="dado"
          class:guardado={tirado && guardar.includes(i)}
          disabled={!miTurno || !tirado}
          aria-pressed={guardar.includes(i)}
          aria-label={T.poquerDados.dado(figuraPoquer(valor), guardar.includes(i))}
          data-testid="dado-{i}"
          onclick={() => alternar(i)}
        >
          <Dado {valor} figuras guardado={tirado && guardar.includes(i)} />
        </button>
      {/each}
    </div>
    {#if tirado}<p class="actual" data-testid="jugada-actual">{jugadaDe(vista.dados)}</p>{/if}
    <div class="botones">
      <button
        class="principal"
        disabled={accionTirar === null}
        data-testid="tirar"
        data-accion="tirar"
        data-jugada={accionTirar ? JSON.stringify(accionTirar) : undefined}
        onclick={() => accionTirar && sesion.jugar(accionTirar)}
      >
        {tirado && miTurno ? T.poquerDados.quedan(vista.limite - vista.tiradas) : T.poquerDados.tirarPrimera}
      </button>
      {#if plantarse}
        <button
          data-testid="plantarse"
          data-accion="plantarse"
          data-jugada={JSON.stringify(plantarse)}
          onclick={() => sesion.jugar(plantarse)}>{T.poquerDados.plantarse}</button
        >
      {/if}
    </div>
  </footer>
</div>

{#if resumen !== null && vista.resultadosRondas[resumen]}
  {@const r = vista.resultadosRondas[resumen]!}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-ronda" data-testid="panel-ronda">
      <h2 id="fin-ronda">{T.poquerDados.finRonda(resumen + 1)}</h2>
      <p class="motivo" data-testid="ganador-ronda">
        {r.ganador === yo ? T.poquerDados.ganasRonda : T.poquerDados.ganaRonda(nombre(r.ganador))}
        {#if r.vueltas.length > 1}<span class="suave">({T.poquerDados.trasDesempate})</span>{/if}
      </p>
      {#each r.vueltas as vuelta, k (k)}
        <table class="vuelta" data-testid="vuelta-{k}">
          <caption>{k === 0 ? T.poquerDados.vuelta : T.poquerDados.vueltaDesempate(k)}</caption>
          <tbody>
            {#each vuelta.jugadas as jugada, a (a)}
              {#if jugada}
                <tr class:ganador={a === r.ganador && k === r.vueltas.length - 1}>
                  <th scope="row">{nombre(a)}</th>
                  <td>{@render dados(jugada, 'resumen-dados')}</td>
                  <td class="texto">{jugadaDe(jugada)}</td>
                </tr>
              {/if}
            {/each}
          </tbody>
        </table>
      {/each}
      <p class="total">
        {#each r.rondasTras as rondas, b (b)}<span><b>{nombre(b)}</b> {rondas}</span>{/each}
      </p>
      <button class="principal" onclick={siguienteRonda} data-testid="siguiente-ronda">{T.poquerDados.siguienteRonda}</button>
    </div>
  </div>
{/if}

<style>
  .poquer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(100%, 560px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .cabecera {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    font-size: 0.88rem;
  }

  .suave {
    color: var(--texto-suave);
  }

  .lista {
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
    gap: 8px;
    min-height: 40px;
    padding: 2px 6px;
    border-radius: 10px;
  }

  .fila.mejor {
    background: rgb(255 214 102 / 0.14);
  }

  .fila.fuera {
    opacity: 0.55;
  }

  .jugador {
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    width: 96px;
    padding: 1px 6px;
    border-radius: 10px;
    font-size: 0.8rem;
    line-height: 1.2;
    background: rgb(0 0 0 / 0.22);
  }

  .jugador.activo {
    background: var(--acento);
    color: #2b2005;
  }

  .jugador.activo .suave {
    color: #4a3b10;
  }

  .nombre {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-weight: 600;
  }

  .rondas {
    font-size: 0.72rem;
  }

  .jugada {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    min-width: 0;
    font-size: 0.8rem;
    line-height: 1.2;
  }

  .jugada .texto {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .lider {
    color: var(--acento);
  }

  :global(.fila-dados),
  :global(.resumen-dados) {
    display: flex;
    gap: 2px;
  }

  .mini-dado {
    display: block;
    width: 18px;
    height: 18px;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .aviso.desempate {
    background: rgb(255 214 102 / 0.2);
    font-weight: 600;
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
    margin: 0;
    min-height: 1.4em;
    font-weight: 600;
    text-align: center;
  }

  .dados {
    display: flex;
    justify-content: center;
    gap: clamp(6px, 2vw, 12px);
  }

  .dado {
    width: clamp(46px, calc(15 * var(--vw)), 68px);
    height: clamp(46px, calc(15 * var(--vw)), 68px);
    min-height: 0;
    padding: 0;
    border: 0;
    background: transparent;
    transition: transform var(--duracion);
  }

  .dado:disabled {
    opacity: 1;
    cursor: default;
  }

  .dado.guardado {
    transform: translateY(-6px);
  }

  .actual {
    margin: 0;
    font-weight: 600;
  }

  .botones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 12px;
  }

  .botones .principal {
    min-width: 180px;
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

  .vuelta {
    width: 100%;
    margin-top: 8px;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  .vuelta caption {
    font-weight: 600;
    color: var(--texto-suave);
  }

  .vuelta th {
    text-align: left;
    padding: 3px 6px 3px 0;
    white-space: nowrap;
  }

  .vuelta td.texto {
    text-align: left;
  }

  .ganador th,
  .ganador td.texto {
    color: var(--acento);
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
