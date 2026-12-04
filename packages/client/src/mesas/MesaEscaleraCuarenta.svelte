<script lang="ts">
  import {
    anadidosCuarenta,
    aplicarJugadaCuarenta,
    baseRemigio,
    claveRemigio,
    esComodinRemigio,
    hastaCuarenta,
    MINIMO_TIRAR,
    numeroRemigio,
    paloCuarenta,
    puntosProvisionalesCuarenta,
    type AccionEscaleraCuarenta,
    type Asiento,
    type CartaRemigio,
    type CombinacionCuarenta,
    type ConfigEscaleraCuarenta,
    type EstadoEscaleraCuarenta,
    type JugadaEscaleraCuarenta,
    type NuevaCombinacionCuarenta,
    type VistaEscaleraCuarenta,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import AsientoRival from './bazas/AsientoRival.svelte';
  import { lado, nombreNumerado } from './bazas/asientos';
  import ResumenRemigio from './ResumenRemigio.svelte';

  interface Props {
    sesion: SesionMesa<
      ConfigEscaleraCuarenta,
      EstadoEscaleraCuarenta,
      AccionEscaleraCuarenta,
      VistaEscaleraCuarenta
    >;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const rivales = $derived(
    Array.from({ length: n }, (_, a) => a).filter((a) => a !== yo && !vista.eliminados[a]),
  );
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);

  const miTurno = $derived(vista.turno === yo && sesion.fin === null);
  const tirado = $derived(vista.tirado[yo] === true);
  const nombreDe = (c: CartaRemigio) => nombreCarta(baseRemigio(c)).toLowerCase();
  const de = (tipo: AccionEscaleraCuarenta['tipo']) => legales.find((a) => a.tipo === tipo);

  // ── Selección ──────────────────────────────────────────────────────────────

  let seleccion: CartaRemigio[] = $state([]);
  let aviso: string | null = $state(null);

  // La selección se vacía al cambiar de turno, de fase o de mano.
  $effect(() => {
    void vista.turno;
    void vista.fase;
    void vista.numeroMano;
    seleccion = [];
  });

  function tocarCarta(c: CartaRemigio) {
    if (!miTurno || vista.fase !== 'bajar') return;
    aviso = null;
    seleccion = seleccion.includes(c) ? seleccion.filter((x) => x !== c) : [...seleccion, c];
  }

  /** Las jugadas en orden; para si alguna no se acepta. */
  function ejecutar(acciones: readonly AccionEscaleraCuarenta[]) {
    seleccion = [];
    opciones = null;
    for (const a of acciones) if (!sesion.jugar(a)) break;
  }

  /** Las mismas cartas, contando las copias como iguales. */
  const claves = (cartas: readonly CartaRemigio[]) => cartas.map(claveRemigio).sort().join();
  const cartasDe = (c: CombinacionCuarenta | NuevaCombinacionCuarenta) =>
    c.tipo === 'grupo' ? c.cartas : c.puestos;

  /** Las bajadas legales con justo las cartas elegidas (el comodín puede ir en sitios distintos). */
  const bajadas = $derived(
    miTurno && vista.fase === 'bajar' && seleccion.length >= 3
      ? legales.filter(
          (a): a is Extract<AccionEscaleraCuarenta, { tipo: 'bajar' }> =>
            a.tipo === 'bajar' && claves(cartasDe(a.combinacion)) === claves(seleccion),
        )
      : [],
  );

  // ── Elegir entre varias formas ─────────────────────────────────────────────

  let opciones: { titulo: string; lista: { texto: string; hacer: () => void }[] } | null =
    $state(null);

  const numero = (v: number) =>
    v === 1 || v === 14 ? T.cartas.as : (T.cartas.figurasFrancesas[v] ?? String(v));
  const palo = (p: string) => T.cartas.palos[p] ?? p;

  function describir(c: CombinacionCuarenta | NuevaCombinacionCuarenta): string {
    if (c.tipo === 'grupo') {
      const natural = c.cartas.find((x) => !esComodinRemigio(x))!;
      return T.remigio.grupoDe(numero(numeroRemigio(natural)), c.cartas.length);
    }
    return T.remigio.escaleraDe(numero(c.desde), numero(hastaCuarenta(c)), palo(c.palo));
  }

  function elegir(titulo: string, lista: { texto: string; accion: AccionEscaleraCuarenta }[]) {
    if (lista.length === 1) ejecutar([lista[0]!.accion]);
    else if (lista.length > 1) {
      opciones = {
        titulo,
        lista: lista.map((o) => ({ texto: o.texto, hacer: () => ejecutar([o.accion]) })),
      };
    }
  }

  function bajar() {
    elegir(
      T.remigio.eligeForma,
      bajadas.map((a) => ({ texto: describir(a.combinacion), accion: a })),
    );
  }

  /**
   * Las cartas elegidas añadidas una a una a esa combinación, el comodín al final; `null` si
   * alguna no encaja. Con una sola carta que cabe en las dos puntas, devuelve las dos formas.
   */
  function anadidos(c: CombinacionCuarenta): AccionEscaleraCuarenta[][] | null {
    let mano = [...(vista.miMano ?? [])];
    let mesa = [...vista.combinaciones];
    let quedan = [...seleccion].sort(
      (a, b) => Number(esComodinRemigio(a)) - Number(esComodinRemigio(b)),
    );
    if (quedan.length === 1) {
      const formas = anadidosCuarenta(mano, [c]).filter(
        (j) => j.tipo === 'anadir' && claveRemigio(j.carta) === claveRemigio(quedan[0]!),
      );
      return formas.length > 0 ? formas.map((j) => [j as AccionEscaleraCuarenta]) : null;
    }
    const jugadas: AccionEscaleraCuarenta[] = [];
    while (quedan.length > 0) {
      const actual = mesa.find((x) => x.id === c.id)!;
      const posibles = anadidosCuarenta(mano, [actual]);
      const i = quedan.findIndex((q) =>
        posibles.some((j) => j.tipo === 'anadir' && claveRemigio(j.carta) === claveRemigio(q)),
      );
      if (i < 0) return null;
      const jugada = posibles.find(
        (j) => j.tipo === 'anadir' && claveRemigio(j.carta) === claveRemigio(quedan[i]!),
      ) as JugadaEscaleraCuarenta;
      const tras = aplicarJugadaCuarenta(mano, mesa, jugada, { id: vista.siguienteId, duenio: yo });
      mano = tras.mano;
      mesa = tras.combinaciones;
      quedan = quedan.filter((_, k) => k !== i);
      jugadas.push(jugada as AccionEscaleraCuarenta);
    }
    return [jugadas];
  }

  const puntaDe = (c: CombinacionCuarenta, a: AccionEscaleraCuarenta) =>
    a.tipo === 'anadir' && c.tipo === 'escalera' && a.puesto === c.desde - 1
      ? T.escaleraCuarenta.abajo
      : T.escaleraCuarenta.arriba;

  /** Tocar una combinación: cambiar su comodín por la carta elegida, o añadir la selección. */
  function tocarCombinacion(c: CombinacionCuarenta) {
    if (!miTurno || vista.fase !== 'bajar' || seleccion.length === 0) return;
    if (!tirado) {
      aviso = T.escaleraCuarenta.antesTira;
      return;
    }
    if (seleccion.length === 1) {
      const cambio = legales.find(
        (a) =>
          a.tipo === 'cambiar' &&
          a.combinacion === c.id &&
          claveRemigio(a.carta) === claveRemigio(seleccion[0]!),
      );
      if (cambio) return ejecutar([cambio]);
    }
    const formas = anadidos(c);
    if (formas === null) aviso = T.remigio.noEncaja;
    else if (formas.length === 1) ejecutar(formas[0]!);
    else {
      opciones = {
        titulo: T.escaleraCuarenta.eligePunta,
        lista: formas.map((f) => ({ texto: puntaDe(c, f[0]!), hacer: () => ejecutar(f) })),
      };
    }
  }

  // ── Robar, retirar y descartar ─────────────────────────────────────────────

  const robo = (desde: 'mazo' | 'monton') => de(desde === 'mazo' ? 'robarMazo' : 'robarMonton');

  function robar(desde: 'mazo' | 'monton') {
    const accion = robo(desde);
    if (accion) {
      aviso = null;
      sesion.jugar(accion);
    }
  }

  const retirar = $derived(de('retirar'));

  const descarte = $derived(
    seleccion.length === 1
      ? legales.find(
          (a) => a.tipo === 'descartar' && claveRemigio(a.carta) === claveRemigio(seleccion[0]!),
        )
      : undefined,
  );

  // ── Mano ordenada ──────────────────────────────────────────────────────────

  let orden: 'palo' | 'numero' = $state('palo');
  const mano = $derived(vista.miMano ?? []);
  /** Los palos alternando colores. */
  const PALOS = ['picas', 'corazones', 'treboles', 'diamantes'];
  const paloDe = (c: CartaRemigio) => (esComodinRemigio(c) ? 9 : PALOS.indexOf(paloCuarenta(c)!));
  const numeroDe = (c: CartaRemigio) => (esComodinRemigio(c) ? 99 : numeroRemigio(c));
  const manoOrdenada = $derived(
    [...mano].sort((a, b) =>
      orden === 'palo'
        ? paloDe(a) - paloDe(b) || numeroDe(a) - numeroDe(b) || a.localeCompare(b)
        : numeroDe(a) - numeroDe(b) || paloDe(a) - paloDe(b) || a.localeCompare(b),
    ),
  );

  // ── Montón ─────────────────────────────────────────────────────────────────

  let verMonton = $state(false);
  const arriba = $derived(vista.monton.at(-1) ?? null);

  // ── Textos de estado ───────────────────────────────────────────────────────

  const provisionales = $derived(puntosProvisionalesCuarenta(vista));
  /** La carta cogida del montón que aún hay que poner en la mesa. */
  const obligada = $derived(
    miTurno && vista.obligada !== null && mano.includes(vista.obligada) ? vista.obligada : null,
  );

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    if (vista.turno !== yo) return T.brisca.turnoDe(nombre(vista.turno));
    if (vista.fase === 'robar') {
      if (tirado) return T.remigio.faseRobar;
      return robo('monton') ? T.escaleraCuarenta.faseRobarParaTirar : T.escaleraCuarenta.faseRobarSinTirar;
    }
    if (tirado) return obligada ? T.escaleraCuarenta.ponObligada : T.remigio.faseBajar;
    return obligada ? T.escaleraCuarenta.debeTirar : T.escaleraCuarenta.faseTirar;
  });

  const avisoRival = $derived.by(() => {
    const u = vista.ultimaAccion;
    if (u === null || u.asiento === yo) return null;
    const quien = nombre(u.asiento);
    switch (u.tipo) {
      case 'robarMazo':
        return T.remigio.roba(quien);
      case 'robarMonton':
        return T.remigio.robaMonton(quien, u.carta ? nombreDe(u.carta) : '');
      case 'bajar':
        return T.remigio.baja(quien);
      case 'anadir':
        return T.remigio.anade(quien);
      case 'cambiar':
        return T.remigio.cambia(quien);
      case 'retirar':
        return T.escaleraCuarenta.retira(quien);
      default:
        return T.remigio.descarta(quien, u.carta ? nombreDe(u.carta) : '');
    }
  });

  const detalle = (a: Asiento) =>
    T.remigio.detalle(vista.cartasEnMano[a] ?? 0, vista.puntos[a] ?? 0) +
    (vista.tirado[a] ? ` · ${T.escaleraCuarenta.haTirado}` : '');

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
  /** Manos terminadas ya vistas; `null` hasta la primera lectura (al retomar una partida). */
  let manosVistas: number | null = null;
  $effect(() => {
    const total = vista.resultadosManos.length;
    if (manosVistas !== null && total > manosVistas && sesion.fin === null) {
      resumen = total - 1;
      sesion.pausar();
    }
    manosVistas = total;
  });

  function siguienteMano() {
    resumen = null;
    sesion.reanudar();
  }

  /** Las combinaciones por jugador: las propias primero. */
  const porJugador = $derived(
    [yo, ...rivales]
      .map((a) => ({ a, combis: vista.combinaciones.filter((c) => c.duenio === a) }))
      .filter((x) => x.a === yo || x.combis.length > 0),
  );
  const tocables = $derived(miTurno && vista.fase === 'bajar' && seleccion.length > 0);
</script>

<div class="escalera" class:muchos={n >= 4}>
  <div class="info">
    <span data-testid="puntos-propios">{T.brisca.tu}: {T.remigio.puntos(vista.puntos[yo] ?? 0)}</span>
    <span>{T.escaleraCuarenta.limite} · {T.remigio.mano(vista.numeroMano + 1)}</span>
    {#if !tirado}
      <span class="tirar" data-testid="para-tirar">{T.escaleraCuarenta.paraTirar(provisionales, MINIMO_TIRAR)}</span>
    {/if}
  </div>

  {#each rivales as asiento (asiento)}
    <AsientoRival
      {asiento}
      lado={lado(asiento, n, yo)}
      nombre={nombre(asiento)}
      detalle={detalle(asiento)}
      cartas={Math.min(vista.cartasEnMano[asiento] ?? 0, 8)}
      activo={vista.turno === asiento && sesion.fin === null}
    />
  {/each}

  <div class="centro">
    <div class="pilas">
      <div
        class="pila"
        class:robable={robo('mazo') !== undefined}
        data-testid="mazo"
        role="button"
        tabindex="-1"
        aria-label={T.remigio.robarMazo}
        onclick={() => robar('mazo')}
        onkeydown={() => {}}
      >
        {#if vista.mazo > 0}<Carta />{/if}
        <span class="cuenta" aria-hidden="true">{vista.mazo}</span>
      </div>
      <div
        class="pila"
        class:robable={robo('monton') !== undefined}
        data-testid="monton"
        role="button"
        tabindex="-1"
        aria-label={arriba ? T.remigio.robarMonton(nombreDe(arriba)) : T.remigio.montonVacio}
        onclick={() => robar('monton')}
        onkeydown={() => {}}
      >
        {#if arriba}
          <Carta id={baseRemigio(arriba)} />
          <span class="cuenta" aria-hidden="true">{vista.monton.length}</span>
        {/if}
      </div>
    </div>
    {#if vista.monton.length > 1}
      <button class="enlace" onclick={() => (verMonton = true)} data-testid="ver-monton">
        {T.remigio.verMonton(vista.monton.length)}
      </button>
    {/if}
    {#if aviso}
      <p class="aviso" role="status" data-testid="aviso-escalera">{aviso}</p>
    {:else if avisoRival}
      <p class="aviso" role="status" data-testid="aviso">{avisoRival}</p>
    {/if}
  </div>

  <section class="mesa-combis" data-testid="mesa-combis">
    {#each porJugador as { a, combis } (a)}
      <div class="bloque" data-testid="combis-{a}">
        <h3>{a === yo ? T.remigio.propias : T.remigio.de(nombre(a))}</h3>
        {#each combis as c (c.id)}
          <div
            class="combi"
            class:tocable={tocables}
            class:provisional={vista.provisionales.includes(c.id)}
            data-testid="combi-{c.id}"
            role="button"
            tabindex="-1"
            aria-label={describir(c)}
            onclick={() => tocarCombinacion(c)}
            onkeydown={() => {}}
          >
            {#each cartasDe(c) as carta, i (carta)}
              <div class="mini" data-testid={esComodinRemigio(carta) ? `comodin-${c.id}-${i}` : undefined}>
                <Carta id={baseRemigio(carta)} />
              </div>
            {/each}
          </div>
        {:else}
          <p class="vacio">{T.remigio.sinCombinaciones}</p>
        {/each}
      </div>
    {/each}
  </section>

  <div class="propio" class:activo={miTurno}>
    <div class="estado">
      <span class="nombre">{T.brisca.tu}</span>
      <span class="turno" role="status" data-testid="turno">{turno}</span>
    </div>
    {#if miTurno && vista.fase === 'bajar'}
      <div class="botones">
        <button class="principal" data-testid="bajar" disabled={bajadas.length === 0} onclick={bajar}>
          {T.remigio.bajar}
        </button>
        <button data-testid="descartar" disabled={!descarte} onclick={() => descarte && ejecutar([descarte])}>
          {T.remigio.descartar}
        </button>
        {#if retirar}
          <button data-testid="retirar" onclick={() => ejecutar([retirar])}>{T.escaleraCuarenta.retirar}</button>
        {/if}
        {#if seleccion.length > 0}
          <button data-testid="limpiar" onclick={() => (seleccion = [])}>{T.remigio.limpiar}</button>
        {/if}
      </div>
    {/if}
    <div class="mano" data-testid="mano" style:--en-mano={Math.max(1, manoOrdenada.length)}>
      {#each manoOrdenada as c (c)}
        <button
          class="carta-mano"
          class:seleccionada={seleccion.includes(c)}
          class:obligada={c === obligada}
          data-testid="mano-{c}"
          data-carta={c}
          aria-pressed={seleccion.includes(c)}
          onclick={() => tocarCarta(c)}
        >
          <Carta id={baseRemigio(c)} />
        </button>
      {/each}
    </div>
    <div class="pie">
      <label class="orden">
        {T.remigio.ordenar}
        <select bind:value={orden} data-testid="orden">
          <option value="palo">{T.remigio.porPalo}</option>
          <option value="numero">{T.remigio.porNumero}</option>
        </select>
      </label>
    </div>
  </div>
</div>

{#if opciones}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="opciones-titulo" data-testid="opciones-bajada">
      <h2 id="opciones-titulo">{opciones.titulo}</h2>
      {#each opciones.lista as o, i (i)}
        <button class="principal" data-testid="opcion-{i}" onclick={o.hacer}>{o.texto}</button>
      {/each}
      <button onclick={() => (opciones = null)}>{T.remigio.cancelar}</button>
    </div>
  </div>
{/if}

{#if verMonton}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="monton-titulo" data-testid="panel-monton">
      <h2 id="monton-titulo">{T.remigio.montonTitulo}</h2>
      <div class="fila-mini">
        {#each vista.monton as carta (carta)}
          <div class="mini"><Carta id={baseRemigio(carta)} /></div>
        {/each}
      </div>
      <button onclick={() => (verMonton = false)}>{T.remigio.cerrarPanel}</button>
    </div>
  </div>
{/if}

{#if resumen !== null && vista.resultadosManos[resumen]}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.remigio.finMano(resumen + 1)}</h2>
      <ResumenRemigio resultado={{ ...vista.resultadosManos[resumen]!, remigio: false }} {nombre} />
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.remigio.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .escalera {
    --ancho-carta: min(calc(15 * var(--vw)), calc(9 * var(--vh)), 70px);
    --alto-carta: calc(var(--ancho-carta) * 1.4);
    --ancho-rival: calc(min(calc(8 * var(--vw)), calc(5 * var(--vh)), 40px) * var(--escala-rival));
    --ancho-mini: min(calc(8 * var(--vw)), calc(5 * var(--vh)), 38px);
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto auto auto auto auto;
    grid-template-areas:
      'info info info'
      'arriba arriba arriba'
      'izquierda centro derecha'
      'combis combis combis'
      'abajo abajo abajo';
    gap: 6px;
    width: min(100%, 900px);
    min-height: calc(var(--alto-pantalla) - 60px - var(--alto-asistente, 0px));
    margin: 0 auto;
    padding: 0 8px 12px;
    user-select: none;
    -webkit-user-select: none;
  }

  /* Con 4 jugadores, los rivales de arriba comparten la fila. */
  .escalera.muchos {
    --ancho-rival: calc(min(calc(6 * var(--vw)), calc(4 * var(--vh)), 32px) * var(--escala-rival));
  }

  .escalera :global(.asiento.arriba-izquierda),
  .escalera :global(.asiento.arriba-derecha) {
    grid-area: arriba;
  }

  .escalera :global(.asiento.arriba-izquierda) {
    justify-self: start;
  }

  .escalera :global(.asiento.arriba-derecha) {
    justify-self: end;
  }

  .info {
    grid-area: info;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px 14px;
    color: var(--texto-suave);
    font-size: 0.88rem;
  }

  .tirar {
    color: var(--acento);
    font-weight: 600;
  }

  .centro {
    grid-area: centro;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .pilas {
    display: flex;
    gap: clamp(14px, calc(6 * var(--vw)), 40px);
  }

  .pila {
    position: relative;
    width: var(--ancho-carta);
    height: var(--alto-carta);
    border-radius: 7%;
    outline: 2px dashed rgb(255 255 255 / 0.2);
    outline-offset: -2px;
  }

  .pila.robable {
    cursor: pointer;
    outline: 3px solid rgb(255 224 102 / 0.7);
    outline-offset: 2px;
  }

  .cuenta {
    position: absolute;
    right: 3px;
    bottom: 3px;
    padding: 0 5px;
    border-radius: 8px;
    font-size: 0.75rem;
    font-weight: 700;
    background: rgb(0 0 0 / 0.55);
  }

  .enlace {
    min-height: 32px;
    padding: 2px 10px;
    font-size: 0.85rem;
  }

  .fila-mini {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px;
    margin: 8px 0;
  }

  .mini {
    width: var(--ancho-mini);
    height: calc(var(--ancho-mini) * 1.4);
    flex-shrink: 0;
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
  }

  .mesa-combis {
    grid-area: combis;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 8px;
    max-height: 32dvh;
    overflow-y: auto;
  }

  .bloque {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: 8px 14px;
    min-width: 0;
    padding: 6px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.15);
  }

  .bloque h3 {
    flex-basis: 100%;
    margin: 0;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--texto-suave);
  }

  .vacio {
    margin: 0;
    font-size: 0.8rem;
    color: var(--texto-suave);
  }

  .combi {
    display: flex;
    padding-right: calc(var(--ancho-mini) * 0.5);
    border-radius: 6px;
  }

  .combi .mini {
    margin-right: calc(var(--ancho-mini) * -0.5);
  }

  .combi.provisional {
    outline: 2px dashed var(--acento);
    outline-offset: 2px;
  }

  .combi.tocable {
    cursor: pointer;
    outline: 2px solid rgb(255 224 102 / 0.6);
    outline-offset: 2px;
  }

  .propio {
    grid-area: abajo;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .estado,
  .botones {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
  }

  .estado {
    min-height: 36px;
  }

  .nombre {
    padding: 2px 10px;
    border-radius: 12px;
    font-weight: 600;
    background: rgb(0 0 0 / 0.2);
  }

  .activo .nombre {
    background: var(--acento);
    color: #2b2005;
  }

  .turno {
    font-weight: 600;
    text-align: center;
  }

  /* La mano se reparte en filas; cada carta tapa parte de la anterior y deja ver su índice. */
  .mano {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    row-gap: 6px;
    width: 100%;
    padding: 10px calc(var(--ancho-carta) * 0.55) 0 0;
  }

  .carta-mano {
    position: relative;
    /* Reparte el ancho de la fila entre las cartas: se solapan solo si no caben. */
    width: clamp(
      calc(var(--ancho-carta) * 0.45),
      calc(100% / var(--en-mano)),
      calc(var(--ancho-carta) + 6px)
    );
    height: var(--alto-carta);
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    transition: translate 120ms;
  }

  .carta-mano :global(.carta) {
    position: absolute;
    left: 0;
    top: 0;
    width: var(--ancho-carta);
    height: var(--alto-carta);
  }

  .carta-mano.obligada :global(.carta) {
    box-shadow: 0 0 0 3px var(--acento);
    border-radius: 7%;
  }

  .carta-mano.seleccionada {
    z-index: 1;
    translate: 0 -10px;
  }

  .carta-mano.seleccionada :global(.carta) {
    outline: 3px solid var(--resalte);
    border-radius: 7%;
  }

  .pie {
    display: flex;
    justify-content: center;
    margin-top: 8px;
    font-size: 0.88rem;
    color: var(--texto-suave);
  }

  .orden select {
    margin-left: 6px;
    min-height: 34px;
    padding: 2px 6px;
    border-radius: 8px;
    background: rgb(0 0 0 / 0.3);
    border: 1px solid rgb(255 255 255 / 0.25);
  }

  .velo {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 0.5);
    z-index: 1500;
  }

  .dialogo {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: min(100%, 460px);
    max-height: calc(var(--alto-pantalla) - 32px);
    overflow-y: auto;
    padding: 18px;
    border-radius: 16px;
    text-align: center;
    background: var(--tapete-oscuro);
    border: 1px solid rgb(255 255 255 / 0.2);
    box-shadow: var(--sombra-alta);
  }

  .dialogo h2 {
    font-size: 1.2rem;
    margin: 0;
  }
</style>
