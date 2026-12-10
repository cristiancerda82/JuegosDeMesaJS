<script lang="ts">
  import type { Asiento, IdCarta } from '@juegos/engine';
  import type { Snippet } from 'svelte';
  import Carta from '../../cartas/Carta.svelte';
  import { animar, medir, type Posiciones } from '../../interaccion/flip';
  import { Interaccion } from '../../interaccion/interaccion.svelte';
  import { T } from '../../textos';
  import { enOrden } from '../bandos';
  import AsientoRival from './AsientoRival.svelte';
  import {
    lado,
    LADOS_ARRIBA,
    nombreAsiento,
    type EstadoSesion,
    type VistaBazas,
  } from './asientos';
  import ManoCiega from './ManoCiega.svelte';
  import ManoPropia from './ManoPropia.svelte';
  import MazoYMuestra from './MazoYMuestra.svelte';
  import Tapete from './Tapete.svelte';

  /**
   * Mesa común de los juegos de bazas: rivales, mazo y muestra, tapete con la baza en curso y
   * la mano propia. Cada juego aporta su barra de información, sus acciones y sus avisos.
   */
  interface Props {
    vista: VistaBazas;
    sesion: EstadoSesion;
    jugable: (carta: IdCarta) => boolean;
    jugar: (carta: IdCarta) => void;
    /** Carta de la mano de un rival que todos ven. */
    cartaVisible?: (asiento: Asiento) => IdCarta | null;
    /** Mano entera de un rival boca arriba (el muerto del Bridge). */
    manoAbierta?: (asiento: Asiento) => readonly IdCarta[] | null;
    /** Cartas de esa mano que puede jugar el jugador, y cómo jugarlas. */
    jugableAbierta?: (carta: IdCarta) => boolean;
    jugarAbierta?: (carta: IdCarta) => void;
    /** Cartas de la mano propia que se marcan (las cantadas del Bezique). */
    marcadas?: readonly IdCarta[];
    /** Aviso propio del juego; si es `null`, se usan los de baza y fin de mano. */
    aviso?: string | null;
    detalleAviso?: Snippet | undefined;
    /** Barra de información (triunfo, manos, cantes…). */
    info: Snippet;
    /** Botones de acción junto a la mano propia; reciben cómo cancelar la selección. */
    acciones?: Snippet<[() => void]>;
    /** Nombre de cada asiento; por defecto, «Tú», «Rival», «Compañero»… */
    nombre?: (asiento: Asiento) => string;
    /** Texto junto al nombre de cada asiento; por defecto, las bazas ganadas. */
    detalle?: (asiento: Asiento) => string;
    /** A ciegas (la Brisca): la mano propia boca abajo, y se juega por posición. */
    ciegas?: { readonly puede: boolean; readonly jugar: (posicion: number) => void } | null;
  }

  let {
    vista,
    sesion,
    jugable,
    jugar,
    cartaVisible = () => null,
    manoAbierta = () => null,
    jugableAbierta = () => false,
    jugarAbierta = () => {},
    marcadas = [],
    aviso = null,
    detalleAviso,
    info,
    acciones,
    nombre = (asiento: Asiento) =>
      nombreAsiento(asiento, vista.config.jugadores, sesion.asiento, sesion.red),
    detalle = (asiento: Asiento) => T.brisca.bazas(vista.bazas[asiento] ?? 0),
    ciegas = null,
  }: Props = $props();

  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const rivales = $derived(Array.from({ length: n }, (_, a) => a).filter((a) => a !== yo));
  /** Los rivales de la fila de arriba, de izquierda a derecha; los laterales van aparte. */
  const deArriba = $derived(
    rivales
      .filter((a) => LADOS_ARRIBA.includes(lado(a, n, yo)))
      .sort((a, b) => LADOS_ARRIBA.indexOf(lado(a, n, yo)) - LADOS_ARRIBA.indexOf(lado(b, n, yo))),
  );
  const laterales = $derived(rivales.filter((a) => !LADOS_ARRIBA.includes(lado(a, n, yo))));
  const activo = (asiento: Asiento) => vista.turno === asiento && sesion.fin === null;

  // ── Baza en curso y avisos ─────────────────────────────────────────────────

  /** Durante la pausa tras una baza se sigue viendo la baza completa. */
  const viendoBaza = $derived(
    sesion.bloqueada &&
      sesion.pensando === null &&
      vista.mesa.length === 0 &&
      vista.ultimaBaza !== null,
  );
  /**
   * Repaso de la última baza (spec mesa-cliente, «Ver la última baza»): se puede pedir hasta que
   * se juega la primera carta de la siguiente, y cualquier cambio de la partida lo cierra.
   */
  let repasando = $state(false);
  const puedeRepasar = $derived(
    vista.ultimaBaza !== null && vista.mesa.length === 0 && !viendoBaza && sesion.fin === null,
  );
  $effect(() => {
    void vista;
    repasando = false;
  });
  const viendoUltima = $derived(viendoBaza || (repasando && puedeRepasar));
  const enMesa = $derived(viendoUltima ? vista.ultimaBaza!.cartas : vista.mesa);

  /**
   * La baza en curso en un panel, carta a carta y con quién la echó (spec mesa-cliente, «Ver la
   * baza en curso»). Se cierra sola al recogerse la baza.
   */
  let viendoBazaEnCurso = $state(false);
  const puedeVerBaza = $derived(vista.mesa.length > 0 && sesion.fin === null);

  const avisoBaza = $derived.by(() => {
    if (sesion.fin !== null) return null;
    if (viendoUltima) return T.brisca.ganaBaza(nombre(vista.ultimaBaza!.ganador));
    const ultima = vista.resultadosManos.at(-1);
    const manoNueva = vista.bazas.every((b) => b === 0) && vista.mesa.length === 0;
    if (sesion.bloqueada && sesion.pensando === null && ultima && manoNueva) {
      return T.brisca.finMano(enOrden(vista.config, ultima.puntos, yo));
    }
    return null;
  });

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    if (sesion.bloqueada) return '';
    return vista.turno === yo ? T.brisca.tuTurno : T.brisca.turnoDe(nombre(vista.turno));
  });

  // ── Interacción ────────────────────────────────────────────────────────────

  const interaccion = new Interaccion({
    destinos: (carta) => (jugable(carta as IdCarta) ? ['mesa'] : []),
    destinoObvio: (carta) => (jugable(carta as IdCarta) ? 'mesa' : null),
    mover(carta, destino) {
      if (destino === 'mesa') jugar(carta as IdCarta);
    },
    elementos: (_carta, nodo) => [nodo],
  });

  // ── Animación ──────────────────────────────────────────────────────────────

  let raiz: HTMLElement | undefined = $state();
  let previas: Posiciones = new Map();
  $effect.pre(() => {
    void vista;
    void enMesa;
    if (raiz) previas = medir(raiz);
  });
  $effect(() => {
    void vista;
    void enMesa;
    if (raiz) animar(raiz, previas);
  });
</script>

<div
  class="mesa-bazas"
  class:cuatro={n >= 3}
  class:muchos={n >= 5}
  class:siete={n >= 7}
  bind:this={raiz}
>
  <div class="info">{@render info()}</div>

  {#snippet rival(asiento: number)}
    <AsientoRival
      {asiento}
      lado={lado(asiento, n, yo)}
      nombre={nombre(asiento)}
      detalle={detalle(asiento)}
      cartas={vista.cartasEnMano[asiento] ?? 0}
      activo={activo(asiento)}
      visible={cartaVisible(asiento)}
      abiertas={manoAbierta(asiento)}
      {jugableAbierta}
      {jugarAbierta}
    />
  {/snippet}
  {#if deArriba.length > 0}
    <div class="fila-arriba">
      {#each deArriba as asiento (asiento)}{@render rival(asiento)}{/each}
    </div>
  {/if}
  {#each laterales as asiento (asiento)}{@render rival(asiento)}{/each}

  <div class="centro">
    {#if vista.mazo > 0 || vista.muestra !== null}
      <MazoYMuestra mazo={vista.mazo} muestra={vista.muestra} rotulo={vista.rotuloMuestra ?? null} />
    {/if}
    <Tapete
      jugadas={enMesa}
      jugadores={n}
      {yo}
      {interaccion}
      aviso={aviso ?? avisoBaza}
      detalleAviso={aviso ? detalleAviso : undefined}
      seguir={sesion.retenida ? () => sesion.seguir() : undefined}
      {nombre}
      conNombres={repasando && puedeRepasar}
    />
  </div>

  <div class="propio" class:activo={activo(yo)}>
    <div class="estado">
      <span class="nombre">
        {nombre(yo)} <small data-testid="detalle-propio">{detalle(yo)}</small>
      </span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
      {#if puedeVerBaza}
        <button class="repaso" onclick={() => (viendoBazaEnCurso = true)} data-testid="ver-baza">
          {T.partida.verBaza}
        </button>
      {/if}
      {#if puedeRepasar}
        <button
          class="repaso"
          aria-pressed={repasando}
          onclick={() => (repasando = !repasando)}
          data-testid="ver-ultima-baza"
        >
          {repasando ? T.partida.volverABaza : T.partida.ultimaBaza}
        </button>
      {/if}
      {@render acciones?.(() => interaccion.cancelar())}
    </div>
    {#if ciegas !== null && yo !== null}
      <ManoCiega cartas={vista.cartasEnMano[yo] ?? 0} puede={ciegas.puede} jugar={ciegas.jugar} />
    {:else}
      <ManoPropia cartas={vista.miMano ?? []} {jugable} {interaccion} {marcadas} />
    {/if}
  </div>
</div>

{#if viendoBazaEnCurso && puedeVerBaza}
  <div class="velo-baza">
    <div
      class="panel-baza"
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-baza"
      data-testid="panel-baza"
    >
      <h2 id="titulo-baza">{T.partida.bazaEnCurso}</h2>
      <ol>
        {#each vista.mesa as jugada, i (`${jugada.asiento}-${jugada.carta}`)}
          <li data-testid="baza-carta-{i}" data-carta={jugada.carta}>
            <span class="carta-baza"><Carta id={jugada.carta} /></span>
            <span>{nombre(jugada.asiento)}</span>
          </li>
        {/each}
      </ol>
      <button class="principal" onclick={() => (viendoBazaEnCurso = false)} data-testid="cerrar-baza">
        {T.partida.cerrarBaza}
      </button>
    </div>
  </div>
{/if}

<style>
  .mesa-bazas {
    --ancho-carta: min(calc(19 * var(--vw)), calc(13 * var(--vh)), 104px);
    --alto-carta: calc(var(--ancho-carta) * 1.4);
    --ancho-rival: calc(min(calc(10 * var(--vw)), calc(7 * var(--vh)), 54px) * var(--escala-rival));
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

  /* Con 3 y 4 jugadores la mesa central comparte el ancho con dos rivales laterales. */
  .mesa-bazas.cuatro {
    --ancho-carta: min(calc(16 * var(--vw)), calc(11 * var(--vh)), 96px);
    --ancho-rival: calc(min(calc(9 * var(--vw)), calc(6 * var(--vh)), 48px) * var(--escala-rival));
    --escala-mazo: 0.7;
  }

  /* Con 5 y 6 jugadores, tres rivales comparten la fila de arriba. */
  .mesa-bazas.muchos {
    --ancho-carta: min(calc(15 * var(--vw)), calc(10 * var(--vh)), 90px);
    --ancho-rival: calc(min(calc(6 * var(--vw)), calc(5 * var(--vh)), 40px) * var(--escala-rival));
  }

  /* Con 7, cuatro: sus cartas, más pequeñas, para que no se pisen. */
  .mesa-bazas.siete {
    --ancho-rival: calc(min(calc(4.5 * var(--vw)), calc(4 * var(--vh)), 34px) * var(--escala-rival));
  }

  .fila-arriba {
    grid-area: arriba;
    display: flex;
    justify-content: space-evenly;
    gap: 6px;
    min-width: 0;
  }

  .info {
    grid-area: info;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 18px;
    color: var(--texto-suave);
    font-size: 0.9rem;
  }

  .centro {
    grid-area: centro;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(8px, calc(3 * var(--vw)), 28px);
    min-width: 0;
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
    gap: 6px 12px;
    min-height: 44px;
  }

  .nombre {
    padding: 2px 10px;
    border-radius: 12px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.2);
  }

  .nombre small {
    font-weight: 400;
    color: var(--texto-suave);
    margin-left: 4px;
  }

  .activo .nombre {
    background: var(--acento);
    color: #2b2005;
  }

  .activo .nombre small {
    color: #5b4a12;
  }

  .turno {
    font-weight: 600;
  }

  .repaso {
    min-height: 36px;
    padding: 0.2rem 0.8rem;
    font-size: 0.85rem;
  }

  .velo-baza {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 0.5);
    z-index: 1500;
  }

  .panel-baza {
    width: min(100%, 420px);
    max-height: calc(var(--alto-pantalla) - 32px);
    overflow-y: auto;
    padding: 14px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .panel-baza h2 {
    font-size: 1.1rem;
    margin-bottom: 8px;
  }

  .panel-baza ol {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin: 0 0 10px;
    padding: 0;
    list-style: none;
  }

  .panel-baza li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-size: 0.85rem;
    font-weight: 600;
  }

  .carta-baza {
    width: 64px;
    aspect-ratio: 100 / 140;
  }

  .panel-baza > button {
    width: 100%;
  }
</style>
