<script lang="ts">
  import type { SalaAbierta } from '@juegos/server/protocolo';
  import { JUEGOS } from '../sesion/juegos';
  import { T } from '../textos';
  import CuentaAtras from './CuentaAtras.svelte';

  /**
   * Las salas que esperan jugadores (change salas-abiertas): el juego, el anfitrión, cuántos
   * faltan y la cuenta atrás, con «Unirme».
   */
  interface Props {
    salas: readonly SalaAbierta[];
    /** Hay un nombre válido para entrar. */
    conNombre: boolean;
    unirse: (codigo: string) => void;
  }

  let { salas, conNombre, unirse }: Props = $props();
</script>

<section class="abiertas" data-testid="partidas-abiertas">
  <h2>{T.red.abiertas.titulo}</h2>
  {#if salas.length === 0}
    <p class="nota">{T.red.abiertas.vacio}</p>
  {:else}
    {#if !conNombre}<p class="nota">{T.red.abiertas.sinNombre}</p>{/if}
    <ul>
      {#each salas as s (s.codigo)}
        <li data-testid="abierta-{s.codigo}">
          <span class="juego">{JUEGOS[s.juego].nombre}</span>
          <span class="de">{T.red.abiertas.de(s.anfitrion)}</span>
          <span class="faltan">{T.red.abiertas.faltan(s.asientos - s.ocupados)}</span>
          <span class="cuenta"><CuentaAtras ms={s.quedanMs} /></span>
          <button
            class="principal"
            disabled={!conNombre}
            onclick={() => unirse(s.codigo)}
            data-testid="unirme-{s.codigo}">{T.red.abiertas.unirme}</button
          >
        </li>
      {/each}
    </ul>
  {/if}
</section>

<style>
  .abiertas {
    display: grid;
    gap: 8px;
    padding: 14px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.18);
  }

  h2 {
    margin: 0;
    font-size: 1.1rem;
  }

  .nota {
    margin: 0;
    color: var(--texto-suave);
    font-size: 0.9rem;
  }

  ul {
    display: grid;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 10px;
    min-height: 48px;
    padding: 4px 6px 4px 12px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.2);
  }

  .juego {
    font-weight: 700;
  }

  .de,
  .faltan {
    color: var(--texto-suave);
    font-size: 0.9rem;
  }

  .faltan {
    padding: 1px 8px;
    border-radius: 999px;
    color: #2b2005;
    background: var(--acento);
    font-weight: 700;
    font-size: 0.8rem;
  }

  li button {
    margin-left: auto;
    min-height: 40px;
    padding: 4px 14px;
  }
</style>
