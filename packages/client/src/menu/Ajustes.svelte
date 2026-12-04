<script lang="ts">
  import SelectorTemas from '../cartas/SelectorTemas.svelte';
  import { cambiarIdioma } from '../idioma';
  import { abrirCapa } from '../interfaz/capas';
  import { VELOCIDADES, type Velocidad } from '../ritmo/ritmo';
  import { ritmo } from '../ritmo/ritmo.svelte';
  import { IDIOMAS_DISPONIBLES, idiomaActivo, T, type Idioma } from '../textos';

  /**
   * El botón ⚙ del menú y su hoja de ajustes (change opciones-compactas): el dorso, la velocidad
   * de las jugadas, el idioma y el diseño de las cartas.
   */
  interface Props {
    dorso: string;
    cambiarDorso: (dorso: string) => void;
  }

  let { dorso, cambiarDorso }: Props = $props();

  let abierta = $state(false);
  let verDiseno = $state(false);

  $effect(() => (abierta ? abrirCapa(() => (abierta = false)) : undefined));

  function alTeclear(ev: KeyboardEvent) {
    if (ev.key === 'Escape' && abierta) abierta = false;
  }
</script>

<svelte:window onkeydown={alTeclear} />

<button
  type="button"
  class="icono"
  aria-label={T.menu.ajustes}
  title={T.menu.ajustes}
  aria-expanded={abierta}
  onclick={() => (abierta = !abierta)}
  data-testid="abrir-ajustes"><span aria-hidden="true">⚙</span></button
>

{#if abierta}
  <button type="button" class="velo" tabindex="-1" aria-label={T.menu.cerrarPanel} onclick={() => (abierta = false)}
  ></button>
  <div class="hoja" role="dialog" aria-labelledby="titulo-ajustes" data-testid="panel-ajustes">
    <header>
      <h2 id="titulo-ajustes">{T.menu.ajustes}</h2>
      <button type="button" class="cerrar" onclick={() => (abierta = false)} aria-label={T.menu.cerrarPanel}>✕</button>
    </header>
    <label class="ajuste">
      <span>{T.menu.dorso}</span>
      <select value={dorso} onchange={(e) => cambiarDorso(e.currentTarget.value)} data-testid="dorso">
        {#each Object.entries(T.dorsos) as [valor, texto] (valor)}
          <option value={valor}>{texto}</option>
        {/each}
      </select>
    </label>
    <label class="ajuste">
      <span>{T.menu.velocidad}</span>
      <select
        data-testid="velocidad"
        value={ritmo.velocidad}
        onchange={(e) => ritmo.elegir(e.currentTarget.value as Velocidad)}
      >
        {#each VELOCIDADES as v (v)}
          <option value={v}>{T.velocidades[v]}</option>
        {/each}
      </select>
    </label>
    {#if IDIOMAS_DISPONIBLES.length > 1}
      <label class="ajuste">
        <span>{T.menu.idioma}</span>
        <select
          data-testid="idioma"
          value={idiomaActivo}
          onchange={(e) => cambiarIdioma(e.currentTarget.value as Idioma)}
        >
          <!-- Cada idioma con su nombre en su propio idioma (spec idiomas, design, decisión 4). -->
          {#each IDIOMAS_DISPONIBLES as i (i.id)}
            <option value={i.id} lang={i.id}>{i.nombre}</option>
          {/each}
        </select>
      </label>
    {/if}
    <!-- Las vistas previas solo se montan al abrir: así no se descargan todos los temas. -->
    <details class="diseno" data-testid="diseno-cartas" bind:open={verDiseno}>
      <summary>{T.cartas.diseno}</summary>
      {#if verDiseno}<SelectorTemas />{/if}
    </details>
  </div>
{/if}

<style>
  .icono {
    flex: none;
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 50%;
    font-size: 1.3rem;
    line-height: 1;
    color: var(--acento);
  }

  .velo {
    position: fixed;
    inset: 0;
    z-index: 1500;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: rgb(0 0 0 / 0.45);
  }

  .hoja {
    position: fixed;
    left: 50%;
    bottom: 0;
    translate: -50% 0;
    z-index: 1600;
    display: grid;
    gap: 10px;
    width: min(100%, 520px);
    max-height: 85dvh;
    overflow-y: auto;
    padding: 14px 16px calc(18px + var(--zona-abajo));
    border-radius: 18px 18px 0 0;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.22);
    box-shadow: var(--sombra-alta);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  h2 {
    font-size: 1.15rem;
  }

  .cerrar {
    min-width: 44px;
    padding: 0;
  }

  .ajuste {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 48px;
    padding: 4px 6px 4px 14px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.22);
  }

  select {
    min-height: 40px;
    padding: 4px 8px;
    border-radius: 8px;
    background: rgb(0 0 0 / 0.3);
    border: 1px solid rgb(255 255 255 / 0.25);
  }

  .diseno {
    padding: 10px 14px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.22);
  }

  .diseno summary {
    min-height: 32px;
    cursor: pointer;
    font-weight: 600;
  }

  .diseno[open] summary {
    margin-bottom: 10px;
  }
</style>
