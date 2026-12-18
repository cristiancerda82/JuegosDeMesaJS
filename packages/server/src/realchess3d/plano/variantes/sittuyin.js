/**
 * Sittuyin (ajedrez birmano): tablero liso de 8×8, jaque y jaque mate de
 * verdad, con dos mecánicas propias.
 *
 * La partida arranca con sólo los 16 peones puestos, en una formación
 * escalonada. El resto de las piezas de cada bando —rey, general, dos
 * elefantes, dos caballos, dos torres— se despliegan por turnos, alternando
 * entre los dos bandos, en la propia mitad de cada uno —la torre, sólo en la
 * propia fila trasera—, antes de que empiece el juego de verdad. Mientras
 * cualquiera de los dos bandos tenga algo por colocar, no hay ninguna jugada
 * de tablero legal: mismo patrón que ya usa `blancas-sin-piezas.js` para su
 * único bando que coloca, generalizado acá a los dos.
 *
 * El general (`GENERAL_SITTUYIN`, un paso en diagonal, como el `FERZ`) y el
 * elefante (`ELEFANTE_SITTUYIN`, diagonal o un paso recto adelante, como la
 * `PLATA` de Shōgi) son tipos internos nuevos, aunque compartan movimiento
 * con una pieza ya cargada: son, conceptualmente, una pieza distinta, mismo
 * criterio que ya separó a `ELEFANTE_CHATURAJI`. El rey, el caballo, la torre
 * y el peón reutilizan `REY`, `CABALLO`, `TORRE` y `PEON` tal cual —el peón,
 * con su propio generador local sin doble avance inicial, escrito acá—.
 *
 * La prohibición de ahogar al rival ("Putting the opponent in stalemate is
 * not allowed") se resuelve con dos niveles de jugadas para no recursar sin
 * fin: `jugadasBasicasDe` —las crudas, sin dejar al propio rey en jaque— y la
 * exportada `jugadasLegalesDe` —las básicas, menos las que dejarían al rival
 * sin ninguna `jugadasBasicasDe` estando fuera de jaque—. El chequeo de "¿le
 * queda algo al rival?" usa siempre la versión básica, nunca la legal, así
 * que la recursión tiene, como máximo, un nivel.
 *
 * La coronación de peón a general es una jugada propia, no una
 * consecuencia de la jugada que se acaba de hacer: un peón que llega a la
 * zona de coronación —las mitades de las dos diagonales completas del
 * tablero más cercanas al lado rival— se queda ahí, esperando, y sólo puede
 * coronar en un turno futuro propio, mientras el bando no tenga ya un
 * general en el tablero. Como en Fairy-Stockfish, el general nuevo queda en
 * la casilla del peón (`coronarPeon`) o en una de sus cuatro diagonales
 * vacías (una jugada más del peón, en `jugadasLegalesDe`); la coronación no
 * puede dar jaque; y el último peón de un bando puede coronar en cualquier
 * casilla, no sólo en la zona.
 */

import { dentroDelTablero } from '../tablero.js';
import { casillasDeRayo, DIAGONALES, RECTAS } from '../rayos.js';
import { casillasDeSalto, PASOS_DE_REY, SALTOS_DE_CABALLO } from '../saltos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 8;
const ALTO = 8;
const AVANCE = Object.freeze({ BLANCO: 1, NEGRO: -1 });

// -------------------------------------------------------------------- piezas
function rey(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, PASOS_DE_REY, c.bando);
}
/** Un paso en cualquiera de las cuatro diagonales: el mismo movimiento que el ferz. */
function general(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando);
}
/** Las cuatro diagonales más un paso recto adelante del propio bando: el mismo movimiento que la plata de Shōgi. */
function elefante(c) {
  const avance = AVANCE[c.bando];
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, [...DIAGONALES, [0, avance]], c.bando);
}
function caballo(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando);
}
function torre(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando);
}
/** Un paso al frente, sin doble avance inicial; captura en las dos diagonales-adelante. */
function peon(c) {
  const avance = AVANCE[c.bando];
  const resultado = [];
  const delante = { columna: c.origen.columna, fila: c.origen.fila + avance };
  if (dentroDelTablero(c.tablero, delante.columna, delante.fila) && c.piezaEn(delante.columna, delante.fila) === null) {
    resultado.push(delante);
  }
  for (const dc of [-1, 1]) {
    const diagonal = { columna: c.origen.columna + dc, fila: c.origen.fila + avance };
    if (!dentroDelTablero(c.tablero, diagonal.columna, diagonal.fila)) continue;
    const ocupante = c.piezaEn(diagonal.columna, diagonal.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push(diagonal);
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  REY: rey,
  GENERAL_SITTUYIN: general,
  ELEFANTE_SITTUYIN: elefante,
  CABALLO: caballo,
  TORRE: torre,
  PEON: peon,
});

// ------------------------------------------------------------ posición inicial
// Sólo los 16 peones arrancan en el tablero, en una formación escalonada; el resto de
// cada bando se despliega durante la fase de colocación. Blancas (abajo, mueve
// primero): columnas a-d en su fila 3 (índice 2), e-h en su fila 4 (índice 3).
// Negras (arriba): la misma formación rotada 180° —e-h en su fila 6 (índice 5),
// a-d en su fila 5 (índice 4)—.
function peonesDe(bando, columnas, fila) {
  return columnas.map((columna) => ({ tipo: 'PEON', bando, columna, fila }));
}

const POSICION_INICIAL = Object.freeze([
  ...peonesDe('BLANCO', [0, 1, 2, 3], 2),
  ...peonesDe('BLANCO', [4, 5, 6, 7], 3),
  ...peonesDe('NEGRO', [4, 5, 6, 7], 5),
  ...peonesDe('NEGRO', [0, 1, 2, 3], 4),
]);

// ------------------------------------------------------------- el despliegue
const RESTANTES_INICIAL = Object.freeze({
  REY: 1, GENERAL_SITTUYIN: 1, ELEFANTE_SITTUYIN: 2, CABALLO: 2, TORRE: 2,
});
const FILAS_PROPIAS = Object.freeze({ BLANCO: Object.freeze([0, 1, 2]), NEGRO: Object.freeze([5, 6, 7]) });
const FILA_TRASERA = Object.freeze({ BLANCO: 0, NEGRO: ALTO - 1 });

function filasParaColocar(bando, tipo) {
  return tipo === 'TORRE' ? [FILA_TRASERA[bando]] : FILAS_PROPIAS[bando];
}

function algoPorColocarDe(partida, bando) {
  return Object.values(partida.restantesPorColocar[bando]).some((cantidad) => cantidad > 0);
}
/** Si a cualquiera de los dos bandos todavía le queda alguna pieza sin colocar. */
export function algoPorColocar(partida) {
  return algoPorColocarDe(partida, 'BLANCO') || algoPorColocarDe(partida, 'NEGRO');
}

/** Las casillas vacías donde `bando` puede colocar `tipo`, sin dejar a su propio rey en jaque. */
export function colocacionesLegalesDe(partida, bando, tipo) {
  if (partida.acabada) return [];
  if ((partida.restantesPorColocar[bando]?.[tipo] ?? 0) <= 0) return [];
  const candidatas = [];
  for (const fila of filasParaColocar(bando, tipo)) {
    for (let columna = 0; columna < partida.variante.ancho; columna += 1) {
      if (partida.piezas.some((p) => p.columna === columna && p.fila === fila)) continue;
      candidatas.push({ columna, fila });
    }
  }
  return candidatas.filter((destino) => {
    const piezaNueva = Object.freeze({
      id: '__prueba_colocacion__', tipo, bando, columna: destino.columna, fila: destino.fila,
    });
    return !enJaqueConPiezas([...partida.piezas, piezaNueva], bando, partida.variante);
  });
}

/** Los tipos del inventario del bando en turno que se pueden colocar exactamente en (columna, fila). */
export function tiposDisponiblesParaColocar(partida, columna, fila) {
  const bando = partida.turno;
  return Object.keys(partida.restantesPorColocar[bando])
    .filter((tipo) => partida.restantesPorColocar[bando][tipo] > 0)
    .filter((tipo) => colocacionesLegalesDe(partida, bando, tipo).some((d) => d.columna === columna && d.fila === fila));
}

/** Coloca `tipo` del inventario del bando en turno en `casilla`: la jugada completa del turno, sin capturar nada. */
export function colocar(partida, tipo, casilla) {
  const bando = partida.turno;
  const piezaNueva = Object.freeze({
    id: `d${partida.proximoIdDeColocacion}`, tipo, bando, columna: casilla.columna, fila: casilla.fila,
  });
  const piezas = [...partida.piezas, piezaNueva];
  const restantesPorColocar = {
    ...partida.restantesPorColocar,
    [bando]: { ...partida.restantesPorColocar[bando], [tipo]: partida.restantesPorColocar[bando][tipo] - 1 },
  };
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida,
    piezas,
    restantesPorColocar,
    proximoIdDeColocacion: partida.proximoIdDeColocacion + 1,
    coronando: null,
    turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- jaque
function reyDe(piezas, bando) {
  return piezas.find((pieza) => pieza.tipo === 'REY' && pieza.bando === bando);
}

function enJaqueConPiezas(piezas, bando, variante) {
  const propio = reyDe(piezas, bando);
  if (propio === undefined) return false;
  const rival = siguienteBando(variante, bando);
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando === rival
    && jugadasDe(partidaMinima, pieza).some((d) => d.columna === propio.columna && d.fila === propio.fila));
}

/** Si el rey de `bando` está en jaque en esta partida. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ----------------------------------------------------------------- coronación
/** La zona de coronación de `bando`: la mitad de cada una de las dos diagonales completas más cercana al rival. */
function enZonaDeCoronacion(bando, columna, fila) {
  if (columna !== fila && columna + fila !== ANCHO - 1) return false;
  return bando === 'BLANCO' ? fila >= ALTO / 2 : fila < ALTO / 2;
}

function tieneGeneralEnTablero(piezas, bando) {
  return piezas.some((pieza) => pieza.bando === bando && pieza.tipo === 'GENERAL_SITTUYIN');
}

/**
 * Si `pieza` puede coronar ahora, sin mirar todavía adónde: un peón, sin general propio en el tablero, que está
 * en la zona de coronación —o en cualquier casilla, si es el último peón que le queda a su bando—.
 */
function puedeCoronar(piezas, pieza) {
  if (pieza.tipo !== 'PEON' || tieneGeneralEnTablero(piezas, pieza.bando)) return false;
  const peones = piezas.filter((p) => p.bando === pieza.bando && p.tipo === 'PEON').length;
  return peones === 1 || enZonaDeCoronacion(pieza.bando, pieza.columna, pieza.fila);
}

const mismaCasilla = (a, b) => a.columna === b.columna && a.fila === b.fila;

/**
 * Si mover `pieza` a `destino` es coronar: un peón que puede coronar y se queda en su lugar o va a una casilla
 * diagonal vacía —el peón nunca va ahí de otra forma: en diagonal sólo captura, y hacia atrás nunca—.
 */
function esCoronacion(piezas, pieza, destino) {
  if (!puedeCoronar(piezas, pieza)) return false;
  if (mismaCasilla(pieza, destino)) return true;
  return Math.abs(destino.columna - pieza.columna) === 1 && Math.abs(destino.fila - pieza.fila) === 1
    && !piezas.some((p) => mismaCasilla(p, destino));
}

function piezasTrasJugada(piezas, pieza, destino) {
  if (esCoronacion(piezas, pieza, destino)) {
    return piezasReemplazando(piezas, pieza.id, { columna: destino.columna, fila: destino.fila, tipo: 'GENERAL_SITTUYIN' });
  }
  const sinLaCapturada = piezasSinLaDe(piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila });
}

/**
 * Las casillas donde `pieza` puede coronar —la suya y las diagonales vacías—, sin dejar al propio rey en jaque
 * y sin dar jaque: como en Fairy-Stockfish, la coronación nunca puede ser jaque.
 */
function casillasDeCoronacion(partida, pieza) {
  if (partida.acabada || algoPorColocar(partida) || !puedeCoronar(partida.piezas, pieza)) return [];
  const candidatas = [{ columna: pieza.columna, fila: pieza.fila }];
  for (const [dc, df] of DIAGONALES) {
    const casilla = { columna: pieza.columna + dc, fila: pieza.fila + df };
    if (dentroDelTablero(partida.variante, casilla.columna, casilla.fila)
      && !partida.piezas.some((p) => mismaCasilla(p, casilla))) candidatas.push(casilla);
  }
  const rival = siguienteBando(partida.variante, pieza.bando);
  return candidatas.filter((destino) => {
    const tras = piezasTrasJugada(partida.piezas, pieza, destino);
    return !enJaqueConPiezas(tras, pieza.bando, partida.variante) && !enJaqueConPiezas(tras, rival, partida.variante);
  });
}

// ------------------------------------------------- jugadas básicas y legales
/**
 * Las jugadas crudas de `pieza`, filtradas sólo por "no deja al propio rey en
 * jaque" —sin el filtro de "no ahogar al rival"—, más, para un peón que puede
 * coronar, sus coronaciones en diagonal. `[]` para toda pieza mientras
 * cualquiera de los dos bandos tenga algo por colocar. Se usa, sin el filtro
 * de ahogar, para la comprobación interna de si al rival le queda algo:
 * `jugadasLegalesDe` no puede usarse ahí sin recursar sin fin.
 */
export function jugadasBasicasDe(partida, pieza) {
  if (partida.acabada || algoPorColocar(partida)) return [];
  const movimientos = jugadasDe(partida, pieza).filter(
    (destino) => !enJaqueConPiezas(piezasTrasJugada(partida.piezas, pieza, destino), pieza.bando, partida.variante),
  );
  const enDiagonal = casillasDeCoronacion(partida, pieza).filter((destino) => !mismaCasilla(pieza, destino));
  return [...movimientos, ...enDiagonal];
}

/** Si a `bando` le queda algo para hacer: una jugada básica, o coronar un peón en su lugar —coronar también es
 * una jugada, así que un rival al que sólo le queda coronar no está ahogado—. */
function tieneJugadaBasica(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando
    && (jugadasBasicasDe(partida, pieza).length > 0 || casillasDeCoronacion(partida, pieza).length > 0));
}

/** Si `pieza` a `destino` no ahoga al rival: le deja alguna jugada básica, o lo deja en jaque (eso es mate). */
function noAhogaAlRival(partida, pieza, destino) {
  const piezasTras = piezasTrasJugada(partida.piezas, pieza, destino);
  const rival = siguienteBando(partida.variante, pieza.bando);
  if (enJaqueConPiezas(piezasTras, rival, partida.variante)) return true;
  return tieneJugadaBasica({ ...partida, piezas: piezasTras }, rival);
}

/**
 * Las jugadas legales de `pieza`: las básicas, menos las que dejarían al
 * rival sin ninguna jugada básica estando fuera de jaque —ahogarlo—. Una
 * jugada que además da jaque sigue siendo legal, aunque también deje al
 * rival sin nada: es jaque mate, no ahogado.
 */
export function jugadasLegalesDe(partida, pieza) {
  return jugadasBasicasDe(partida, pieza).filter((destino) => noAhogaAlRival(partida, pieza, destino));
}

/**
 * Los peones de `bando` que pueden coronar en su lugar ahora: en la zona de coronación —o el último peón, en
 * cualquier casilla—, sin general propio en el tablero, sin dar jaque ni ahogar al rival. Coronar en una
 * diagonal es, en cambio, una jugada más del peón, entre sus `jugadasLegalesDe`.
 */
export function peonesCoronablesDe(partida, bando) {
  return partida.piezas.filter((pieza) => pieza.bando === bando
    && casillasDeCoronacion(partida, pieza).some((d) => mismaCasilla(pieza, d) && noAhogaAlRival(partida, pieza, d)));
}

/** Corona `pieza` —siempre a `GENERAL_SITTUYIN`, sin ninguna elección— en el lugar donde está, y pasa el turno. */
export function coronarPeon(partida, pieza) {
  return jugar(partida, pieza, { columna: pieza.columna, fila: pieza.fila });
}

// -------------------------------------------------------------------- jugar
/**
 * Mueve `pieza` a `destino`: captura —o corona, si es un peón que puede coronar y va a una diagonal vacía o se
 * queda en su lugar— y pasa el turno.
 */
export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida.piezas, pieza, destino);
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- el final
/** Si a `bando` le queda alguna jugada legal, de tablero o de coronar. */
function tieneAlgunaJugadaLegal(partida, bando) {
  const conMovimiento = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (conMovimiento) return true;
  return peonesCoronablesDe(partida, bando).length > 0;
}

/**
 * Mientras falte desplegar algo, la partida sigue. Terminado el despliegue,
 * jaque mate gana: sin ninguna jugada legal, de tablero o de coronar, y en
 * jaque. Sin ahogado posible por diseño —una jugada que ahogaría al rival ya
 * se descarta en `jugadasLegalesDe` antes de llegar a jugarse—, pero se deja
 * la rama de tablas igual, por las mismas dudas que cualquier otra variante.
 */
function condicionDeVictoria(partida) {
  if (algoPorColocar(partida)) return { acabada: false, ganador: null };
  const bando = partida.turno;
  if (tieneAlgunaJugadaLegal(partida, bando)) return { acabada: false, ganador: null };
  if (enJaqueConPiezas(partida.piezas, bando, partida.variante)) {
    return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  }
  return { acabada: true, ganador: null };
}

export const VARIANTE_SITTUYIN = Object.freeze({
  id: 'SITTUYIN',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

/**
 * Arma Sittuyin con sólo los 16 peones puestos, y el inventario de despliegue completo para los dos bandos.
 * `coronando: null` no tiene ningún uso propio acá —coronar es una acción aparte, ver `coronarPeon`—, pero
 * `main-plano.js` lo lee de forma genérica en `alPulsar`/`pintarMarcador` para toda variante, coronación propia
 * o no: sin este campo, `partida.coronando !== null` daría `true` con `undefined` y bloquearía cada clic.
 */
export function crearPartida() {
  return {
    ...crearPartidaGenerica(VARIANTE_SITTUYIN),
    restantesPorColocar: Object.freeze({
      BLANCO: { ...RESTANTES_INICIAL },
      NEGRO: { ...RESTANTES_INICIAL },
    }),
    proximoIdDeColocacion: 0,
    coronando: null,
  };
}

export { piezaEn } from '../partida.js';
