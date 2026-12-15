<script lang="ts">
  import { magia, type IdCarta } from '@juegos/engine';
  import { untrack } from 'svelte';
  import { T } from '../../textos';
  import Abanico from '../Abanico.svelte';
  import { azarNuevo, enteroEntre } from '../azar';
  import Monton from '../Monton.svelte';
  import Pasos from '../Pasos.svelte';
  import type { PropsTruco } from '../trucos';

  let { baraja, otraVez }: PropsTruco = $props();

  const t = T.magia.trucos.simpaticas;

  type Paso = 'cortar' | 'elegir' | 'repartir' | 'contar' | 'pasar' | 'echar' | 'cortes' | 'final';
  let paso = $state<Paso>('cortar');
  let mazo = $state<IdCarta[]>(untrack(() => magia.barajaMezclada(baraja, azarNuevo())));
  let paquetes = $state<[IdCarta[], IdCarta[]]>([[], []]);
  /** Qué carta ha elegido en cada paquete, por su posición en el paquete. */
  let elegidas = $state<[number | null, number | null]>([null, null]);
  /** El paquete con el que está: primero uno y después el otro. */
  let k = $state<0 | 1>(0);
  /** Cartas repartidas o pasadas en el paso actual. */
  let cuenta = $state(0);
  let echadas = $state(0);

  /** Las cartas elegidas, fijadas al pasar a esconderlas. */
  let cartasElegidas = $state<[IdCarta | null, IdCarta | null]>([null, null]);
  const elegida = (p: 0 | 1): IdCarta => cartasElegidas[p]!;

  function cortar(n: number) {
    paquetes = [mazo.slice(0, n), mazo.slice(n)];
    paso = 'elegir';
  }

  function elegir(p: 0 | 1, i: number) {
    elegidas[p] = i;
  }

  function empezarEsconder() {
    cartasElegidas = [paquetes[0][elegidas[0]!]!, paquetes[1][elegidas[1]!]!];
    k = 0;
    cuenta = 0;
    paso = 'repartir';
  }

  /** El paquete sin la carta elegida, mientras reparte su número. */
  const sinElegida = $derived(
    cartasElegidas[k] ? paquetes[k].filter((c) => c !== cartasElegidas[k]) : paquetes[k],
  );
  const maximoNumero = $derived(Math.min(magia.NUMERO_MAXIMO_SIMPATIA, sinElegida.length));

  function esconder() {
    paquetes[k] = magia.esconderElegida(paquetes[k], elegida(k), cuenta);
    paso = 'contar';
  }

  function contarPaquete() {
    paquetes[k] = magia.contarAlReves(paquetes[k]);
    cuenta = 0;
    paso = 'pasar';
  }

  function pasarUna() {
    paquetes[k] = magia.pasarAbajo(paquetes[k], 1);
    cuenta++;
  }

  function terminarPaquete() {
    cuenta = 0;
    if (k === 0) {
      k = 1;
      paso = 'repartir';
    } else paso = 'echar';
  }

  function juntar() {
    mazo = magia.echarSobre(paquetes[0], paquetes[1], echadas);
    paso = 'cortes';
  }
</script>

{#if paso === 'cortar'}
  <Pasos instruccion={t.cortar}>
    <Monton cartas={mazo} cortar={cortar} minimo={magia.PAQUETE_MINIMO_SIMPATIA} testid="baraja" />
  </Pasos>
{:else if paso === 'elegir'}
  <Pasos instruccion={t.elegir} bloqueado={elegidas.includes(null)} sigue={empezarEsconder}>
    {#each [0, 1] as const as p (p)}
      <Abanico
        cartas={paquetes[p].map((c, i) => (i === elegidas[p] ? c : null))}
        tocar={(i) => elegir(p, i)}
        marcadas={elegidas[p] === null ? [] : [elegidas[p]!]}
        pequenas
        leyenda={t.paquete(p + 1)}
        testid="paquete-{p}"
      />
    {/each}
  </Pasos>
{:else if paso === 'repartir'}
  <Pasos
    instruccion={t.repartir(k + 1)}
    bloqueado={cuenta < 1}
    sigue={esconder}
    textoSigue={t.ponerEncima}
  >
    <div class="montones">
      <Monton cartas={sinElegida.slice(cuenta)} etiqueta={t.paquete(k + 1)} testid="paquete" />
      <Monton cartas={sinElegida.slice(0, cuenta)} sinCuenta testid="repartidas" />
    </div>
    <button disabled={cuenta >= maximoNumero} onclick={() => cuenta++} data-testid="pasar-una"
      >{T.magia.repartirUna}</button
    >
  </Pasos>
{:else if paso === 'contar'}
  <Pasos instruccion={t.contar(k + 1)} sigue={contarPaquete} textoSigue={t.contarPaquete}>
    <Monton cartas={paquetes[k]} etiqueta={t.paquete(k + 1)} testid="paquete" />
  </Pasos>
{:else if paso === 'pasar'}
  <Pasos instruccion={t.pasar(k + 1)} bloqueado={cuenta < 1} sigue={terminarPaquete}>
    <Monton cartas={paquetes[k]} etiqueta={t.paquete(k + 1)} testid="paquete" />
    <button onclick={pasarUna} data-testid="pasar-una">{T.magia.pasarUna}</button>
    <span class="suave">{T.magia.pasadas(cuenta)}</span>
  </Pasos>
{:else if paso === 'echar'}
  <Pasos instruccion={t.echar} bloqueado={echadas < 1} sigue={juntar}>
    <div class="montones">
      <Monton cartas={paquetes[0].slice(echadas)} etiqueta={t.paquete(1)} testid="paquete-0" />
      <Monton
        cartas={[...paquetes[0].slice(0, echadas).reverse(), ...paquetes[1]]}
        etiqueta={t.paquete(2)}
        testid="paquete-1"
      />
    </div>
    <button disabled={echadas >= paquetes[0].length} onclick={() => echadas++} data-testid="echar-una"
      >{t.echarUna}</button
    >
  </Pasos>
{:else if paso === 'cortes'}
  <Pasos instruccion={t.cortes} sigue={() => (paso = 'final')} textoSigue={t.extender}>
    <Monton cartas={mazo} cortar={(n) => (mazo = magia.cortar(mazo, n))} testid="baraja" />
  </Pasos>
{:else}
  <Pasos instruccion={t.final} final {otraVez} fallo={t.fallo}>
    <Abanico cartas={mazo} pequenas testid="extendida" />
    <button onclick={() => (mazo = magia.cortar(mazo, enteroEntre(1, mazo.length - 1)))} data-testid="cortar-otra"
      >{t.cortarOtra}</button
    >
  </Pasos>
{/if}

<style>
  .montones {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 24px;
  }

  .suave {
    color: var(--texto-suave);
  }
</style>
