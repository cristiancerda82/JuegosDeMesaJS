<script lang="ts">
  import type { Snippet } from 'svelte';
  import { T } from '../textos';

  /**
   * Un paso de un truco (design, decisión 4): la instrucción, los controles que necesita y el
   * botón para seguir. En el último, «Otra vez» y, si el truco descubre una carta, «No era mi
   * carta», que explica qué paso suele fallar.
   */
  interface Props {
    instruccion: string;
    children?: Snippet;
    /** Seguir al paso siguiente; sin él no hay botón. */
    sigue?: (() => void) | null;
    textoSigue?: string;
    /** Deja el botón de seguir desactivado (falta algo por hacer). */
    bloqueado?: boolean;
    /** El último paso del truco. */
    final?: boolean;
    otraVez?: () => void;
    /** Qué suele fallar, si el truco descubre algo que el usuario puede no reconocer. */
    fallo?: string | null;
  }

  let {
    instruccion,
    children,
    sigue = null,
    textoSigue,
    bloqueado = false,
    final = false,
    otraVez,
    fallo = null,
  }: Props = $props();

  let verFallo = $state(false);
</script>

<section class="paso" class:final data-testid="paso">
  <p class="instruccion" aria-live="polite" data-testid="instruccion">{instruccion}</p>
  {#if children}
    <div class="controles">{@render children()}</div>
  {/if}
  <div class="botones">
    {#if sigue}
      <button class="principal" disabled={bloqueado} onclick={sigue} data-testid="sigue"
        >{textoSigue ?? T.magia.sigue}</button
      >
    {/if}
    {#if final}
      <button class="principal" onclick={otraVez} data-testid="otra-vez">{T.magia.otraVez}</button>
      {#if fallo}
        <button onclick={() => (verFallo = !verFallo)} aria-expanded={verFallo} data-testid="no-era"
          >{T.magia.noEra}</button
        >
      {/if}
    {/if}
  </div>
  {#if final && fallo && verFallo}
    <p class="fallo" role="status" data-testid="fallo">{fallo}</p>
  {/if}
</section>

<style>
  .paso {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .instruccion {
    margin: 0;
    padding: 10px 14px;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.25);
    font-size: 1.05rem;
    line-height: 1.4;
    white-space: pre-line;
  }

  .final .instruccion {
    border: 1px solid var(--acento);
  }

  .controles {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .botones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  .fallo {
    margin: 0;
    padding: 10px 14px;
    border-radius: var(--radio);
    background: rgb(229 103 92 / 0.2);
    border: 1px solid var(--peligro);
  }
</style>
