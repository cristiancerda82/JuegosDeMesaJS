<script lang="ts">
  import type { IdCarta } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { T } from '../textos';

  /**
   * Un montón de cartas boca abajo con su número de cartas. Puede tocarse (elegir un montón) y
   * cortarse: el usuario elige dónde con la barra y pulsa «Cortar aquí».
   */
  interface Props {
    cartas: readonly IdCarta[];
    etiqueta?: string;
    /** La carta de arriba, boca arriba; `null` (o sin ella) boca abajo. */
    arriba?: IdCarta | null;
    tocar?: () => void;
    marcado?: boolean;
    /** Cortar levantando `n` cartas de arriba; `minimo` cartas como poco en cada parte. */
    cortar?: (n: number) => void;
    minimo?: number;
    /** Cuántas cartas se pueden levantar como mucho (si no, todas menos minimo). */
    maximoCorte?: number | undefined;
    /** Otro color de dorso, para distinguir dos barajas. */
    dorso?: 'rojo' | 'azul' | null;
    /** Sin el número de cartas (lo cuenta el usuario). */
    sinCuenta?: boolean;
    testid?: string;
  }

  let {
    cartas,
    etiqueta,
    arriba = null,
    tocar,
    marcado = false,
    cortar,
    minimo = 1,
    maximoCorte,
    dorso = null,
    sinCuenta = false,
    testid = 'monton',
  }: Props = $props();

  /** Cuántas cartas se ven apiladas: da idea del grosor sin dibujar todas. */
  const capas = $derived(Math.min(cartas.length, Math.max(1, Math.ceil(cartas.length / 8))));
  const maximo = $derived(Math.min(maximoCorte ?? Infinity, cartas.length - minimo));
  let corte = $state(0);
  $effect(() => {
    // Al cambiar el montón, la barra vuelve al centro.
    corte = Math.min(maximo, Math.max(minimo, Math.round(cartas.length / 2)));
  });
  const puedeCortar = $derived(cortar !== undefined && maximo >= minimo);
</script>

{#snippet pila()}
  <span class="pila" style:--capas={capas}>
    {#if cartas.length === 0}
      <span class="vacio"></span>
    {:else}
      {#each { length: capas } as _, i (i)}
        <span class="capa" style:--i={i}>
          <Carta id={i === capas - 1 ? arriba : null} />
        </span>
      {/each}
    {/if}
  </span>
  {#if etiqueta}<span class="etiqueta">{etiqueta}</span>{/if}
  {#if !sinCuenta}<span class="cuenta" data-testid="{testid}-cuenta">{T.magia.cartasN(cartas.length)}</span>{/if}
{/snippet}

<div class="monton" data-dorso={dorso} data-testid={testid} data-cartas={cartas.length}>
  {#if tocar}
    <button type="button" class="tocable" class:marcado onclick={tocar} data-testid="{testid}-tocar">
      {@render pila()}
    </button>
  {:else}
    <div class="tocable" class:marcado>{@render pila()}</div>
  {/if}
  {#if cortar && puedeCortar}
    <label class="corte">
      <span class="oculto-visual">{T.magia.dondeCortar}</span>
      <input type="range" min={minimo} max={maximo} bind:value={corte} data-testid="{testid}-corte" />
    </label>
    <button type="button" onclick={() => cortar(corte)} data-testid="{testid}-cortar"
      >{T.magia.cortarAqui(corte)}</button
    >
  {/if}
</div>

<style>
  .monton {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .monton[data-dorso='rojo'] {
    --dorso: #9b2226;
    --dorso-claro: #c8553d;
  }

  .monton[data-dorso='azul'] {
    --dorso: #1d4f91;
    --dorso-claro: #3f74bd;
  }

  .tocable {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 6px;
    border-radius: var(--radio);
    background: none;
    border: 1px solid transparent;
  }

  .marcado {
    border-color: var(--acento);
  }

  .pila {
    position: relative;
    display: block;
    width: 64px;
    height: calc(64px * 1.4 + (var(--capas) - 1) * 3px);
  }

  .capa {
    position: absolute;
    left: 0;
    top: calc((var(--capas) - 1 - var(--i)) * 3px);
    width: 64px;
    aspect-ratio: 100 / 140;
  }

  .vacio {
    display: block;
    width: 64px;
    aspect-ratio: 100 / 140;
    border: 2px dashed rgb(255 255 255 / 0.3);
    border-radius: 7%;
  }

  .etiqueta {
    font-weight: 700;
  }

  .cuenta {
    font-size: 0.85rem;
    color: var(--texto-suave);
  }

  .corte input {
    width: min(260px, 70vw);
  }
</style>
