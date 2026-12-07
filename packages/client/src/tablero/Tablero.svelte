<script lang="ts" generics="A">
  import type { Snippet } from 'svelte';
  import { ritmo } from '../ritmo/ritmo.svelte';
  import Ficha from './Ficha.svelte';

  /**
   * Tablero de casillas en filas y columnas para los juegos de tablero (spec base-tablero). No
   * sabe nada de las reglas: pinta las fichas, marca las casillas jugables y llama a `jugar` con
   * la acción de la casilla. Las casillas se numeran `fila * columnas + columna` con la fila 0
   * abajo, como en el motor.
   */
  interface Props {
    filas: number;
    columnas: number;
    /** Dueño de la ficha de cada casilla, o `null` si está vacía. */
    fichas: readonly (number | null)[];
    /** La acción que hace tocar esa casilla ahora, o `null` si no es jugable. */
    accionDe?: (casilla: number) => A | null;
    jugar?: (accion: A) => void;
    /** Nombre accesible de cada casilla: dónde está y qué hay en ella. */
    nombreDe: (casilla: number) => string;
    ultima?: number | null;
    ganadoras?: readonly number[];
    /** Las fichas nuevas caen desde arriba del tablero (4 en raya). */
    caida?: boolean;
    /** Solo para ver (miniaturas y ejemplos de la guía): sin botones ni foco. */
    soloVer?: boolean;
    /** Nombre accesible del tablero entero. */
    nombre?: string;
    /**
     * Huecos redondos en madera (4 en raya), casillas cuadradas sobre tapete (Reversi) o casillas
     * claras y oscuras (Damas).
     */
    estilo?: 'huecos' | 'cuadros' | 'ajedrez';
    /** El tablero visto desde el otro lado: la fila 0 arriba (quien lleva las negras). */
    girado?: boolean;
    /** Casillas cuyas fichas llevan corona (las damas de las Damas). */
    coronas?: readonly number[];
    /** El color de la ficha de cada dueño: un sufijo de `--ficha-…`. Por defecto, el dueño. */
    colorDe?: (duenio: number) => string | number;
    /** Fichas que acaban de cambiar de color: giran al mostrarse. */
    girando?: readonly number[];
    /** Lo que se dibuja en una casilla ocupada en lugar de la ficha (las piezas del Ajedrez). */
    contenido?: Snippet<[number]>;
    /** Casillas con el fondo resaltado (la última jugada del Ajedrez). */
    resaltadas?: readonly number[];
    /** Casilla en alerta (el rey en jaque). */
    alerta?: number | null;
    testid?: string;
  }

  let {
    filas,
    columnas,
    fichas,
    accionDe = () => null,
    jugar = () => {},
    nombreDe,
    ultima = null,
    ganadoras = [],
    caida = false,
    soloVer = false,
    nombre,
    estilo = 'huecos',
    colorDe = (d) => d,
    girando = [],
    girado = false,
    coronas = [],
    contenido,
    resaltadas = [],
    alerta = null,
    testid = 'tablero',
  }: Props = $props();

  /** Casillas en el orden en que se pintan: de la fila de arriba a la de abajo. */
  const orden = $derived(
    Array.from({ length: filas * columnas }, (_, k) => {
      const fila = filas - 1 - Math.floor(k / columnas);
      const casilla = fila * columnas + (k % columnas);
      // Girado, el tablero se recorre al revés: la fila 0 arriba y la columna 0 a la derecha.
      return girado ? filas * columnas - 1 - casilla : casilla;
    }),
  );
  const coronasSet = $derived(new Set(coronas));
  const oscura = (casilla: number) =>
    (Math.floor(casilla / columnas) + (casilla % columnas)) % 2 === 0;
  const ganadorasSet = $derived(new Set(ganadoras));
  const girandoSet = $derived(new Set(girando));
  const resaltadasSet = $derived(new Set(resaltadas));

  // ── Teclado: una sola casilla en el orden de tabulación (roving tabindex) ──
  let foco = $state<number | null>(null);
  const casillaConFoco = $derived.by(() => {
    if (foco !== null && foco < filas * columnas) return foco;
    return orden.find((c) => accionDe(c) !== null) ?? orden[0]!;
  });
  let botones: HTMLButtonElement[] = $state([]);

  function mover(casilla: number, df: number, dc: number) {
    const fila = Math.floor(casilla / columnas) + df;
    const columna = (casilla % columnas) + dc;
    if (fila < 0 || fila >= filas || columna < 0 || columna >= columnas) return;
    foco = fila * columnas + columna;
    botones[foco]?.focus();
  }

  function teclear(evento: KeyboardEvent, casilla: number) {
    const flechas: Record<string, [number, number]> = {
      ArrowUp: [1, 0],
      ArrowDown: [-1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const d = flechas[evento.key];
    if (d) {
      evento.preventDefault();
      // Con el tablero girado, las flechas van al revés para seguir lo que se ve.
      const s = girado ? -1 : 1;
      mover(casilla, s * d[0], s * d[1]);
    }
  }

  function tocar(casilla: number) {
    foco = casilla;
    const accion = accionDe(casilla);
    if (accion !== null) jugar(accion);
  }

  /** Duración de la caída: la de las animaciones de la app, a la velocidad de las jugadas. */
  const duracion = $derived(`calc(var(--duracion) * ${Math.min(1.5, ritmo.factor) * 1.4})`);
</script>

<div
  class="tablero"
  class:solo-ver={soloVer}
  class:cuadros={estilo === 'cuadros' || estilo === 'ajedrez'}
  class:ajedrez={estilo === 'ajedrez'}
  style:--filas={filas}
  style:--columnas={columnas}
  style:--duracion-caida={duracion}
  role={soloVer ? 'img' : 'group'}
  aria-label={nombre}
  data-testid={testid}
>
  {#each orden as casilla (casilla)}
    {@const duenio = fichas[casilla] ?? null}
    {@const fila = Math.floor(casilla / columnas)}
    {#if soloVer}
      <span class="casilla" class:oscura={oscura(casilla)} class:resaltada={resaltadasSet.has(casilla)}>
        {#if duenio !== null && contenido}
          <span class="pieza">{@render contenido(casilla)}</span>
        {:else if duenio !== null}
          <span class="pieza"><Ficha color={colorDe(duenio)} ganadora={ganadorasSet.has(casilla)} ultima={casilla === ultima} corona={coronasSet.has(casilla)} /></span>
        {/if}
      </span>
    {:else}
      {@const accion = accionDe(casilla)}
      <button
        bind:this={botones[casilla]}
        class="casilla"
        class:oscura={oscura(casilla)}
        class:jugable={accion !== null}
        class:resaltada={resaltadasSet.has(casilla)}
        class:alerta={casilla === alerta}
        class:elegida={contenido !== undefined && ganadorasSet.has(casilla)}
        tabindex={casilla === casillaConFoco ? 0 : -1}
        aria-label={nombreDe(casilla)}
        aria-disabled={accion === null}
        data-testid="{testid}-{casilla}"
        data-casilla={casilla}
        data-jugada={accion !== null ? JSON.stringify(accion) : undefined}
        onclick={() => tocar(casilla)}
        onkeydown={(e) => teclear(e, casilla)}
      >
        {#if duenio !== null && contenido}
          <span class="pieza" data-testid="ficha-{casilla}" data-color={colorDe(duenio)}>{@render contenido(casilla)}</span>
        {:else if duenio !== null}
          <!-- Al cambiar de color la ficha se vuelve a montar, y así gira si acaba de voltearse. -->
          {#key colorDe(duenio)}
            <span
              class="pieza"
              class:cae={caida && casilla === ultima}
              class:gira={girandoSet.has(casilla)}
              style:--caida={filas - fila}
              data-testid="ficha-{casilla}"
              data-color={colorDe(duenio)}
            >
              <Ficha
                color={colorDe(duenio)}
                ganadora={ganadorasSet.has(casilla)}
                ultima={casilla === ultima}
                corona={coronasSet.has(casilla)}
              />
            </span>
          {/key}
        {/if}
      </button>
    {/if}
  {/each}
</div>

<style>
  /* El lado de cada casilla lo fija la mesa con --lado; por defecto, lo que quepa a lo ancho. */
  .tablero {
    --lado-casilla: var(--lado, min(calc(90 * var(--vw) / var(--columnas)), 64px));
    display: grid;
    grid-template-columns: repeat(var(--columnas), var(--lado-casilla));
    grid-template-rows: repeat(var(--filas), var(--lado-casilla));
    gap: 0;
    padding: calc(var(--lado-casilla) * 0.12);
    border-radius: calc(var(--lado-casilla) * 0.22);
    background:
      repeating-linear-gradient(
        96deg,
        rgb(255 255 255 / 0.04) 0 3px,
        transparent 3px 11px
      ),
      linear-gradient(160deg, var(--madera-clara), var(--madera) 55%, var(--madera-oscura));
    box-shadow:
      inset 0 2px 0 rgb(255 255 255 / 0.18),
      inset 0 -3px 0 rgb(0 0 0 / 0.25),
      var(--sombra-alta);
    user-select: none;
    -webkit-user-select: none;
    /* Las fichas caen desde fuera del tablero: se recortan en el borde de arriba. */
    overflow: hidden;
  }

  .solo-ver {
    box-shadow: var(--sombra);
  }

  .casilla {
    position: relative;
    display: block;
    width: var(--lado-casilla);
    height: var(--lado-casilla);
    min-height: 0;
    padding: calc(var(--lado-casilla) * 0.1);
    border: 0;
    border-radius: 50%;
    background: transparent;
    cursor: default;
  }

  /* El hueco de cada casilla, como en un tablero de madera taladrado. */
  .casilla::before {
    content: '';
    position: absolute;
    inset: calc(var(--lado-casilla) * 0.1);
    border-radius: 50%;
    background: rgb(0 0 0 / 0.28);
    box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.5);
  }

  /* El fondo general de los botones no se aplica: lo que cambia es el hueco. */
  button.casilla:hover,
  button.casilla:active {
    background: transparent;
  }

  .jugable {
    cursor: pointer;
  }

  .jugable::before {
    background: rgb(255 255 255 / 0.12);
    box-shadow:
      inset 0 2px 4px rgb(0 0 0 / 0.4),
      0 0 0 2px rgb(255 255 255 / 0.35);
  }

  .jugable:hover::before,
  .jugable:focus-visible::before {
    background: rgb(255 255 255 / 0.25);
  }

  .casilla:focus-visible {
    outline: 3px solid var(--acento);
    outline-offset: -2px;
  }

  .pieza {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    z-index: 1;
  }

  .cae {
    animation: caer var(--duracion-caida) cubic-bezier(0.5, 0, 1, 0.6) both;
  }

  .gira {
    animation: girar var(--duracion-caida) ease-out both;
  }

  @keyframes girar {
    from {
      transform: rotateY(90deg);
    }
  }

  /* Casillas cuadradas sobre tapete, con líneas finas entre ellas (Reversi, Damas…). */
  .cuadros {
    padding: calc(var(--lado-casilla) * 0.08);
    border-radius: 8px;
    background: #1d6b45;
    gap: 1px;
    grid-template-columns: repeat(var(--columnas), calc(var(--lado-casilla) - 1px));
    grid-template-rows: repeat(var(--filas), calc(var(--lado-casilla) - 1px));
    box-shadow:
      inset 0 0 0 2px #0e3d27,
      var(--sombra-alta);
  }

  .cuadros .casilla {
    width: 100%;
    height: 100%;
    border-radius: 0;
    padding: 9%;
    background: #23804f;
  }

  .cuadros button.casilla:hover,
  .cuadros button.casilla:active {
    background: #23804f;
  }

  .cuadros .casilla::before {
    inset: 50%;
    width: 0;
    height: 0;
    background: transparent;
    box-shadow: none;
  }

  /* Las jugables, con el punto clásico en el centro. */
  .cuadros .jugable::before {
    inset: auto;
    left: 50%;
    top: 50%;
    width: 22%;
    height: 22%;
    translate: -50% -50%;
    background: rgb(0 0 0 / 0.35);
    box-shadow: none;
  }

  .cuadros .jugable:hover::before,
  .cuadros .jugable:focus-visible::before {
    background: rgb(255 255 255 / 0.55);
  }

  /* Casillas claras y oscuras en tonos de madera (Damas). */
  .ajedrez {
    background: var(--madera-oscura);
    gap: 0;
    grid-template-columns: repeat(var(--columnas), var(--lado-casilla));
    grid-template-rows: repeat(var(--filas), var(--lado-casilla));
  }

  .ajedrez .casilla,
  .ajedrez button.casilla:hover,
  .ajedrez button.casilla:active {
    background: #e9d2a6;
  }

  .ajedrez .casilla.oscura,
  .ajedrez button.casilla.oscura:hover,
  .ajedrez button.casilla.oscura:active {
    background: #9a6a3c;
  }

  .ajedrez .jugable::before {
    background: rgb(255 255 255 / 0.45);
  }

  /* Con pieza encima, el punto no se vería: la casilla jugable lleva un marco. */
  .ajedrez .jugable:has(.pieza)::before {
    inset: 0;
    left: 0;
    top: 0;
    width: auto;
    height: auto;
    translate: none;
    background: transparent;
    box-shadow: inset 0 0 0 3px rgb(255 255 255 / 0.7);
  }

  /* La pieza elegida para mover (Ajedrez). */
  .ajedrez .casilla.elegida {
    box-shadow: inset 0 0 0 3px var(--acento);
  }

  /* La última jugada y el rey en jaque (Ajedrez). */
  .ajedrez .casilla.resaltada,
  .ajedrez button.casilla.resaltada:hover {
    background: #d8c25a;
  }

  .ajedrez .casilla.oscura.resaltada,
  .ajedrez button.casilla.oscura.resaltada:hover {
    background: #b39433;
  }

  .ajedrez .casilla.alerta,
  .ajedrez button.casilla.alerta:hover {
    background: radial-gradient(circle, #ff5a4a 0 35%, #c0392b 75%);
  }

  @keyframes caer {
    from {
      translate: 0 calc(-1 * var(--caida) * var(--lado-casilla));
    }
  }
</style>
