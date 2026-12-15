<script lang="ts">
  import { magia, type IdCarta } from '@juegos/engine';
  import { untrack } from 'svelte';
  import { T } from '../../textos';
  import Abanico from '../Abanico.svelte';
  import { azarNuevo } from '../azar';
  import Monton from '../Monton.svelte';
  import Pasos from '../Pasos.svelte';
  import type { PropsTruco } from '../trucos';

  let { baraja, otraVez }: PropsTruco = $props();

  const t = T.magia.trucos.piano;
  const mazo = untrack(() => magia.barajaMezclada(baraja, azarNuevo()));
  const { montones, suelta } = magia.montonesPiano(mazo);
  /** Las siete parejas, como se colocan entre los dedos. */
  const parejas = Array.from({ length: 7 }, (_, i) => [mazo[2 * i]!, mazo[2 * i + 1]!] as const);

  let paso = $state<'colocar' | 'elegir' | 'pasar' | 'final'>('colocar');
  let lado = $state<magia.Lado>(0);
  let finales = $state<[IdCarta[], IdCarta[]]>([[], []]);

  const nombreLado = (l: magia.Lado) => (l === 0 ? T.magia.izquierda : T.magia.derecha);
  /** Los dos lados en minúsculas, dentro de una frase: el elegido y el otro. */
  const lados = (): [string, string] => [
    nombreLado(lado).toLowerCase(),
    nombreLado(lado === 0 ? 1 : 0).toLowerCase(),
  ];

  function poner(l: magia.Lado) {
    lado = l;
    finales = magia.ponerSuelta(montones, suelta, l);
    paso = 'pasar';
  }

  /** Un montón contado de dos en dos: las parejas boca arriba, la que sobra aparte. */
  const contado = (monton: readonly IdCarta[]) => magia.contarParejas(monton);
</script>

{#if paso === 'colocar'}
  <Pasos instruccion={t.colocar} sigue={() => (paso = 'elegir')}>
    <div class="parejas">
      {#each parejas as _, i (i)}
        <Abanico cartas={[null, null]} pequenas testid="pareja-{i}" />
      {/each}
      <Abanico cartas={[null]} pequenas leyenda={t.suelta} testid="suelta" />
    </div>
  </Pasos>
{:else if paso === 'elegir'}
  <Pasos instruccion={t.elegir}>
    <div class="montones">
      <Monton cartas={montones[0]} etiqueta={T.magia.izquierda} tocar={() => poner(0)} testid="monton-0" />
      <Abanico cartas={[null]} leyenda={t.suelta} testid="suelta" />
      <Monton cartas={montones[1]} etiqueta={T.magia.derecha} tocar={() => poner(1)} testid="monton-1" />
    </div>
  </Pasos>
{:else if paso === 'pasar'}
  <Pasos instruccion={t.pasar(...lados())} sigue={() => (paso = 'final')} textoSigue={t.contar}>
    <div class="montones">
      <Monton cartas={finales[0]} etiqueta={T.magia.izquierda} sinCuenta testid="monton-0" />
      <Monton cartas={finales[1]} etiqueta={T.magia.derecha} sinCuenta testid="monton-1" />
    </div>
  </Pasos>
{:else}
  <Pasos instruccion={t.final(...lados())} final {otraVez}>
    <div class="contados">
      {#each finales as monton, l (l)}
        {@const c = contado(monton)}
        <div class="contado" data-testid="contado-{l}">
          <span class="lado">{nombreLado(l as magia.Lado)}</span>
          <div class="parejas">
            {#each { length: c.parejas } as _, i (i)}
              <Abanico cartas={[monton[2 * i]!, monton[2 * i + 1]!]} pequenas />
            {/each}
            {#if c.sobra}
              <Abanico cartas={[monton.at(-1)!]} pequenas leyenda={t.sobra} testid="sobra" />
            {/if}
          </div>
          <span data-testid="resultado-{l}">{t.resultado(c.parejas, c.sobra)}</span>
        </div>
      {/each}
    </div>
  </Pasos>
{/if}

<style>
  .parejas {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px 14px;
  }

  .montones {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
  }

  .contados {
    display: flex;
    flex-direction: column;
    gap: 14px;
    width: 100%;
  }

  .contado {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 8px;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.18);
  }

  .lado {
    font-weight: 700;
  }
</style>
