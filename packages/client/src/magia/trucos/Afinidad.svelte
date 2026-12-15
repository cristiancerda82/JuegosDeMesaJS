<script lang="ts">
  import { magia } from '@juegos/engine';
  import { untrack } from 'svelte';
  import { T } from '../../textos';
  import Abanico from '../Abanico.svelte';
  import { azarNuevo } from '../azar';
  import CartaSecreta from '../CartaSecreta.svelte';
  import Pasos from '../Pasos.svelte';
  import type { PropsTruco } from '../trucos';

  let { baraja, otraVez }: PropsTruco = $props();

  const t = T.magia.trucos.afinidad;
  // Cada vez que se hace el truco, el componente se monta de nuevo con otra baraja.
  const { mago, espectador } = untrack(() =>
    magia.cartasAfinidad(magia.barajaMezclada(baraja, azarNuevo()), baraja),
  );
  const clave = magia.claveAfinidad(mago);

  let paso = $state<'cartas' | 'cuenta' | 'final'>('cartas');
  let texto = $state('');
  const numero = $derived(/^\s*\d{1,3}\s*$/.test(texto) ? Number(texto) : null);
  /** Lo que descubre el mago: solo con su carta y el número que le dicen. */
  let descubre = $state<{ espectador: number; mago: number } | null>(null);
</script>

{#if paso === 'cartas'}
  <Pasos instruccion={t.repartir} sigue={() => (paso = 'cuenta')}>
    <div class="fila">
      <Abanico cartas={[null]} ancho={84} leyenda={T.magia.delMago} testid="carta-mago" />
      <CartaSecreta carta={espectador} etiqueta={T.magia.tuya} />
    </div>
  </Pasos>
{:else if paso === 'cuenta'}
  <Pasos
    instruccion={t.cuenta(clave)}
    bloqueado={numero === null}
    sigue={() => {
      descubre = magia.magoAfinidad(mago, numero!);
      paso = 'final';
    }}
  >
    <label class="campo">
      <span>{t.resultado}</span>
      <input type="text" inputmode="numeric" bind:value={texto} maxlength="3" data-testid="numero" />
    </label>
  </Pasos>
{:else}
  <Pasos
    instruccion={descubre ? t.descubre(numero!, descubre.espectador, descubre.mago) : t.noSale(numero!)}
    final
    {otraVez}
    fallo={descubre ? t.fallo : null}
  >
    <div class="fila">
      <Abanico cartas={[mago]} ancho={84} leyenda={T.magia.delMago} testid="carta-mago" />
      <Abanico cartas={[espectador]} ancho={84} leyenda={T.magia.tuya} testid="descubierta" />
    </div>
  </Pasos>
{/if}

<style>
  .fila {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 24px;
  }

  .campo {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .campo input {
    width: 7ch;
    min-height: 48px;
    font-size: 1.5rem;
    text-align: center;
    border-radius: var(--radio);
    background: rgb(0 0 0 / 0.3);
    border: 1px solid rgb(255 255 255 / 0.3);
  }
</style>
