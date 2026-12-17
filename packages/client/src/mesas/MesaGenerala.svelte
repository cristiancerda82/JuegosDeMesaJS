<script lang="ts">
  import {
    categoriasGenerala,
    ganaServida,
    puntosGenerala,
    reglasGenerala,
    totalGenerala,
    TIRADAS_GENERALA,
    type AccionGenerala,
    type Asiento,
    type CategoriaGenerala,
    type ConfigGenerala,
    type EstadoGenerala,
    type VistaGenerala,
  } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Dado from '../tablero/Dado.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigGenerala, EstadoGenerala, AccionGenerala, VistaGenerala>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const nombre = (a: Asiento) =>
    nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  /** Las columnas de la hoja: el jugador primero y después los demás por turno. */
  /** Las casillas de la hoja con las reglas de la partida. */
  const categorias = $derived(categoriasGenerala(vista.config));
  const yacht = $derived(reglasGenerala(vista.config) === 'yacht');
  const columnas = $derived(Array.from({ length: n }, (_, k) => (yo + k) % n));
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);
  const tirado = $derived(vista.tiradas > 0);
  const puedeTirar = $derived(miTurno && vista.tiradas < TIRADAS_GENERALA);

  // ── Dados guardados ────────────────────────────────────────────────────────

  /** Los dados que el jugador quiere guardar en la próxima tirada. */
  let guardar: number[] = $state([]);
  // Tras cada tirada, los que se guardaron siguen guardados; al cambiar de turno, ninguno.
  $effect(() => {
    void vista.tiradas;
    void vista.turno;
    guardar = vista.tiradas > 0 ? [...vista.guardados] : [];
  });

  function alternar(i: number) {
    if (!puedeTirar || !tirado) return;
    guardar = guardar.includes(i) ? guardar.filter((x) => x !== i) : [...guardar, i].sort();
  }

  const accionTirar = $derived.by((): AccionGenerala | null => {
    if (!puedeTirar) return null;
    const accion: AccionGenerala = { tipo: 'tirar', guardar: tirado ? guardar : [] };
    return sesion.legales.some(
      (a) => a.tipo === 'tirar' && a.guardar.join() === accion.guardar.join(),
    )
      ? accion
      : null;
  });

  // ── Apuntar ────────────────────────────────────────────────────────────────

  const hojaMia = $derived(vista.hojas[yo]!);
  const puedeApuntar = (c: CategoriaGenerala) =>
    miTurno && tirado && sesion.legales.some((a) => a.tipo === 'anotar' && a.categoria === c);
  const posibles = (c: CategoriaGenerala) =>
    puntosGenerala(vista.dados, c, vista.tiradas === 1, hojaMia, reglasGenerala(vista.config));
  const ganaria = (c: CategoriaGenerala) => c === 'generala' && ganaServida(vista, hojaMia);

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.generala.turnoDe(nombre(vista.turno));
    if (!tirado) return T.generala.tuTurno;
    if (vista.tiradas >= TIRADAS_GENERALA) return T.generala.apuntaYa;
    return T.generala.guarda;
  });

  const aviso = $derived.by(() => {
    const hecha = vista.ultimaAccion;
    if (hecha === null || hecha.asiento === yo) return null;
    const quien = nombre(hecha.asiento);
    if (hecha.accion.tipo === 'tirar') return T.generala.tira(quien);
    return T.generala.apunta(quien, hecha.puntos ?? 0, T.generala.categorias[hecha.accion.categoria]!);
  });
</script>

<div class="generala">
  {#if yacht}<p class="reglas" data-testid="reglas-yacht">{T.generala.yacht}</p>{/if}
  <p class="turno" role="status" data-testid="turno">{turno}</p>

  <div class="dados" data-testid="dados">
    {#each vista.dados as valor, i (i)}
      <button
        class="dado"
        class:guardado={guardar.includes(i) && tirado}
        disabled={!puedeTirar || !tirado}
        aria-pressed={guardar.includes(i)}
        aria-label={T.generala.dado(valor, guardar.includes(i))}
        data-testid="dado-{i}"
        onclick={() => alternar(i)}
      >
        <Dado {valor} guardado={tirado && guardar.includes(i)} />
      </button>
    {/each}
  </div>

  <button
    class="principal tirar"
    disabled={accionTirar === null}
    data-testid="tirar"
    data-accion="tirar"
    data-jugada={accionTirar ? JSON.stringify(accionTirar) : undefined}
    onclick={() => accionTirar && sesion.jugar(accionTirar)}
  >
    {tirado ? T.generala.quedan(TIRADAS_GENERALA - vista.tiradas) : T.generala.tirarPrimera}
  </button>

  {#if aviso}<p class="aviso" role="status" data-testid="aviso">{aviso}</p>{/if}

  <table class="hoja" data-testid="hoja-generala">
    <thead>
      <tr>
        <th scope="col"></th>
        {#each columnas as a (a)}
          <th scope="col" class:activo={vista.turno === a && sesion.fin === null}>{nombre(a)}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each categorias as c (c)}
        <tr>
          <th scope="row">{T.generala.categorias[c]}</th>
          {#each columnas as a (a)}
            {@const valor = vista.hojas[a]![c]}
            <td>
              {#if a === yo && valor === null && puedeApuntar(c)}
                {@const puntos = posibles(c)}
                <button
                  class="casilla"
                  class:tacha={puntos === 0 && !ganaria(c)}
                  data-testid="anotar-{c}"
                  data-jugada={JSON.stringify({ tipo: 'anotar', categoria: c })}
                  aria-label={T.generala.casilla(T.generala.categorias[c]!, puntos)}
                  onclick={() => sesion.jugar({ tipo: 'anotar', categoria: c })}
                  >{ganaria(c) ? T.generala.gana : puntos}</button
                >
              {:else}
                <span class:tachada={valor === 0} data-testid="hoja-{a}-{c}">{valor ?? ''}</span>
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
      <tr class="total">
        <th scope="row">{T.generala.total}</th>
        {#each columnas as a (a)}
          <td data-testid="total-hoja-{a}">{totalGenerala(vista.hojas[a]!)}</td>
        {/each}
      </tr>
    </tbody>
  </table>
</div>

<style>
  .reglas {
    margin: 0;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--texto-suave);
  }

  .generala {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: min(100%, 560px);
    margin: 0 auto;
    padding: 4px 8px 16px;
  }

  .turno {
    margin: 0;
    min-height: 1.4em;
    font-weight: 600;
    text-align: center;
  }

  .dados {
    display: flex;
    justify-content: center;
    gap: clamp(6px, 2vw, 12px);
  }

  .dado {
    width: clamp(46px, calc(15 * var(--vw)), 68px);
    height: clamp(46px, calc(15 * var(--vw)), 68px);
    min-height: 0;
    padding: 0;
    border: 0;
    background: transparent;
    transition: transform var(--duracion);
  }

  .dado:disabled {
    opacity: 1;
    cursor: default;
  }

  .dado.guardado {
    transform: translateY(-6px);
  }

  .tirar {
    min-width: 200px;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.88rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .hoja {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.92rem;
    background: rgb(0 0 0 / 0.18);
    border-radius: 12px;
    overflow: hidden;
  }

  .hoja th,
  .hoja td {
    padding: 3px 6px;
    border-bottom: 1px solid rgb(255 255 255 / 0.08);
    text-align: center;
  }

  .hoja tbody th {
    text-align: left;
    font-weight: 600;
  }

  .hoja thead th {
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .hoja .activo {
    color: var(--acento);
  }

  .casilla {
    min-width: 46px;
    min-height: 30px;
    padding: 2px 8px;
    font-weight: 700;
    background: rgb(255 255 255 / 0.14);
    border: 1px dashed rgb(255 255 255 / 0.5);
  }

  .casilla.tacha {
    color: var(--texto-suave);
    font-weight: 400;
  }

  .tachada {
    color: var(--texto-suave);
    text-decoration: line-through;
  }

  .total {
    font-weight: 800;
  }
</style>
