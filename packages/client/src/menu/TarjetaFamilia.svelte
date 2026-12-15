<script lang="ts">
  import Carta from '../cartas/Carta.svelte';
  import MiniaturaTablero from '../tablero/MiniaturaTablero.svelte';
  import { T } from '../textos';
  import { CATALOGO, type Familia, type IdFamilia, type Muestra } from './catalogo';
  import type { IdJuego } from '../sesion/juegos';

  interface Props {
    familia: Familia;
    /** Juegos de la familia que pasan el filtro, en orden. */
    juegos: readonly IdJuego[];
    abrir: () => void;
    /** El abanico de una familia sin juegos (la de los trucos de magia). */
    muestraPropia?: Muestra;
    /** El rótulo con el número de elementos, si no son juegos. */
    cuantos?: string;
  }

  let { familia, juegos, abrir, muestraPropia, cuantos }: Props = $props();

  // El abanico de la familia: la muestra de su primer juego.
  const muestra = $derived(muestraPropia ?? (juegos[0] ? CATALOGO[juegos[0]].muestra : null));

  /** Un color de acento por familia, para distinguirlas de un vistazo. */
  const COLORES: Record<IdFamilia, string> = {
    solitarios: '#7fb3ff',
    bazasPuntos: '#f2c14e',
    bazasContrato: '#e5675c',
    bazasEvitar: '#b48cff',
    combinaciones: '#5fd3a8',
    captura: '#ff9f5a',
    descarte: '#5ec8e5',
    envite: '#f07fb6',
    tablero: '#c98b4f',
    dados: '#a3d977',
    magia: '#d98cff',
  };
</script>

<button class="familia" style:--color-familia={COLORES[familia.id]} onclick={abrir} data-testid="familia-{familia.id}">
  <span class="abanico" aria-hidden="true">
    {#if muestra?.tipo === 'cartas'}
      {#each muestra.cartas as id (id)}
        <span class="hueco"><Carta {id} /></span>
      {/each}
    {:else if muestra?.tipo === 'tablero'}
      <span class="mini"><MiniaturaTablero juego={muestra.juego} /></span>
    {/if}
  </span>
  <span class="nombre">{familia.nombre}</span>
  <span class="cuantos">{cuantos ?? T.menu.juegosN(juegos.length)}</span>
</button>

<style>
  .familia {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 118px;
    padding: 10px 8px 10px;
    overflow: hidden;
    text-align: center;
    background:
      radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--color-familia) 22%, transparent), transparent 70%),
      rgb(0 0 0 / 0.25);
    border: 1px solid color-mix(in srgb, var(--color-familia) 45%, transparent);
    border-bottom: 3px solid var(--color-familia);
  }

  .familia:hover:not(:disabled) {
    background:
      radial-gradient(circle at 50% 0%, color-mix(in srgb, var(--color-familia) 32%, transparent), transparent 70%),
      rgb(0 0 0 / 0.3);
  }

  .abanico {
    display: flex;
    height: 52px;
    margin-bottom: 4px;
  }

  .hueco {
    width: 34px;
    aspect-ratio: 100 / 140;
    display: block;
  }

  .mini {
    display: block;
    width: 62px;
    align-self: center;
  }

  .hueco + .hueco {
    margin-left: -14px;
  }

  .hueco:nth-child(1) {
    rotate: -10deg;
  }

  .hueco:nth-child(3) {
    rotate: 10deg;
  }

  .nombre {
    font-size: 0.98rem;
    font-weight: 700;
    line-height: 1.15;
  }

  .cuantos {
    position: absolute;
    top: 6px;
    right: 6px;
    min-width: 24px;
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    color: #1b1b1b;
    background: var(--color-familia);
  }

  /* En el móvil, con once familias (la última, la de magia) en seis filas, las tarjetas son más
     bajas para que se vean todas sin desplazarse (spec mesa-cliente, «Menú principal compacto»). */
  @media (max-width: 560px) {
    .familia {
      min-height: 80px;
      padding: 6px;
    }

    .abanico {
      height: 30px;
      margin-bottom: 2px;
    }

    .hueco {
      width: 22px;
    }

    .hueco + .hueco {
      margin-left: -9px;
    }

    .mini {
      width: 40px;
    }

    .nombre {
      font-size: 0.92rem;
    }
  }
</style>
