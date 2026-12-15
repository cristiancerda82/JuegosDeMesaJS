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

  const t = T.magia.trucos.transmision;
  const mezclada = untrack(() => magia.barajaMezclada(baraja, azarNuevo()));
  /** Cuántas cartas enseña el mago antes de contar en secreto: siete, ocho o nueve. */
  const antes = magia.ENSENA_ANTES[enteroEntre(0, magia.ENSENA_ANTES.length - 1)]!;

  type Paso = 'paquete' | 'ensenar' | 'pasar' | 'repartir' | 'final';
  let paso = $state<Paso>('paquete');
  let paquete = $state<IdCarta[]>([]);
  /** Cartas enseñadas hasta ahora. */
  let ensenadas = $state(0);
  /** La cuenta secreta del mago. */
  let cuenta = $state(0);
  let pasadas = $state(0);
  let dadas = $state(0);

  function elegir(n: magia.PaqueteTransmision) {
    paquete = mezclada.slice(0, n);
    ensenadas = 1;
    paso = 'ensenar';
  }

  function terminarEnsenar() {
    const r = magia.ensenarTransmision(paquete, antes);
    paquete = r.paquete;
    cuenta = r.cuenta;
    paso = 'pasar';
  }

  function darUna() {
    dadas++;
    // El mago se para al llegar a su cuenta: esa es la carta pensada.
    if (dadas === cuenta) paso = 'final';
  }
</script>

{#if paso === 'paquete'}
  <Pasos instruccion={t.paquete}>
    <div class="botones">
      {#each magia.PAQUETES_TRANSMISION as n (n)}
        <button class="principal" onclick={() => elegir(n)} data-testid="paquete-{n}">{T.magia.cartasN(n)}</button>
      {/each}
    </div>
  </Pasos>
{:else if paso === 'ensenar'}
  <Pasos
    instruccion={t.ensenar}
    bloqueado={ensenadas < paquete.length}
    sigue={terminarEnsenar}
  >
    <Abanico cartas={[paquete[ensenadas - 1]!]} ancho={96} leyenda={t.lugarN(ensenadas, paquete.length)} testid="ensenada" />
    {#if ensenadas < paquete.length}
      <button onclick={() => ensenadas++} data-testid="siguiente">{t.siguiente}</button>
    {/if}
  </Pasos>
{:else if paso === 'pasar'}
  <Pasos instruccion={t.pasar} bloqueado={pasadas < 1} sigue={() => (paso = 'repartir')}>
    <Monton cartas={paquete} etiqueta={t.paqueteN} testid="paquete" />
    <button
      onclick={() => {
        paquete = magia.pasarAbajo(paquete, 1);
        pasadas++;
      }}
      data-testid="pasar-una">{T.magia.pasarUna}</button
    >
    <span class="suave">{T.magia.pasadas(pasadas)}</span>
  </Pasos>
{:else if paso === 'repartir'}
  <Pasos instruccion={t.repartir}>
    <div class="montones">
      <Monton cartas={paquete.slice(dadas)} etiqueta={t.paqueteN} testid="paquete" />
      <Monton cartas={paquete.slice(0, dadas)} sinCuenta testid="dadas" />
    </div>
    <button onclick={darUna} data-testid="dar-una">{T.magia.darUna}</button>
  </Pasos>
{:else}
  <Pasos instruccion={t.final} final {otraVez} fallo={t.fallo}>
    <Abanico cartas={[magia.magoTransmision(paquete, cuenta)]} ancho={96} testid="descubierta" />
  </Pasos>
{/if}

<style>
  .botones,
  .montones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px 18px;
  }

  .suave {
    color: var(--texto-suave);
  }
</style>
