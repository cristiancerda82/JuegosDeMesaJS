<script lang="ts">
  import { JUEGOS } from '../sesion/juegos';
  import type { Aviso, VestibuloRed } from '../sesion/vestibulo.svelte';
  import { T } from '../textos';

  /**
   * El aviso de una invitación o una petición de partida recibida en «Jugar en red» (change
   * jugadores-conectados), con su cuenta atrás, «Aceptar» y «Rechazar».
   */
  interface Props {
    vestibulo: VestibuloRed;
    aceptar: (aviso: Aviso) => void;
  }

  let { vestibulo, aceptar }: Props = $props();

  const aviso = $derived(vestibulo.avisos[0] ?? null);

  let quedan = $state(0);
  $effect(() => {
    if (aviso === null) return;
    const hasta = Date.now() + aviso.quedanMs;
    const contar = () => (quedan = Math.max(0, Math.ceil((hasta - Date.now()) / 1000)));
    contar();
    const reloj = setInterval(contar, 1000);
    return () => clearInterval(reloj);
  });
</script>

{#if aviso}
  {@const juego = JUEGOS[aviso.juego].nombre}
  <div class="aviso" role="alertdialog" aria-live="assertive" data-testid="aviso-vestibulo">
    <p>
      <b>
        {aviso.aviso === 'invitacion'
          ? T.red.conectados.teInvita(aviso.de, juego)
          : T.red.conectados.quiereJugar(aviso.de, juego)}
      </b>
      · {T.red.conectados.quedan(quedan)}
    </p>
    <div class="botones">
      <button
        class="principal"
        onclick={() => {
          // Se toma antes de responder: al responder sale de la lista y `aviso` cambia.
          const a = aviso;
          vestibulo.responder(a, true);
          aceptar(a);
        }}
        data-testid="aceptar-aviso">{T.red.conectados.aceptar}</button
      >
      <button onclick={() => vestibulo.responder(aviso, false)} data-testid="rechazar-aviso"
        >{T.red.conectados.rechazar}</button
      >
    </div>
  </div>
{/if}

<style>
  .aviso {
    position: fixed;
    left: 50%;
    top: calc(12px + var(--zona-arriba));
    translate: -50% 0;
    z-index: 2500;
    width: min(calc(100% - 24px), 440px);
    padding: 12px 16px;
    border-radius: 14px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 2px solid var(--acento);
    box-shadow: var(--sombra-alta);
  }

  .aviso p {
    margin: 0 0 8px;
  }

  .botones {
    display: flex;
    justify-content: center;
    gap: 8px;
  }
</style>
