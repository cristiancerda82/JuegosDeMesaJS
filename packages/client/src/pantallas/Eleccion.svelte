<script lang="ts">
  import type { Snippet } from 'svelte';
  import { abrirCapa } from '../interfaz/capas';

  /**
   * Una opción con varios valores, plegada en una fila con su título y el valor elegido
   * (change opciones-compactas). Al tocarla se abre la lista: los mismos `<label>` con sus
   * radios que recibe como contenido, así que los `bind:group` no cambian. Al elegir un valor
   * se cierra; también con «Escape», al tocar fuera o con el botón atrás.
   */
  interface Props {
    titulo: string;
    /** `data-testid` de la lista; la fila lleva `fila-<testid>`. */
    testid?: string;
    children: Snippet;
  }

  let { titulo, testid, children }: Props = $props();

  let abierto = $state(false);
  let valor = $state('');
  let lista: HTMLFieldSetElement | undefined = $state();

  /** El texto del valor marcado: su `<b>` si lo tiene, o el texto de su `label`. */
  function leer() {
    const marcada = lista?.querySelector<HTMLInputElement>('input[type="radio"]:checked');
    const label = marcada?.closest('label');
    valor = (label?.querySelector('b')?.textContent ?? label?.textContent ?? '').trim();
  }

  // El valor cambia al elegir y cuando el contenido se rehace (otras opciones lo cambian).
  $effect(() => {
    if (!lista) return;
    leer();
    const observador = new MutationObserver(leer);
    observador.observe(lista, { childList: true, subtree: true, attributes: true });
    return () => observador.disconnect();
  });

  $effect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') abierto = false;
    };
    document.addEventListener('keydown', alTeclear);
    const bajaCapa = abrirCapa(() => (abierto = false));
    return () => {
      document.removeEventListener('keydown', alTeclear);
      bajaCapa();
    };
  });

  function alCambiar() {
    leer();
    abierto = false;
  }

  /** Tocar el valor que ya estaba elegido también cierra la lista (no hay `change`). */
  $effect(() => {
    if (!lista) return;
    const alPulsar = (e: MouseEvent) => {
      if ((e.target as HTMLElement).matches('input[type="radio"]')) abierto = false;
    };
    lista.addEventListener('click', alPulsar);
    return () => lista?.removeEventListener('click', alPulsar);
  });
</script>

<div class="eleccion" class:abierto>
  <button
    type="button"
    class="fila"
    aria-expanded={abierto}
    onclick={() => (abierto = !abierto)}
    data-testid={testid ? `fila-${testid}` : undefined}
  >
    <span class="titulo">{titulo}</span>
    <span class="valor">{valor}</span>
    <span class="flecha" aria-hidden="true">▾</span>
  </button>
  {#if abierto}
    <button type="button" class="velo" aria-label={titulo} tabindex="-1" onclick={() => (abierto = false)}
    ></button>
  {/if}
  <fieldset bind:this={lista} data-testid={testid} onchange={alCambiar}>
    <legend>{titulo}</legend>
    {@render children()}
  </fieldset>
</div>

<style>
  .eleccion {
    position: relative;
  }

  .fila {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 48px;
    padding: 8px 14px;
    border-radius: 12px;
    text-align: left;
    background: rgb(0 0 0 / 0.22);
    border: 1px solid rgb(255 255 255 / 0.14);
  }

  .titulo {
    flex: 1;
    min-width: 0;
    color: var(--texto-suave);
  }

  .valor {
    font-weight: 700;
    color: var(--texto);
    text-align: right;
  }

  .flecha {
    color: var(--acento);
    transition: rotate 150ms;
  }

  .abierto .flecha {
    rotate: 180deg;
  }

  /* Abierta, la fila queda por encima del velo: tocarla otra vez la cierra. */
  .abierto .fila {
    position: relative;
    z-index: 1600;
  }

  /* Plegada, la lista no se ve; los radios siguen en la página con su valor. */
  fieldset {
    display: none;
    margin: 0;
  }

  .abierto fieldset {
    display: grid;
    gap: 2px;
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    z-index: 1600;
    max-height: min(60vh, 420px);
    overflow-y: auto;
    padding: 8px;
    border-radius: 14px;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.22);
    box-shadow: var(--sombra-alta);
  }

  legend {
    padding: 4px 8px;
    font-weight: 700;
    color: var(--acento);
  }

  /* En el móvil, la lista es una hoja anclada abajo. */
  @media (max-width: 600px) {
    .abierto fieldset {
      position: fixed;
      top: auto;
      bottom: 0;
      left: 0;
      right: 0;
      max-height: 70dvh;
      padding: 12px 12px calc(16px + var(--zona-abajo));
      border-radius: 18px 18px 0 0;
    }

    .abierto legend {
      float: left;
      width: 100%;
      padding: 0 8px 8px;
    }
  }

  fieldset :global(label) {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding: 6px 10px;
    border-radius: 10px;
    cursor: pointer;
  }

  fieldset :global(label:has(input:checked)) {
    background: rgb(242 193 78 / 0.16);
  }

  .velo {
    position: fixed;
    inset: 0;
    z-index: 1550;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: rgb(0 0 0 / 0.35);
  }
</style>
