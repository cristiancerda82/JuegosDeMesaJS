<script lang="ts">
  import Ejemplo from '../ayuda/Ejemplo.svelte';
  import { seccionesGuia, type SeccionGuia } from '../ayuda/secciones';
  import { abrirCapa } from '../interfaz/capas';
  import { JUEGOS, type IdJuego } from '../sesion/juegos';
  import { rutaJuego } from '../reglas/rutas';
  import { URL_PUBLICA } from '../sitio';
  import { idiomaActivo, T } from '../textos';

  interface Props {
    /** Un juego, o 'red' para la ayuda de jugar en red. */
    juego: IdJuego | 'red';
    cerrar: () => void;
    /** Solo esta sección (la regla de un mensaje del modo asistido), con «Ver la guía completa». */
    seccion?: number | null;
  }

  let { juego, cerrar, seccion = null }: Props = $props();

  // svelte-ignore state_referenced_locally
  let completa = $state(seccion === null);

  const todas = $derived(seccionesGuia(juego));
  const secciones = $derived(
    completa || seccion === null ? todas : todas.slice(seccion, seccion + 1).map(({ plegada: _, ...s }): SeccionGuia => s),
  );

  /** La página de reglas del juego en la web, en el idioma de la app (change web-seo). */
  const enLaWeb = $derived(
    juego === 'red' ? null : new URL(rutaJuego(idiomaActivo, JUEGOS[juego].nombre), URL_PUBLICA).toString(),
  );

  let dialogo: HTMLDialogElement | undefined = $state();
  $effect(() => {
    dialogo?.showModal();
  });
  // El botón atrás de Android cierra la guía (design, decisión 9).
  $effect(() => abrirCapa(() => dialogo?.close()));
</script>

<dialog
  bind:this={dialogo}
  class="ayuda"
  aria-labelledby="ayuda-titulo"
  data-testid="como-se-juega"
  onclose={cerrar}
  onclick={(e) => e.target === dialogo && dialogo.close()}
>
  <div class="contenido">
    <h2 id="ayuda-titulo">{T.ayuda.titulo[juego]}</h2>

    {#each secciones as seccion, i (i)}
      {#if seccion.plegada}
        <details class="plegada" data-testid="historia">
          <summary>{seccion.titulo}</summary>
          {#each seccion.texto as parrafo, j (j)}
            <p>{parrafo}</p>
          {/each}
        </details>
      {:else}
        <section>
          {#if seccion.titulo}<h3>{seccion.titulo}</h3>{/if}
          {#each seccion.texto as parrafo, j (j)}
            <p>{parrafo}</p>
          {/each}

          {#each seccion.resueltos as { clave, ejemplo } (clave)}
            <Ejemplo {clave} {ejemplo} />
          {/each}
        </section>
      {/if}
    {/each}

    {#if enLaWeb && completa}
      <p class="en-la-web">
        <a href={enLaWeb} target="_blank" rel="noopener" data-testid="reglas-en-la-web">{T.reglas.verEnLaWeb}</a>
      </p>
    {/if}
  </div>

  <form method="dialog" class="pie">
    {#if !completa}
      <button type="button" onclick={() => (completa = true)} data-testid="guia-completa">{T.asistente.guiaCompleta}</button>
    {/if}
    <button class="principal" data-testid="cerrar-ayuda">{T.ayuda.cerrar}</button>
  </form>
</dialog>

<style>
  .ayuda {
    width: min(100% - 24px, 560px);
    max-height: min(var(--alto-pantalla) - 24px, 760px);
    padding: 0;
    border: 1px solid rgb(255 255 255 / 0.2);
    border-radius: 16px;
    color: var(--texto);
    background: var(--tapete-oscuro);
    box-shadow: var(--sombra-alta);
    display: flex;
    flex-direction: column;
  }

  .ayuda:not([open]) {
    display: none;
  }

  .ayuda::backdrop {
    background: rgb(0 0 0 / 0.55);
  }

  .contenido {
    overflow-y: auto;
    padding: 20px 20px 8px;
  }

  h2 {
    font-size: 1.35rem;
    margin-bottom: 4px;
  }

  h3 {
    margin: 16px 0 4px;
    font-size: 1.02rem;
    color: var(--acento);
  }

  .plegada {
    margin-top: 16px;
    padding-top: 8px;
    border-top: 1px solid rgb(255 255 255 / 0.12);
  }

  .plegada summary {
    cursor: pointer;
    font-size: 1.02rem;
    font-weight: bold;
    color: var(--acento);
    padding: 4px 0;
  }

  .plegada summary:focus-visible {
    outline: 2px solid var(--acento);
    outline-offset: 2px;
  }

  p {
    margin: 6px 0;
    line-height: 1.45;
  }

  .en-la-web {
    margin-top: 16px;
  }

  .en-la-web a {
    color: var(--acento);
  }

  .pie {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 20px 16px;
    border-top: 1px solid rgb(255 255 255 / 0.12);
  }
</style>
