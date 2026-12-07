<script lang="ts">
  import {
    baseRemigio,
    cartasCombinacionContinental,
    claveRemigio,
    esComodinRemigio,
    manosDePartida,
    numeroPuesto,
    numeroRemigio,
    paloContinental,
    COMPRAS_POR_MANO,
    type AccionContinental,
    type Asiento,
    type CartaRemigio,
    type CombinacionContinental,
    type ConfigContinental,
    type EstadoContinental,
    type NuevaCombinacionContinental,
    type VistaContinental,
  } from '@juegos/engine';
  import Carta from '../cartas/Carta.svelte';
  import { nombreCarta } from '../cartas/dibujo';
  import type { SesionMesa } from '../sesion/sesion-mesa';
  import { T } from '../textos';
  import AsientoRival from './bazas/AsientoRival.svelte';
  import { lado, nombreNumerado } from './bazas/asientos';
  import ResumenRemigio from './ResumenRemigio.svelte';

  interface Props {
    sesion: SesionMesa<ConfigContinental, EstadoContinental, AccionContinental, VistaContinental>;
  }

  let { sesion }: Props = $props();

  const vista = $derived(sesion.vista);
  const legales = $derived(sesion.legales);
  const n = $derived(vista.config.jugadores);
  const yo = $derived(sesion.asiento);
  const vuelta = $derived(vista.config.reglas === 'continental');
  const rivales = $derived(Array.from({ length: n }, (_, a) => a).filter((a) => a !== yo));
  const nombre = (asiento: Asiento) =>
    nombreNumerado(asiento, n, yo, sesion.red, T.brisca.rivalN, T.brisca.rival);

  const miTurno = $derived(vista.turno === yo && sesion.fin === null);
  const jugando = $derived(miTurno && vista.fase === 'jugar');
  const bajado = $derived(vista.bajados[yo] === true);
  const nombreDe = (c: CartaRemigio) => nombreCarta(baseRemigio(c)).toLowerCase();
  const de = (tipo: AccionContinental['tipo']) => legales.find((a) => a.tipo === tipo);

  // ── Selección ──────────────────────────────────────────────────────────────

  let seleccion: CartaRemigio[] = $state([]);
  let aviso: string | null = $state(null);

  $effect(() => {
    void vista.turno;
    void vista.fase;
    void vista.numeroMano;
    seleccion = [];
  });

  function tocarCarta(c: CartaRemigio) {
    if (!jugando) return;
    aviso = null;
    seleccion = seleccion.includes(c) ? seleccion.filter((x) => x !== c) : [...seleccion, c];
  }

  function ejecutar(acciones: readonly AccionContinental[]) {
    seleccion = [];
    opciones = null;
    for (const a of acciones) if (!sesion.jugar(a)) break;
  }

  /** Las mismas cartas, contando las copias como iguales. */
  const claves = (cartas: readonly CartaRemigio[]) => cartas.map(claveRemigio).sort().join();

  type Bajar = Extract<AccionContinental, { tipo: 'bajar' }>;
  /** Las bajadas del contrato con justo las cartas elegidas. */
  const bajadas = $derived(
    jugando && !bajado && seleccion.length >= 3
      ? legales.filter(
          (a): a is Bajar =>
            a.tipo === 'bajar' &&
            claves(a.combinaciones.flatMap(cartasCombinacionContinental)) === claves(seleccion),
        )
      : [],
  );

  // ── Elegir entre varias formas ─────────────────────────────────────────────

  let opciones: { titulo: string; lista: { texto: string; hacer: () => void }[] } | null =
    $state(null);

  const numero = (v: number) => (v === 1 ? T.cartas.as : (T.cartas.figurasFrancesas[v] ?? String(v)));
  const palo = (p: string) => T.cartas.palos[p] ?? p;

  function describir(c: CombinacionContinental | NuevaCombinacionContinental): string {
    if (c.tipo === 'T') {
      const natural = c.cartas.find((x) => !esComodinRemigio(x))!;
      return T.remigio.grupoDe(numero(numeroRemigio(natural)), c.cartas.length);
    }
    const hasta = numeroPuesto(c.desde + c.puestos.length - 1, vuelta);
    return T.remigio.escaleraDe(numero(numeroPuesto(c.desde, vuelta)), numero(hasta), palo(c.palo));
  }

  function bajar() {
    if (bajadas.length === 1) return ejecutar([bajadas[0]!]);
    opciones = {
      titulo: T.remigio.eligeForma,
      lista: bajadas.map((a) => ({
        texto: a.combinaciones.map(describir).join(' · '),
        hacer: () => ejecutar([a]),
      })),
    };
  }

  /** Tocar una combinación: cambiar su comodín por la carta elegida, o colocar la carta. */
  function tocarCombinacion(c: CombinacionContinental) {
    if (!jugando || seleccion.length === 0) return;
    if (!bajado) {
      aviso = T.continental.antesBajate;
      return;
    }
    if (seleccion.length !== 1) {
      aviso = T.continental.unaCarta;
      return;
    }
    const carta = seleccion[0]!;
    const misma = (a: AccionContinental) =>
      (a.tipo === 'cambiar' || a.tipo === 'colocar') &&
      a.combinacion === c.id &&
      claveRemigio(a.carta) === claveRemigio(carta);
    const cambio = legales.find((a) => a.tipo === 'cambiar' && misma(a));
    if (cambio) return ejecutar([cambio]);
    const formas = legales.filter((a) => a.tipo === 'colocar' && misma(a));
    if (formas.length === 0) aviso = T.remigio.noEncaja;
    else if (formas.length === 1) ejecutar(formas);
    else {
      opciones = {
        titulo: T.escaleraCuarenta.eligePunta,
        lista: formas.map((f, i) => ({
          texto: i === 0 ? T.escaleraCuarenta.abajo : T.escaleraCuarenta.arriba,
          hacer: () => ejecutar([f]),
        })),
      };
    }
  }

  // ── Robar, comprar y descartar ─────────────────────────────────────────────

  const robo = (desde: 'mazo' | 'pozo') => de(desde === 'mazo' ? 'robarMazo' : 'robarPozo');
  function robar(desde: 'mazo' | 'pozo') {
    const accion = robo(desde);
    if (accion) {
      aviso = null;
      sesion.jugar(accion);
    }
  }

  const comprar = $derived(de('comprar'));
  const pasar = $derived(de('pasar'));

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
  const PALOS = ['picas', 'corazones', 'treboles', 'diamantes'];
  const paloDe = (c: CartaRemigio) => (esComodinRemigio(c) ? 9 : PALOS.indexOf(paloContinental(c)!));
  const numeroDe = (c: CartaRemigio) => (esComodinRemigio(c) ? 99 : numeroRemigio(c));
  const manoOrdenada = $derived(
    [...mano].sort((a, b) =>
      orden === 'palo'
        ? paloDe(a) - paloDe(b) || numeroDe(a) - numeroDe(b) || a.localeCompare(b)
        : numeroDe(a) - numeroDe(b) || paloDe(a) - paloDe(b) || a.localeCompare(b),
    ),
  );

  // ── Textos de estado ───────────────────────────────────────────────────────

  const contrato = $derived(T.continental.contrato(vista.contrato.join('')));

  const turno = $derived.by(() => {
    if (sesion.fin !== null || vista.turno === null) return '';
    if (sesion.pensando !== null) {
      return `${T.brisca.turnoDe(nombre(sesion.pensando))} · ${T.brisca.pensando}`;
    }
    if (vista.turno !== yo) {
      return vista.fase === 'contra'
        ? T.continental.decideCompra(nombre(vista.turno))
        : T.brisca.turnoDe(nombre(vista.turno));
    }
    if (vista.fase === 'contra') return T.continental.puedesComprar;
    if (vista.fase === 'robar') return T.remigio.faseRobar;
    return bajado ? T.continental.faseColocar : T.continental.faseBajarse;
  });

  const avisoRival = $derived.by(() => {
    const u = vista.ultimaAccion;
    if (u === null || u.asiento === yo) return null;
    const quien = nombre(u.asiento);
    switch (u.tipo) {
      case 'robarMazo':
        return T.remigio.roba(quien);
      case 'robarPozo':
        return T.remigio.robaMonton(quien, u.carta ? nombreDe(u.carta) : '');
      case 'comprar':
        return T.continental.compra(quien, u.carta ? nombreDe(u.carta) : '');
      case 'pasar':
        return null;
      case 'bajar':
        return T.remigio.baja(quien);
      case 'colocar':
        return T.remigio.anade(quien);
      case 'cambiar':
        return T.remigio.cambia(quien);
      default:
        return T.remigio.descarta(quien, u.carta ? nombreDe(u.carta) : '');
    }
  });

  const detalle = (a: Asiento) =>
    T.remigio.detalle(vista.cartasEnMano[a] ?? 0, vista.puntos[a] ?? 0) +
    (vista.bajados[a] ? ` · ${T.continental.bajado}` : '');

  // ── Resumen al terminar cada mano ──────────────────────────────────────────

  let resumen: number | null = $state(null);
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

  const porJugador = $derived(
    [yo, ...rivales]
      .map((a) => ({ a, combis: vista.combinaciones.filter((c) => c.duenio === a) }))
      .filter((x) => x.a === yo || x.combis.length > 0),
  );
  const tocables = $derived(jugando && bajado && seleccion.length === 1);
  const arriba = $derived(vista.pozoArriba);
  const resultadoResumen = $derived(
    resumen !== null && vista.resultadosManos[resumen]
      ? {
          ...vista.resultadosManos[resumen]!,
          repartidor: vista.repartidor,
          remigio: false,
          eliminadosTras: vista.puntos.map(() => false),
        }
      : null,
  );
</script>

<div class="continental" class:muchos={n >= 4}>
  <div class="info">
    <span data-testid="puntos-propios">{T.brisca.tu}: {T.remigio.puntos(vista.puntos[yo] ?? 0)}</span>
    <span data-testid="contrato">{T.continental.mano(vista.numeroMano + 1, manosDePartida(vista.config))} · {contrato}</span>
    {#if !bajado}
      <span class="compras" data-testid="compras">{T.continental.comprasQuedan(COMPRAS_POR_MANO - (vista.compras[yo] ?? 0))}</span>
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
        class:robable={robo('pozo') !== undefined}
        data-testid="pozo"
        role="button"
        tabindex="-1"
        aria-label={arriba ? T.remigio.robarMonton(nombreDe(arriba)) : T.remigio.montonVacio}
        onclick={() => robar('pozo')}
        onkeydown={() => {}}
      >
        {#if arriba}
          <Carta id={baseRemigio(arriba)} />
          <span class="cuenta" aria-hidden="true">{vista.pozo}</span>
        {/if}
      </div>
    </div>
    {#if comprar && pasar && arriba}
      <div class="contra" role="group" aria-label={T.continental.puedesComprar} data-testid="contra">
        <span>{T.continental.preguntaCompra(nombreDe(arriba))}</span>
        <button class="principal" data-accion="comprar" data-jugada={JSON.stringify(comprar)} data-testid="comprar" onclick={() => sesion.jugar(comprar)}>
          {T.continental.comprar}
        </button>
        <button data-accion="pasar" data-jugada={JSON.stringify(pasar)} data-testid="pasar" onclick={() => sesion.jugar(pasar)}>
          {T.continental.dejar}
        </button>
      </div>
    {:else if aviso}
      <p class="aviso" role="status" data-testid="aviso-continental">{aviso}</p>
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
            data-testid="combi-{c.id}"
            role="button"
            tabindex="-1"
            aria-label={describir(c)}
            onclick={() => tocarCombinacion(c)}
            onkeydown={() => {}}
          >
            {#each cartasCombinacionContinental(c) as carta (carta)}
              <div class="mini"><Carta id={baseRemigio(carta)} /></div>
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
    {#if jugando}
      <div class="botones">
        {#if !bajado}
          <button class="principal" data-accion="bajar" data-testid="bajar" disabled={bajadas.length === 0} onclick={bajar}>
            {T.continental.bajarse}
          </button>
        {/if}
        <button data-accion="descartar" data-testid="descartar" disabled={!descarte} onclick={() => descarte && ejecutar([descarte])}>
          {T.remigio.descartar}
        </button>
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

{#if resultadoResumen}
  <div class="velo">
    <div class="dialogo" role="dialog" aria-modal="true" aria-labelledby="fin-mano" data-testid="panel-mano">
      <h2 id="fin-mano">{T.remigio.finMano((resumen ?? 0) + 1)}</h2>
      {#if resultadoResumen.deGolpe}<p>{T.continental.deGolpe(nombre(resultadoResumen.cerro!))}</p>{/if}
      <ResumenRemigio resultado={resultadoResumen} {nombre} />
      <button class="principal" onclick={siguienteMano} data-testid="siguiente-mano">
        {T.remigio.siguienteMano}
      </button>
    </div>
  </div>
{/if}

<style>
  .continental {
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

  .continental.muchos {
    --ancho-rival: calc(min(calc(6 * var(--vw)), calc(4 * var(--vh)), 32px) * var(--escala-rival));
  }

  .continental :global(.asiento.arriba-izquierda),
  .continental :global(.asiento.arriba-derecha) {
    grid-area: arriba;
  }

  .continental :global(.asiento.arriba-izquierda) {
    justify-self: start;
  }

  .continental :global(.asiento.arriba-derecha) {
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

  .info [data-testid='contrato'] {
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

  .contra {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 10px;
    padding: 6px 12px;
    border-radius: 14px;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
  }

  .aviso {
    margin: 0;
    padding: 4px 12px;
    border-radius: 14px;
    font-size: 0.9rem;
    text-align: center;
    background: rgb(0 0 0 / 0.35);
  }

  .mini {
    width: var(--ancho-mini);
    height: calc(var(--ancho-mini) * 1.4);
    flex-shrink: 0;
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
