<script lang="ts">
  import { ENLACE_PLAY } from '../plataforma';
  import { T } from '../textos';

  /** En la web, en lugar de crear una sala: la app en Google Play (spec partidas-en-red). */
</script>

<div class="descargar" data-testid="crear-en-app">
  <p>{T.red.crearEnApp}</p>
  <a class="boton principal" href={ENLACE_PLAY} target="_blank" rel="noopener" data-testid="descargar-app"
    >{T.red.descargarApp}</a
  >
</div>

<style>
  .descargar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }

  .descargar p {
    margin: 0;
  }

  .boton {
    padding: 10px 16px;
    border-radius: 12px;
    font-weight: 700;
    text-decoration: none;
    background: var(--acento);
    color: #2b2005;
  }
</style>
