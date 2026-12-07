<script lang="ts" generics="A">
  import { coordenadasMolino, LINEAS_MOLINO, PUNTOS_MOLINO } from '@juegos/engine';
  import Ficha from './Ficha.svelte';

  /**
   * El tablero del Molino (design de juego-molino, decisión 4): los tres cuadrados con sus líneas
   * y los 24 puntos, que se tocan. No sabe de reglas: la mesa dice qué hace cada punto.
   */
  interface Props {
    /** Dueño de la ficha de cada punto, o `null`. */
    puntos: readonly (number | null)[];
    /** La acción de tocar ese punto ahora, o `null`. */
    accionDe?: (punto: number) => A | null;
    /** Tocar un punto sin acción propia (elegir la ficha que se mueve). */
    elegir?: (punto: number) => void;
    jugar?: (accion: A) => void;
    /** Puntos que se pueden tocar aunque no tengan acción (fichas que se pueden mover). */
    elegibles?: readonly number[];
    /** La ficha elegida para mover. */
    elegido?: number | null;
    /** Puntos resaltados: el molino que se acaba de formar. */
    resaltados?: readonly number[];
    ultima?: number | null;
    nombreDe: (punto: number) => string;
    soloVer?: boolean;
    nombre?: string;
    testid?: string;
  }

  let {
    puntos,
    accionDe = () => null,
    elegir = () => {},
    jugar = () => {},
    elegibles = [],
    elegido = null,
    resaltados = [],
    ultima = null,
    nombreDe,
    soloVer = false,
    nombre,
    testid = 'tablero-molino',
  }: Props = $props();

  /** La posición de un punto en porcentaje del tablero (rejilla de 7 × 7 con margen). */
  const posicion = (p: number) => {
    const [x, y] = coordenadasMolino(p);
    return { x: 7 + (x * 86) / 6, y: 7 + (y * 86) / 6 };
  };
  const elegiblesSet = $derived(new Set(elegibles));
  const resaltadosSet = $derived(new Set(resaltados));

  function tocar(p: number) {
    const accion = accionDe(p);
    if (accion !== null) jugar(accion);
    else if (elegiblesSet.has(p)) elegir(p);
  }

  /** Flechas: el punto más cercano en esa dirección. */
  let botones: HTMLButtonElement[] = $state([]);
  function teclear(evento: KeyboardEvent, p: number) {
    const dir: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const d = dir[evento.key];
    if (!d) return;
    evento.preventDefault();
    const [x, y] = coordenadasMolino(p);
    let mejor: number | null = null;
    let distancia = Infinity;
    for (let q = 0; q < PUNTOS_MOLINO; q++) {
      const [qx, qy] = coordenadasMolino(q);
      const dx = qx - x;
      const dy = qy - y;
      if (dx * d[0] + dy * d[1] <= 0) continue;
      const dist = Math.abs(dx) + Math.abs(dy) + 2 * Math.abs(d[0] !== 0 ? dy : dx);
      if (dist < distancia) {
        distancia = dist;
        mejor = q;
      }
    }
    if (mejor !== null) botones[mejor]?.focus();
  }
</script>

<div class="molino" class:solo-ver={soloVer} role={soloVer ? 'img' : 'group'} aria-label={nombre} data-testid={testid}>
  <svg class="lineas" viewBox="0 0 100 100" aria-hidden="true">
    {#each LINEAS_MOLINO as [a, , c], i (i)}
      {@const pa = posicion(a)}
      {@const pc = posicion(c)}
      <line x1={pa.x} y1={pa.y} x2={pc.x} y2={pc.y} />
    {/each}
  </svg>
  {#each puntos as duenio, p (p)}
    {@const pos = posicion(p)}
    {@const accion = soloVer ? null : accionDe(p)}
    {#if soloVer}
      <span class="punto" style:left="{pos.x}%" style:top="{pos.y}%">
        {#if duenio !== null}<span class="pieza"><Ficha color={duenio} ganadora={resaltadosSet.has(p)} /></span>{/if}
      </span>
    {:else}
      <button
        bind:this={botones[p]}
        class="punto"
        class:jugable={accion !== null || elegiblesSet.has(p)}
        class:elegido={elegido === p}
        style:left="{pos.x}%"
        style:top="{pos.y}%"
        aria-label={nombreDe(p)}
        aria-disabled={accion === null && !elegiblesSet.has(p)}
        data-testid="{testid}-{p}"
        data-punto={p}
        data-jugada={accion !== null ? JSON.stringify(accion) : undefined}
        onclick={() => tocar(p)}
        onkeydown={(e) => teclear(e, p)}
      >
        {#if duenio !== null}
          <span class="pieza" data-testid="ficha-{p}" data-color={duenio}>
            <Ficha color={duenio} ganadora={resaltadosSet.has(p)} ultima={ultima === p} />
          </span>
        {/if}
      </button>
    {/if}
  {/each}
</div>

<style>
  .molino {
    position: relative;
    width: var(--lado-molino, min(90vw, 420px));
    aspect-ratio: 1;
    border-radius: 14px;
    background:
      repeating-linear-gradient(96deg, rgb(255 255 255 / 0.04) 0 3px, transparent 3px 11px),
      linear-gradient(160deg, var(--madera-clara), var(--madera) 55%, var(--madera-oscura));
    box-shadow:
      inset 0 2px 0 rgb(255 255 255 / 0.18),
      var(--sombra-alta);
    user-select: none;
    -webkit-user-select: none;
  }

  .solo-ver {
    box-shadow: var(--sombra);
  }

  .lineas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .lineas line {
    stroke: rgb(40 22 8 / 0.75);
    stroke-width: 1.1;
    stroke-linecap: round;
  }

  .punto {
    position: absolute;
    width: 11%;
    height: 11%;
    min-height: 0;
    translate: -50% -50%;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
  }

  /* El punto vacío del tablero. */
  .punto::before {
    content: '';
    position: absolute;
    inset: 34%;
    border-radius: 50%;
    background: rgb(40 22 8 / 0.8);
  }

  button.punto:hover,
  button.punto:active {
    background: transparent;
  }

  .jugable {
    cursor: pointer;
  }

  .jugable::before {
    inset: 22%;
    background: rgb(255 255 255 / 0.3);
    box-shadow: 0 0 0 2px rgb(255 255 255 / 0.6);
  }

  .elegido {
    outline: 3px solid var(--acento);
    outline-offset: 1px;
  }

  .punto:focus-visible {
    outline: 3px solid var(--acento);
  }

  .pieza {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    z-index: 1;
  }

  .jugable .pieza {
    filter: drop-shadow(0 0 4px rgb(255 255 255 / 0.8));
  }
</style>
