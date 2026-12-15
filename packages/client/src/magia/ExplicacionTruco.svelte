<script lang="ts">
  import { T } from '../textos';
  import { EJEMPLOS } from './ejemplos';
  import type { IdTruco } from './trucos';

  /**
   * «Aprende el truco» (design, decisión 5): cómo hacerlo con una baraja de verdad, por secciones
   * fijas. El secreto lleva un ejemplo con números que un test comprueba con el motor.
   */
  interface Props {
    truco: IdTruco;
  }

  let { truco }: Props = $props();

  const explicacion = $derived(T.magia.trucos[truco].explicacion);
  const secreto = $derived(
    (explicacion.secreto as (e: unknown) => readonly string[])(EJEMPLOS[truco]),
  );
</script>

<article class="explicacion" data-testid="explicacion">
  <section data-testid="seccion-efecto">
    <h2>{T.magia.secciones.efecto}</h2>
    <p>{explicacion.efecto}</p>
  </section>
  <section data-testid="seccion-necesario">
    <h2>{T.magia.secciones.necesario}</h2>
    <p>{explicacion.necesario}</p>
  </section>
  <section data-testid="seccion-pasos">
    <h2>{T.magia.secciones.pasos}</h2>
    <ol>
      {#each explicacion.pasos as paso, i (i)}<li>{paso}</li>{/each}
    </ol>
  </section>
  <section data-testid="seccion-secreto">
    <h2>{T.magia.secciones.secreto}</h2>
    {#each secreto as parrafo, i (i)}<p>{parrafo}</p>{/each}
  </section>
  <section data-testid="seccion-consejos">
    <h2>{T.magia.secciones.consejos}</h2>
    <ul>
      {#each explicacion.consejos as consejo, i (i)}<li>{consejo}</li>{/each}
    </ul>
  </section>
</article>

<style>
  .explicacion {
    display: flex;
    flex-direction: column;
    gap: 6px;
    line-height: 1.45;
  }

  h2 {
    margin: 12px 0 4px;
    font-size: 1.1rem;
    color: var(--acento);
  }

  p {
    margin: 0 0 8px;
  }

  ol,
  ul {
    margin: 0;
    padding-left: 1.4em;
  }

  li + li {
    margin-top: 6px;
  }
</style>
