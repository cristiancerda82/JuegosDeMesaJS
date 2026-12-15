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

  const t = T.magia.trucos.tresPaquetes;
  /** Cartas que tiene, como poco, cada paquete. */
  const MINIMO = 5;

  type Paso = 'cortar' | 'elegir' | 'pensar' | 'repartir' | 'juntar' | 'lugar' | 'final';
  let paso = $state<Paso>('cortar');
  let mazo = $state<IdCarta[]>(untrack(() => magia.barajaMezclada(baraja, azarNuevo())));
  /** El primer corte, mientras se hace el segundo. */
  let primero = $state<number | null>(null);
  let paquetes = $state<IdCarta[][]>([]);
  let elegido = $state(0);
  let mezclado = $state(false);
  /** Cartas repartidas boca arriba. */
  let dadas = $state(0);
  let clave = $state<IdCarta | null>(null);
  let texto = $state('');
  const lugar = $derived(/^\s*\d{1,2}\s*$/.test(texto) ? Number(texto) : null);
  const lugarValido = $derived(lugar !== null && lugar >= 1 && lugar <= (paquetes[elegido]?.length ?? 0));
  let descubierta = $state<IdCarta | null>(null);

  function cortar(n: number) {
    if (primero === null) primero = n;
    else {
      paquetes = magia.tresPaquetes(mazo, primero, n);
      paso = 'elegir';
    }
  }

  function darUna() {
    dadas++;
    if (dadas === paquetes[elegido]!.length) clave = magia.repartirViendo(paquetes[elegido]!).clave;
  }

  function juntar() {
    const { monton } = magia.repartirViendo(paquetes[elegido]!);
    const otros = paquetes.filter((_, i) => i !== elegido);
    mazo = magia.meterEnElCorte(otros.flat(), monton, otros[0]!.length, azarNuevo());
    paso = 'juntar';
  }

  function descubrir() {
    descubierta = magia.magoTresPaquetes(mazo, clave!, lugar!);
    paso = 'final';
  }
</script>

{#if paso === 'cortar'}
  <Pasos instruccion={primero === null ? t.cortar : t.cortarOtra}>
    <div class="montones">
      {#if primero !== null}
        <Monton cartas={mazo.slice(0, primero)} etiqueta={t.paquete(1)} testid="paquete-0" />
      {/if}
      <Monton
        cartas={primero === null ? mazo : mazo.slice(primero)}
        cortar={cortar}
        minimo={MINIMO}
        maximoCorte={primero === null ? mazo.length - 2 * MINIMO : undefined}
        testid="baraja"
      />
    </div>
  </Pasos>
{:else if paso === 'elegir'}
  <Pasos instruccion={t.elegir}>
    <div class="montones">
      {#each paquetes as paquete, i (i)}
        <Monton
          cartas={paquete}
          etiqueta={t.paquete(i + 1)}
          tocar={() => {
            elegido = i;
            paso = 'pensar';
          }}
          testid="paquete-{i}"
        />
      {/each}
    </div>
  </Pasos>
{:else if paso === 'pensar'}
  <Pasos instruccion={mezclado ? t.mezclado : t.pensar} bloqueado={!mezclado} sigue={() => (paso = 'repartir')}>
    {#if mezclado}
      <Monton cartas={paquetes[elegido]!} etiqueta={t.tuPaquete} testid="paquete" />
    {:else}
      <Abanico cartas={paquetes[elegido]!} testid="pensar" />
      <button
        onclick={() => {
          paquetes[elegido] = magia.mezclar(paquetes[elegido]!, azarNuevo());
          mezclado = true;
        }}
        data-testid="mezclar">{T.magia.mezclar}</button
      >
    {/if}
  </Pasos>
{:else if paso === 'repartir'}
  <Pasos instruccion={t.repartir} bloqueado={clave === null} sigue={juntar}>
    <Abanico cartas={paquetes[elegido]!.slice(0, dadas)} numeradas testid="dadas" />
    {#if dadas < paquetes[elegido]!.length}
      <button onclick={darUna} data-testid="dar-una">{T.magia.darUna}</button>
    {/if}
  </Pasos>
{:else if paso === 'juntar'}
  <Pasos instruccion={t.juntar} sigue={() => (paso = 'lugar')}>
    <Monton cartas={mazo} cortar={(n) => (mazo = magia.cortar(mazo, n))} testid="baraja" />
  </Pasos>
{:else if paso === 'lugar'}
  <Pasos instruccion={t.lugar} bloqueado={!lugarValido} sigue={descubrir}>
    <label class="campo">
      <span class="oculto-visual">{t.lugar}</span>
      <input type="text" inputmode="numeric" maxlength="2" bind:value={texto} data-testid="numero" />
    </label>
  </Pasos>
{:else}
  <Pasos instruccion={t.final(lugar!)} final {otraVez} fallo={t.fallo}>
    <Abanico cartas={[descubierta]} ancho={96} testid="descubierta" />
  </Pasos>
{/if}

<style>
  .montones {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: center;
    gap: 18px;
  }

  .campo input {
    width: 5ch;
    min-height: 48px;
    font-size: 1.5rem;
    text-align: center;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.3);
    border: 1px solid rgb(255 255 255 / 0.3);
  }
</style>
