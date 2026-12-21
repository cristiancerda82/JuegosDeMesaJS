<script lang="ts">
  import {
    aplicarPasos,
    pipsBackgammon,
    relativa,
    turnosBackgammon,
    type AccionBackgammon,
    type Asiento,
    type ConfigBackgammon,
    type EstadoBackgammon,
    type PasoBackgammon,
    type PosicionBackgammon,
    type VistaBackgammon,
  } from '@juegos/engine';
  import { FACTOR_PAUSAS } from '../ajustes';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import Ficha from '../tablero/Ficha.svelte';
  import TableroBackgammon from '../tablero/TableroBackgammon.svelte';
  import { T } from '../textos';
  import { nombreAsiento } from './bazas/asientos';

  interface Props {
    sesion: SesionMesa<ConfigBackgammon, EstadoBackgammon, AccionBackgammon, VistaBackgammon>;
  }

  let { sesion }: Props = $props();

  /** Tiempo para ver la última ficha antes de poder pasar a la partida siguiente. */
  const ESPERA_FIN_PARTIDA_MS = 500 * FACTOR_PAUSAS;

  const vista = $derived(sesion.vista);
  const yo = $derived(sesion.asiento);
  const rival = $derived(yo === 0 ? 1 : 0);
  const nombre = (asiento: Asiento) => nombreAsiento(asiento, 2, yo, sesion.red);
  /** Las blancas son siempre del asiento 0. */
  const color = (asiento: Asiento) => (asiento === 0 ? 'blanca' : 'negra');

  // ── Fin de cada partida del match: se queda en la mesa hasta «Siguiente partida» ──

  let mostrando: number | null = $state(null);
  let partidasVistas: number | null = null;
  let espera: ReturnType<typeof setTimeout> | null = null;
  $effect(() => {
    const total = vista.partidas.length;
    if (partidasVistas !== null && total > partidasVistas && sesion.fin === null) {
      sesion.pausar();
      mostrando = total - 1;
    }
    partidasVistas = total;
  });
  $effect(() => () => {
    if (espera !== null) clearTimeout(espera);
  });
  let listo = $state(false);
  $effect(() => {
    if (mostrando === null) return;
    listo = false;
    espera = setTimeout(() => (listo = true), ESPERA_FIN_PARTIDA_MS);
  });

  function siguientePartida() {
    mostrando = null;
    sesion.reanudar();
  }

  /** La partida terminada que se ve en la mesa: la que se enseña o, al acabar el match, la última. */
  const partida = $derived(
    mostrando !== null
      ? vista.partidas[mostrando]!
      : sesion.fin !== null
        ? (vista.partidas.at(-1) ?? null)
        : null,
  );

  const miTurno = $derived(
    partida === null && vista.turno === yo && sesion.fin === null && !sesion.bloqueada,
  );
  const moviendo = $derived(miTurno && vista.fase === 'mover');

  // ── El turno se compone en la mesa, dado a dado ───────────────────────────

  let hechos: PasoBackgammon[] = $state([]);
  let elegido: number | null = $state(null);
  const claveTurno = $derived(
    `${vista.partidas.length}/${vista.turno}/${vista.fase}/${vista.dados.join('-')}/${moviendo}`,
  );
  $effect(() => {
    void claveTurno;
    hechos = [];
    elegido = null;
  });

  const rel = $derived(relativa(vista, yo));
  /** Todas las formas de jugar los dados, en cualquier orden. */
  const secuencias = $derived(moviendo ? turnosBackgammon(rel, vista.dados, true) : []);
  const empiezaPor = (pasos: readonly PasoBackgammon[], prefijo: readonly PasoBackgammon[]) =>
    prefijo.every((p, i) => pasos[i]?.desde === p.desde && pasos[i]?.hasta === p.hasta);
  const compatibles = $derived(secuencias.filter((s) => empiezaPor(s.pasos, hechos)));
  const siguientes = $derived(
    compatibles.flatMap((s) => (s.pasos.length > hechos.length ? [s.pasos[hechos.length]!] : [])),
  );
  const origenes = $derived([...new Set(siguientes.map((p) => p.desde))]);
  const origen = $derived(elegido ?? (origenes.length === 1 ? origenes[0]! : null));
  const destinos = $derived(
    origen === null ? [] : [...new Set(siguientes.filter((p) => p.desde === origen).map((p) => p.hasta))],
  );

  /** La posición con los pasos hechos, vista por el jugador. */
  const actual = $derived(moviendo ? aplicarPasos(rel, hechos).posicion : rel);

  function tocar(p: number) {
    if (!moviendo) return;
    if (origen !== null && destinos.includes(p)) {
      hechos = [...hechos, { desde: origen, hasta: p }];
      elegido = null;
      enviarSiCompleto();
    } else if (origenes.includes(p)) {
      elegido = elegido === p ? null : p;
    }
  }

  /** Con los dados jugados, se envía la acción del motor que deja la misma posición. */
  function enviarSiCompleto() {
    if (!secuencias.some((s) => s.pasos.length === hechos.length && empiezaPor(s.pasos, hechos))) return;
    const clave = aplicarPasos(rel, hechos).posicion.join(',');
    const accion = sesion.legales.find(
      (a) => a.tipo === 'mover' && aplicarPasos(rel, a.pasos).posicion.join(',') === clave,
    );
    if (accion) sesion.jugar(accion);
  }

  function deshacer() {
    hechos = hechos.slice(0, -1);
    elegido = null;
  }

  // Sin poder doblar, tirar es la única opción: se tira solo.
  $effect(() => {
    if (!miTurno || vista.fase !== 'tirar') return;
    const legales = sesion.legales;
    if (legales.length === 1 && legales[0]!.tipo === 'tirar') sesion.jugar(legales[0]!);
  });

  const accion = (tipo: 'tirar' | 'doblar' | 'aceptar' | 'rechazar') =>
    miTurno ? (sesion.legales.find((a) => a.tipo === tipo) ?? null) : null;
  const tirar = $derived(accion('tirar'));
  const doblar = $derived(accion('doblar'));
  const aceptar = $derived(accion('aceptar'));
  const rechazar = $derived(accion('rechazar'));

  // ── Lo que se ve ─────────────────────────────────────────────────────────

  /** Pasa una posición a lo que dibuja el tablero, desde el lado del jugador. */
  function dibujo(r: Int8Array) {
    return {
      puntos: Array.from(r.subarray(0, 25)),
      barra: [r[25]!, r[26]!] as [number, number],
      fuera: [r[0]!, r[27]!] as [number, number],
    };
  }
  const posicionFinal = (p: PosicionBackgammon) => relativa(p, yo);
  const tablero = $derived(dibujo(partida ? posicionFinal(partida.posicion) : actual));

  /** Los dados: los del turno, o los de la última jugada ya usados. */
  const dadosTurno = $derived(
    vista.dados.length === 0
      ? []
      : vista.dados[0] === vista.dados[1]
        ? [vista.dados[0]!, vista.dados[0]!, vista.dados[0]!, vista.dados[0]!]
        : [...vista.dados],
  );
  const usados = $derived.by(() => {
    const usado = dadosTurno.map(() => false);
    if (!moviendo) return usado;
    for (const p of hechos) {
      const distancia = p.desde - p.hasta;
      let i = dadosTurno.findIndex((d, k) => !usado[k] && d === distancia);
      if (i < 0) {
        let menor = Infinity;
        dadosTurno.forEach((d, k) => {
          if (!usado[k] && d > distancia && d < menor) {
            menor = d;
            i = k;
          }
        });
      }
      if (i >= 0) usado[i] = true;
    }
    return usado;
  });
  const ultima = $derived(partida === null ? vista.ultima : null);
  const dados = $derived(
    dadosTurno.length > 0 ? dadosTurno : ultima?.tipo === 'mover' ? [...ultima.dados] : [],
  );
  const dadosUsados = $derived(dadosTurno.length > 0 ? usados : dados.map(() => true));

  const cubo = $derived(
    vista.config.cubo
      ? {
          valor: vista.cubo.valor,
          lado: vista.cubo.duenio === null ? ('centro' as const) : vista.cubo.duenio === yo ? ('propio' as const) : ('rival' as const),
        }
      : null,
  );

  /** Los puntos de la última jugada del rival, en la numeración del jugador. */
  const resaltados = $derived(
    ultima?.tipo === 'mover' && ultima.asiento !== yo
      ? ultima.pasos.flatMap((p) => [p.desde, p.hasta]).filter((q) => q >= 1 && q <= 24).map((q) => 25 - q)
      : [],
  );

  const sugeridos = $derived.by(() => {
    const s = sesion.asistencia?.sugerida;
    if (!moviendo || s?.tipo !== 'mover' || !empiezaPor(s.pasos, hechos)) return [];
    const p = s.pasos[hechos.length];
    return p ? [p.desde, p.hasta] : [];
  });

  function nombreDe(p: number): string {
    if (p === 25) return T.backgammon.barra(tablero.barra[0]);
    if (p === 0) return T.backgammon.fuera(tablero.fuera[0]);
    const n = tablero.puntos[p] ?? 0;
    return T.backgammon.punto(p, Math.abs(n), n > 0 ? 'tuyas' : n < 0 ? 'rival' : null);
  }

  /** Un turno en notación: «24/18 13/11*». */
  function notacion(pasos: readonly PasoBackgammon[], comidas: readonly number[]): string {
    const lugar = (q: number) => (q === 25 ? T.backgammon.notaBarra : q === 0 ? T.backgammon.notaFuera : String(q));
    const quedan = [...comidas];
    return pasos
      .map((p) => {
        const i = quedan.indexOf(p.hasta);
        if (i >= 0) quedan.splice(i, 1);
        return `${lugar(p.desde)}/${lugar(p.hasta)}${i >= 0 ? '*' : ''}`;
      })
      .join(' ');
  }

  const turno = $derived.by(() => {
    if (sesion.fin !== null || partida !== null || vista.turno === null) return '';
    if (vista.turno !== yo) return T.backgammon.turnoDe(nombre(vista.turno));
    if (vista.fase === 'doble') return T.backgammon.decideDoble(nombre(rival), vista.cubo.valor * 2);
    if (vista.fase === 'tirar') return T.backgammon.tuTurnoTirar;
    return origen !== null && elegido !== null ? T.backgammon.destino : T.backgammon.tuTurno;
  });

  const aviso = $derived.by(() => {
    const u = ultima;
    if (u === null) return null;
    const quien = nombre(u.asiento);
    const propio = u.asiento === yo;
    switch (u.tipo) {
      case 'mover':
        if (u.pasos.length === 0) return T.backgammon.sinJugada(quien, propio, u.dados[0]!, u.dados[1]!);
        return propio ? null : T.backgammon.mueve(quien, notacion(u.pasos, u.comidas));
      case 'doblar':
        return propio ? T.backgammon.esperaDoble : null;
      case 'aceptar':
        return T.backgammon.acepta(quien, propio, vista.cubo.valor);
      case 'rechazar':
        return null;
    }
  });

  const resultadoPartida = $derived(
    partida === null
      ? null
      : T.backgammon.ganaPartida(nombre(partida.ganador), partida.ganador === yo, partida.tipo, partida.puntos),
  );
</script>

{#snippet jugador(asiento: Asiento)}
  <span
    class="jugador"
    class:activo={partida === null && sesion.fin === null && vista.turno === asiento}
    data-testid="asiento-{asiento}"
  >
    <span class="color" aria-hidden="true"><Ficha color={color(asiento)} /></span>
    <span class="nombre">{nombre(asiento)}</span>
    <span class="cuenta" data-testid="puntos-{asiento}">{vista.marcador[asiento]}</span>
    <span class="pips" data-testid="pips-{asiento}">{T.backgammon.pips(pipsBackgammon(vista, asiento))}</span>
  </span>
{/snippet}

<div class="backgammon">
  <header class="marcador">
    {@render jugador(rival)}
    <span class="a-puntos" data-testid="a-puntos">
      {T.backgammon.aPuntos(vista.config.puntos)}{#if vista.crawford}{' · '}{T.backgammon.crawford}{/if}
    </span>
    {#if vista.config.salida === 'nackgammon'}
      <span class="a-puntos" data-testid="salida-nackgammon">{T.backgammon.nackgammon}</span>
    {/if}
  </header>

  <div class="mesa">
    <TableroBackgammon
      puntos={tablero.puntos}
      barra={tablero.barra}
      fuera={tablero.fuera}
      colores={[color(yo), color(rival)]}
      {dados}
      usados={dadosUsados}
      {cubo}
      elegibles={moviendo ? origenes : []}
      destinos={moviendo ? destinos : []}
      elegido={moviendo ? origen : null}
      {resaltados}
      {sugeridos}
      {tocar}
      {nombreDe}
      nombre={T.backgammon.tablero}
    />
  </div>

  {#if resultadoPartida !== null}
    <div class="fin-partida" role="status" data-testid="fin-partida">
      <span class="resultado">{resultadoPartida}</span>
      {#if mostrando !== null}
        <button class="principal" disabled={!listo} onclick={siguientePartida} data-testid="siguiente-partida">
          {T.backgammon.siguientePartida}
        </button>
      {/if}
    </div>
  {:else if aviso}
    <p class="aviso" role="status" data-testid="aviso">{aviso}</p>
  {/if}

  <div class="botones">
    {#if tirar}
      <button class="principal" data-accion="tirar" data-jugada={JSON.stringify(tirar)} data-testid="tirar" onclick={() => sesion.jugar(tirar)}>
        {T.backgammon.tirar}
      </button>
    {/if}
    {#if doblar}
      <button data-accion="doblar" data-jugada={JSON.stringify(doblar)} data-testid="doblar" onclick={() => sesion.jugar(doblar)}>
        {T.backgammon.doblar(vista.cubo.valor * 2)}
      </button>
    {/if}
    {#if aceptar && rechazar}
      <button class="principal" data-accion="aceptar" data-jugada={JSON.stringify(aceptar)} data-testid="aceptar" onclick={() => sesion.jugar(aceptar)}>
        {T.backgammon.aceptar}
      </button>
      <button data-accion="rechazar" data-jugada={JSON.stringify(rechazar)} data-testid="rechazar" onclick={() => sesion.jugar(rechazar)}>
        {T.backgammon.rechazar}
      </button>
    {/if}
    {#if moviendo}
      <button data-testid="deshacer" disabled={hechos.length === 0} onclick={deshacer}>{T.backgammon.deshacer}</button>
    {/if}
  </div>

  <footer class="propio">
    {@render jugador(yo)}
    <span class="turno" role="status" data-testid="turno">{turno}</span>
  </footer>
</div>

<style>
  .backgammon {
    /* El ancho de un punto: el tablero mide 14,4 puntos de ancho y 12,4 de alto. */
    --lado-bg: min(
      calc(94 * var(--vw) / 14.4),
      calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 220px) / 12.4),
      48px
    );
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    width: min(100%, 720px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 4px 8px 12px;
  }

  .marcador,
  .propio,
  .botones {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 12px;
    min-height: 36px;
  }

  .propio {
    margin-top: auto;
  }

  .jugador {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px 3px 4px;
    border-radius: 16px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.22);
  }

  .activo {
    background: var(--acento);
    color: #2b2005;
  }

  .color {
    display: block;
    width: 22px;
    height: 22px;
  }

  .cuenta {
    min-width: 22px;
    padding: 0 6px;
    border-radius: 10px;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
    color: var(--texto);
  }

  .pips,
  .a-puntos {
    color: var(--texto-suave);
    font-size: 0.85rem;
    font-weight: 400;
  }

  .activo .pips {
    color: inherit;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  .aviso,
  .fin-partida {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    text-align: center;
    background: rgb(0 0 0 / 0.3);
  }

  .fin-partida {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 14px;
    padding: 8px 14px;
    font-size: 1rem;
  }

  .resultado {
    font-weight: 700;
  }

  /* De lado: el tablero usa todo el alto y lo demás va a la derecha. */
  @media (orientation: landscape) and (max-height: 520px) {
    .backgammon {
      --lado-bg: min(
        calc((var(--alto-pantalla) - 60px - var(--alto-asistente, 0px) - 16px) / 12.4),
        calc(62 * var(--vw) / 14.4)
      );
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto 1fr auto auto;
      grid-template-areas:
        'mesa marcador'
        'mesa aviso'
        'mesa botones'
        'mesa propio';
      align-items: center;
      column-gap: 16px;
      width: 100%;
      min-height: 0;
    }

    .mesa {
      grid-area: mesa;
    }

    .marcador {
      grid-area: marcador;
    }

    .aviso,
    .fin-partida {
      grid-area: aviso;
    }

    .botones {
      grid-area: botones;
    }

    .propio {
      grid-area: propio;
      margin-top: 0;
    }
  }
</style>
