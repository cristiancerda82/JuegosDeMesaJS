<script lang="ts">
  import {
    rondasTamalou,
    valorTamalou,
    type AccionTamalou,
    type Asiento,
    type ConfigTamalou,
    type EstadoTamalou,
    type IdCarta,
    type PuestoVistoTamalou,
    type VistaTamalou,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigTamalou, EstadoTamalou, AccionTamalou, VistaTamalou>;
  }

  let { sesion }: Props = $props();

  /** Lo que se mira o se espía se enseña este tiempo y vuelve a taparse. */
  const VISTA_MS = 2500;
  /** Al empezar la ronda, las cartas del centro se enseñan este tiempo. */
  const INICIO_MS = 3500;

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const rivales = $derived(Array.from({ length: n }, (_, a) => (yo + 1 + a) % n).filter((a) => a !== yo));
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const nombreDe = (c: IdCarta) => nombreCarta(c).toLowerCase();

  const miTurno = $derived(vista.turno === yo && sesion.fin === null);
  const de = (tipo: AccionTamalou['tipo']) => legales.find((a) => a.tipo === tipo);
  const igual = (a: AccionTamalou, b: AccionTamalou) => JSON.stringify(a) === JSON.stringify(b);
  const legal = (a: AccionTamalou) => legales.find((l) => igual(l, a));

  // ── Lo que se enseña un momento ────────────────────────────────────────────

  let revelados: ReadonlySet<string> = $state(new Set());
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  const clave = (jugador: Asiento, puesto: number) => `${jugador}-${puesto}`;

  function revelar(claves: readonly string[], ms: number) {
    clearTimeout(temporizador);
    revelados = new Set(claves);
    temporizador = setTimeout(() => (revelados = new Set()), ms);
  }

  $effect(() => () => clearTimeout(temporizador));

  /** Mis cartas boca abajo que conozco. */
  const misConocidas = () =>
    (vista.filas[yo] ?? []).flatMap((p, i) => (p.estado === 'oculta' && p.carta ? [clave(yo, i)] : []));

  // Al empezar cada ronda (y al abrir la mesa), las cartas del centro se ven un momento.
  let rondaVista: number | null = null;
  $effect(() => {
    const ronda = vista.resultadosRondas.length;
    if (resumen === null && ronda !== rondaVista && sesion.fin === null) {
      rondaVista = ronda;
      revelar(misConocidas(), INICIO_MS);
    }
  });

  // ── Elegir y jugar ─────────────────────────────────────────────────────────

  /** Coger del pozo (falta el puesto) o cambiar con un rival (falta su carta). */
  let modo: { tipo: 'pozo' } | { tipo: 'intercambio'; puesto: number } | null = $state(null);

  $effect(() => {
    void vista.turno;
    void vista.fase;
    modo = null;
  });

  function jugar(a: AccionTamalou) {
    modo = null;
    if (!sesion.jugar(a)) return;
    if (a.tipo === 'mirar' || a.tipo === 'cambiar') revelar([clave(yo, a.puesto)], VISTA_MS);
    if (a.tipo === 'espiar') revelar([clave(a.jugador, a.puesto)], VISTA_MS);
  }

  /** Lo que hace tocar el puesto `puesto` de la fila de `jugador`, si hace algo. */
  function alTocar(jugador: Asiento, puesto: number): (() => void) | null {
    if (!miTurno) return null;
    const mio = jugador === yo;
    const hacer = (a: AccionTamalou) => {
      const l = legal(a);
      return l ? () => jugar(l) : null;
    };
    switch (vista.fase) {
      case 'turno':
        return modo?.tipo === 'pozo' && mio ? hacer({ tipo: 'cogerPozo', puesto }) : null;
      case 'robada':
        return mio ? hacer({ tipo: 'cambiar', puesto }) : null;
      case 'igualar':
        return mio ? hacer({ tipo: 'igualar', puesto }) : null;
      case 'poder':
        if (vista.poder === 'mirar') return mio ? hacer({ tipo: 'mirar', puesto }) : null;
        if (vista.poder === 'espiar') return mio ? null : hacer({ tipo: 'espiar', jugador, puesto });
        if (mio) {
          const puede = legales.some((a) => a.tipo === 'intercambiar' && a.puesto === puesto);
          return puede ? () => (modo = { tipo: 'intercambio', puesto }) : null;
        }
        return modo?.tipo === 'intercambio'
          ? hacer({ tipo: 'intercambiar', puesto: modo.puesto, jugador, suyo: puesto })
          : null;
    }
  }

  const robarMazo = $derived(miTurno && vista.fase === 'turno' ? de('robarMazo') : undefined);
  const puedeCogerPozo = $derived(miTurno && vista.fase === 'turno' && de('cogerPozo') !== undefined);
  const cantar = $derived(miTurno ? de('cantar') : undefined);
  const descartar = $derived(miTurno ? de('descartar') : undefined);
  const sinPoder = $derived(miTurno ? de('sinPoder') : undefined);
  const pasar = $derived(miTurno ? de('pasar') : undefined);

  // ── Cómo se ve cada carta ──────────────────────────────────────────────────

  /** La carta que se le enseña al jugador en ese puesto, o `null` si la ve por detrás. */
  function cara(jugador: Asiento, puesto: number, p: PuestoVistoTamalou): IdCarta | null {
    if (p.estado === 'vacio') return null;
    if (p.estado === 'arriba') return p.carta;
    if (p.carta && (vista.config.recordar || revelados.has(clave(jugador, puesto)))) return p.carta;
    return null;
  }

  /** Los puestos que tocó la última acción de un rival. */
  const senalados = $derived.by(() => {
    const u = vista.ultimaAccion;
    const s = new Set<string>();
    if (u === null || u.asiento === yo) return s;
    if (u.puesto !== null) s.add(clave(u.asiento, u.puesto));
    if (u.jugador !== null && u.suyo !== null) s.add(clave(u.jugador, u.suyo));
    return s;
  });

  // ── Textos de estado ───────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    if (vista.turno !== yo) {
      return vista.fase === 'igualar'
        ? T.tamalou.decideIgualar(nombre(vista.turno))
        : T.brisca.turnoDe(nombre(vista.turno));
    }
    switch (vista.fase) {
      case 'turno':
        return modo?.tipo === 'pozo' ? T.tamalou.eligePozo : T.tamalou.faseTurno;
      case 'robada':
        return T.tamalou.faseRobada;
      case 'igualar':
        return T.tamalou.faseIgualar(vista.pozoArriba ? nombreDe(vista.pozoArriba) : '');
      case 'poder':
        if (vista.poder === 'mirar') return T.tamalou.poderMirar;
        if (vista.poder === 'espiar') return T.tamalou.poderEspiar;
        return T.tamalou.poderCambiar;
    }
  });

  const avisoRival = $derived.by(() => {
    const u = vista.ultimaAccion;
    if (u === null || u.asiento === yo) return null;
    const quien = nombre(u.asiento);
    const carta = u.carta ? nombreDe(u.carta) : '';
    switch (u.tipo) {
      case 'robarMazo':
        return T.tamalou.roba(quien);
      case 'cogerPozo':
        return T.tamalou.coge(quien, carta);
      case 'cambiar':
        return T.tamalou.cambia(quien, carta);
      case 'descartar':
        return T.tamalou.descarta(quien, carta);
      case 'mirar':
        return T.tamalou.mira(quien, (u.puesto ?? 0) + 1);
      case 'espiar':
        return u.jugador === yo
          ? T.tamalou.espiaTe(quien, (u.suyo ?? 0) + 1)
          : T.tamalou.espia(quien, nombre(u.jugador!), (u.suyo ?? 0) + 1);
      case 'intercambiar':
        return u.jugador === yo
          ? T.tamalou.intercambiaTe(quien, (u.suyo ?? 0) + 1, (u.puesto ?? 0) + 1)
          : T.tamalou.intercambia(quien, nombre(u.jugador!));
      case 'sinPoder':
        return T.tamalou.sinPoder(quien);
      case 'igualar':
        return u.acierto ? T.tamalou.iguala(quien, carta) : T.tamalou.fallaIgualar(quien, carta);
      default:
        return null;
    }
  });

  const canto = $derived(
    vista.cantor === null
      ? null
      : vista.cantor === yo
        ? T.tamalou.cantoTu(vista.quedan)
        : T.tamalou.canto(nombre(vista.cantor), vista.quedan),
  );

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
  const orden = $derived([yo, ...rivales]);
</script>

{#snippet fila(jugador: Asiento, grande: boolean)}
  <div class="fila" class:grande data-testid="fila-{jugador}">
    {#each vista.filas[jugador] ?? [] as p, puesto (puesto)}
      {@const accion = alTocar(jugador, puesto)}
      {@const visible = cara(jugador, puesto, p)}
      {#if p.estado === 'vacio'}
        <div class="puesto vacio" data-testid="puesto-{jugador}-{puesto}" data-estado="vacio" aria-label={T.tamalou.vacio}></div>
      {:else}
        <button
          class="puesto"
          class:tocable={accion !== null}
          class:elegido={modo?.tipo === 'intercambio' && jugador === yo && modo.puesto === puesto}
          class:senalado={senalados.has(clave(jugador, puesto))}
          class:conocida={visible !== null && p.estado === 'oculta' && !revelados.has(clave(jugador, puesto))}
          data-testid="puesto-{jugador}-{puesto}"
          data-estado={p.estado}
          data-cara={visible ?? ''}
          aria-label={visible ? nombreCarta(visible) : T.tamalou.carta(puesto + 1)}
          disabled={accion === null}
          onclick={() => accion?.()}
        >
          <Carta id={visible} />
        </button>
      {/if}
    {/each}
  </div>
{/snippet}

<div class="tamalou" class:muchos={n >= 5}>
  <div class="info">
    <span data-testid="puntos-propios">{T.brisca.tu}: {T.remigio.puntos(vista.puntos[yo] ?? 0)}</span>
    <span data-testid="ronda">{T.tamalou.ronda(vista.resultadosRondas.length + 1, rondasTamalou(vista.config))}</span>
  </div>

  <section class="rivales">
    {#each rivales as a (a)}
      <div class="rival" class:activo={vista.turno === a && sesion.fin === null} data-testid="rival-{a}">
        <div class="cabecera">
          <span class="nombre">{nombre(a)}</span>
          <span class="detalle">{T.remigio.puntos(vista.puntos[a] ?? 0)}</span>
        </div>
        {@render fila(a, false)}
      </div>
    {/each}
  </section>

  <div class="centro">
    <div class="pilas">
      <button
        class="pila"
        class:robable={robarMazo !== undefined}
        data-testid="mazo"
        aria-label={T.tamalou.mazo}
        disabled={robarMazo === undefined}
        onclick={() => robarMazo && jugar(robarMazo)}
      >
        {#if vista.mazo > 0}<Carta />{/if}
        <span class="cuenta" aria-hidden="true">{vista.mazo}</span>
      </button>
      <button
        class="pila"
        class:robable={puedeCogerPozo}
        class:elegido={modo?.tipo === 'pozo'}
        data-testid="pozo"
        aria-label={vista.pozoArriba ? `${T.tamalou.pozo}: ${nombreCarta(vista.pozoArriba)}` : T.tamalou.pozo}
        disabled={!puedeCogerPozo}
        onclick={() => (modo = modo?.tipo === 'pozo' ? null : { tipo: 'pozo' })}
      >
        {#if vista.pozoArriba}<Carta id={vista.pozoArriba} />{/if}
      </button>
      {#if vista.robada}
        <div class="pila robada" data-testid="robada" aria-label="{T.tamalou.robada}: {nombreCarta(vista.robada)}">
          <Carta id={vista.robada} />
          <span class="valor" aria-hidden="true">{valorTamalou(vista.robada)}</span>
        </div>
      {/if}
    </div>
    {#if canto}
      <p class="canto" role="status" data-testid="canto">{canto}</p>
    {/if}
    {#if avisoRival}
      <p class="aviso" role="status" data-testid="aviso">{avisoRival}</p>
    {/if}
  </div>

  <div class="propio" class:activo={miTurno}>
    <div class="estado">
      <span class="nombre">{T.brisca.tu}</span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
    </div>
    {@render fila(yo, true)}
    <div class="botones">
      {#if cantar}
        <button class="principal" data-accion="cantar" data-testid="cantar" onclick={() => jugar(cantar)}>{T.tamalou.cantar}</button>
      {/if}
      {#if descartar}
        <button data-accion="descartar" data-testid="descartar" onclick={() => jugar(descartar)}>{T.tamalou.descartar}</button>
      {/if}
      {#if sinPoder}
        <button data-accion="sinPoder" data-testid="sin-poder" onclick={() => jugar(sinPoder)}>{T.tamalou.noUsar}</button>
      {/if}
      {#if pasar}
        <button data-accion="pasar" data-testid="pasar" onclick={() => jugar(pasar)}>{T.tamalou.pasar}</button>
      {/if}
      {#if modo}
        <button data-testid="cancelar" onclick={() => (modo = null)}>{T.tamalou.cancelar}</button>
      {/if}
    </div>
  </div>
</div>

{#if resultado}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-ronda" data-testid="panel-mano">
      <h2 id="fin-ronda">{T.tamalou.finRonda((resumen ?? 0) + 1)}</h2>
      <p>{resultado.cantor === null ? T.tamalou.sinCantar : T.tamalou.cantoQuien(nombre(resultado.cantor))}</p>
      {#each orden as a (a)}
        <div class="resumen-fila" data-testid="resumen-{a}">
          <strong>{a === yo ? T.brisca.tu : nombre(a)}</strong>
          <div class="minis">
            {#each resultado.filas[a] ?? [] as c (c)}<div class="mini"><Carta id={c} /></div>{/each}
          </div>
          <span>{T.tamalou.suma(resultado.sumas[a] ?? 0)} · {T.tamalou.apunta(resultado.puntosRonda[a] ?? 0)}</span>
        </div>
      {/each}
      <button class="principal" onclick={siguienteRonda} data-testid="siguiente-mano">{T.tamalou.siguienteRonda}</button>
    </div>
  </div>
{/if}

<style>
  .tamalou {
    --ancho-carta: min(calc(17 * var(--vw)), calc(10 * var(--vh)), 78px);
    --ancho-rival: min(calc(9 * var(--vw)), calc(6 * var(--vh)), 46px);
    --ancho-mini: min(calc(8 * var(--vw)), calc(5 * var(--vh)), 38px);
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

  .tamalou.muchos {
    --ancho-carta: min(calc(15 * var(--vw)), calc(8.5 * var(--vh)), 70px);
    --ancho-rival: min(calc(7.5 * var(--vw)), calc(4.6 * var(--vh)), 40px);
    gap: 6px;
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
    gap: 8px 14px;
    width: 100%;
  }

  .rival {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 6px 8px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.15);
  }

  .rival.activo {
    outline: 2px solid var(--acento);
  }

  .cabecera {
    display: flex;
    gap: 8px;
    font-size: 0.82rem;
  }

  .detalle {
    color: var(--texto-suave);
  }

  .fila {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px;
    --ancho-puesto: var(--ancho-rival);
  }

  .fila.grande {
    gap: 8px;
    --ancho-puesto: var(--ancho-carta);
  }

  .puesto {
    position: relative;
    width: var(--ancho-puesto);
    height: calc(var(--ancho-puesto) * 1.4);
    padding: 0;
    border: 0;
    border-radius: 7%;
    background: none;
    transition: translate 120ms;
  }

  .puesto:disabled {
    opacity: 1;
    cursor: default;
  }

  .puesto :global(.carta) {
    width: 100%;
    height: 100%;
  }

  .puesto.vacio {
    outline: 2px dashed rgb(255 255 255 / 0.2);
    outline-offset: -2px;
  }

  .puesto.tocable {
    cursor: pointer;
    outline: 3px solid rgb(255 224 102 / 0.7);
    outline-offset: 2px;
  }

  .puesto.elegido,
  .pila.elegido {
    outline: 3px solid var(--resalte);
    translate: 0 -6px;
  }

  .puesto.senalado {
    outline: 3px solid rgb(120 200 255 / 0.85);
    outline-offset: 2px;
  }

  /* Una carta que el jugador conoce, a la vista solo para él con la ayuda de recordar. */
  .puesto.conocida :global(.carta) {
    opacity: 0.75;
    filter: saturate(0.6);
  }

  .centro {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .pilas {
    display: flex;
    gap: clamp(14px, calc(6 * var(--vw)), 40px);
  }

  .pila {
    position: relative;
    width: var(--ancho-carta);
    height: calc(var(--ancho-carta) * 1.4);
    padding: 0;
    border: 0;
    border-radius: 7%;
    background: none;
    outline: 2px dashed rgb(255 255 255 / 0.2);
    outline-offset: -2px;
  }

  .pila:disabled {
    opacity: 1;
    cursor: default;
  }

  .pila :global(.carta) {
    width: 100%;
    height: 100%;
  }

  .pila.robable {
    cursor: pointer;
    outline: 3px solid rgb(255 224 102 / 0.7);
    outline-offset: 2px;
  }

  .pila.robada {
    outline: 3px solid var(--acento);
  }

  .cuenta,
  .valor {
    position: absolute;
    right: 3px;
    bottom: 3px;
    padding: 0 5px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 700;
    background: rgb(0 0 0 / 0.55);
  }

  .aviso,
  .canto {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
  }

  .canto {
    color: var(--acento);
    font-weight: 600;
  }

  .propio {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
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

  .activo .nombre {
    background: var(--acento);
    color: #2b2005;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .botones {
    min-height: 44px;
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
    --ancho-mini: min(calc(8 * var(--vw)), calc(5 * var(--vh)), 38px);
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

  .resumen-fila {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .minis {
    display: flex;
    gap: 3px;
  }

  .mini {
    width: var(--ancho-mini);
    height: calc(var(--ancho-mini) * 1.4);
  }

  .mini :global(.carta) {
    width: 100%;
    height: 100%;
  }
</style>
