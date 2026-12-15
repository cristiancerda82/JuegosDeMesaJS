<script lang="ts">
  import { magia, type EstadoAzar, type IdCarta } from '@juegos/engine';
  import { untrack } from 'svelte';
  import { T } from '../../textos';
  import Abanico from '../Abanico.svelte';
  import { azarNuevo } from '../azar';
  import Monton from '../Monton.svelte';
  import Pasos from '../Pasos.svelte';
  import type { PropsTruco } from '../trucos';

  let { baraja, otraVez }: PropsTruco = $props();

  const t = T.magia.trucos.siemprePosible;
  const inicial = untrack(() => magia.barajaMezclada(baraja, azarNuevo()));
  /** El mago mira la carta del centro y su lugar antes de dar la baraja. */
  const { guia, lugar } = magia.guiaSiemprePosible(inicial);
  const tercio = magia.tercio(inicial.length);
  /** La baraja en orden, para decir qué carta pensó. */
  const ordenada = untrack(() => magia.barajaMagia(baraja));

  type Paso = 'pensar' | 'arriba' | 'encima' | 'abajo' | 'cortes' | 'decir' | 'final';
  let paso = $state<Paso>('pensar');
  let mazo = $state<IdCarta[]>(inicial);
  let pensada = $state<IdCarta | null>(null);
  let azarArriba: EstadoAzar = azarNuevo();
  let resultado = $state<{ mazo: IdCarta[]; donde: 'arriba' | 'abajo' } | null>(null);
  let dicha = $state<IdCarta | null>(null);

  function sacarla(i: number) {
    pensada = inicial[i]!;
    paso = 'arriba';
  }

  function decir(i: number) {
    dicha = ordenada[i]!;
    // Si pensó justo la guía, el mago la reconoce al buscarla y la corta arriba.
    resultado =
      dicha === guia
        ? { mazo: magia.cortar(mazo, mazo.indexOf(guia)), donde: 'arriba' }
        : magia.magoSiemprePosible(mazo, guia, lugar, dicha);
    paso = 'final';
  }
</script>

{#if paso === 'pensar'}
  <Pasos instruccion={t.pensar}>
    <Abanico cartas={inicial} tocar={sacarla} pequenas testid="baraja-extendida" />
  </Pasos>
{:else if paso === 'arriba'}
  <Pasos
    instruccion={t.arriba(tercio)}
    sigue={() => {
      azarArriba = azarNuevo();
      paso = 'encima';
    }}
    textoSigue={T.magia.mezclar}
  >
    <Monton cartas={mazo.filter((c) => c !== pensada)} etiqueta={T.magia.baraja} testid="baraja" />
  </Pasos>
{:else if paso === 'encima'}
  <Pasos instruccion={t.encima} sigue={() => (paso = 'abajo')} textoSigue={t.ponerla}>
    <Monton cartas={mazo.filter((c) => c !== pensada)} etiqueta={T.magia.baraja} testid="baraja" />
  </Pasos>
{:else if paso === 'abajo'}
  <Pasos
    instruccion={t.abajo(tercio)}
    sigue={() => {
      mazo = magia.esconderPensada(mazo, pensada!, tercio, tercio, azarArriba, azarNuevo());
      paso = 'cortes';
    }}
    textoSigue={t.mezclarAbajo}
  >
    <Monton cartas={mazo} etiqueta={T.magia.baraja} testid="baraja" />
  </Pasos>
{:else if paso === 'cortes'}
  <Pasos instruccion={t.cortes} sigue={() => (paso = 'decir')}>
    <Monton cartas={mazo} cortar={(n) => (mazo = magia.cortar(mazo, n))} testid="baraja" />
  </Pasos>
{:else if paso === 'decir'}
  <Pasos instruccion={t.decir}>
    <Abanico cartas={ordenada} tocar={decir} pequenas testid="baraja-ordenada" />
  </Pasos>
{:else}
  <Pasos
    instruccion={resultado ? t.final(resultado.donde === 'arriba') : t.noEsta}
    final
    {otraVez}
  >
    {#if resultado}
      <Abanico
        cartas={[resultado.donde === 'arriba' ? resultado.mazo[0]! : resultado.mazo.at(-1)!]}
        ancho={96}
        testid="descubierta"
      />
    {:else}
      <div class="fila">
        <Abanico cartas={[mazo[0]!]} ancho={84} leyenda={t.laDeArriba} testid="arriba" />
        <Abanico cartas={[mazo.at(-1)!]} ancho={84} leyenda={t.laDeAbajo} testid="abajo" />
      </div>
    {/if}
  </Pasos>
{/if}

<style>
  .fila {
    display: flex;
    justify-content: center;
    gap: 24px;
  }
</style>
