<script module lang="ts">
  import type { Asiento, ConfigBandos, Fin, IdCarta, JugadaScopa } from '@juegos/engine';
  import type { InfoRed } from '../../sesion/sesion-mesa';

  /** Lo que la mesa necesita de la vista de un juego de captura a la italiana (Scopa, Cirulla). */
  export interface VistaCaptura {
    readonly config: ConfigBandos;
    readonly miMano: readonly IdCarta[] | null;
    readonly cartasEnMano: readonly number[];
    readonly mazo: number;
    readonly mesa: readonly IdCarta[];
    readonly turno: Asiento | null;
    /** Por bando: la pareja, o el jugador si no hay parejas. */
    readonly cartasRecogidas: readonly number[];
    readonly scopas: readonly number[];
    readonly ultimaJugada: JugadaScopa | null;
    readonly resultadosManos: readonly unknown[];
  }

  export interface AccionCaptura {
    readonly tipo: 'jugar';
    readonly carta: IdCarta;
    readonly captura: readonly IdCarta[];
  }

  /** Lo que la mesa necesita de la sesión. */
  export interface SesionCaptura {
    readonly asiento: Asiento;
    readonly vista: VistaCaptura;
    readonly legales: readonly AccionCaptura[];
    readonly fin: Fin | null;
    readonly bloqueada: boolean;
    readonly pensando: Asiento | null;
    readonly red: InfoRed | null;
    jugar(accion: AccionCaptura): boolean;
    pausar(): void;
    reanudar(): void;
  }
</script>

<script lang="ts">
  import { valorScopa } from '@juegos/engine';
  import type { Snippet } from 'svelte';
  import Carta from '../../cartas/Carta.svelte';
  import { animar, medir, type Posiciones } from '../../interaccion/flip';
  import { Interaccion } from '../../interaccion/interaccion.svelte';
  import { T } from '../../textos';
  import { columnasBandos, nombreJugador } from '../bandos';
  import AsientoRival from '../bazas/AsientoRival.svelte';
  import { lado } from '../bazas/asientos';
  import ManoPropia from '../bazas/ManoPropia.svelte';

  interface Props {
    sesion: SesionCaptura;
    /** Texto de los puntos de la partida. */
    puntos: string;
    /** Lo que muestra la suma de las cartas elegidas de la mesa para la carta elegida. */
    suma: (suma: number, carta: IdCarta) => { readonly texto: string; readonly completa: boolean };
    /** Cartas de la mano de un rival que todos ven (las acusadas de la Cirulla). */
    abiertas?: (asiento: Asiento) => readonly IdCarta[] | null;
    /** Aviso propio del juego, cuando no hay una recogida que avisar. */
    avisoExtra?: string | null;
    /** El resumen de la mano que se acaba de terminar (su índice). */
    resumen: Snippet<[number]>;
    /** Cómo se llaman las escobas: «scopa» en la Scopa, «escoba» en la Cirulla. */
    escobas?: {
      readonly monton: (n: number) => string;
      readonly de: (quien: string) => string;
    };
  }

  let {
    sesion,
    puntos,
    suma: textoSuma,
    abiertas = () => null,
    avisoExtra = null,
    resumen,
    escobas = { monton: T.scopa.montonScopas, de: T.scopa.scopaDe },
  }: Props = $props();

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const rivales = $derived(Array.from({ length: n }, (_, a) => a).filter((a) => a !== yo));
  const nombre = (asiento: Asiento) => nombreJugador(vista.config, asiento, yo, sesion.red);
  /** Los bandos, el del jugador primero, con su nombre: «Tú», «Nosotros», «Rival 1»… */
  const bandos = $derived(columnasBandos(vista.config, yo, sesion.red));
  const activo = (asiento: Asiento) => vista.turno === asiento && sesion.fin === null;

  // ── Jugadas de una carta ───────────────────────────────────────────────────

  const jugadasDe = (carta: string) => legales.filter((a) => a.carta === carta);
  const jugable = (carta: IdCarta) => jugadasDe(carta).length > 0;
  const ordenMesa = (cartas: readonly IdCarta[]) =>
    vista.mesa.filter((c) => cartas.includes(c));

  /** Selector abierto cuando una carta soltada en la mesa tiene varias jugadas. */
  let opciones: { carta: IdCarta; jugadas: AccionCaptura[] } | null = $state(null);

  function jugar(accion: AccionCaptura) {
    opciones = null;
    seleccionMesa = [];
    interaccion.cancelar();
    sesion.jugar(accion);
  }

  /** Soltar una carta en la mesa: la única jugada se aplica; si hay varias, se pregunta. */
  function soltar(carta: IdCarta) {
    const jugadas = jugadasDe(carta);
    if (jugadas.length === 1) jugar(jugadas[0]!);
    else if (jugadas.length > 1) opciones = { carta, jugadas };
  }

  const interaccion = new Interaccion({
    destinos: (carta) => (jugable(carta as IdCarta) ? ['mesa'] : []),
    destinoObvio: (carta) => (jugable(carta as IdCarta) ? 'mesa' : null),
    mover(carta, destino) {
      if (destino === 'mesa') soltar(carta as IdCarta);
    },
    elementos: (_carta, nodo) => [nodo],
  });

  // ── Captura armada tocando la mesa ─────────────────────────────────────────

  const elegida = $derived(interaccion.seleccion as IdCarta | null);
  let seleccionMesa: IdCarta[] = $state([]);
  $effect(() => {
    void elegida;
    seleccionMesa = [];
  });

  /** Cartas de la mesa que aparecen en alguna captura de la carta elegida. */
  const capturables = $derived(
    new Set(elegida === null ? [] : jugadasDe(elegida).flatMap((a) => a.captura)),
  );
  const suma = $derived(seleccionMesa.reduce((s, c) => s + valorScopa(c), 0));
  const marcador = $derived(elegida === null ? null : textoSuma(suma, elegida));
  const capturaElegida = $derived.by(() => {
    if (elegida === null || seleccionMesa.length === 0) return null;
    const clave = JSON.stringify(ordenMesa(seleccionMesa));
    return jugadasDe(elegida).find((a) => JSON.stringify(a.captura) === clave) ?? null;
  });
  const dejarLegal = $derived(
    elegida === null ? null : (jugadasDe(elegida).find((a) => a.captura.length === 0) ?? null),
  );

  function tocarMesa(carta: IdCarta, ev: MouseEvent) {
    ev.stopPropagation();
    if (elegida === null || !capturables.has(carta)) return;
    seleccionMesa = seleccionMesa.includes(carta)
      ? seleccionMesa.filter((c) => c !== carta)
      : [...seleccionMesa, carta];
  }

  // ── Jugada reciente y avisos ───────────────────────────────────────────────

  const enPausa = $derived(sesion.bloqueada && sesion.pensando === null);
  /** Durante la pausa tras una captura se ven juntas la carta jugada y las recogidas. */
  const recogida = $derived(
    enPausa && vista.ultimaJugada !== null && vista.ultimaJugada.captura.length > 0
      ? vista.ultimaJugada
      : null,
  );
  const aviso = $derived.by(() => {
    if (recogida === null) return avisoExtra;
    const quien = nombre(recogida.asiento);
    return recogida.scopa
      ? escobas.de(quien)
      : T.scopa.recoge(quien, recogida.captura.length + 1);
  });

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    if (sesion.bloqueada) return '';
    return vista.turno === yo ? T.brisca.tuTurno : T.brisca.turnoDe(nombre(vista.turno));
  });

  // ── Desglose al terminar cada mano ─────────────────────────────────────────

  let desglose: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      desglose = total - 1;
      sesion.pausar();
    }
    manosVistas = total;
  });

  function siguienteMano() {
    desglose = null;
    sesion.reanudar();
  }

  // ── Animación ──────────────────────────────────────────────────────────────

  let raiz: HTMLElement | undefined = $state();
  let previas: Posiciones = new Map();
  $effect.pre(() => {
    void vista;
    void recogida;
    if (raiz) previas = medir(raiz);
  });
  $effect(() => {
    void vista;
    void recogida;
    if (raiz) animar(raiz, previas);
  });
</script>

<div class="escoba" class:cuatro={n === 4} bind:this={raiz}>
  <div class="info">
    <span data-testid="puntos-partida">{puntos}</span>
    {#each bandos as { b, nombre: quien }, k (b)}
      <span class="monton" data-testid="monton-{k}">
        {quien}: {T.scopa.montonCartas(vista.cartasRecogidas[b] ?? 0)}
        {#if (vista.scopas[b] ?? 0) > 0}
          · <b class="escobas">{escobas.monton(vista.scopas[b]!)}</b>
        {/if}
      </span>
    {/each}
  </div>

  {#each rivales as asiento (asiento)}
    <AsientoRival
      {asiento}
      lado={lado(asiento, n, yo)}
      nombre={nombre(asiento)}
      detalle=""
      cartas={vista.cartasEnMano[asiento] ?? 0}
      activo={activo(asiento)}
      abiertas={abiertas(asiento)}
    />
  {/each}

  <div class="centro">
    {#if vista.mazo > 0}
      <div class="mazo" data-zona="mazo">
        <Carta />
        <span
          class="cuenta"
          data-testid="cartas-mazo"
          title={T.brisca.enMazo(vista.mazo)}
          aria-label={T.brisca.enMazo(vista.mazo)}>{vista.mazo}</span
        >
      </div>
    {/if}

    <div
      class="mesa"
      class:legal={interaccion.resaltados.has('mesa')}
      data-destino="mesa"
      data-testid="mesa"
      aria-label={T.scopa.mesa}
      role="button"
      tabindex="-1"
      onclick={() => interaccion.tocarDestino('mesa')}
      onkeydown={() => {}}
    >
      {#each vista.mesa as id (id)}
        <button
          type="button"
          class="carta-mesa"
          class:capturable={capturables.has(id)}
          class:elegida={seleccionMesa.includes(id)}
          data-carta={id}
          data-desde={vista.ultimaJugada?.carta === id
            ? `mano-${vista.ultimaJugada.asiento}`
            : 'mazo'}
          data-testid="mesa-{id}"
          aria-pressed={seleccionMesa.includes(id)}
          onclick={(ev) => tocarMesa(id, ev)}
        >
          <Carta {id} />
        </button>
      {/each}

      {#if recogida}
        <div class="recogida" class:es-escoba={recogida.scopa} data-testid="recogida">
          {#each [recogida.carta, ...recogida.captura] as id (id)}
            <div class="carta-recogida" data-carta={id} data-desde="mano-{recogida.asiento}">
              <Carta {id} />
            </div>
          {/each}
        </div>
      {/if}
      {#if aviso}
        <div class="aviso" role="status" data-testid="aviso">{aviso}</div>
      {/if}
    </div>
  </div>

  <div class="propio" class:activo={activo(yo)}>
    <div class="estado">
      <span class="nombre">{T.brisca.tu}</span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
      {#if elegida !== null && jugable(elegida)}
        <span class="suma" class:completa={marcador?.completa} data-testid="suma">
          {marcador?.texto}
        </span>
        <button data-accion={capturaElegida?.tipo} data-jugada={JSON.stringify(capturaElegida)}
          class="principal"
          data-testid="recoger"
          disabled={capturaElegida === null}
          onclick={() => capturaElegida && jugar(capturaElegida)}>{T.scopa.recoger}</button
        >
        {#if dejarLegal}
          <button data-accion={dejarLegal?.tipo} data-jugada={JSON.stringify(dejarLegal)} data-testid="dejar" onclick={() => dejarLegal && jugar(dejarLegal)}
            >{T.scopa.dejar}</button
          >
        {/if}
      {/if}
    </div>
    <ManoPropia cartas={vista.miMano ?? []} {jugable} {interaccion} />
  </div>
</div>

{#if opciones}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-label={T.scopa.elegirCaptura} data-testid="opciones-captura">
      <h2>{T.scopa.elegirCaptura}</h2>
      <div class="jugada-elegida"><span class="mini"><Carta id={opciones.carta} /></span></div>
      <ul>
        {#each opciones.jugadas as jugada, i (i)}
          <li>
            <button data-accion={jugada.tipo} data-jugada={JSON.stringify(jugada)} class:principal={jugada.captura.length > 0} onclick={() => jugar(jugada)} data-testid="opcion-{i}">
              {#if jugada.captura.length > 0}
                <span class="grupo">
                  {#each jugada.captura as id (id)}
                    <span class="mini"><Carta {id} /></span>
                  {/each}
                </span>
                {T.scopa.recogerCartas(jugada.captura.length)}
              {:else}
                {T.scopa.dejar}
              {/if}
            </button>
          </li>
        {/each}
      </ul>
      <button onclick={() => (opciones = null)}>{T.scopa.cancelar}</button>
    </div>
  </div>
{/if}

{#if desglose !== null && vista.resultadosManos[desglose]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.scopa.finMano}</h2>
      {@render resumen(desglose)}
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.scopa.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .escoba {
    --ancho-carta: min(calc(19 * var(--vw)), calc(13 * var(--vh)), 104px);
    --alto-carta: calc(var(--ancho-carta) * 1.4);
    --ancho-rival: calc(min(calc(10 * var(--vw)), calc(7 * var(--vh)), 54px) * var(--escala-rival));
    --ancho-mesa: calc(min(calc(15 * var(--vw)), calc(11 * var(--vh)), 86px) * var(--escala-mesa));
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas:
      'info info info'
      'arriba arriba arriba'
      'izquierda centro derecha'
      'abajo abajo abajo';
    gap: 8px;
    width: min(100%, 860px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }

  .escoba.cuatro {
    --ancho-carta: min(calc(16 * var(--vw)), calc(11 * var(--vh)), 96px);
    --ancho-rival: calc(min(calc(9 * var(--vw)), calc(6 * var(--vh)), 48px) * var(--escala-rival));
    --ancho-mesa: calc(min(calc(12 * var(--vw)), calc(9 * var(--vh)), 76px) * var(--escala-mesa));
  }

  .info {
    grid-area: info;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px 16px;
    color: var(--texto-suave);
    font-size: 0.88rem;
  }

  .escobas {
    color: var(--acento);
  }

  .centro {
    grid-area: centro;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(6px, calc(2 * var(--vw)), 20px);
    min-width: 0;
  }

  .mazo {
    position: relative;
    flex: none;
    width: calc(var(--ancho-mesa) * 0.8);
    aspect-ratio: 100 / 140;
  }

  .cuenta {
    position: absolute;
    right: 3px;
    bottom: 3px;
    padding: 0 5px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 700;
    background: rgb(0 0 0 / 0.55);
  }

  .mesa {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: calc(var(--ancho-mesa) * 1.4 * 2 + 24px);
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    justify-content: center;
    gap: 6px;
    padding: 10px;
    border-radius: 18px;
    background: rgb(0 0 0 / 0.12);
    outline: 2px dashed rgb(255 255 255 / 0.15);
    outline-offset: -2px;
  }

  .mesa.legal {
    outline: 3px solid var(--resalte);
    box-shadow: 0 0 18px rgb(255 224 102 / 0.45);
  }

  .carta-mesa {
    flex: none;
    width: var(--ancho-mesa);
    aspect-ratio: 100 / 140;
    min-height: 0;
    padding: 0;
    border: none;
    border-radius: 7%;
    background: none;
    transition: translate 120ms;
  }

  .carta-mesa.capturable {
    outline: 2px solid rgb(255 224 102 / 0.75);
    outline-offset: 1px;
  }

  .carta-mesa.elegida {
    outline: 3px solid var(--resalte);
    translate: 0 -6px;
    box-shadow: 0 0 14px rgb(255 224 102 / 0.6);
  }

  .recogida {
    display: flex;
    gap: 4px;
    padding: 6px;
    border-radius: 12px;
    background: rgb(255 224 102 / 0.18);
    outline: 2px solid rgb(255 224 102 / 0.6);
  }

  .recogida.es-escoba {
    background: rgb(255 224 102 / 0.35);
  }

  .carta-recogida {
    width: calc(var(--ancho-mesa) * 0.8);
    aspect-ratio: 100 / 140;
  }

  .aviso {
    position: absolute;
    left: 50%;
    bottom: -6px;
    transform: translate(-50%, 100%);
    width: max-content;
    max-width: 100%;
    padding: 4px 12px;
    border-radius: 14px;
    text-align: center;
    font-weight: 700;
    background: rgb(0 0 0 / 0.6);
    z-index: 5;
  }

  .propio {
    grid-area: abajo;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .estado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
    min-height: 44px;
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
  }

  .suma {
    padding: 2px 10px;
    border-radius: 12px;
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    background: rgb(0 0 0 / 0.3);
  }

  .suma.completa {
    background: var(--acento);
    color: #2b2005;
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
    margin-bottom: 10px;
  }

  .dialogo ul {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 10px 0;
    padding: 0;
    list-style: none;
  }

  .dialogo ul button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .dialogo > button {
    margin-top: 12px;
    width: 100%;
  }

  .jugada-elegida {
    display: flex;
    justify-content: center;
  }

  .grupo {
    display: inline-flex;
    gap: 3px;
  }

  .mini {
    display: block;
    width: 34px;
    aspect-ratio: 100 / 140;
  }
</style>
