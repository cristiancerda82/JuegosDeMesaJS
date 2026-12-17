<script lang="ts">
  import {
    AS_DUDO,
    contarDudo,
    type AccionDudo,
    type ApuestaDudo,
    type Asiento,
    type ConfigDudo,
    type EstadoDudo,
    type VistaDudo,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Dado from '../tablero/Dado.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigDudo, EstadoDudo, AccionDudo, VistaDudo>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última jugada de la ronda antes de que salga el resumen. */
  const ESPERA_RESUMEN_MS = 900 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const textoApuesta = (a: ApuestaDudo) => T.dudo.apuesta(a.cantidad, a.cara);
  const total = $derived(vista.cuantos.reduce((s, c) => s + c, 0));
  const anterior = $derived(vista.apuestas.at(-1) ?? null);

  /** La ronda terminada cuyo resumen se ve, y si está a punto de salir. */
  let resumen: number | null = $state(null);
  let resumenPendiente = $state(false);
  // Mientras sale o se ve el resumen de la ronda, la siguiente aún no se juega.
  const miTurno = $derived(
    vista.turno === yo && sesion.fin === null && !sesion.bloqueada && !resumenPendiente && resumen === null,
  );

  // ── Selector de la apuesta ─────────────────────────────────────────────────

  type Apostar = Extract<AccionDudo, { tipo: 'apostar' }>;
  /** Las apuestas legales de este turno, de menor a mayor. */
  const apuestas = $derived(
    miTurno ? sesion.legales.filter((a): a is Apostar => a.tipo === 'apostar') : ([] as Apostar[]),
  );
  const legal = (cantidad: number, cara: number) =>
    apuestas.some((a) => a.cantidad === cantidad && a.cara === cara);
  /** La cantidad más baja con la que se puede apostar a la cara, o `null`. */
  const minimaDe = (cara: number) => apuestas.find((a) => a.cara === cara)?.cantidad ?? null;

  let cantidad = $state(1);
  let cara = $state(2);
  // Al empezar cada turno, el selector va a la apuesta legal más baja sin pasar a ases (a ases
  // la cantidad baja, pero no es lo que se espera al subir).
  $effect(() => {
    void vista.apuestas.length;
    void vista.resultadosRondas.length;
    const primera = apuestas.find((a) => a.cara !== AS_DUDO) ?? apuestas[0];
    if (primera) {
      cantidad = primera.cantidad;
      cara = primera.cara;
    }
  });

  function elegirCara(c: number) {
    const minima = minimaDe(c);
    if (minima === null) return;
    cara = c;
    if (!legal(cantidad, c)) cantidad = minima;
  }

  const puedeMenos = $derived(legal(cantidad - 1, cara));
  const puedeMas = $derived(legal(cantidad + 1, cara));

  const accionApostar = $derived.by((): AccionDudo | null =>
    legal(cantidad, cara) ? { tipo: 'apostar', cantidad, cara } : null,
  );
  const dudar = $derived(miTurno ? (sesion.legales.find((a) => a.tipo === 'dudar') ?? null) : null);
  const calzar = $derived(miTurno ? (sesion.legales.find((a) => a.tipo === 'calzar') ?? null) : null);
  const conCalzar = $derived(vista.config.calzar ?? false);

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.dudo.turnoDe(nombre(vista.turno));
    if (anterior === null) return T.dudo.tuTurnoAbres;
    return conCalzar ? T.dudo.tuTurnoCalzar : T.dudo.tuTurno;
  });

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    if (hecha.accion.tipo === 'apostar') return T.dudo.apuestaRival(quien, textoApuesta(hecha.accion));
    return hecha.accion.tipo === 'dudar' ? T.dudo.duda(quien) : T.dudo.calza(quien);
  });

  /** Los jugadores en el orden de la mesa, desde el propio. */
  const filas = $derived(Array.from({ length: n }, (_, k) => ((yo + k) % n) as Asiento));
  /** La última apuesta de cada uno en la ronda. */
  const ultimaDe = (a: Asiento) => vista.apuestas.findLast((x) => x.asiento === a) ?? null;

  // ── Resumen al terminar cada ronda ─────────────────────────────────────────

  /** Rondas terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let rondasVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const hechas = vista.resultadosRondas.length;
    if (rondasVistas !== null && hechas > rondasVistas && sesion.fin === null) {
      sesion.pausar();
      resumenPendiente = true;
      espera = setTimeout(() => {
        resumenPendiente = false;
        resumen = hechas - 1;
      }, ESPERA_RESUMEN_MS);
    }
    rondasVistas = hechas;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });

  function siguienteRonda() {
    resumen = null;
    sesion.reanudar();
  }

  /** ¿Cuenta este dado para la apuesta de la ronda? */
  const cuenta = (valor: number, caraApostada: number, comodin: boolean) =>
    contarDudo([valor], caraApostada, comodin) > 0;
</script>

<div class="dudo">
  <div class="cabecera" data-testid="marcador-dudo">
    <span data-testid="ronda">{T.dudo.ronda(vista.resultadosRondas.length + 1)}</span>
    <span data-testid="total">{T.dudo.enLaMesa(total)}</span>
    <span data-testid="abre">{vista.abre === yo ? T.dudo.abresTu : T.dudo.abre(nombre(vista.abre))}</span>
  </div>

  {#if vista.palafico !== null && sesion.fin === null}
    <p class="aviso palafico" role="status" data-testid="palafico">
      {vista.palafico === yo ? T.dudo.palaficoTuyo : T.dudo.palafico(nombre(vista.palafico))}
    </p>
  {/if}

  <section class="lista" aria-label={T.dudo.jugadores}>
    {#each filas as a (a)}
      {@const ultima = ultimaDe(a)}
      <div class="fila" class:fuera={vista.cuantos[a] === 0} data-testid="fila-{a}">
        <span class="jugador" class:activo={vista.turno === a && sesion.fin === null}>
          <span class="nombre">{nombre(a)}</span>
          <span class="cuantos suave" data-testid="cuantos-{a}">
            {vista.cuantos[a] === 0 ? T.dudo.fuera : T.dudo.dadosN(vista.cuantos[a]!)}
          </span>
        </span>
        <span class="cubilete" aria-hidden="true">
          {#each { length: vista.cuantos[a]! } as _, i (i)}<span class="oculto"></span>{/each}
        </span>
        <span class="ultima" data-testid="apuesta-{a}">{ultima ? textoApuesta(ultima) : ''}</span>
      </div>
    {/each}
  </section>

  <section class="apuesta" aria-label={T.dudo.apuestaActual} data-testid="apuesta-actual">
    {#if anterior}
      <span class="grande">{T.dudo.apuestaDe(textoApuesta(anterior), nombre(anterior.asiento))}</span>
      <span class="mini-dado" aria-hidden="true"><Dado valor={anterior.cara} /></span>
    {:else}
      <span class="suave">{T.dudo.sinApuesta}</span>
    {/if}
  </section>
  {#if vista.apuestas.length > 1}
    <p class="historial suave" data-testid="historial">
      {T.dudo.apuestasRonda}: {vista.apuestas.map(textoApuesta).join(' · ')}
    </p>
  {/if}

  {#if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <footer class="propio">
    <p class="turno" role="status" data-testid="turno">{turno}</p>
    <div class="dados" aria-label={T.dudo.tusDados} data-testid="mis-dados">
      {#each vista.misDados ?? [] as valor, i (i)}
        <span class="dado" role="img" aria-label={T.dudo.dado(T.dudo.numero[valor - 1] ?? '')} data-testid="dado-{i}">
          <Dado {valor} guardado={anterior !== null && cuenta(valor, anterior.cara, vista.palafico === null)} />
        </span>
      {/each}
    </div>
    {#if miTurno && apuestas.length > 0}
      <div class="selector" role="group" aria-label={T.dudo.selector} data-testid="selector">
        <div class="cantidad">
          <button disabled={!puedeMenos} aria-label={T.dudo.menos} data-testid="menos" onclick={() => (cantidad -= 1)}>−</button>
          <span class="valor" aria-label={T.dudo.cantidad} data-testid="cantidad">{cantidad}</span>
          <button disabled={!puedeMas} aria-label={T.dudo.mas} data-testid="mas" onclick={() => (cantidad += 1)}>+</button>
        </div>
        <div class="caras">
          {#each [1, 2, 3, 4, 5, 6] as c (c)}
            <button
              class="cara"
              class:elegida={cara === c}
              disabled={minimaDe(c) === null}
              aria-pressed={cara === c}
              aria-label={T.dudo.aNumero(T.dudo.numeros[c - 1]!)}
              data-testid="cara-{c}"
              onclick={() => elegirCara(c)}
            >
              <Dado valor={c} />
            </button>
          {/each}
        </div>
      </div>
    {/if}
    <div class="botones">
      {#if miTurno}
        <button
          class="principal"
          disabled={accionApostar === null}
          data-testid="apostar"
          data-accion="apostar"
          data-jugada={accionApostar ? JSON.stringify(accionApostar) : undefined}
          onclick={() => accionApostar && sesion.jugar(accionApostar)}
        >
          {T.dudo.apostar(T.dudo.apuesta(cantidad, cara))}
        </button>
      {/if}
      {#if dudar}
        <button class="dudar" data-testid="dudar" data-accion="dudar" data-jugada={JSON.stringify(dudar)} onclick={() => sesion.jugar(dudar)}>
          {T.dudo.dudar}
        </button>
      {/if}
      {#if calzar}
        <button data-testid="calzar" data-accion="calzar" data-jugada={JSON.stringify(calzar)} onclick={() => sesion.jugar(calzar)}>
          {T.dudo.calzar}
        </button>
      {/if}
    </div>
  </footer>
</div>

{#if resumen !== null && vista.resultadosRondas[resumen]}
  {@const r = vista.resultadosRondas[resumen]!}
  {@const comodin = !r.palafico && r.apuesta.cara !== AS_DUDO}
  {@const apostada = textoApuesta(r.apuesta)}
  {@const de = nombre(r.apuesta.asiento)}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-ronda" data-testid="panel-ronda">
      <h2 id="fin-ronda">{T.dudo.finRonda(resumen + 1)}</h2>
      <p data-testid="quien">
        {#if r.accion === 'dudar'}
          {r.quien === yo ? T.dudo.dudasDe(apostada, de) : T.dudo.dudaDe(nombre(r.quien), apostada, de)}
        {:else}
          {r.quien === yo ? T.dudo.calzasA(apostada, de) : T.dudo.calzaA(nombre(r.quien), apostada, de)}
        {/if}
      </p>
      <table class="mesa-resumen">
        <tbody>
          {#each r.dados as dados, a (a)}
            {#if dados.length > 0}
              <tr data-testid="resumen-{a}">
                <th scope="row">{nombre(a)}</th>
                <td>
                  <span class="resumen-dados">
                    {#each dados as valor, i (i)}
                      <span class="mini-dado" class:cuenta={cuenta(valor, r.apuesta.cara, !r.palafico)}>
                        <Dado {valor} guardado={cuenta(valor, r.apuesta.cara, !r.palafico)} />
                      </span>
                    {/each}
                  </span>
                </td>
              </tr>
            {/if}
          {/each}
        </tbody>
      </table>
      <p class="motivo" data-testid="hay">
        {r.hay === 0 ? T.dudo.noHay : T.dudo.hay(T.dudo.apuesta(r.hay, r.apuesta.cara))}
        <span class="suave">({comodin ? T.dudo.conAses : T.dudo.sinAses})</span>
      </p>
      <p class="motivo" data-testid="resultado-ronda">
        {#if r.gana !== null}
          {r.gana === yo ? T.dudo.aciertasCalzar : T.dudo.aciertaCalzar(nombre(r.gana))}
        {:else if r.pierde !== null}
          {r.pierde === yo ? T.dudo.pierdesDado : T.dudo.pierdeDado(nombre(r.pierde))}
        {/if}
      </p>
      {#if r.eliminado !== null}
        <p class="motivo" data-testid="eliminado">
          {r.eliminado === yo ? T.dudo.quedasFuera : T.dudo.quedaFuera(nombre(r.eliminado))}
        </p>
      {/if}
      <p class="total">
        {#each r.cuantosTras as c, b (b)}<span><b>{nombre(b)}</b> {c === 0 ? T.dudo.fuera : c}</span>{/each}
      </p>
      <button class="principal" onclick={siguienteRonda} data-testid="siguiente-ronda">{T.dudo.siguienteRonda}</button>
    </div>
  </div>
{/if}

<style>
  .dudo {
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
    min-height: 36px;
    padding: 2px 6px;
    border-radius: 10px;
  }

  .fila.fuera {
    opacity: 0.45;
    text-decoration: line-through;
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

  .cuantos {
    font-size: 0.72rem;
  }

  .cubilete {
    display: flex;
    gap: 2px;
    flex: 0 0 auto;
  }

  .oculto {
    width: 14px;
    height: 14px;
    border-radius: 4px;
    background: rgb(255 255 255 / 0.25);
    border: 1px solid rgb(255 255 255 / 0.35);
  }

  .ultima {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 0.85rem;
    text-align: right;
  }

  .apuesta {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
  }

  .grande {
    font-size: 1.1rem;
    font-weight: 600;
  }

  .mini-dado {
    display: inline-block;
    width: 22px;
    height: 22px;
  }

  .historial {
    margin: 0;
    font-size: 0.8rem;
    text-align: center;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .aviso.palafico {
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
    display: block;
    width: clamp(40px, calc(13 * var(--vw)), 60px);
    height: clamp(40px, calc(13 * var(--vw)), 60px);
  }

  .selector {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 14px;
  }

  .cantidad {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .cantidad button {
    min-width: 40px;
    padding: 4px 0;
    font-size: 1.2rem;
  }

  .valor {
    min-width: 2ch;
    font-size: 1.3rem;
    font-weight: 700;
    text-align: center;
  }

  .caras {
    display: flex;
    gap: 4px;
  }

  .cara {
    width: 38px;
    height: 38px;
    min-height: 0;
    padding: 2px;
    border-radius: 8px;
    border: 2px solid transparent;
    background: transparent;
  }

  .cara.elegida {
    border-color: var(--acento);
  }

  .cara:disabled {
    opacity: 0.3;
  }

  .botones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 12px;
  }

  .botones .principal {
    min-width: 170px;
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

  .mesa-resumen {
    width: 100%;
    margin-top: 8px;
    border-collapse: collapse;
    font-size: 0.85rem;
  }

  .mesa-resumen th {
    text-align: left;
    padding: 3px 6px 3px 0;
    white-space: nowrap;
  }

  .resumen-dados {
    display: flex;
    gap: 3px;
  }

  .mini-dado.cuenta {
    transform: translateY(-3px);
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
