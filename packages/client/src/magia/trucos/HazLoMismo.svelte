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

  const t = T.magia.trucos.hazLoMismo;

  type Paso = 'mezclar' | 'mirar' | 'cortes' | 'buscar' | 'final';
  let paso = $state<Paso>('mezclar');
  /** La baraja azul es la del usuario; la roja, la del mago. */
  let azul = $state<IdCarta[]>(untrack(() => magia.barajaMezclada(baraja, azarNuevo())));
  let roja = $state<IdCarta[]>(untrack(() => magia.barajaMezclada(baraja, azarNuevo())));
  let mezclada = $state(false);
  let clave = $state<IdCarta | null>(null);
  /** La carta que mira, por su lugar entre las del centro. */
  let mirada = $state<number | null>(null);
  let buscada = $state<IdCarta | null>(null);
  let sacada = $state<IdCarta | null>(null);

  /** Las cartas del centro de la baraja: nunca la de abajo, que es la clave. */
  const desde = $derived(Math.floor(roja.length / 4));
  const centro = $derived(roja.slice(desde, roja.length - desde));

  function cambiar() {
    // El mago mira la carta de abajo de su baraja al dársela al usuario.
    clave = magia.claveHazLoMismo(roja);
    paso = 'mirar';
  }

  function subirla() {
    roja = magia.subirCarta(roja, centro[mirada!]!);
    // El mago hace lo mismo con la baraja azul, a la vista.
    const suya = azul[enteroEntre(desde, azul.length - desde - 1)]!;
    azul = magia.cortar(magia.subirCarta(azul, suya), enteroEntre(1, azul.length - 1));
    paso = 'cortes';
  }

  function buscar(i: number) {
    buscada = azul[i]!;
    sacada = magia.magoHazLoMismo(roja, clave!);
    paso = 'final';
  }
</script>

{#if paso === 'mezclar'}
  <Pasos instruccion={mezclada ? t.cambiar : t.mezclar} bloqueado={!mezclada} sigue={cambiar} textoSigue={t.cambiarBarajas}>
    <div class="montones">
      <Monton cartas={azul} etiqueta={t.tuBaraja} dorso="azul" testid="azul" />
      <Monton cartas={roja} etiqueta={t.miBaraja} dorso="rojo" testid="roja" />
    </div>
    {#if !mezclada}
      <button
        onclick={() => {
          azul = magia.mezclar(azul, azarNuevo());
          mezclada = true;
        }}
        data-testid="mezclar">{T.magia.mezclar}</button
      >
    {/if}
  </Pasos>
{:else if paso === 'mirar'}
  <Pasos instruccion={t.mirar} bloqueado={mirada === null} sigue={subirla} textoSigue={t.ponerla}>
    <div class="baraja-roja">
      <Abanico
        cartas={centro.map((c, i) => (i === mirada ? c : null))}
        tocar={(i) => (mirada = i)}
        marcadas={mirada === null ? [] : [mirada]}
        pequenas
        testid="centro"
      />
    </div>
  </Pasos>
{:else if paso === 'cortes'}
  <Pasos instruccion={t.cortes} sigue={() => (paso = 'buscar')} textoSigue={t.cambiarOtra}>
    <div class="montones">
      <Monton cartas={roja} etiqueta={t.laQueTienes} dorso="rojo" cortar={(n) => (roja = magia.cortar(roja, n))} testid="roja" />
      <Monton cartas={azul} etiqueta={t.laQueTengo} dorso="azul" testid="azul" />
    </div>
  </Pasos>
{:else if paso === 'buscar'}
  <Pasos instruccion={t.buscar}>
    <Abanico cartas={azul} tocar={buscar} pequenas testid="azul-extendida" />
  </Pasos>
{:else}
  <Pasos instruccion={buscada === sacada ? t.iguales : t.distintas} final {otraVez} fallo={t.fallo}>
    <div class="fila">
      <Abanico cartas={[buscada]} ancho={84} leyenda={t.laTuya} testid="buscada" />
      <Abanico cartas={[sacada]} ancho={84} leyenda={t.laMia} testid="descubierta" />
    </div>
  </Pasos>
{/if}

<style>
  .montones {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: center;
    gap: 24px;
  }

  .baraja-roja {
    --dorso: #9b2226;
    --dorso-claro: #c8553d;
  }

  .fila {
    display: flex;
    justify-content: center;
    gap: 24px;
  }
</style>
