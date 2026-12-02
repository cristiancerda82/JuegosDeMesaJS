<script lang="ts">
  import {
    valorScopa,
    type AccionScopa,
    type ConfigScopa,
    type EstadoScopa,
    type IdCarta,
    type VistaScopa,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import { columnasBandos, enOrden } from './bandos';
  import MesaCaptura from './captura/MesaCaptura.svelte';
  import ResumenScopa from './ResumenScopa.svelte';

  interface Props {
    sesion: SesionMesa<ConfigScopa, EstadoScopa, AccionScopa, VistaScopa>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const columnas = $derived(columnasBandos(vista.config, yo, sesion.red));

  const suma = (s: number, carta: IdCarta) => ({
    texto: T.scopa.suma(s, valorScopa(carta)),
    completa: s === valorScopa(carta),
  });
</script>

<MesaCaptura
  {sesion}
  puntos={T.scopa.puntos(enOrden(vista.config, vista.puntos, yo), vista.config.meta)}
  {suma}
>
  {#snippet resumen(i: number)}
    <ResumenScopa resultado={vista.resultadosManos[i]!} {columnas} />
  {/snippet}
</MesaCaptura>
