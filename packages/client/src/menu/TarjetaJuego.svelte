<script lang="ts">
  import Carta from '../cartas/Carta.svelte';
  import MiniaturaTablero from '../tablero/MiniaturaTablero.svelte';
  import { JUEGOS, type IdJuego } from '../sesion/juegos';
  import { T } from '../textos';
  import BotonFavorito from './BotonFavorito.svelte';
  import { CATALOGO } from './catalogo';

  interface Props {
    juego: IdJuego;
    elegir: (juego: IdJuego) => void;
  }

  let { juego, elegir }: Props = $props();

  const entrada = $derived(CATALOGO[juego]);
</script>

<!-- La estrella es un botón hermano, no anidado: HTML no permite un botón dentro de otro. -->
<div class="tarjeta">
  <button class="juego" onclick={() => elegir(juego)} data-testid="juego-{juego}">
    <span class="abanico" aria-hidden="true">
      {#if entrada.muestra.tipo === 'cartas'}
        {#each entrada.muestra.cartas as id (id)}
          <span class="hueco"><Carta {id} /></span>
        {/each}
      {:else}
        <span class="mini"><MiniaturaTablero juego={entrada.muestra.juego} /></span>
      {/if}
    </span>
    <span class="titulo">{JUEGOS[juego].nombre}</span>
    <span class="desc">{entrada.desc}</span>
    <span class="jugar">{T.menu.jugar}</span>
  </button>
  <span class="favorito"><BotonFavorito {juego} /></span>
</div>

<style>
  /* Una fila compacta: el abanico, el nombre con su descripción, la estrella y «Jugar». */
  .tarjeta {
    position: relative;
    display: flex;
  }

  .juego {
    flex: 1;
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto auto;
    column-gap: 12px;
    align-items: center;
    min-height: 76px;
    padding: 8px 56px 8px 10px;
    text-align: left;
    background: rgb(0 0 0 / 0.22);
  }

  .favorito {
    position: absolute;
    top: 50%;
    right: 6px;
    translate: 0 -50%;
  }

  .abanico {
    grid-row: 1 / 3;
    display: flex;
    height: 52px;
    padding: 0 4px;
  }

  .hueco {
    width: 32px;
    aspect-ratio: 100 / 140;
    display: block;
  }

  .mini {
    display: block;
    width: 60px;
    align-self: center;
  }

  .hueco + .hueco {
    margin-left: -18px;
  }

  .hueco:nth-child(1) {
    rotate: -10deg;
  }

  .hueco:nth-child(3) {
    rotate: 10deg;
  }

  .titulo {
    font-size: 1.05rem;
    font-weight: 700;
  }

  .desc {
    grid-column: 2;
    color: var(--texto-suave);
    font-size: 0.82rem;
    line-height: 1.25;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .jugar {
    grid-column: 3;
    grid-row: 1 / 3;
    padding: 6px 12px;
    border-radius: var(--radio);
    background: var(--acento);
    color: #2b2005;
    font-weight: 700;
    font-size: 0.9rem;
  }
</style>
