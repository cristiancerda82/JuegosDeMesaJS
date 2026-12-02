<script lang="ts">
  import type { Asiento, Fin } from '@juegos/engine';
  import { nombreAsiento } from '../mesas/bazas/asientos';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';

  /**
   * Terminar la partida antes (spec terminar-partida-antes): el botón de la cabecera, la
   * confirmación (en local) o la propuesta (en red), y en red la votación de los demás.
   */
  interface Props {
    sesion: SesionMesa<unknown, unknown, unknown, unknown>;
  }

  let { sesion }: Props = $props();

  const yo = $derived(sesion.asiento);
  const nombre = (asiento: Asiento, jugadores: number) =>
    nombreAsiento(asiento, jugadores, yo, sesion.red);

  /** «Si terminas ahora, gana: …» con los ganadores del marcador, o empate. */
  function quienGana(fin: Fin): string {
    if (fin.empate || fin.ganadores.length === 0) return T.partida.terminarEmpate;
    const n = fin.puntos?.length ?? fin.ganadores.length;
    const nombres = fin.ganadores.includes(yo)
      ? [T.brisca.tu]
      : fin.ganadores.map((a) => nombre(a, n));
    return T.partida.terminarGana(nombres.join(', '));
  }

  // ── Confirmar o proponer ───────────────────────────────────────────────────

  let preguntando = $state(false);
  const enRed = $derived(sesion.red !== null);

  function abrir() {
    preguntando = true;
    sesion.pausar();
  }

  function cerrar() {
    preguntando = false;
    sesion.reanudar();
  }

  function confirmar() {
    cerrar();
    sesion.terminar();
  }

  // ── Votación en red ────────────────────────────────────────────────────────

  const votacion = $derived(sesion.votacion);
  /** Segundos que quedan, contados aquí desde el último aviso del servidor. */
  let quedan = $state(0);
  $effect(() => {
    if (votacion === null) return;
    const hasta = Date.now() + votacion.quedanMs;
    const contar = () => (quedan = Math.max(0, Math.ceil((hasta - Date.now()) / 1000)));
    contar();
    const reloj = setInterval(contar, 1000);
    return () => clearInterval(reloj);
  });
  const yaVoto = $derived(votacion !== null && votacion.aceptan.includes(yo));

  /** El aviso de una votación rechazada o caducada se queda unos segundos. */
  let rechazo = $state(false);
  $effect(() => {
    if (sesion.rechazada === null) return;
    rechazo = true;
    const t = setTimeout(() => (rechazo = false), 4000);
    return () => clearTimeout(t);
  });
</script>

{#if sesion.puedeTerminar && votacion === null}
  <button
    class="terminar"
    onclick={abrir}
    aria-label={T.partida.terminar}
    title={T.partida.terminar}
    data-testid="terminar-partida">🏁</button
  >
{/if}

{#if preguntando}
  <div class="velo">
    <div
      class="dialogo"
      role="dialog"
      aria-modal="true"
      aria-labelledby="terminar-titulo"
      data-testid="dialogo-terminar"
    >
      <h2 id="terminar-titulo">{enRed ? T.partida.proponerTitulo : T.partida.terminarTitulo}</h2>
      <p>{enRed ? T.partida.proponerExplica : T.partida.terminarExplica}</p>
      {#if sesion.marcadorAnticipado}
        <p class="marcador" data-testid="marcador-terminar">
          {quienGana(sesion.marcadorAnticipado)}
        </p>
      {/if}
      <div class="botones">
        <button class="principal" onclick={confirmar} data-testid="confirmar-terminar">
          {enRed ? T.partida.proponer : T.partida.terminarConfirmar}
        </button>
        <button onclick={cerrar} data-testid="cancelar-terminar">{T.partida.terminarSeguir}</button>
      </div>
    </div>
  </div>
{/if}

{#if votacion}
  <div class="votacion" role="status" data-testid="votacion">
    <p>
      <b>{T.partida.votacionPropone(nombre(votacion.propone, votacion.marcador.puntos?.length ?? 2))}</b>
      · {T.partida.votacionQuedan(quedan)}
    </p>
    <p class="marcador">{quienGana(votacion.marcador)}</p>
    {#if yaVoto}
      <p>{T.partida.votacionEsperando}</p>
    {:else}
      <div class="botones">
        <button class="principal" onclick={() => sesion.votarFin(true)} data-testid="votar-si">
          {T.partida.votacionAceptar}
        </button>
        <button onclick={() => sesion.votarFin(false)} data-testid="votar-no">
          {T.partida.votacionRechazar}
        </button>
      </div>
    {/if}
  </div>
{:else if rechazo}
  <div class="votacion" role="status" data-testid="votacion-rechazada">
    {T.partida.votacionRechazada}
  </div>
{/if}

<style>
  .terminar {
    flex: none;
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 50%;
    font-size: 1.2rem;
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
    width: min(100%, 420px);
    padding: 18px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .dialogo h2 {
    font-size: 1.2rem;
    margin-bottom: 10px;
  }

  .marcador {
    font-weight: 700;
    color: var(--acento);
  }

  .botones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 12px;
  }

  .votacion {
    position: fixed;
    left: 50%;
    bottom: calc(16px + var(--zona-abajo));
    transform: translateX(-50%);
    width: min(calc(100% - 32px), 420px);
    padding: 12px 16px;
    border-radius: 14px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.25);
    box-shadow: var(--sombra-alta);
    z-index: 1400;
  }

  .votacion p {
    margin: 4px 0;
  }
</style>
