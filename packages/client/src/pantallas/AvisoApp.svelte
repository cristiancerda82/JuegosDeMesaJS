<script lang="ts">
  import { T } from '../textos';

  /**
   * En el navegador de un Android, ofrece abrir la app (spec app-android). El enlace es un
   * intent de Android: abre la app si está instalada, en la sala de la invitación si la hay, y
   * si no, su ficha de Google Play. Se puede cerrar; con una invitación vuelve a salir.
   */
  interface Props {
    /** Código de la sala de la invitación con la que se abrió la web, o `null`. */
    sala: string | null;
  }

  let { sala }: Props = $props();

  const PAQUETE = 'com.crissdeveloper.juegosdemesa';
  const CLAVE = 'aviso-app-cerrado';

  function cerradoAntes(): boolean {
    try {
      return globalThis.localStorage?.getItem(CLAVE) === '1';
    } catch {
      return false;
    }
  }

  let cerrado = $state(false);
  const visible = $derived(!cerrado && (sala !== null || !cerradoAntes()));

  const enlace = $derived.by(() => {
    const destino = `${location.host}${location.pathname}${sala ? `?sala=${encodeURIComponent(sala)}` : ''}`;
    return `intent://${destino}#Intent;scheme=https;package=${PAQUETE};end`;
  });

  function cerrar() {
    cerrado = true;
    try {
      globalThis.localStorage?.setItem(CLAVE, '1');
    } catch {
      // Sin almacenamiento, solo se cierra esta vez.
    }
  }
</script>

{#if visible}
  <div class="aviso-app" role="note" data-testid="aviso-app">
    <span>{T.red.app.aviso}</span>
    <a class="boton principal" href={enlace} data-testid="abrir-app">{T.red.app.abrir}</a>
    <button class="cerrar" onclick={cerrar} aria-label={T.red.app.cerrar} data-testid="cerrar-aviso-app"
      >✕</button
    >
  </div>
{/if}

<style>
  .aviso-app {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 12px;
    margin: 8px auto 0;
    width: min(calc(100% - 32px), 560px);
    padding: 10px 12px;
    border-radius: 14px;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
  }

  .boton {
    padding: 8px 14px;
    border-radius: 10px;
    font-weight: 700;
    text-decoration: none;
    background: var(--acento);
    color: #2b2005;
  }

  .cerrar {
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
  }
</style>
