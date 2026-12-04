<script lang="ts">
  import type { Snippet } from 'svelte';
  import { T } from '../textos';

  /**
   * Una opción de sí o no en una línea (change opciones-compactas): el título, la casilla que
   * recibe como contenido, con aspecto de interruptor, y la explicación tras el botón «i».
   */
  interface Props {
    titulo: string;
    descripcion?: string;
    children: Snippet;
  }

  let { titulo, descripcion, children }: Props = $props();

  let ver = $state(false);
</script>

<div class="interruptor">
  <label class="linea">
    <span class="titulo">{titulo}</span>
    {@render children()}
  </label>
  {#if descripcion}
    <button
      type="button"
      class="info"
      aria-expanded={ver}
      aria-label={T.opciones.masInfo(titulo)}
      onclick={() => (ver = !ver)}>i</button
    >
    {#if ver}
      <p class="descripcion">{descripcion}</p>
    {/if}
  {/if}
</div>

<style>
  .interruptor {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 8px;
    padding: 4px 6px 4px 14px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.22);
    border: 1px solid rgb(255 255 255 / 0.14);
  }

  .linea {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    cursor: pointer;
  }

  .titulo {
    flex: 1;
    min-width: 0;
  }

  /* La casilla, con aspecto de interruptor. */
  .linea :global(input[type='checkbox']) {
    appearance: none;
    flex: none;
    position: relative;
    width: 46px;
    height: 26px;
    margin: 0;
    border-radius: 13px;
    background: rgb(255 255 255 / 0.22);
    cursor: pointer;
    transition: background 150ms;
  }

  .linea :global(input[type='checkbox'])::after {
    content: '';
    position: absolute;
    top: 3px;
    left: 3px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--texto);
    transition: translate 150ms;
  }

  .linea :global(input[type='checkbox']:checked) {
    background: var(--acento);
  }

  .linea :global(input[type='checkbox']:checked)::after {
    translate: 20px 0;
    background: #2b2005;
  }

  .linea :global(input[type='checkbox']:focus-visible) {
    outline: 2px solid var(--resalte);
    outline-offset: 2px;
  }

  .linea :global(input[type='checkbox']:disabled) {
    opacity: 0.45;
  }

  .info {
    flex: none;
    width: 32px;
    height: 32px;
    padding: 0;
    border-radius: 50%;
    font-style: italic;
    font-weight: 700;
  }

  .descripcion {
    flex-basis: 100%;
    margin: 0 0 6px;
    font-size: 0.9rem;
    color: var(--texto-suave);
  }
</style>
