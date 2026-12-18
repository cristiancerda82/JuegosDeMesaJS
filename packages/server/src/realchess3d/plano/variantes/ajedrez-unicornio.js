/**
 * El Ajedrez Unicornio: el Grant Acedrex ("Gran Ajedrez") de Alfonso X de
 * Castilla, de 1283 —el ''Libro de los Juegos''—, en la reconstrucción de
 * Jean-Louis Cazaux y Sonja Musser que cita Wikipedia. Tablero de 12×12, con
 * cuatro piezas que ningún otro lado de este catálogo tiene: el león y la
 * jirafa, saltos fijos que ignoran lo que haya en el medio (mismo principio
 * ya usado por el pil de Shatranj, con otros desplazamientos); y el unicornio
 * y el aanca, que saltan y después, si el salto cae en una casilla vacía,
 * pueden seguir deslizándose en línea recta hacia afuera —el unicornio por
 * una sola diagonal, el aanca por dos rectas—. Las dos reconstruidas casilla
 * por casilla contra los diagramas del propio artículo, no sólo contra su
 * descripción en prosa (ver `design.md`).
 *
 * El cocodrilo y la torre son, pieza por pieza, el alfil y la torre de
 * ajedrez clásico —se reutilizan tal cual, mismo criterio ya usado en
 * Hiashatar—. El peón reutiliza el generador estándar de `ajedrez-estandar.js`
 * con `seMovio: true` desde el arranque, el mismo truco de `shatranj.js` para
 * desactivar el doble paso inicial sin escribir un generador propio: no hay
 * captura al paso. El rey se mueve como el rey de ajedrez clásico, sin
 * enroque, pero en su primera jugada puede además saltar dos casillas en
 * línea recta u oblicua, ignorando lo que haya en el medio.
 *
 * Como el salto del rey coincide, en distancia, con la del enroque por
 * defecto de `ajedrez-estandar.js`, esta variante no reutiliza su
 * `piezasTrasJugada` —confundiría ese salto con un enroque de verdad y
 * movería una torre de encima—: tiene el suyo propio, más su propio
 * `jugadasLegalesDe` (mismo patrón que `ajedrez-separados.js`, sin agregar
 * nunca destinos de enroque). Sí reutiliza las funciones de jaque genéricas y
 * agnósticas del tipo de pieza (`enJaqueConPiezas`) y la coronación
 * (`coronarPieza`).
 *
 * El final es propio: el jaque mate gana; el ahogado también gana —no es
 * tablas—; y dejar al rival con sólo el rey («rey desnudo») gana de
 * inmediato, sin ninguna salvedad —a diferencia de Shatranj, la fuente no
 * menciona ninguna excepción de recaptura—. La coronación es automática,
 * según la columna de la fila base, con una sola excepción: la columna del
 * rey corona en aanca.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { dentroDelTablero } from '../tablero.js';
import { casillasDeSalto, PASOS_DE_REY, SALTOS_DE_CABALLO } from '../saltos.js';
import {
  AVANCE, PIEZAS as PIEZAS_ESTANDAR, coronarPieza, enJaqueConPiezas,
} from './ajedrez-estandar.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 12;
const ALTO = 12;
const BANDOS = Object.freeze(['BLANCO', 'NEGRO']);

// --------------------------------------------------------------- piezas nuevas
/** Doce destinos fijos: threeleaper (tres en línea recta) más camello (tres-y-uno), ignorando lo que haya en el medio. */
const SALTOS_DE_LEON = Object.freeze([
  Object.freeze([3, 0]), Object.freeze([-3, 0]), Object.freeze([0, 3]), Object.freeze([0, -3]),
  Object.freeze([3, 1]), Object.freeze([3, -1]), Object.freeze([-3, 1]), Object.freeze([-3, -1]),
  Object.freeze([1, 3]), Object.freeze([1, -3]), Object.freeze([-1, 3]), Object.freeze([-1, -3]),
]);
/** Ocho destinos fijos: el salto de la cebra (tres-y-dos), ignorando lo que haya en el medio. */
const SALTOS_DE_JIRAFA = Object.freeze([
  Object.freeze([3, 2]), Object.freeze([3, -2]), Object.freeze([-3, 2]), Object.freeze([-3, -2]),
  Object.freeze([2, 3]), Object.freeze([2, -3]), Object.freeze([-2, 3]), Object.freeze([-2, -3]),
]);
/** Los cuatro pasos de un paso en diagonal (el ferz), punto de partida del aanca. */
const PASOS_DE_FERZ = Object.freeze([
  Object.freeze([1, 1]), Object.freeze([1, -1]), Object.freeze([-1, 1]), Object.freeze([-1, -1]),
]);
/** El salto de dos casillas del rey en su primera jugada: alfil (diagonal) más dabbaba (recta), ignorando el medio. */
const SALTOS_DEL_REY_PRIMERIZO = Object.freeze([
  Object.freeze([2, 2]), Object.freeze([2, -2]), Object.freeze([-2, 2]), Object.freeze([-2, -2]),
  Object.freeze([2, 0]), Object.freeze([-2, 0]), Object.freeze([0, 2]), Object.freeze([0, -2]),
]);

function leon(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_LEON, c.bando);
}
function jirafa(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_JIRAFA, c.bando);
}

/**
 * El unicornio: un salto de caballo; si esa casilla cae vacía, sigue deslizándose por la única diagonal cuyo
 * signo de columna y de fila coincide con el del salto, hasta el borde o la primera pieza.
 */
function unicornio(c) {
  const resultado = [];
  for (const [dc, df] of SALTOS_DE_CABALLO) {
    const sc = c.origen.columna + dc;
    const sf = c.origen.fila + df;
    if (!dentroDelTablero(c.tablero, sc, sf)) continue;
    const ocupanteDelSalto = c.piezaEn(sc, sf);
    if (ocupanteDelSalto !== null && ocupanteDelSalto.bando === c.bando) continue;
    resultado.push({ columna: sc, fila: sf });
    if (ocupanteDelSalto !== null) continue; // una pieza rival: se la captura ahí, no se sigue
    const pasoColumna = Math.sign(dc);
    const pasoFila = Math.sign(df);
    let columna = sc + pasoColumna;
    let fila = sf + pasoFila;
    while (dentroDelTablero(c.tablero, columna, fila)) {
      const ocupante = c.piezaEn(columna, fila);
      if (ocupante !== null) {
        if (ocupante.bando !== c.bando) resultado.push({ columna, fila });
        break;
      }
      resultado.push({ columna, fila });
      columna += pasoColumna;
      fila += pasoFila;
    }
  }
  return resultado;
}

/**
 * El aanca: un paso en diagonal (como un ferz); si esa casilla cae vacía, sigue deslizándose por las dos rectas
 * que arrancan ahí hacia afuera —la que mantiene la columna y avanza en fila, y la que mantiene la fila y avanza
 * en columna—, cada una hasta su borde o su primera pieza.
 */
function aanca(c) {
  const resultado = [];
  for (const [dc, df] of PASOS_DE_FERZ) {
    const sc = c.origen.columna + dc;
    const sf = c.origen.fila + df;
    if (!dentroDelTablero(c.tablero, sc, sf)) continue;
    const ocupanteDelPaso = c.piezaEn(sc, sf);
    if (ocupanteDelPaso !== null && ocupanteDelPaso.bando === c.bando) continue;
    resultado.push({ columna: sc, fila: sf });
    if (ocupanteDelPaso !== null) continue; // una pieza rival: se la captura ahí, no se sigue
    for (const [rc, rf] of [[0, df], [dc, 0]]) {
      let columna = sc + rc;
      let fila = sf + rf;
      while (dentroDelTablero(c.tablero, columna, fila)) {
        const ocupante = c.piezaEn(columna, fila);
        if (ocupante !== null) {
          if (ocupante.bando !== c.bando) resultado.push({ columna, fila });
          break;
        }
        resultado.push({ columna, fila });
        columna += rc;
        fila += rf;
      }
    }
  }
  return resultado;
}

/** El rey: el paso de siempre, más —sólo en su primera jugada— el salto de dos casillas, ignorando el medio. */
function rey(c) {
  const normales = casillasDeSalto(c.tablero, c.piezaEn, c.origen, PASOS_DE_REY, c.bando);
  if (c.pieza.seMovio) return normales;
  const saltos = casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DEL_REY_PRIMERIZO, c.bando);
  return [...normales, ...saltos];
}

/** Las piezas del Grant Acedrex; las reutiliza el Gran Acedrex con dados. */
export const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  ALFIL: PIEZAS_ESTANDAR.ALFIL,
  PEON: PIEZAS_ESTANDAR.PEON,
  REY: rey,
  LEON: leon,
  JIRAFA: jirafa,
  UNICORNIO: unicornio,
  AANCA: aanca,
});

// ------------------------------------------------------------ posición inicial
const ORDEN_PRIMERA_FILA = Object.freeze([
  'TORRE', 'LEON', 'UNICORNIO', 'JIRAFA', 'ALFIL', 'AANCA', 'REY', 'ALFIL', 'JIRAFA', 'UNICORNIO', 'LEON', 'TORRE',
]);
/** La coronación: la pieza que empieza en esa misma columna, salvo la del rey, que corona en aanca. */
const TIPO_DE_PROMOCION = Object.freeze(
  ORDEN_PRIMERA_FILA.map((tipo) => (tipo === 'REY' ? 'AANCA' : tipo)),
);

const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: ALTO - 1 });
const FILA_DE_PEONES = Object.freeze({ BLANCO: 3, NEGRO: ALTO - 1 - 3 });

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columna) => ({
    tipo, bando, columna, fila: FILA_BASE[bando], seMovio: false,
  }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: ANCHO }, (_, columna) => ({
    tipo: 'PEON', bando, columna, fila: FILA_DE_PEONES[bando], seMovio: true,
  }));
}

export const POSICION_INICIAL = Object.freeze([
  ...filaBaseDe('BLANCO'), ...filaDePeonesDe('BLANCO'),
  ...filaDePeonesDe('NEGRO'), ...filaBaseDe('NEGRO'),
]);

// -------------------------------------------------------------------- jugar
/** Mueve la pieza y aplica la captura; sin captura al paso ni mover una segunda pieza. */
function piezasTrasJugada(partida, pieza, destino) {
  const piezas = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  return piezasReemplazando(piezas, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
}

/** Igual que `jugadasLegalesDe` de `ajedrez-estandar.js`, pero sin agregar nunca el enroque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  const candidatas = jugadasDe(partida, pieza);
  return candidatas.filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugada(partida, pieza, destino);
    return !enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante);
  });
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((d) => d.columna === destino.columna && d.fila === destino.fila);
}

function ultimaFilaDe(bando) {
  return AVANCE[bando] === 1 ? ALTO - 1 : 0;
}

/** Mueve `pieza` a `destino`; si un peón llega a la última fila, corona de inmediato según su columna. */
export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida, pieza, destino);
  if (pieza.tipo === 'PEON' && destino.fila === ultimaFilaDe(pieza.bando)) {
    const piezaMovida = piezas.find((p) => p.id === pieza.id);
    return coronarPieza({ ...partida, piezas, coronando: piezaMovida }, TIPO_DE_PROMOCION[destino.columna]);
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  // La de la variante, no la de este módulo: el Gran Acedrex con dados reutiliza este `jugar` y se gana distinto.
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- final
function soloElRey(piezas, bando) {
  return piezas.every((pieza) => pieza.bando !== bando || pieza.tipo === 'REY');
}

/** Jaque mate gana; el ahogado también gana —no es tablas—; rey desnudo gana de inmediato, sin salvedad. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const rival = siguienteBando(partida.variante, bando);
  if (soloElRey(partida.piezas, bando)) return { acabada: true, ganador: rival };
  const tieneJugadas = partida.piezas.some(
    (pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0,
  );
  if (!tieneJugadas) return { acabada: true, ganador: rival };
  return { acabada: false, ganador: null };
}

/** Por qué terminó una partida de El Ajedrez Unicornio, para el cartel; `null` mientras sigue. */
function motivoDelFinal(partida) {
  if (!partida.acabada || partida.ganador === null) return null;
  const perdedor = partida.turno;
  if (soloElRey(partida.piezas, perdedor)) return 'rey desnudo';
  return enJaqueConPiezas(partida.piezas, perdedor, partida.variante) ? 'jaque mate' : 'rey ahogado';
}

export const VARIANTE_AJEDREZ_UNICORNIO = Object.freeze({
  id: 'AJEDREZ_UNICORNIO',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
  motivoDelFinal,
});

export const CORONACIONES = Object.freeze([]);
/** La coronación es automática, por columna, dentro de `jugar`: esto nunca debería llamarse. */
export function coronar() {
  throw new Error('El Ajedrez Unicornio corona según la columna, automáticamente, nunca por elección.');
}

/**
 * Arma El Ajedrez Unicornio en su posición inicial. `alPaso` siempre queda en `null`: esta variante no tiene
 * captura al paso, pero `movimientoDePeon` —el generador de `ajedrez-estandar.js` que el peón reutiliza tal
 * cual— sí lo consulta, así que tiene que existir.
 */
export function crearPartida() {
  return {
    ...crearPartidaGenerica(VARIANTE_AJEDREZ_UNICORNIO), alPaso: null, coronando: null,
  };
}

export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

export { piezaEn } from '../partida.js';
