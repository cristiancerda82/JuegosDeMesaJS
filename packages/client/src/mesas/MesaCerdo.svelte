<script lang="ts">
  import type { AccionCerdo, Asiento, ConfigCerdo, EstadoCerdo, VistaCerdo } from '@juegos/engine';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Dado from '../tablero/Dado.svelte';
  import { T } from '../textos';
  import { nombreNumerado } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigCerdo, EstadoCerdo, AccionCerdo, VistaCerdo>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const n = $derived(vista.config.jugadores);
  const nombre = (a: Asiento) => nombreNumerado(a, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);
  const miTurno = $derived(vista.turno === yo && sesion.fin === null && !sesion.bloqueada);

  const legal = (tipo: AccionCerdo['tipo']) =>
    miTurno ? (sesion.legales.find((a) => a.tipo === tipo) ?? null) : null;
  const tirar = $derived(legal('tirar'));
  const plantarse = $derived(legal('plantarse'));

  // ── Textos ─────────────────────────────────────────────────────────────────

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.cerdo.turnoDe(nombre(vista.turno));
    return vista.tirado ? T.cerdo.tuTurnoSeguir : T.cerdo.tuTurnoTirar;
  });

  /** Lo último que pasó, del propio jugador o de los demás, y la última ronda. */
  const avisos = $derived.by(() => {
    const lista: { texto: string; malo: boolean }[] = [];
    const hecha = vista.ultimaAccion;
    if (hecha !== null) {
      const mio = hecha.asiento === yo;
      const quien = nombre(hecha.asiento);
      if (hecha.dosUnos) {
        lista.push({ texto: mio ? T.cerdo.dosUnosTuyo : T.cerdo.dosUnos(quien), malo: true });
      } else if (hecha.uno) {
        lista.push({ texto: mio ? T.cerdo.unoTuyo(hecha.perdidos) : T.cerdo.uno(quien, hecha.perdidos), malo: true });
      } else if (hecha.accion.tipo === 'plantarse') {
        lista.push({ texto: mio ? T.cerdo.plantas(hecha.apunta) : T.cerdo.planta(quien, hecha.apunta), malo: false });
      }
    }
    if (vista.llegada.length > 0 && sesion.fin === null) {
      const primero = vista.llegada[0]!;
      lista.push({
        texto: primero === yo ? T.cerdo.ultimaRondaTuya : T.cerdo.ultimaRonda(nombre(primero)),
        malo: false,
      });
    }
    return lista;
  });

  /** Los dados a la vista: la tirada del turno o, tras un 1, la que lo sacó. */
  const unoVisto = $derived(vista.dados.length === 0 && vista.ultimaAccion?.uno === true);
  const dadosVistos = $derived(unoVisto ? vista.ultimaAccion!.tirada : vista.dados);

  /** Lo que tendría quien juega si se planta. */
  const conPlantarse = $derived(vista.turno === null ? 0 : vista.marcador[vista.turno]! + vista.puntosTurno);

  /** Los jugadores en el orden de la mesa, desde el propio. */
  const filas = $derived(Array.from({ length: n }, (_, k) => ((yo + k) % n) as Asiento));
</script>

<div class="cerdo">
  <div class="cabecera" data-testid="marcador-cerdo">
    <span data-testid="meta">{T.cerdo.aMeta(vista.config.meta)}</span>
    {#if vista.config.dados === 2}<span class="suave" data-testid="dos-dados">{T.cerdo.conDosDados}</span>{/if}
  </div>

  <section class="lista" aria-label={T.cerdo.marcador}>
    {#each filas as a (a)}
      <div class="fila" data-testid="fila-{a}">
        <span class="jugador" class:activo={vista.turno === a && sesion.fin === null}>
          <span class="nombre">{nombre(a)}</span>
          <span class="estado suave">
            {#if vista.llegada.includes(a)}<span data-testid="en-meta-{a}">{T.cerdo.enMeta}</span>{/if}
          </span>
        </span>
        <span class="barra" aria-hidden="true">
          <span style:width="{Math.min(100, (100 * vista.marcador[a]!) / vista.config.meta)}%"></span>
        </span>
        <span class="puntos" data-testid="puntos-{a}">{vista.marcador[a]}</span>
      </div>
    {/each}
  </section>

  <section class="turno-actual" aria-label={T.cerdo.turnoActual}>
    <span class="grande" data-testid="puntos-turno">{T.cerdo.puntosTurno(vista.puntosTurno)}</span>
    {#if vista.turno !== null && vista.tirado && sesion.fin === null}
      <span class="suave" data-testid="tendria">{T.cerdo.tendria(conPlantarse)}</span>
    {/if}
  </section>

  {#each avisos as aviso (aviso.texto)}
    <p class="aviso" class:malo={aviso.malo} role="status" data-testid="aviso">{aviso.texto}</p>
  {/each}

  <footer class="propio">
    <p class="turno" role="status" data-testid="turno">{turno}</p>
    <div class="dados" class:uno-visto={unoVisto} aria-label={T.cerdo.tirada} data-testid="tirada">
      {#each dadosVistos as valor, i (i)}
        <span class="dado" role="img" aria-label={T.cerdo.dado(valor)} data-testid="dado-{i}">
          <Dado {valor} />
        </span>
      {/each}
    </div>
    <div class="botones">
      {#if miTurno}
        <button
          class="principal"
          disabled={tirar === null}
          data-testid="tirar"
          data-accion="tirar"
          data-jugada={tirar ? JSON.stringify(tirar) : undefined}
          onclick={() => tirar && sesion.jugar(tirar)}
        >
          {T.cerdo.tirar}
        </button>
        <button
          disabled={plantarse === null}
          data-testid="plantarse"
          data-accion="plantarse"
          data-jugada={plantarse ? JSON.stringify(plantarse) : undefined}
          onclick={() => plantarse && sesion.jugar(plantarse)}
        >
          {T.cerdo.plantarse(vista.puntosTurno)}
        </button>
      {/if}
    </div>
  </footer>
</div>

<style>
  .cerdo {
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
    min-width: 4ch;
    font-weight: 600;
    text-align: right;
  }

  .turno-actual {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: center;
    gap: 6px 12px;
    min-height: 32px;
  }

  .grande {
    font-size: 1.1rem;
    font-weight: 600;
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
    justify-content: center;
    gap: 12px;
    min-height: clamp(52px, calc(16 * var(--vw)), 72px);
  }

  .dados.uno-visto {
    opacity: 0.6;
  }

  .dado {
    display: block;
    width: clamp(52px, calc(16 * var(--vw)), 72px);
    height: clamp(52px, calc(16 * var(--vw)), 72px);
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
