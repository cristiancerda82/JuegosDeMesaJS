<script lang="ts">
  import { anuncios } from '../anuncios/anuncios.svelte';
  import AccesosRapidos from '../menu/AccesosRapidos.svelte';
  import Ajustes from '../menu/Ajustes.svelte';
  import {
    coincideBusqueda,
    FAMILIA_MAGIA,
    FAMILIAS,
    juegosDeFamilia,
    juegosEnOrden,
    normalizar,
    pasaFiltro,
  } from '../menu/catalogo';
  import { navegacion } from '../menu/navegacion.svelte';
  import { preferencias } from '../menu/preferencias.svelte';
  import TarjetaFamilia from '../menu/TarjetaFamilia.svelte';
  import TarjetaJuego from '../menu/TarjetaJuego.svelte';
  import TarjetaTruco from '../magia/TarjetaTruco.svelte';
  import { coincideTruco, TRUCOS, type IdTruco } from '../magia/trucos';
  import { pwa } from '../pwa/registro.svelte';
  import type { Guardado } from '../sesion/guardado';
  import { JUEGOS, type IdJuego } from '../sesion/juegos';
  import { idiomaActivo, T } from '../textos';
  import { ENLACE_PLAY, esNativa } from '../plataforma';

  interface Props {
    guardado: Guardado | null;
    aviso: string | null;
    dorso: string;
    elegir: (juego: IdJuego) => void;
    abrirTruco: (truco: IdTruco) => void;
    continuar: () => void;
    descartar: () => void;
    cambiarDorso: (dorso: string) => void;
    verCartas: () => void;
    verEstadisticas: () => void;
    jugarEnRed: () => void;
    /** Código de la sala en red de la que se viene (al recargar), o 
ull. */
    salaRed: string | null;
    volverSala: () => void;
  }

  let {
    guardado,
    aviso,
    dorso,
    elegir,
    abrirTruco,
    continuar,
    descartar,
    cambiarDorso,
    verCartas,
    verEstadisticas,
    jugarEnRed,
    salaRed,
    volverSala,
  }: Props = $props();

  const filtros = ['todas', 'espanola', 'francesa', 'otros'] as const;

  /** Juegos de cada familia que pasan el filtro; las familias vacías no se muestran. */
  const familias = $derived(
    FAMILIAS.map((f) => ({
      familia: f,
      juegos: juegosDeFamilia(f.id).filter((id) => pasaFiltro(id, preferencias.filtro)),
    })).filter((f) => f.juegos.length > 0),
  );

  const busqueda = $derived(normalizar(navegacion.busqueda));

  const resultados = $derived(
    busqueda === ''
      ? []
      : juegosEnOrden().filter(
          (id) => pasaFiltro(id, preferencias.filtro) && coincideBusqueda(JUEGOS[id].nombre, busqueda, id),
        ),
  );

  /** Los trucos que encuentra la búsqueda: con cualquier filtro de baraja. */
  const trucosEncontrados = $derived(TRUCOS.filter((t) => coincideTruco(t.id, busqueda)));

  /** La familia abierta, si sigue teniendo juegos con el filtro actual. */
  const abierta = $derived(familias.find((f) => f.familia.id === navegacion.familia) ?? null);
</script>

<main class="menu">
  <header>
    <div class="marca">
      <h1>{T.app.titulo}</h1>
      <p>{T.app.subtitulo}</p>
    </div>
    <AccesosRapidos {elegir} />
    <Ajustes {dorso} {cambiarDorso} />
  </header>

  {#if aviso}
    <p class="aviso" role="alert">{aviso}</p>
  {/if}

  {#if guardado}
    <section class="retomar" data-testid="retomar">
      <div>
        <h2>{T.menu.retomarTitulo}</h2>
        <p>{T.menu.retomar(JUEGOS[guardado.juego].nombre)}</p>
      </div>
      <div class="botones">
        <button class="principal" onclick={continuar}>{T.menu.continuar}</button>
        <button onclick={descartar}>{T.menu.descartar}</button>
      </div>
    </section>
  {/if}

  {#if salaRed}
    <section class="retomar" data-testid="volver-sala">
      <div>
        <h2>{T.menu.volverSala}</h2>
        <p>{T.menu.volverSalaDesc(salaRed)}</p>
      </div>
      <div class="botones">
        <button class="principal" onclick={volverSala}>{T.menu.volverSala}</button>
      </div>
    </section>
  {/if}

  <button class="en-red" onclick={jugarEnRed} title={T.menu.enRedDesc} data-testid="jugar-en-red">
    <span class="icono-red" aria-hidden="true">👥</span>
    <span>{T.menu.enRed}</span>
    <span class="flecha" aria-hidden="true">›</span>
  </button>

  <div class="buscador">
    <label class="buscar">
      <span class="oculto-visual">{T.menu.buscar}</span>
      <input
        type="search"
        placeholder={T.menu.buscarEjemplo}
        bind:value={navegacion.busqueda}
        autocomplete="off"
        data-testid="buscar"
      />
    </label>
    <div class="filtros" role="group" aria-label={T.menu.baraja}>
      {#each filtros as f (f)}
        <button
          type="button"
          class="filtro"
          aria-pressed={preferencias.filtro === f}
          onclick={() => preferencias.cambiarFiltro(f)}
          data-testid="filtro-{f}">{T.menu.filtros[f]}</button
        >
      {/each}
    </div>
  </div>

  {#if busqueda !== ''}
    <h2 class="elegir" aria-live="polite">{T.menu.resultados(resultados.length + trucosEncontrados.length)}</h2>
    {#if resultados.length + trucosEncontrados.length === 0}
      <p class="sin-resultados" data-testid="sin-resultados">{T.menu.sinResultados(navegacion.busqueda.trim())}</p>
    {:else}
      <div class="juegos">
        {#each resultados as juego (juego)}
          <TarjetaJuego {juego} {elegir} />
        {/each}
        {#each trucosEncontrados as truco (truco.id)}
          <TarjetaTruco {truco} abrir={abrirTruco} />
        {/each}
      </div>
    {/if}
  {:else if navegacion.familia === 'magia'}
    <div class="cabecera-familia">
      <button type="button" class="volver" onclick={() => (navegacion.familia = null)} data-testid="volver-familias">
        ‹ {T.menu.volverFamilias}
      </button>
      <h2>{FAMILIA_MAGIA.nombre}</h2>
    </div>
    <div class="juegos">
      {#each TRUCOS as truco (truco.id)}
        <TarjetaTruco {truco} abrir={abrirTruco} />
      {/each}
    </div>
  {:else if abierta}
    <div class="cabecera-familia">
      <button type="button" class="volver" onclick={() => (navegacion.familia = null)} data-testid="volver-familias">
        ‹ {T.menu.volverFamilias}
      </button>
      <h2>{abierta.familia.nombre}</h2>
    </div>
    <div class="juegos">
      {#each abierta.juegos as juego (juego)}
        <TarjetaJuego {juego} {elegir} />
      {/each}
    </div>
  {:else}
    <h2 class="elegir">{T.menu.elegir}</h2>
    <div class="familias">
      {#each familias as f (f.familia.id)}
        <TarjetaFamilia familia={f.familia} juegos={f.juegos} abrir={() => (navegacion.familia = f.familia.id)} />
      {/each}
      <!-- Los trucos de magia, la última familia: con cualquier filtro de baraja. -->
      <TarjetaFamilia
        familia={FAMILIA_MAGIA}
        juegos={[]}
        muestraPropia={{ tipo: 'cartas', cartas: TRUCOS[0]!.muestra }}
        cuantos={T.menu.trucosN(TRUCOS.length)}
        abrir={() => (navegacion.familia = 'magia')}
      />
    </div>
  {/if}

  <footer>
    <nav class="pie">
      <button class="enlace" onclick={verEstadisticas} data-testid="ver-estadisticas"
        ><span aria-hidden="true">📊</span> {T.menu.estadisticas}</button
      >
      <button class="enlace" onclick={verCartas} title={T.menu.verCartas} data-testid="ver-cartas"
        ><span aria-hidden="true">🃏</span> {T.menu.cartas}</button
      >
      <a class="enlace" href="./privacidad.html#{idiomaActivo}" data-testid="privacidad"
        ><span aria-hidden="true">🔒</span> {T.menu.privacidad}</a
      >
      {#if !esNativa()}
        <a class="enlace play" href={ENLACE_PLAY} target="_blank" rel="noopener" data-testid="enlace-play"
          ><span aria-hidden="true">▶</span> {T.red.descargarApp}</a
        >
      {/if}
    </nav>
    {#if anuncios.opcionesPrivacidad}
      <button class="enlace" onclick={() => anuncios.abrirOpcionesPrivacidad()} data-testid="privacidad-anuncios"
        >{T.anuncios.privacidad}</button
      >
    {/if}
    {#if anuncios.hayTienda}
      {#if anuncios.sinAnuncios}
        <span class="comprado" data-testid="sin-anuncios">{T.anuncios.sinAnuncios}</span>
      {:else}
        <button
          class="enlace"
          disabled={anuncios.ocupado}
          onclick={() => anuncios.comprar()}
          data-testid="quitar-anuncios">{T.anuncios.quitar(anuncios.precio)}</button
        >
        <button
          class="enlace"
          disabled={anuncios.ocupado}
          onclick={() => anuncios.restaurar()}
          data-testid="restaurar-compra">{T.anuncios.restaurar}</button
        >
      {/if}
    {/if}
    {#if anuncios.avisoCompra}
      <p class="aviso-compra" role="status" data-testid="aviso-compra">{T.anuncios.avisos[anuncios.avisoCompra]}</p>
    {/if}
  </footer>


  {#if !pwa.instalada}
    {#if pwa.puedeInstalar}
      <section class="instalar" data-testid="instalar">
        <p>{T.pwa.instalarDesc}</p>
        <button class="principal" onclick={() => pwa.instalar()}>{T.pwa.instalar}</button>
      </section>
    {:else if pwa.esIOS}
      <section class="instalar" data-testid="instalar-ios">
        <p>{T.pwa.instalarIOS}</p>
      </section>
    {/if}
  {/if}

</main>

<style>
  .menu {
    max-width: 720px;
    margin: 0 auto;
    padding: 12px 16px 24px;
  }

  /* Cabecera compacta: el título y, a la derecha, favoritos, últimos jugados y ajustes. */
  header {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 12px;
  }

  .marca {
    flex: 1;
    min-width: 0;
  }

  h1 {
    font-size: clamp(1.35rem, calc(5.6 * var(--vw)), 2rem);
    letter-spacing: 0.02em;
    line-height: 1.1;
  }

  header p {
    margin: 2px 0 0;
    font-size: 0.85rem;
    color: var(--texto-suave);
  }

  /* «Jugar en red», un botón destacado de una línea. */
  .en-red {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 54px;
    margin-bottom: 12px;
    padding: 8px 16px;
    border-radius: 14px;
    font-size: 1.1rem;
    font-weight: 700;
    text-align: left;
    color: #2b2005;
    background: linear-gradient(135deg, #f7d27a, var(--acento));
    border: 0;
    box-shadow: var(--sombra-alta);
  }

  .en-red:hover:not(:disabled) {
    background: linear-gradient(135deg, #fadf9a, #f5c95e);
  }

  .icono-red {
    font-size: 1.4rem;
  }

  .en-red .flecha {
    margin-left: auto;
    font-size: 1.6rem;
    line-height: 1;
  }

  .aviso {
    padding: 10px 14px;
    border-radius: var(--radio);
    background: rgb(229 103 92 / 0.25);
    border: 1px solid var(--peligro);
  }

  .retomar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 12px;
    padding: 10px 14px;
    margin-bottom: 12px;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.25);
    border: 1px solid rgb(242 193 78 / 0.6);
  }

  .retomar h2 {
    font-size: 1.05rem;
  }

  .retomar p {
    margin: 4px 0 0;
    color: var(--texto-suave);
  }

  .botones {
    display: flex;
    gap: 8px;
  }

  .elegir {
    font-size: 1rem;
    color: var(--texto-suave);
    margin: 8px 0 12px;
  }

  .buscador {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px 14px;
    margin-bottom: 14px;
  }

  .buscar {
    flex: 1 1 220px;
  }

  .buscar input {
    width: 100%;
    min-height: 44px;
    padding: 6px 12px;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.3);
    border: 1px solid rgb(255 255 255 / 0.25);
  }

  .filtros {
    display: flex;
    gap: 6px;
  }

  .filtro {
    padding: 0.4rem 0.8rem;
    border-radius: 999px;
  }

  .filtro[aria-pressed='true'] {
    background: var(--acento);
    color: #2b2005;
    border-color: transparent;
    font-weight: 700;
  }

  .sin-resultados {
    color: var(--texto-suave);
  }

  .cabecera-familia {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 8px 0 12px;
  }

  .cabecera-familia h2 {
    font-size: 1.2rem;
  }

  .familias {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 10px;
  }

  .juegos {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 8px;
  }

  footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 8px 12px;
    margin-top: 20px;
    color: var(--texto-suave);
  }

  /* El pie, una fila de accesos con icono. */
  .pie {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
    width: 100%;
  }

  .pie .enlace {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 6px 12px;
    border-radius: 999px;
    background: rgb(0 0 0 / 0.22);
    text-decoration: none;
    font-size: 0.9rem;
  }

  .pie .play {
    color: var(--acento);
  }

  .instalar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px 16px;
    margin-top: 14px;
    padding: 12px 14px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.2);
  }

  .instalar p {
    margin: 0;
    flex: 1 1 220px;
    color: var(--texto-suave);
  }

  .enlace {
    border: none;
    background: none;
    color: inherit;
    text-decoration: underline;
  }

  .comprado {
    color: var(--acento);
  }

  .aviso-compra {
    flex-basis: 100%;
    margin: 0;
    font-size: 0.9rem;
  }
</style>
