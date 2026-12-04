<script lang="ts">
  import type { Presente } from '@juegos/server/protocolo';
  import { puedeCrearSalas } from '../plataforma';
  import { JUEGOS } from '../sesion/juegos';
  import type { VestibuloRed } from '../sesion/vestibulo.svelte';
  import { T } from '../textos';
  import Interruptor from './Interruptor.svelte';

  /**
   * Los jugadores conectados de «Jugar en red» (change jugadores-conectados): desde la app se
   * les invita; desde la web se pide partida a los de la app. Cada uno se puede silenciar.
   */
  interface Props {
    vestibulo: VestibuloRed;
    /** Ya hay un nombre válido: se está en la lista. */
    conNombre: boolean;
    elegirPara: (tipo: 'invitar' | 'pedir', presente: Presente) => void;
    /** Con la sala propia viva, «Invitar» invita a ella directamente (change salas-abiertas). */
    invitarDirecto?: ((presente: Presente) => void) | undefined;
  }

  let { vestibulo, conNombre, elegirPara, invitarDirecto }: Props = $props();

  const T_ = $derived(T.red.conectados);
  const otros = $derived(vestibulo.lista.filter((p) => p.id !== vestibulo.yo));
  const enApp = puedeCrearSalas();

  /** Qué se le puede hacer a un jugador: invitarle desde la app, o pedirle partida desde la web. */
  function accion(p: Presente): 'invitar' | 'pedir' | null {
    if (p.estado !== 'libre' || vestibulo.esperando !== null) return null;
    if (enApp) return 'invitar';
    return p.plataforma === 'app' ? 'pedir' : null;
  }
</script>

<section class="conectados" data-testid="conectados">
  <h2>{T_.titulo}</h2>
  {#if !conNombre}
    <p class="nota">{T_.sinNombre}</p>
  {:else}
    <Interruptor titulo={T_.aparecer} descripcion={T_.aparecerDesc}>
      <input
        type="checkbox"
        role="switch"
        checked={vestibulo.visible}
        onchange={(e) => vestibulo.cambiarVisible(e.currentTarget.checked)}
        data-testid="aparecer"
      />
    </Interruptor>

    {#if vestibulo.esperando}
      <p class="estado" role="status" data-testid="esperando">
        {T_.esperando(vestibulo.esperando.nombre, JUEGOS[vestibulo.esperando.juego].nombre)}
      </p>
    {:else if vestibulo.respuesta}
      <p class="estado" role="status" data-testid="respuesta">
        {vestibulo.respuesta.acepta ? T_.acepto(vestibulo.respuesta.nombre) : T_.rechazo(vestibulo.respuesta.nombre)}
      </p>
    {/if}
    {#if vestibulo.error}
      <p class="estado error" role="alert" data-testid="error-conectados">{vestibulo.error}</p>
    {/if}

    {#if otros.length === 0}
      <p class="nota" data-testid="sin-conectados">{T_.vacio}</p>
    {:else}
      <ul>
        {#each otros as p (p.id)}
          {@const hacer = accion(p)}
          <li data-testid="conectado-{p.nombre}">
            <span class="nombre">{p.nombre}</span>
            <span class="plataforma" class:app={p.plataforma === 'app'}>
              {p.plataforma === 'app' ? T_.app : T_.web}
            </span>
            {#if p.estado === 'avisando'}<span class="ocupado">{T_.avisando}</span>{/if}
            <span class="acciones">
              {#if hacer}
                <button
                  class="principal"
                  onclick={() => (hacer === 'invitar' && invitarDirecto ? invitarDirecto(p) : elegirPara(hacer, p))}
                  data-testid="{hacer}-{p.nombre}"
                >
                  {hacer === 'invitar' ? T_.invitar : T_.pedir}
                </button>
              {/if}
              <button
                class="silenciar"
                aria-label={T_.silenciar(p.nombre)}
                title={T_.silenciar(p.nombre)}
                onclick={() => vestibulo.silenciar(p.nombre)}
                data-testid="silenciar-{p.nombre}">🔇</button
              >
            </span>
          </li>
        {/each}
      </ul>
    {/if}

    {#if vestibulo.silenciados.length > 0}
      <details class="silenciados">
        <summary>{T_.silenciados(vestibulo.silenciados.length)}</summary>
        <ul>
          {#each vestibulo.silenciados as nombre (nombre)}
            <li>
              <span class="nombre">{nombre}</span>
              <button onclick={() => vestibulo.quitarSilencio(nombre)} data-testid="quitar-silencio-{nombre}"
                >{T_.quitarSilencio}</button
              >
            </li>
          {/each}
        </ul>
      </details>
    {/if}
  {/if}
</section>

<style>
  .conectados {
    display: grid;
    gap: 8px;
    padding: 14px;
    border-radius: 12px;
    background: rgb(0 0 0 / 0.18);
  }

  h2 {
    margin: 0;
    font-size: 1.1rem;
  }

  .nota {
    margin: 0;
    color: var(--texto-suave);
    font-size: 0.9rem;
  }

  .estado {
    margin: 0;
    font-weight: 600;
    color: var(--acento);
  }

  .estado.error {
    color: var(--peligro);
  }

  ul {
    display: grid;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 8px;
    min-height: 48px;
    padding: 4px 6px 4px 12px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.2);
  }

  .nombre {
    font-weight: 700;
    overflow-wrap: anywhere;
  }

  .plataforma {
    padding: 1px 8px;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    background: rgb(255 255 255 / 0.18);
  }

  .plataforma.app {
    color: #2b2005;
    background: var(--acento);
  }

  .ocupado {
    font-size: 0.8rem;
    color: var(--texto-suave);
  }

  .acciones {
    display: flex;
    gap: 6px;
    margin-left: auto;
  }

  .acciones .principal {
    min-height: 40px;
    padding: 4px 12px;
  }

  .silenciar {
    width: 40px;
    height: 40px;
    padding: 0;
  }

  .silenciados summary {
    cursor: pointer;
    color: var(--texto-suave);
  }

  .silenciados ul {
    margin-top: 6px;
  }
</style>
