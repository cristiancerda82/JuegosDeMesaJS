/**
 * Ajedrez con la Reina Peón: ajedrez clásico completo en un tablero de 9×8,
 * con una pieza nueva —la Reina Peón— sumada a la fila base de cada bando.
 *
 * La pieza y su habilidad vienen descriptas completas en el propio catálogo:
 * "se mueve una casilla en cualquier dirección y puede empujar a los peones
 * propios" —no existe como pieza de fantasía documentada en ningún otro
 * lado, así que no hace falta ninguna fuente externa—. Se mueve o captura un
 * paso en cualquiera de las ocho direcciones, igual que un rey no-real; si la
 * casilla adyacente tiene un peón propio, en vez de estar bloqueada puede
 * empujarlo una casilla más allá, en la misma dirección, si esa casilla está
 * vacía y dentro del tablero.
 *
 * El tablero se ensancha a 9 columnas —mismo criterio que ya usaron Ajedrez
 * de Capablanca y Ajedrez Guerrero— para que la pieza nueva se sume a la fila
 * base sin sacar ninguna de siempre, en la misma casilla que el Guerrero: g1,
 * entre el alfil y el caballo del rey.
 *
 * El empuje es un efecto secundario de movimiento exclusivo de esta
 * variante —de la misma familia que el enroque o la captura al paso, pero
 * que ninguna otra variante necesita—, así que esta variante define su
 * propia `piezasTrasJugada`/`jugar`/`jugadasLegalesDe` en vez de tocar las de
 * `ajedrez-estandar.js`. Todo lo demás —jaque, jaque mate, ahogado, enroque,
 * captura al paso, coronación por elección— se reutiliza entero: el jaque no
 * necesita ningún ajuste porque `casillasAmenazadasPor` ya trata a cualquier
 * pieza que no sea un peón como "amenaza las mismas casillas que sus
 * jugadas", y la Reina Peón amenaza sus ocho adyacentes igual que un rey.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { dentroDelTablero } from '../tablero.js';
import { piezasReemplazando, siguienteBando } from '../partida.js';
import {
  CORONACIONES, FILA_INICIAL_PEON, PIEZAS as PIEZAS_ESTANDAR,
  coronarPieza as coronar, crearPartidaEstandar, destinosDeEnroque, enJaque, enJaqueConPiezas, piezaEn, sePuede,
  piezasTrasJugada as piezasTrasJugadaEstandar,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, coronar, enJaque, piezaEn, sePuede,
};

const PASOS_OCTALES = Object.freeze([
  Object.freeze([1, 0]), Object.freeze([-1, 0]), Object.freeze([0, 1]), Object.freeze([0, -1]),
  Object.freeze([1, 1]), Object.freeze([1, -1]), Object.freeze([-1, 1]), Object.freeze([-1, -1]),
]);

/**
 * La Reina Peón: un paso en cualquiera de las ocho direcciones. Vacía o con
 * rival es una jugada normal; propia no-peón bloquea; propia peón es jugada
 * legal sólo si la casilla de empuje —misma dirección, un paso más allá—
 * está vacía y dentro del tablero.
 */
function reinaPeon(c) {
  const resultado = [];
  for (const [dc, df] of PASOS_OCTALES) {
    const columna = c.origen.columna + dc;
    const fila = c.origen.fila + df;
    if (!dentroDelTablero(c.tablero, columna, fila)) continue;
    const ocupante = c.piezaEn(columna, fila);
    if (ocupante === null) {
      resultado.push({ columna, fila });
    } else if (ocupante.bando !== c.bando) {
      resultado.push({ columna, fila });
    } else if (ocupante.tipo === 'PEON') {
      const empuje = { columna: columna + dc, fila: fila + df };
      if (dentroDelTablero(c.tablero, empuje.columna, empuje.fila) && c.piezaEn(empuje.columna, empuje.fila) === null) {
        resultado.push({ columna, fila });
      }
    }
  }
  return resultado;
}

export const PIEZAS = Object.freeze({
  ...PIEZAS_ESTANDAR,
  REINA_PEON: reinaPeon,
});

const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: 7 });
const ANCHO = 9;
const ALTO = 8;

/** La fila base: Torre, Caballo, Alfil, Dama, Reina Peón, Rey, Alfil, Caballo, Torre —la dama a la izquierda del rey, con la Reina Peón de por medio—. */
// La pieza nueva va en la g, entre el alfil y el caballo del rey: así los alfiles quedan en c y f, uno en cada
// color, y el rey en e con los dos enroques libres (antes iba en e, y los dos alfiles caían en casillas oscuras).
const ORDEN_PRIMERA_FILA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'REINA_PEON', 'CABALLO', 'TORRE']);

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columna) => ({ tipo, bando, columna, fila: FILA_BASE[bando], seMovio: false }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: ANCHO }, (_, columna) => (
    { tipo: 'PEON', bando, columna, fila: FILA_INICIAL_PEON[bando], seMovio: false }
  ));
}

/** La posición inicial: 36 piezas, dieciocho por bando. */
export const POSICION_INICIAL = Object.freeze([
  ...filaBaseDe('BLANCO'), ...filaDePeonesDe('BLANCO'),
  ...filaDePeonesDe('NEGRO'), ...filaBaseDe('NEGRO'),
]);

function ultimaFilaDe(bando, alto) {
  return bando === 'BLANCO' ? alto - 1 : 0;
}

/**
 * Las piezas después de mover `pieza` a `destino`. Si `pieza` es la Reina
 * Peón y `destino` tiene un peón propio, ese peón pasa primero a su casilla
 * de empuje y recién después la Reina Peón ocupa el destino; para cualquier
 * otro caso —incluida la Reina Peón moviéndose a una casilla vacía o
 * capturando— se delega entera en la versión estándar.
 */
function piezasTrasJugada(partida, pieza, destino) {
  const ocupante = piezaEn(partida, destino.columna, destino.fila);
  if (pieza.tipo === 'REINA_PEON' && ocupante !== null && ocupante.tipo === 'PEON' && ocupante.bando === pieza.bando) {
    const dc = Math.sign(destino.columna - pieza.columna);
    const df = Math.sign(destino.fila - pieza.fila);
    const empuje = { columna: destino.columna + dc, fila: destino.fila + df };
    let piezas = piezasReemplazando(partida.piezas, ocupante.id, { columna: empuje.columna, fila: empuje.fila, seMovio: true });
    piezas = piezasReemplazando(piezas, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
    return piezas;
  }
  return piezasTrasJugadaEstandar(partida, pieza, destino);
}

/** Las jugadas legales de `pieza`: sus candidatas —más el enroque, si es el rey—, sin ninguna que deje al propio rey en jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const generador = partida.variante.piezas[pieza.tipo];
  const contexto = {
    tablero: { ancho: partida.variante.ancho, alto: partida.variante.alto, esAgujero: partida.variante.esAgujero },
    piezaEn: (columna, fila) => piezaEn(partida, columna, fila),
    origen: { columna: pieza.columna, fila: pieza.fila },
    bando: pieza.bando,
    pieza,
    partida,
  };
  const candidatas = [...generador(contexto)];
  if (pieza.tipo === 'REY') candidatas.push(...destinosDeEnroque(partida, pieza));
  return candidatas.filter((destino) => !enJaqueConPiezas(piezasTrasJugada(partida, pieza, destino), pieza.bando, partida.variante));
}

/**
 * Mueve `pieza` a `destino`. Corona tanto si el peón que se movió llegó solo
 * a su última fila —caso de siempre— como si el que acaba de llegar ahí es
 * un peón recién empujado por la Reina Peón.
 */
export function jugar(partida, pieza, destino) {
  const alPasoTrasEsteMovimiento = pieza.tipo === 'PEON' && Math.abs(destino.fila - pieza.fila) === 2
    ? { columna: pieza.columna, fila: (pieza.fila + destino.fila) / 2 }
    : null;
  const ocupantePrevio = piezaEn(partida, destino.columna, destino.fila);
  const esEmpuje = pieza.tipo === 'REINA_PEON' && ocupantePrevio !== null
    && ocupantePrevio.tipo === 'PEON' && ocupantePrevio.bando === pieza.bando;
  const piezas = piezasTrasJugada(partida, pieza, destino);

  const piezaEnDeLista = (columna, fila) => piezas.find((p) => p.columna === columna && p.fila === fila) ?? null;
  let peonQueCorona = null;
  if (pieza.tipo === 'PEON' && destino.fila === ultimaFilaDe(pieza.bando, partida.variante.alto)) {
    peonQueCorona = piezaEnDeLista(destino.columna, destino.fila);
  } else if (esEmpuje) {
    const dc = Math.sign(destino.columna - pieza.columna);
    const df = Math.sign(destino.fila - pieza.fila);
    const empuje = { columna: destino.columna + dc, fila: destino.fila + df };
    if (empuje.fila === ultimaFilaDe(ocupantePrevio.bando, partida.variante.alto)) {
      peonQueCorona = piezaEnDeLista(empuje.columna, empuje.fila);
    }
  }
  if (peonQueCorona !== null) {
    return { ...partida, piezas, alPaso: null, coronando: peonQueCorona };
  }

  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = { ...partida, piezas, alPaso: alPasoTrasEsteMovimiento, coronando: null, turno };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

/** Jaque mate si no hay jugadas y el rey está en jaque; ahogado —tablas— si no hay jugadas y no lo está. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const tieneJugadas = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (tieneJugadas) return { acabada: false, ganador: null };
  if (enJaque(partida, bando)) return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  return { acabada: true, ganador: null };
}

export const VARIANTE_AJEDREZ_REINA_PEON = Object.freeze({
  id: 'AJEDREZ_REINA_PEON',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

/** Arma Ajedrez con la Reina Peón en su posición inicial. */
export function crearPartida() {
  return crearPartidaEstandar(VARIANTE_AJEDREZ_REINA_PEON);
}
