<script lang="ts">
  import { JUEGOS } from '../sesion/juegos';
  import type { ClienteRed } from '../sesion/red.svelte';
  import { T } from '../textos';
  import CuentaAtras from './CuentaAtras.svelte';

  /**
   * La sala del anfitrión mientras invita desde «Jugar en red» (change salas-abiertas): el juego,
   * el código, quién espera dentro, cuántos faltan y la cuenta atrás, con «Volver a la sala».
   */
  interface Props {
    cliente: ClienteRed;
    volver: () => void;
  }

  let { cliente, volver }: Props = $props();

  const sala = $derived(cliente.sala);
  const dentro = $derived(sala?.asientos.filter((a) => a !== null) ?? []);
  const faltan = $derived(sala ? sala.asientos.length - dentro.length : 0);
</script>

{#if sala}
  <div class="tu-sala" data-testid="tu-sala">
    <h3>{T.red.tuSala.titulo(JUEGOS[sala.juego].nombre, sala.codigo)}</h3>
    <p>
      {T.red.tuSala.dentro}
      {#each dentro as a, i (i)}<b class="jugador">{a!.nombre}</b>{/each}
    </p>
    <p class="estado">
      {#if faltan > 0}<span data-testid="tu-sala-faltan">{T.red.tuSala.faltan(faltan)}</span> ·{/if}
      {#if sala.empiezaEnMs != null}{T.red.empiezaEn} <CuentaAtras ms={sala.empiezaEnMs} />{/if}
    </p>
    {#if cliente.respuestaInvitacion}
      {@const r = cliente.respuestaInvitacion}
      <p class="respuesta" role="status" data-testid="respuesta-invitacion">
        {r.acepta ? T.red.conectados.acepto(r.nombre) : T.red.conectados.rechazo(r.nombre)}
      </p>
    {/if}
    <button class="principal" onclick={volver} data-testid="volver-a-sala">{T.red.tuSala.volver}</button>
  </div>
{/if}

<style>
  .tu-sala {
    display: grid;
    gap: 6px;
    padding: 12px;
    border-radius: 12px;
    border: 2px solid var(--acento);
    background: rgb(0 0 0 / 0.2);
  }

  h3 {
    margin: 0;
    font-size: 1.05rem;
  }

  p {
    margin: 0;
  }

  .jugador {
    margin-left: 6px;
  }

  .estado {
    color: var(--texto-suave);
  }

  .respuesta {
    font-weight: 600;
    color: var(--acento);
  }

  button {
    justify-self: start;
  }
</style>
