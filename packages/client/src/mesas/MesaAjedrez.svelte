<script lang="ts">
  import {
    colorAsientoAjedrez,
    notacionAjedrez,
    REY,
    TORRE,
    VALOR_PIEZA,
    type AccionAjedrez,
    type AccionMoverAjedrez,
    type Asiento,
    type ConfigAjedrez,
    type EstadoAjedrez,
    type LetraPromocion,
    type VistaAjedrez,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import PiezaAjedrez from '../tablero/PiezaAjedrez.svelte';
  import Tablero from '../tablero/Tablero.svelte';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigAjedrez, EstadoAjedrez, AccionAjedrez, VistaAjedrez>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, 2, yo, sesion.red);
  const blanco = (asiento: Asiento) => colorAsientoAjedrez(vista, asiento) === 0;
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);
  const legales = $derived(miTurno ? sesion.legales : []);
  const movimientos = $derived(
    legales.filter((a): a is AccionMoverAjedrez => a.tipo === 'mover'),
  );
  const accion = (tipo: AccionAjedrez['tipo']) => legales.find((a) => a.tipo === tipo) ?? null;
  const ofrecer = $derived(accion('ofrecerTablas'));
  const rendirse = $derived(accion('rendirse'));
  const aceptar = $derived(accion('aceptarTablas'));
  const rechazar = $derived(accion('rechazarTablas'));

  // ── Elegir la pieza y su destino ───────────────────────────────────────────

  let elegida: number | null = $state(null);
  /** Promoción a la espera de elegir la pieza. */
  let promocion: { desde: number; hasta: number } | null = $state(null);
  /** En el 960, una casilla que vale para enrocar y para mover el rey: a la espera de elegir. */
  let dudaEnroque: { enroque: AccionMoverAjedrez; normal: AccionMoverAjedrez } | null = $state(null);
  let confirmarRendicion = $state(false);
  $effect(() => {
    if (!miTurno) {
      elegida = null;
      promocion = null;
      dudaEnroque = null;
      confirmarRendicion = false;
    }
  });
  const piezas = $derived([...new Set(movimientos.map((a) => a.desde))]);

  type Toque =
    | AccionMoverAjedrez
    | { tipo: 'elegir'; casilla: number }
    | { tipo: 'dudaEnroque'; enroque: AccionMoverAjedrez; normal: AccionMoverAjedrez };

  /** En el 960, el enroque (rey → su torre) es una jugada del rey a la casilla de una torre propia. */
  const esEnroque960 = (a: AccionMoverAjedrez) =>
    vista.inicio != null && Math.abs(vista.tablero[a.desde]!) === REY && vista.tablero[a.hasta] === Math.sign(vista.tablero[a.desde]!) * TORRE;
  /** La casilla en la que acaba el rey con un enroque del 960: la g o la c de su fila. */
  const finalEnroque = (a: AccionMoverAjedrez) => (a.desde & 56) + ((a.hasta & 7) > (a.desde & 7) ? 6 : 2);

  function accionDe(casilla: number): Toque | null {
    if (elegida !== null) {
      const destino = movimientos.find((a) => a.desde === elegida && a.hasta === casilla);
      // En el 960 el enroque se juega también tocando la casilla final del rey, si no está ya en ella.
      const enroque = movimientos.find((a) => a.desde === elegida && esEnroque960(a) && finalEnroque(a) === casilla && casilla !== a.desde);
      if (enroque) return destino ? { tipo: 'dudaEnroque', enroque, normal: destino } : enroque;
      if (destino) return destino;
    }
    return piezas.includes(casilla) ? { tipo: 'elegir', casilla } : null;
  }

  function jugar(a: Toque) {
    if (a.tipo === 'elegir') {
      elegida = elegida === a.casilla ? null : a.casilla;
      dudaEnroque = null;
      return;
    }
    if (a.tipo === 'dudaEnroque') {
      dudaEnroque = { enroque: a.enroque, normal: a.normal };
      return;
    }
    if (a.promocion !== undefined) {
      promocion = { desde: a.desde, hasta: a.hasta };
      return;
    }
    elegida = null;
    sesion.jugar(a);
  }

  function resolverEnroque(enrocar: boolean) {
    const d = dudaEnroque;
    dudaEnroque = null;
    elegida = null;
    if (d) sesion.jugar(enrocar ? d.enroque : d.normal);
  }

  function promocionar(letra: LetraPromocion) {
    const p = promocion;
    promocion = null;
    elegida = null;
    if (p) sesion.jugar({ tipo: 'mover', desde: p.desde, hasta: p.hasta, promocion: letra });
  }

  // ── Vista ──────────────────────────────────────────────────────────────────

  const fichas = $derived(
    vista.tablero.map((p) => (p === 0 ? null : p > 0 ? vista.blancas : 1 - vista.blancas)),
  );
  const ultima = $derived(vista.jugadas.at(-1) ?? null);
  const resaltadas = $derived(ultima ? [ultima.accion.desde, ultima.accion.hasta] : []);
  /** El rey en jaque: el del que mueve. */
  const alerta = $derived.by(() => {
    if (!vista.jaque) return null;
    const mueve = vista.tablas ?? vista.turno ?? (ultima ? 1 - ultima.asiento : null);
    if (mueve === null) return null;
    const rey = blanco(mueve) ? REY : -REY;
    const i = vista.tablero.indexOf(rey);
    return i >= 0 ? i : null;
  });

  const coordenada = (casilla: number) => `${String.fromCharCode(97 + (casilla % 8))}${Math.floor(casilla / 8) + 1}`;

  function nombreDe(casilla: number): string {
    const p = vista.tablero[casilla]!;
    const contenido = p === 0 ? T.ajedrez.vacia : T.ajedrez.pieza(Math.abs(p), p > 0);
    return T.ajedrez.casilla(coordenada(casilla), contenido);
  }

  const escribir = (notacion: string) => notacionAjedrez(notacion, T.ajedrez.letras);

  /** Las jugadas por pares numerados: «1. e4 e5». */
  const pares = $derived.by(() => {
    const lista: { numero: number; blancas: string; negras: string }[] = [];
    const notas = vista.jugadas.map((j) => escribir(j.notacion));
    for (let i = 0; i < notas.length; i += 2) {
      lista.push({ numero: i / 2 + 1, blancas: notas[i]!, negras: notas[i + 1] ?? '' });
    }
    return lista;
  });
  let listaJugadas: HTMLOListElement | undefined = $state();
  $effect(() => {
    void pares.length;
    listaJugadas?.scrollTo({ top: listaJugadas.scrollHeight });
  });

  /** Lo que ha capturado cada asiento y su ventaja de material en peones. */
  const material = (asiento: Asiento) =>
    vista.capturadas[asiento]!.reduce((s, t) => s + Math.round(VALOR_PIEZA[t]! / 100), 0);
  const ventaja = (asiento: Asiento) => material(asiento) - material(asiento === 0 ? 1 : 0);

  // ── Reloj ──────────────────────────────────────────────────────────────────

  let ahora = $state(0);
  $effect(() => {
    if (!sesion.reloj) return;
    const intervalo = setInterval(() => (ahora = Date.now()), 100);
    return () => clearInterval(intervalo);
  });
  function tiempo(asiento: Asiento): string | null {
    void ahora;
    const reloj = sesion.reloj;
    if (!reloj) return null;
    const ms = reloj.restante(asiento);
    if (ms < 10_000) return `${Math.floor(ms / 1000)},${Math.floor((ms % 1000) / 100)}`.replace(',', T.ajedrez.decimal);
    const s = Math.ceil(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  // ── Textos ─────────────────────────────────────────────────────────────────

  /** Las tablas ofrecidas por el jugador que el rival acaba de rechazar. */
  let rechazadas = $state(false);
  let tablasAntes: Asiento | null = null;
  let jugadasAntes = 0;
  $effect(() => {
    const t = vista.tablas;
    const n = vista.jugadas.length;
    if (tablasAntes === yo && t === null && sesion.fin === null) rechazadas = true;
    if (n !== jugadasAntes) rechazadas = false;
    tablasAntes = t;
    jugadasAntes = n;
  });

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return vista.tablas === yo ? T.ajedrez.esperaTablas : T.ajedrez.turnoDe(nombre(vista.turno));
    if (vista.tablas !== null) return T.ajedrez.ofreceTablas(nombre(rival));
    if (promocion) return T.ajedrez.promocion;
    if (dudaEnroque) return T.ajedrez.dudaEnroque;
    return elegida !== null ? T.ajedrez.destino : T.ajedrez.tuTurno;
  });

  const aviso = $derived.by(() => {
    if (rechazadas) return T.ajedrez.rechazaTablas(nombre(rival));
    if (ultima === null || ultima.asiento === yo) return vista.jaque && sesion.fin === null ? T.ajedrez.jaque : null;
    const jugada = T.ajedrez.juega(nombre(ultima.asiento), escribir(ultima.notacion));
    return vista.jaque && sesion.fin === null ? `${jugada} · ${T.ajedrez.jaque}` : jugada;
  });
</script>

{#snippet jugador(asiento: Asiento)}
  {@const t = tiempo(asiento)}
  <span class="jugador" class:activo={sesion.fin === null && vista.turno === asiento} data-testid="asiento-{asiento}">
    <span class="color" aria-hidden="true"><PiezaAjedrez tipo={REY} blanca={blanco(asiento)} /></span>
    <span class="nombre">{nombre(asiento)}</span>
    {#if t !== null}
      <span class="reloj" class:poco={sesion.reloj!.restante(asiento) < 30_000} data-testid="reloj-{asiento}">{t}</span>
    {/if}
  </span>
  <span class="capturadas" data-testid="capturadas-{asiento}">
    {#each vista.capturadas[asiento] ?? [] as tipo, i (i)}
      <span class="capturada"><PiezaAjedrez {tipo} blanca={!blanco(asiento)} /></span>
    {/each}
    {#if ventaja(asiento) > 0}<span class="ventaja">+{ventaja(asiento)}</span>{/if}
  </span>
{/snippet}

{#snippet pieza(casilla: number)}
  {@const p = vista.tablero[casilla]!}
  <PiezaAjedrez tipo={Math.abs(p)} blanca={p > 0} />
{/snippet}

<div class="ajedrez">
  {#if vista.inicio != null}
    <p class="variante" data-testid="ajedrez-960">{T.ajedrez.variante960(vista.inicio)}</p>
  {/if}
  <header class="marcador">{@render jugador(rival)}</header>

  <div class="mesa">
    <Tablero
      filas={8}
      columnas={8}
      {fichas}
      {accionDe}
      {jugar}
      {nombreDe}
      estilo="ajedrez"
      contenido={pieza}
      {resaltadas}
      {alerta}
      ganadoras={elegida !== null ? [elegida] : []}
      girado={!blanco(yo)}
      nombre={T.ajedrez.tablero}
      testid="tablero-ajedrez"
    />
  </div>

  {#if promocion}
    <div class="promocion" role="group" aria-label={T.ajedrez.promocion} data-testid="promocion">
      {#each ['D', 'T', 'A', 'C'] as const as letra (letra)}
        <button onclick={() => promocionar(letra)} data-testid="promocion-{letra}" aria-label={T.ajedrez.pieza({ D: 5, T: 4, A: 3, C: 2 }[letra], blanco(yo))}>
          <PiezaAjedrez tipo={{ D: 5, T: 4, A: 3, C: 2 }[letra]} blanca={blanco(yo)} />
        </button>
      {/each}
    </div>
  {:else if dudaEnroque}
    <div class="promocion duda" role="group" aria-label={T.ajedrez.dudaEnroque} data-testid="duda-enroque">
      <button onclick={() => resolverEnroque(true)} data-testid="duda-enrocar">{T.ajedrez.enrocar}</button>
      <button onclick={() => resolverEnroque(false)} data-testid="duda-mover-rey">{T.ajedrez.moverRey}</button>
    </div>
  {:else if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <ol class="jugadas" bind:this={listaJugadas} aria-label={T.ajedrez.jugadas} data-testid="jugadas">
    {#each pares as par (par.numero)}
      <li><span class="numero">{par.numero}.</span> {par.blancas} {par.negras}</li>
    {/each}
  </ol>

  <div class="botones">
    {#if aceptar && rechazar}
      <button class="principal" data-accion="aceptarTablas" data-jugada={JSON.stringify(aceptar)} data-testid="aceptar-tablas" onclick={() => sesion.jugar(aceptar)}>
        {T.ajedrez.aceptarTablas}
      </button>
      <button data-accion="rechazarTablas" data-jugada={JSON.stringify(rechazar)} data-testid="rechazar-tablas" onclick={() => sesion.jugar(rechazar)}>
        {T.ajedrez.rechazarTablas}
      </button>
    {:else if confirmarRendicion && rendirse}
      <span class="pregunta">{T.ajedrez.confirmarRendirse}</span>
      <button class="peligro" data-testid="confirmar-rendirse" onclick={() => sesion.jugar(rendirse)}>{T.ajedrez.si}</button>
      <button data-testid="cancelar-rendirse" onclick={() => (confirmarRendicion = false)}>{T.ajedrez.no}</button>
    {:else}
      {#if sesion.deshacer && sesion.red === null}
        <button data-testid="deshacer" disabled={!sesion.puedeDeshacer} onclick={() => sesion.deshacer?.()}>{T.ajedrez.deshacer}</button>
      {/if}
      <button data-accion="ofrecerTablas" data-jugada={ofrecer ? JSON.stringify(ofrecer) : undefined} data-testid="ofrecer-tablas" disabled={!ofrecer} onclick={() => ofrecer && sesion.jugar(ofrecer)}>
        {T.ajedrez.ofrecerTablas}
      </button>
      <button data-testid="rendirse" disabled={!rendirse} onclick={() => (confirmarRendicion = true)}>{T.ajedrez.rendirse}</button>
    {/if}
  </div>

  <footer class="propio">
    {@render jugador(yo)}
    <span class="turno" role="status" data-testid="turno">{turno}</span>
  </footer>
</div>

<style>
  .ajedrez {
    --lado: min(
      calc(94 * var(--vw) / 8.24),
      calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 250px) / 8.24),
      64px
    );
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(100%, 680px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 4px 8px 12px;
  }

  .marcador,
  .propio,
  .botones {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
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
    width: 24px;
    height: 24px;
  }

  .reloj {
    min-width: 52px;
    padding: 0 8px;
    border-radius: 10px;
    font-variant-numeric: tabular-nums;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
    color: var(--texto);
  }

  .reloj.poco {
    background: #b0352a;
  }

  .capturadas {
    display: inline-flex;
    align-items: center;
    min-height: 20px;
  }

  .capturada {
    display: block;
    width: 18px;
    height: 18px;
    margin-right: -5px;
  }

  .ventaja {
    margin-left: 9px;
    font-size: 0.85rem;
    color: var(--texto-suave);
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

  .promocion {
    display: flex;
    gap: 6px;
    padding: 6px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.35);
  }

  .promocion button {
    width: 52px;
    height: 52px;
    padding: 6px;
  }

  .duda button {
    width: auto;
    height: auto;
    padding: 8px 14px;
  }

  .variante {
    margin: 0;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--texto-suave);
  }

  .jugadas {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    width: min(100%, 520px);
    max-height: 3.6em;
    margin: 0;
    padding: 4px 10px;
    overflow-y: auto;
    list-style: none;
    border-radius: 10px;
    font-size: 0.85rem;
    background: rgb(0 0 0 / 0.2);
  }

  .jugadas:empty {
    display: none;
  }

  .numero {
    color: var(--texto-suave);
  }

  .pregunta {
    font-weight: 600;
  }

  .peligro {
    background: #b0352a;
    color: #fff;
  }

  @media (orientation: landscape) and (max-height: 520px) {
    .ajedrez {
      --lado: min(
        calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 16px) / 8.24),
        calc(58 * var(--vw) / 8.24)
      );
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto auto 1fr auto auto;
      grid-template-areas:
        'mesa marcador'
        'mesa aviso'
        'mesa jugadas'
        'mesa botones'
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
    .promocion {
      grid-area: aviso;
    }

    .jugadas {
      grid-area: jugadas;
      max-height: 100%;
    }

    .botones {
      grid-area: botones;
    }

    .propio {
      grid-area: propio;
      margin-top: 0;
    }
  }
</style>
