<script lang="ts">
  import Ejemplo from '../ayuda/Ejemplo.svelte';
  import type { SeccionGuia } from '../ayuda/secciones';
  import { MARCA_ANUNCIO } from './plantilla';

  /**
   * El contenido de la página de reglas de un juego (spec paginas-reglas; change web-seo, design,
   * decisión 2): las secciones de su guía con los mismos ejemplos, y la historia abierta. Se pinta
   * en el build, sin JavaScript en la página.
   */
  let { secciones }: { secciones: readonly SeccionGuia[] } = $props();

  /** Tras la segunda sección puede ir un anuncio, si la web se compila con ellos. */
  const ANUNCIO_TRAS = 1;
</script>

{#each secciones as seccion, i (i)}
  {#if seccion.plegada}
    <details class="plegada" data-testid="historia" open>
      <summary>{seccion.titulo}</summary>
      {#each seccion.texto as parrafo, j (j)}
        <p>{parrafo}</p>
      {/each}
    </details>
  {:else}
    <section class="seccion">
      {#if seccion.titulo}<h2>{seccion.titulo}</h2>{/if}
      {#each seccion.texto as parrafo, j (j)}
        <p>{parrafo}</p>
      {/each}
      {#each seccion.resueltos as { clave, ejemplo } (clave)}
        <Ejemplo {clave} {ejemplo} />
      {/each}
    </section>
  {/if}
  {#if i === ANUNCIO_TRAS}{@html MARCA_ANUNCIO}{/if}
{/each}
{@html MARCA_ANUNCIO}
