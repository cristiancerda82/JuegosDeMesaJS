<script lang="ts">
  import { magia, type IdCarta } from '@juegos/engine';
  import { untrack } from 'svelte';
  import { T } from '../../textos';
  import Abanico from '../Abanico.svelte';
  import { azarNuevo } from '../azar';
  import CartaSecreta from '../CartaSecreta.svelte';
  import Monton from '../Monton.svelte';
  import Pasos from '../Pasos.svelte';
  import type { PropsTruco } from '../trucos';

  let { baraja, otraVez }: PropsTruco = $props();

  const t = T.magia.trucos.frase;
  const inicial = untrack(() => magia.barajaMezclada(baraja, azarNuevo()));

  type Paso = 'repartir' | 'mirar' | 'frase' | 'ensenar' | 'deletrear' | 'final';
  let paso = $state<Paso>('repartir');
  /** Cartas de cada montón. */
  let n = $state(0);
  let preparada = $state<{ apartado: IdCarta[]; paquete: IdCarta[]; vista: IdCarta } | null>(null);
  let frase = $state('');
  let mazo = $state<IdCarta[]>([]);
  /** Letras deletreadas por el usuario. */
  let deletreadas = $state(0);

  const letras = $derived(magia.letrasFrase(frase));
  const aviso = $derived(
    frase.trim() === ''
      ? null
      : letras < magia.LETRAS_MINIMAS_FRASE
        ? t.corta(letras)
        : letras > magia.LETRAS_MAXIMAS_FRASE
          ? t.larga(letras)
          : null,
  );
  /** Las letras de la frase, para ir marcándolas al deletrear. */
  const soloLetras = $derived([...frase.normalize('NFC')].filter((c) => /\p{L}/u.test(c)));
  const maximo = $derived(Math.min(magia.MONTON_MAXIMO_FRASE, Math.floor((inicial.length - 1) / 2)));

  function preparar() {
    preparada = magia.prepararFrase(inicial, n);
    paso = 'mirar';
  }

  function ensenar() {
    mazo = magia.deletrearMago(preparada!.paquete, frase, preparada!.apartado);
    paso = 'ensenar';
  }

  function deletrearUna() {
    deletreadas++;
    if (deletreadas === letras) paso = 'final';
  }
</script>

{#if paso === 'repartir'}
  <Pasos instruccion={t.repartir} bloqueado={n < 1} sigue={preparar}>
    <div class="montones">
      <Monton cartas={inicial.slice(2 * n)} etiqueta={T.magia.baraja} testid="baraja" />
      <Monton cartas={inicial.slice(0, n)} sinCuenta testid="monton-a" />
      <Monton cartas={inicial.slice(n, 2 * n)} sinCuenta testid="monton-b" />
    </div>
    <button disabled={n >= maximo} onclick={() => n++} data-testid="repartir-dos">{t.unaACada}</button>
  </Pasos>
{:else if paso === 'mirar' && preparada}
  <Pasos instruccion={t.mirar} sigue={() => (paso = 'frase')}>
    <div class="montones">
      <Monton cartas={preparada.apartado} etiqueta={t.guardado} sinCuenta testid="apartado" />
      <CartaSecreta carta={preparada.vista} etiqueta={t.deArriba} />
    </div>
  </Pasos>
{:else if paso === 'frase'}
  <Pasos instruccion={t.frase} bloqueado={letras < magia.LETRAS_MINIMAS_FRASE || letras > magia.LETRAS_MAXIMAS_FRASE} sigue={ensenar}>
    <label class="campo">
      <span class="oculto-visual">{t.tuFrase}</span>
      <input type="text" bind:value={frase} maxlength="60" placeholder={t.ejemploFrase} data-testid="frase" />
    </label>
    <span class="suave" data-testid="letras">{aviso ?? T.magia.letrasN(letras)}</span>
  </Pasos>
{:else if paso === 'ensenar'}
  <Pasos instruccion={t.ensenar(letras)} sigue={() => (paso = 'deletrear')}>
    <Monton cartas={mazo} etiqueta={T.magia.baraja} testid="baraja" />
  </Pasos>
{:else if paso === 'deletrear'}
  <Pasos instruccion={t.deletrear}>
    <p class="frase" data-testid="deletreo">
      {#each soloLetras as letra, i (i)}<span class:dicha={i < deletreadas}>{letra}</span>{/each}
    </p>
    <div class="montones">
      <Monton cartas={mazo.slice(deletreadas)} etiqueta={T.magia.baraja} testid="baraja" />
      <Monton cartas={mazo.slice(0, deletreadas)} sinCuenta testid="deletreadas" />
    </div>
    <button onclick={deletrearUna} data-testid="siguiente-letra">{t.siguienteLetra}</button>
  </Pasos>
{:else}
  <Pasos instruccion={t.final} final {otraVez} fallo={t.fallo}>
    <Abanico cartas={[magia.cartaDeletreada(mazo, frase)]} ancho={96} testid="descubierta" />
  </Pasos>
{/if}

<style>
  .montones {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 18px;
  }

  .campo input {
    width: min(360px, 80vw);
    min-height: 44px;
    padding: 6px 12px;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.3);
    border: 1px solid rgb(255 255 255 / 0.3);
  }

  .suave {
    color: var(--texto-suave);
  }

  .frase {
    margin: 0;
    font-size: 1.3rem;
    letter-spacing: 0.12em;
    word-break: break-all;
    text-align: center;
  }

  .frase .dicha {
    color: var(--acento);
    font-weight: 700;
  }
</style>
