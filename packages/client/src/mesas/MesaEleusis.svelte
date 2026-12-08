<script lang="ts">
  import {
    reglasDelCatalogo,
    rondasEleusis,
    type AccionEleusis,
    type Asiento,
    type ConfigEleusis,
    type EstadoEleusis,
    type IdCarta,
    type IdReglaEleusis,
    type VistaEleusis,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigEleusis, EstadoEleusis, AccionEleusis, VistaEleusis>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const rivales = $derived(Array.from({ length: n }, (_, a) => (yo + 1 + a) % n).filter((a) => a !== yo));
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const nombreDe = (c: IdCarta) => nombreCarta(c).toLowerCase();
  const regla = (r: IdReglaEleusis) => T.eleusis.reglas[r];

  const miTurno = $derived(vista.turno === yo && sesion.fin === null);
  const catalogo = $derived(reglasDelCatalogo(vista.config.reglas));
  const sinJugada = $derived(miTurno ? legales.find((a) => a.tipo === 'sinJugada') : undefined);
  const puedeAdivinar = $derived(miTurno && legales.some((a) => a.tipo === 'adivinar'));

  let eligiendo = $state(false);
  $effect(() => {
    void vista.turno;
    eligiendo = false;
  });

  function jugarCarta(c: IdCarta) {
    const a = legales.find((x) => x.tipo === 'jugar' && x.carta === c);
    if (miTurno && a) sesion.jugar(a);
  }

  function adivinar(r: IdReglaEleusis) {
    const a = legales.find((x) => x.tipo === 'adivinar' && x.regla === r);
    eligiendo = false;
    if (a) sesion.jugar(a);
  }

  // ── La mano ordenada ───────────────────────────────────────────────────────

  const PALOS = ['picas', 'corazones', 'treboles', 'diamantes'];
  const valor = (c: IdCarta) => Number(c.slice(c.lastIndexOf('-') + 1));
  const paloDe = (c: IdCarta) => PALOS.indexOf(c.slice(0, c.lastIndexOf('-')));
  const mano = $derived(
    [...(vista.miMano ?? [])].sort((a, b) => paloDe(a) - paloDe(b) || valor(a) - valor(b)),
  );

  // ── La fila, desplazada hasta la última carta ──────────────────────────────

  let filaEl: HTMLElement | undefined = $state();
  $effect(() => {
    void vista.fila.length;
    void vista.fila.at(-1)?.rechazadas.length;
    if (filaEl) filaEl.scrollLeft = filaEl.scrollWidth;
  });

  // ── Textos de estado ───────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    return vista.turno === yo ? T.eleusis.faseJugar : T.brisca.turnoDe(nombre(vista.turno));
  });

  const aviso = $derived.by(() => {
    const u = vista.ultimaAccion;
    if (u === null) return null;
    const quien = nombre(u.asiento);
    switch (u.tipo) {
      case 'jugar':
        return u.asiento === yo
          ? T.eleusis.jugaste(nombreCarta(u.carta!), u.correcta === true)
          : T.eleusis.juega(quien, nombreDe(u.carta!), u.correcta === true);
      case 'sinJugada':
        return u.correcta
          ? T.eleusis.sinJugadaRazon(quien)
          : T.eleusis.sinJugadaError(quien, nombreDe(u.carta!));
      case 'adivinar':
        return T.eleusis.adivina(quien, regla(u.regla!), u.acierto === true);
    }
  });

  // ── Resumen al terminar cada ronda ─────────────────────────────────────────

  let resumen: number | null = $state(null);
  let rondasVistas: number | null = null;
  $effect(() => {
    const total = vista.resultadosRondas.length;
    if (rondasVistas !== null && total > rondasVistas && sesion.fin === null) {
      resumen = total - 1;
      sesion.pausar();
    }
    rondasVistas = total;
  });

  function siguienteRonda() {
    resumen = null;
    sesion.reanudar();
  }

  const resultado = $derived(resumen !== null ? (vista.resultadosRondas[resumen] ?? null) : null);
  const comoTermino = $derived.by(() => {
    if (!resultado) return '';
    if (resultado.como === 'mazo' || resultado.termino === null) return T.eleusis.terminaMazo;
    return resultado.como === 'adivino'
      ? T.eleusis.terminaAdivino(nombre(resultado.termino))
      : T.eleusis.terminaSinCartas(nombre(resultado.termino));
  });
</script>

<div class="eleusis">
  <div class="info">
    <span data-testid="puntos-propios">{T.brisca.tu}: {T.remigio.puntos(vista.puntos[yo] ?? 0)}</span>
    <span data-testid="ronda">{T.eleusis.ronda(vista.resultadosRondas.length + 1, rondasEleusis(vista.config))}</span>
    <span data-testid="mazo">{T.eleusis.mazo(vista.mazo)}</span>
  </div>

  <section class="rivales">
    {#each rivales as a (a)}
      <div class="rival" class:activo={vista.turno === a && sesion.fin === null} data-testid="rival-{a}">
        <span class="nombre">{nombre(a)}</span>
        <span class="detalle">{T.eleusis.cartas(vista.cartasEnMano[a] ?? 0)} · {T.remigio.puntos(vista.puntos[a] ?? 0)}</span>
      </div>
    {/each}
  </section>

  <section class="zona-fila" aria-label={T.eleusis.fila}>
    <div class="fila" bind:this={filaEl} data-testid="fila">
      {#each vista.fila as p, i (i)}
        <div class="posicion" class:ultima={i === vista.fila.length - 1} data-testid="posicion-{i}">
          <div class="carta-fila" data-carta={p.carta}><Carta id={p.carta} /></div>
          {#if p.rechazadas.length > 0}
            <div class="rechazadas" aria-label={T.eleusis.rechazadas(p.rechazadas.length)}>
              {#each p.rechazadas as r, j (j)}
                <div class="rechazada" data-testid="rechazada-{i}-{j}" data-carta={r}><Carta id={r} /></div>
              {/each}
            </div>
          {/if}
        </div>
      {/each}
    </div>
  </section>

  {#if vista.descartadas.length > 0}
    <p class="descartadas" data-testid="descartadas">
      {T.eleusis.descartadas}:
      {#each vista.descartadas as r, i (r)}<s>{regla(r)}</s>{i < vista.descartadas.length - 1 ? ' · ' : ''}{/each}
    </p>
  {/if}

  {#if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <div class="propio" class:activo={miTurno}>
    <div class="estado">
      <span class="nombre">{T.brisca.tu}</span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
    </div>
    {#if miTurno}
      <div class="botones">
        {#if sinJugada}
          <button data-accion="sinJugada" data-testid="sin-jugada" onclick={() => sinJugada && sesion.jugar(sinJugada)}>
            {T.eleusis.sinJugada}
          </button>
        {/if}
        {#if puedeAdivinar}
          <button class="principal" data-accion="adivinar" data-testid="adivinar" onclick={() => (eligiendo = true)}>
            {T.eleusis.adivinar}
          </button>
        {/if}
      </div>
    {/if}
    <div class="mano" data-testid="mano" style:--en-mano={Math.max(1, mano.length)}>
      {#each mano as c, i (`${c}-${i}`)}
        <button
          class="carta-mano"
          class:jugable={miTurno}
          data-testid="mano-{c}"
          data-carta={c}
          data-accion="jugar"
          data-jugada={JSON.stringify({ tipo: 'jugar', carta: c })}
          aria-label={nombreCarta(c)}
          disabled={!miTurno}
          onclick={() => jugarCarta(c)}
        >
          <Carta id={c} />
        </button>
      {/each}
    </div>
  </div>
</div>

{#if eligiendo}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="elige-regla" data-testid="lista-reglas">
      <h2 id="elige-regla">{T.eleusis.eligeRegla}</h2>
      {#each catalogo as r (r)}
        {@const descartada = vista.descartadas.includes(r)}
        <button class="regla" class:descartada disabled={descartada} data-testid="regla-{r}" onclick={() => adivinar(r)}>
          {#if descartada}<s>{regla(r)}</s>{:else}{regla(r)}{/if}
        </button>
      {/each}
      <button data-testid="cancelar" onclick={() => (eligiendo = false)}>{T.eleusis.cancelar}</button>
    </div>
  </div>
{/if}

{#if resultado}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-ronda" data-testid="panel-mano">
      <h2 id="fin-ronda">{T.eleusis.finRonda((resumen ?? 0) + 1)}</h2>
      <p class="desvelada" data-testid="regla-desvelada">{T.eleusis.laRegla(regla(resultado.regla))}</p>
      <p>{comoTermino}</p>
      {#each [yo, ...rivales] as a (a)}
        <p data-testid="resumen-{a}">
          <strong>{a === yo ? T.brisca.tu : nombre(a)}</strong>: {T.eleusis.cartas(resultado.cartasEnMano[a] ?? 0)} ·
          {T.eleusis.apunta(resultado.puntosRonda[a] ?? 0)}
        </p>
      {/each}
      <button class="principal" onclick={siguienteRonda} data-testid="siguiente-mano">{T.eleusis.siguienteRonda}</button>
    </div>
  </div>
{/if}

<style>
  .eleusis {
    --ancho-carta: min(calc(15 * var(--vw)), calc(9 * var(--vh)), 70px);
    --alto-carta: calc(var(--ancho-carta) * 1.4);
    --ancho-fila: min(calc(13 * var(--vw)), calc(8 * var(--vh)), 60px);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(100%, 900px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
    user-select: none;
    -webkit-user-select: none;
  }

  .info {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px 14px;
    color: var(--texto-suave);
    font-size: 0.88rem;
  }

  .info [data-testid='ronda'] {
    color: var(--acento);
    font-weight: 600;
  }

  .rivales {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 10px;
  }

  .rival {
    display: flex;
    flex-direction: column;
    gap: 2px;
    align-items: center;
    padding: 4px 10px;
    border-radius: 14px;
    font-size: 0.8rem;
    background: rgb(0 0 0 / 0.15);
  }

  .rival.activo {
    outline: 2px solid var(--acento);
  }

  .detalle {
    color: var(--texto-suave);
  }

  .zona-fila {
    width: 100%;
  }

  .fila {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    width: 100%;
    min-height: calc(var(--ancho-fila) * 1.4 + 8px);
    padding: 4px 8px 8px;
    overflow-x: auto;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.15);
    scroll-behavior: smooth;
  }

  .posicion {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
  }

  .carta-fila {
    width: var(--ancho-fila);
    height: calc(var(--ancho-fila) * 1.4);
  }

  .posicion.ultima .carta-fila {
    outline: 3px solid var(--acento);
    outline-offset: 2px;
    border-radius: 7%;
  }

  .carta-fila :global(.carta),
  .rechazada :global(.carta) {
    width: 100%;
    height: 100%;
  }

  .rechazadas {
    display: flex;
    flex-direction: column;
    margin-top: 4px;
  }

  .rechazada {
    width: calc(var(--ancho-fila) * 0.8);
    height: calc(var(--ancho-fila) * 1.12);
    margin-top: calc(var(--ancho-fila) * -0.8);
    opacity: 0.8;
    filter: saturate(0.5);
  }

  .rechazada:first-child {
    margin-top: 0;
  }

  .descartadas,
  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
  }

  .descartadas {
    color: var(--texto-suave);
    background: none;
  }

  .propio {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: 100%;
    margin-top: auto;
  }

  .estado,
  .botones {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
  }

  .estado {
    min-height: 36px;
  }

  .nombre {
    padding: 2px 10px;
    border-radius: 12px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.2);
  }

  .activo > .estado .nombre,
  .rival.activo .nombre {
    background: var(--acento);
    color: #2b2005;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .mano {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 6px;
    width: 100%;
    padding: 10px calc(var(--ancho-carta) * 0.55) 0 0;
  }

  .carta-mano {
    position: relative;
    width: clamp(
      calc(var(--ancho-carta) * 0.45),
      calc(100% / var(--en-mano)),
      calc(var(--ancho-carta) + 6px)
    );
    height: var(--alto-carta);
    padding: 0;
    border: 0;
    background: none;
    transition: translate 120ms;
  }

  .carta-mano:disabled {
    opacity: 1;
    cursor: default;
  }

  .carta-mano.jugable {
    cursor: pointer;
  }

  .carta-mano.jugable:hover {
    z-index: 1;
    translate: 0 -8px;
  }

  .carta-mano :global(.carta) {
    position: absolute;
    left: 0;
    top: 0;
    width: var(--ancho-carta);
    height: var(--alto-carta);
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
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: min(100%, 460px);
    max-height: calc(var(--alto-pantalla) - 32px);
    overflow-y: auto;
    padding: 18px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .dialogo h2 {
    font-size: 1.2rem;
    margin: 0;
  }

  .dialogo p {
    margin: 0;
  }

  .regla {
    text-align: left;
  }

  .regla.descartada {
    opacity: 0.55;
  }

  .desvelada {
    font-weight: 700;
    color: var(--acento);
  }
</style>
