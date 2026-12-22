<script lang="ts">
  /**
   * El índice de reglas de un idioma (spec paginas-reglas, «Índice de reglas»): los juegos por
   * familias, en el orden del menú, con su descripción y su página.
   */
  interface JuegoIndice {
    readonly nombre: string;
    readonly descripcion: string;
    /** El enlace relativo a su página. */
    readonly href: string;
  }

  let {
    descripcion,
    familias,
  }: {
    descripcion: string;
    familias: readonly { readonly nombre: string; readonly juegos: readonly JuegoIndice[] }[];
  } = $props();
</script>

<p class="entrada">{descripcion}</p>
{#each familias as familia (familia.nombre)}
  <section class="seccion familia-indice" data-testid="familia-indice">
    <h2>{familia.nombre}</h2>
    <ul class="juegos-indice">
      {#each familia.juegos as juego (juego.href)}
        <li>
          <a href={juego.href}>{juego.nombre}</a>
          <span>{juego.descripcion}</span>
        </li>
      {/each}
    </ul>
  </section>
{/each}
