<script lang="ts" generics="A">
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
    testid = 'tablero',
  }: Props = $props();

  /** Casillas en el orden en que se pintan: de la fila de arriba a la de abajo. */
  const orden = $derived(
    Array.from({ length: filas * columnas }, (_, k) => {
      const fila = filas - 1 - Math.floor(k / columnas);
      return fila * columnas + (k % columnas);
    }),
  );
  const ganadorasSet = $derived(new Set(ganadoras));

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
      mover(casilla, d[0], d[1]);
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
      <span class="casilla">
        {#if duenio !== null}
          <span class="pieza"><Ficha color={duenio} ganadora={ganadorasSet.has(casilla)} ultima={casilla === ultima} /></span>
        {/if}
      </span>
    {:else}
      {@const accion = accionDe(casilla)}
      <button
        bind:this={botones[casilla]}
        class="casilla"
        class:jugable={accion !== null}
        tabindex={casilla === casillaConFoco ? 0 : -1}
        aria-label={nombreDe(casilla)}
        aria-disabled={accion === null}
        data-testid="{testid}-{casilla}"
        data-casilla={casilla}
        data-jugada={accion !== null ? JSON.stringify(accion) : undefined}
        onclick={() => tocar(casilla)}
        onkeydown={(e) => teclear(e, casilla)}
      >
        {#if duenio !== null}
          <span
            class="pieza"
            class:cae={caida && casilla === ultima}
            style:--caida={filas - fila}
            data-testid="ficha-{casilla}"
          >
            <Ficha color={duenio} ganadora={ganadorasSet.has(casilla)} ultima={casilla === ultima} />
          </span>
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

  @keyframes caer {
    from {
      translate: 0 calc(-1 * var(--caida) * var(--lado-casilla));
    }
  }
</style>
