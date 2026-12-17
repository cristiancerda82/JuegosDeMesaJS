<script lang="ts">
  import {
    DADOS_FARKLE,
    indicesCanonicosFarkle,
    puntosFarkle,
    type AccionFarkle,
    type Asiento,
    type ConfigFarkle,
    type EstadoFarkle,
    type VistaFarkle,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Dado from '../tablero/Dado.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigFarkle, EstadoFarkle, AccionFarkle, VistaFarkle>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);

  // ── Dados elegidos ─────────────────────────────────────────────────────────

  /** Los índices de la tirada que el jugador ha tocado para apartar. */
  let elegidos: number[] = $state([]);
  // Con cada tirada nueva, nada elegido.
  $effect(() => {
    void vista.ultimaAccion;
    elegidos = [];
  });

  function tocar(i: number) {
    if (!miTurno) return;
    elegidos = elegidos.includes(i) ? elegidos.filter((x) => x !== i) : [...elegidos, i].sort((a, b) => a - b);
  }

  const valores = $derived(elegidos.map((i) => vista.dados[i]!));
  /** Lo que valen los dados elegidos, o `null` si alguno no puntúa. */
  const puntosEleccion = $derived(elegidos.length === 0 ? null : puntosFarkle(valores));
  /** Los dados que se tirarían al seguir: los que quedan, o los seis si se apartan todos. */
  const quedan = $derived(vista.dados.length - elegidos.length || DADOS_FARKLE);

  /** La acción legal de ese tipo con lo elegido, si la hay. */
  function legalCon(tipo: 'seguir' | 'plantarse'): AccionFarkle | null {
    if (!miTurno || puntosEleccion === null) return null;
    const apartar = indicesCanonicosFarkle(vista.dados, valores).join();
    return sesion.legales.find((a) => a.tipo === tipo && a.apartar.join() === apartar) ?? null;
  }

  const tirar = $derived(miTurno ? (sesion.legales.find((a) => a.tipo === 'tirar') ?? null) : null);
  const seguir = $derived(legalCon('seguir'));
  const plantarse = $derived(legalCon('plantarse'));
  const totalPlantarse = $derived(vista.puntosTurno + (puntosEleccion ?? 0));
  /** Sin haber entrado, lo elegido puntúa pero no llega para plantarse. */
  const faltaEntrada = $derived(
    miTurno && seguir !== null && plantarse === null && !vista.entrado[yo],
  );

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.farkle.turnoDe(nombre(vista.turno));
    return vista.dados.length === 0 ? T.farkle.tuTurnoTirar : T.farkle.tuTurnoElegir;
  });

  /** Lo último que pasó, del propio jugador o de los demás. */
  const avisos = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null) return [] as string[];
    const mio = hecha.asiento === yo;
    const quien = nombre(hecha.asiento);
    const lista: string[] = [];
    if (hecha.cobrado > 0) {
      lista.push(mio ? T.farkle.cobras(hecha.cobrado) : T.farkle.cobra(quien, hecha.cobrado));
    }
    if (hecha.farkle) {
      lista.push(mio ? T.farkle.farkleTuyo(hecha.perdidos) : T.farkle.farkle(quien, hecha.perdidos));
      if (hecha.penalizacion) lista.push(mio ? T.farkle.penalizacionTuya : T.farkle.penalizacion(quien));
      if (vista.bote > 0 && vista.turno !== null) {
        lista.push(
          vista.turno === yo ? T.farkle.boteTuyo(vista.bote) : T.farkle.boteDe(nombre(vista.turno), vista.bote),
        );
      }
    } else if (hecha.accion.tipo === 'plantarse') {
      lista.push(mio ? T.farkle.plantas(hecha.apunta) : T.farkle.planta(quien, hecha.apunta));
    } else if (hecha.accion.tipo === 'seguir' && hecha.tirada.length === DADOS_FARKLE) {
      lista.push(T.farkle.dadosCalientes);
    }
    return lista;
  });

  /** Los dados a la vista: la tirada en curso o, tras un farkle, la que lo fue. */
  const farkleVisto = $derived(vista.dados.length === 0 && vista.ultimaAccion?.farkle === true);
  const dadosVistos = $derived(farkleVisto ? vista.ultimaAccion!.tirada : vista.dados);

  /** Los jugadores en el orden de la mesa, desde el propio. */
  const filas = $derived(Array.from({ length: n }, (_, k) => ((yo + k) % n) as Asiento));
</script>

<div class="farkle">
  <div class="cabecera" data-testid="marcador-farkle">
    <span data-testid="meta">{T.farkle.aMeta(vista.config.meta)}</span>
    {#if vista.config.robar}<span class="suave" data-testid="con-robar">{T.farkle.conRobar}</span>{/if}
  </div>

  <section class="lista" aria-label={T.farkle.marcador}>
    {#each filas as a (a)}
      <div class="fila" data-testid="fila-{a}">
        <span class="jugador" class:activo={vista.turno === a && sesion.fin === null}>
          <span class="nombre">{nombre(a)}</span>
          <span class="estado suave">
            {#if !vista.entrado[a]}<span data-testid="sin-entrar-{a}">{T.farkle.sinEntrar}</span>{/if}
            {#if vista.farklesSeguidos[a]! > 0}
              <span data-testid="farkles-{a}">{T.farkle.farklesN(vista.farklesSeguidos[a]!)}</span>
            {/if}
          </span>
        </span>
        <span class="barra" aria-hidden="true">
          <span style:width="{Math.min(100, (100 * vista.marcador[a]!) / vista.config.meta)}%"></span>
        </span>
        <span class="puntos" data-testid="puntos-{a}">{T.farkle.numero(vista.marcador[a]!)}</span>
      </div>
    {/each}
  </section>

  <section class="turno-actual" aria-label={T.farkle.apartados} data-testid="apartados">
    <span class="grande" data-testid="puntos-turno">{T.farkle.puntosTurno(vista.puntosTurno)}</span>
    {#each vista.apartados as grupo, g (g)}
      <span class="grupo">
        {#each grupo as valor, i (i)}<span class="mini-dado"><Dado {valor} guardado /></span>{/each}
      </span>
    {/each}
  </section>

  {#each avisos as aviso (aviso)}
    <p class="aviso" class:malo={vista.ultimaAccion?.farkle} role="status" data-testid="aviso">{aviso}</p>
  {/each}

  <footer class="propio">
    <p class="turno" role="status" data-testid="turno">{turno}</p>
    <div class="dados" class:farkle-visto={farkleVisto} aria-label={T.farkle.tirada} data-testid="tirada">
      {#each dadosVistos as valor, i (i)}
        <button
          class="dado"
          class:elegido={elegidos.includes(i)}
          disabled={!miTurno || farkleVisto}
          aria-pressed={elegidos.includes(i)}
          aria-label={T.farkle.dado(valor, elegidos.includes(i))}
          data-testid="dado-{i}"
          onclick={() => tocar(i)}
        >
          <Dado {valor} guardado={elegidos.includes(i)} />
        </button>
      {/each}
    </div>
    {#if miTurno && vista.dados.length > 0}
      <p class="eleccion" data-testid="eleccion">
        {#if elegidos.length === 0}
          {T.farkle.elige}
        {:else if puntosEleccion === null}
          {T.farkle.noPuntua}
        {:else}
          {T.farkle.eleccion(puntosEleccion)}
        {/if}
      </p>
      {#if faltaEntrada}<p class="suave nota" data-testid="falta-entrada">{T.farkle.faltaEntrada}</p>{/if}
    {/if}
    <div class="botones">
      {#if tirar}
        <button class="principal" data-testid="tirar" data-accion="tirar" data-jugada={JSON.stringify(tirar)} onclick={() => sesion.jugar(tirar)}>
          {T.farkle.tirar(DADOS_FARKLE)}
        </button>
      {:else if miTurno}
        <button
          class="principal"
          disabled={seguir === null}
          data-testid="seguir"
          data-accion="seguir"
          data-jugada={seguir ? JSON.stringify(seguir) : undefined}
          onclick={() => seguir && sesion.jugar(seguir)}
        >
          {T.farkle.tirar(quedan)}
        </button>
        <button
          disabled={plantarse === null}
          data-testid="plantarse"
          data-accion="plantarse"
          data-jugada={plantarse ? JSON.stringify(plantarse) : undefined}
          onclick={() => plantarse && sesion.jugar(plantarse)}
        >
          {T.farkle.plantarse(totalPlantarse)}
        </button>
      {/if}
    </div>
  </footer>
</div>

<style>
  .farkle {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: min(100%, 560px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
  }

  .cabecera {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    font-size: 0.88rem;
  }

  .suave {
    color: var(--texto-suave);
  }

  .lista {
    display: flex;
    flex-direction: column;
    gap: 2px;
    width: 100%;
    padding: 4px;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.12);
  }

  .fila {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    padding: 2px 6px;
  }

  .jugador {
    display: flex;
    flex-direction: column;
    flex: 0 0 auto;
    width: 110px;
    padding: 1px 6px;
    border-radius: 10px;
    font-size: 0.8rem;
    line-height: 1.2;
    background: rgb(0 0 0 / 0.22);
  }

  .jugador.activo {
    background: var(--acento);
    color: #2b2005;
  }

  .jugador.activo .suave {
    color: #4a3b10;
  }

  .nombre {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-weight: 600;
  }

  .estado {
    display: flex;
    gap: 6px;
    min-height: 1.1em;
    font-size: 0.72rem;
  }

  .barra {
    flex: 1 1 auto;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    background: rgb(255 255 255 / 0.12);
  }

  .barra span {
    display: block;
    height: 100%;
    background: var(--acento);
  }

  .puntos {
    flex: 0 0 auto;
    min-width: 5ch;
    font-weight: 600;
    text-align: right;
  }

  .turno-actual {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
    min-height: 32px;
  }

  .grande {
    font-size: 1.1rem;
    font-weight: 600;
  }

  .grupo {
    display: flex;
    gap: 2px;
    padding: 2px 4px;
    border-radius: 8px;
    background: rgb(0 0 0 / 0.2);
  }

  .mini-dado {
    display: inline-block;
    width: 22px;
    height: 22px;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .aviso.malo {
    background: rgb(214 72 72 / 0.35);
    font-weight: 600;
  }

  .propio {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    width: 100%;
    margin-top: auto;
  }

  .turno {
    margin: 0;
    min-height: 1.4em;
    font-weight: 600;
    text-align: center;
  }

  .dados {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: clamp(6px, 2vw, 12px);
    min-height: clamp(44px, calc(13 * var(--vw)), 64px);
  }

  .dados.farkle-visto {
    opacity: 0.6;
  }

  .dado {
    display: block;
    width: clamp(40px, calc(13 * var(--vw)), 60px);
    height: clamp(40px, calc(13 * var(--vw)), 60px);
    min-height: 0;
    padding: 0;
    border: 0;
    background: transparent;
    transition: transform 0.12s;
  }

  .dado:disabled {
    opacity: 1;
    cursor: default;
  }

  .dado.elegido {
    transform: translateY(-6px);
  }

  .eleccion,
  .nota {
    margin: 0;
    font-size: 0.88rem;
    text-align: center;
  }

  .botones {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 12px;
  }

  .botones button {
    min-width: 150px;
  }
</style>
