/**
 * Shōgi: el ajedrez japonés. Tablero liso de 9×9, jaque y jaque mate de
 * verdad —la primera variante de esta sesión, fuera de la familia de
 * Ajedrez Clásico, con esa regla—, y su mecánica más distintiva: una pieza
 * capturada cambia de bando, pierde su coronación si la tenía, y se puede
 * volver a colocar en el tablero en cualquier casilla vacía en un turno
 * futuro, en vez de mover una pieza ya en el tablero.
 *
 * El rey se mueve y vale igual que el `REY` de ajedrez clásico —mismo rol,
 * mismo jaque real—, así que se reutiliza tal cual. El resto —torre, alfil,
 * oro, plata, caballo, lanza, peón, y sus formas coronadas— son tipos
 * internos nuevos: su valor de CPU (la tabla de Grimbergen, ver `cpu.js`)
 * difiere del de cualquier tipo ya cargado con un nombre parecido, aunque el
 * caballo y el peón de Shōgi se muevan de manera completamente distinta de
 * `CABALLO`/`PEON` sin que eso, por sí solo, obligara a un tipo nuevo.
 *
 * El jaque real (`enJaqueConPiezas`, `jugadasLegalesDe`) es el mismo
 * algoritmo que `ajedrez-estandar.js` —simular la jugada, preguntar si el
 * propio rey queda amenazado—, reescrito acá porque el tablero, las piezas y
 * la ausencia de enroque o captura al paso son todos distintos.
 *
 * La mano (`partida.mano`) y la colocación (`colocacionesLegalesDe`,
 * `tiposDisponiblesParaColocar`, `colocar`) no tienen ningún equivalente
 * genérico en `partida.js`: una colocación no tiene una pieza de origen en
 * el tablero, a diferencia de toda jugada de toda otra variante. El
 * uchifuzume —no se puede colocar un peón si da jaque mate de inmediato— se
 * prueba con la misma maquinaria del jaque mate (`tieneAlgunaJugadaLegal`),
 * no con ninguna regla aparte: es la propia definición de jaque mate,
 * aplicada una vez más, sólo para esa colocación candidata.
 */

import { dentroDelTablero } from '../tablero.js';
import { casillasDeRayo, DIAGONALES, RECTAS } from '../rayos.js';
import { casillasDeSalto, PASOS_DE_REY } from '../saltos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 9;
const ALTO = 9;
const AVANCE = Object.freeze({ BLANCO: 1, NEGRO: -1 });

// -------------------------------------------------------------------- piezas
function rey(c) {
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, PASOS_DE_REY, c.bando);
}
function torreShogi(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando);
}
function alfilShogi(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando);
}
/** Las cuatro rectas más las dos diagonales-adelante del propio bando: seis destinos, nunca diagonal-atrás. */
function oro(c) {
  const avance = AVANCE[c.bando];
  const desplazamientos = [...RECTAS, [1, avance], [-1, avance]];
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, desplazamientos, c.bando);
}
/** Las cuatro diagonales más un paso recto adelante del propio bando: cinco destinos. */
function plata(c) {
  const avance = AVANCE[c.bando];
  const desplazamientos = [...DIAGONALES, [0, avance]];
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, desplazamientos, c.bando);
}
/** Dos adelante y uno al costado, sólo hacia adelante: `casillasDeSalto` ya ignora la casilla intermedia. */
function caballoShogi(c) {
  const avance = AVANCE[c.bando];
  const desplazamientos = [[1, 2 * avance], [-1, 2 * avance]];
  return casillasDeSalto(c.tablero, c.piezaEn, c.origen, desplazamientos, c.bando);
}
/** Como una torre, pero sólo en la única recta hacia adelante del propio bando. */
function lanza(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, [[0, AVANCE[c.bando]]], c.bando);
}
/** Un paso al frente; captura en esa misma casilla si hay una pieza rival, nunca en diagonal. */
function peonShogi(c) {
  const destino = { columna: c.origen.columna, fila: c.origen.fila + AVANCE[c.bando] };
  if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) return [];
  const ocupante = c.piezaEn(destino.columna, destino.fila);
  return ocupante === null || ocupante.bando !== c.bando ? [destino] : [];
}
/** Torre coronada: torre más un paso en cualquiera de las cuatro diagonales —el resto del paso de rey ya lo da la torre—. */
function torrePromovida(c) {
  return [
    ...casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando),
    ...casillasDeSalto(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando),
  ];
}
/** Alfil coronado: alfil más un paso en cualquiera de las cuatro rectas. */
function alfilPromovido(c) {
  return [
    ...casillasDeRayo(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando),
    ...casillasDeSalto(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando),
  ];
}

const PIEZAS = Object.freeze({
  REY: rey,
  TORRE_SHOGI: torreShogi,
  ALFIL_SHOGI: alfilShogi,
  ORO: oro,
  PLATA: plata,
  CABALLO_SHOGI: caballoShogi,
  LANZA: lanza,
  PEON_SHOGI: peonShogi,
  TORRE_PROMOVIDA: torrePromovida,
  ALFIL_PROMOVIDO: alfilPromovido,
  PLATA_PROMOVIDA: oro,
  CABALLO_SHOGI_PROMOVIDO: oro,
  LANZA_PROMOVIDA: oro,
  PEON_SHOGI_PROMOVIDO: oro,
});

// ------------------------------------------------------------ posición inicial
const FILA_TRASERA = Object.freeze(['LANZA', 'CABALLO_SHOGI', 'PLATA', 'ORO', 'REY', 'ORO', 'PLATA', 'CABALLO_SHOGI', 'LANZA']);

function filaTraseraDe(bando, fila) {
  return FILA_TRASERA.map((tipo, columna) => ({
    tipo, bando, columna, fila,
  }));
}
function peonesDe(bando, fila) {
  return Array.from({ length: ANCHO }, (_, columna) => ({
    tipo: 'PEON_SHOGI', bando, columna, fila,
  }));
}

// Torre y alfil quedan en diagonales opuestas entre los dos bandos —simetría rotacional de 180°, no espejo—.
const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('BLANCO', 0),
  { tipo: 'TORRE_SHOGI', bando: 'BLANCO', columna: 1, fila: 1 },
  { tipo: 'ALFIL_SHOGI', bando: 'BLANCO', columna: 7, fila: 1 },
  ...peonesDe('BLANCO', 2),
  ...peonesDe('NEGRO', 6),
  { tipo: 'ALFIL_SHOGI', bando: 'NEGRO', columna: 1, fila: 7 },
  { tipo: 'TORRE_SHOGI', bando: 'NEGRO', columna: 7, fila: 7 },
  ...filaTraseraDe('NEGRO', 8),
]);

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

function piezasTrasJugada(piezas, pieza, destino) {
  const sinLaCapturada = piezasSinLaDe(piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila });
}

/** Las jugadas legales de `pieza`: las crudas, sin las que dejan al propio rey en jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  return jugadasDe(partida, pieza).filter(
    (destino) => !enJaqueConPiezas(piezasTrasJugada(partida.piezas, pieza, destino), pieza.bando, partida.variante),
  );
}

// ----------------------------------------------------------------- coronación
function enZonaDeCoronacion(bando, fila) {
  return bando === 'BLANCO' ? fila >= ALTO - 3 : fila <= 2;
}
function tocaZonaDeCoronacion(bando, filaOrigen, filaDestino) {
  return enZonaDeCoronacion(bando, filaOrigen) || enZonaDeCoronacion(bando, filaDestino);
}

const PROMOCIONABLE = Object.freeze(new Set(['TORRE_SHOGI', 'ALFIL_SHOGI', 'PLATA', 'CABALLO_SHOGI', 'LANZA', 'PEON_SHOGI']));
const TIPO_CORONADO = Object.freeze({
  TORRE_SHOGI: 'TORRE_PROMOVIDA',
  ALFIL_SHOGI: 'ALFIL_PROMOVIDO',
  PLATA: 'PLATA_PROMOVIDA',
  CABALLO_SHOGI: 'CABALLO_SHOGI_PROMOVIDO',
  LANZA: 'LANZA_PROMOVIDA',
  PEON_SHOGI: 'PEON_SHOGI_PROMOVIDO',
});
/** El tipo original de cada forma coronada: a dónde vuelve una pieza coronada al ser capturada. */
const TIPO_ORIGINAL = Object.freeze({
  TORRE_PROMOVIDA: 'TORRE_SHOGI',
  ALFIL_PROMOVIDO: 'ALFIL_SHOGI',
  PLATA_PROMOVIDA: 'PLATA',
  CABALLO_SHOGI_PROMOVIDO: 'CABALLO_SHOGI',
  LANZA_PROMOVIDA: 'LANZA',
  PEON_SHOGI_PROMOVIDO: 'PEON_SHOGI',
});

const ULTIMA_FILA = Object.freeze({ BLANCO: ALTO - 1, NEGRO: 0 });
const FILAS_SIN_SALIDA_CABALLO = Object.freeze({ BLANCO: Object.freeze([ALTO - 2, ALTO - 1]), NEGRO: Object.freeze([0, 1]) });

/**
 * Si una pieza de `tipo` y `bando` en `fila` se quedaría sin ninguna jugada futura: un peón o una lanza en la
 * última fila de su recorrido, o un caballo en la última o la anteúltima. Se usa dos veces: para la coronación
 * obligatoria (una pieza que ya está ahí después de moverse) y para las colocaciones (antes de que haya ninguna).
 */
function quedariaSinNingunaJugada(bando, tipo, fila) {
  if ((tipo === 'PEON_SHOGI' || tipo === 'LANZA') && fila === ULTIMA_FILA[bando]) return true;
  if (tipo === 'CABALLO_SHOGI' && FILAS_SIN_SALIDA_CABALLO[bando].includes(fila)) return true;
  return false;
}

export const CORONACIONES = Object.freeze(['SI', 'NO']);

/** Corona (o no) la pieza que estaba esperando, y recién ahí pasa el turno —mismo patrón que `ajedrez-estandar.js`—. */
export function coronar(partida, eleccion) {
  const pendiente = partida.coronando;
  const piezas = eleccion === 'SI'
    ? piezasReemplazando(partida.piezas, pendiente.id, { tipo: TIPO_CORONADO[pendiente.tipo] })
    : partida.piezas;
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- la mano
function sumarAMano(mano, bando, tipo) {
  return { ...mano, [bando]: { ...mano[bando], [tipo]: (mano[bando][tipo] ?? 0) + 1 } };
}
function restarDeMano(mano, bando, tipo) {
  return { ...mano, [bando]: { ...mano[bando], [tipo]: mano[bando][tipo] - 1 } };
}

function hayPeonSinCoronarEnColumna(piezas, bando, columna) {
  return piezas.some((pieza) => pieza.bando === bando && pieza.tipo === 'PEON_SHOGI' && pieza.columna === columna);
}

/** Si colocar un peón de `bando` en `destino` deja al rival en jaque mate de inmediato (uchifuzume). */
function colocarPeonDaJaqueMate(partida, bando, destino) {
  const rival = siguienteBando(partida.variante, bando);
  const piezaNueva = Object.freeze({
    id: '__prueba_uchifuzume__', tipo: 'PEON_SHOGI', bando, columna: destino.columna, fila: destino.fila,
  });
  const piezas = [...partida.piezas, piezaNueva];
  if (!enJaqueConPiezas(piezas, rival, partida.variante)) return false;
  const mano = restarDeMano(partida.mano, bando, 'PEON_SHOGI');
  const partidaSimulada = {
    ...partida, piezas, mano, turno: rival,
  };
  return !tieneAlgunaJugadaLegal(partidaSimulada, rival);
}

/** Si a `bando` le queda alguna jugada legal, de tablero o de colocación. */
function tieneAlgunaJugadaLegal(partida, bando) {
  const conMovimiento = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (conMovimiento) return true;
  return Object.keys(partida.mano[bando]).some((tipo) => colocacionesLegalesDe(partida, bando, tipo).length > 0);
}

/** Las casillas vacías donde `bando` puede colocar `tipo`, con las tres restricciones de la fuente. */
export function colocacionesLegalesDe(partida, bando, tipo) {
  if (partida.acabada || partida.coronando !== null) return [];
  if ((partida.mano[bando]?.[tipo] ?? 0) <= 0) return [];
  const candidatas = [];
  for (let fila = 0; fila < partida.variante.alto; fila += 1) {
    if (quedariaSinNingunaJugada(bando, tipo, fila)) continue;
    for (let columna = 0; columna < partida.variante.ancho; columna += 1) {
      if (partida.piezas.some((p) => p.columna === columna && p.fila === fila)) continue;
      if (tipo === 'PEON_SHOGI' && hayPeonSinCoronarEnColumna(partida.piezas, bando, columna)) continue;
      candidatas.push({ columna, fila });
    }
  }
  const sinDejarElPropioReyEnJaque = candidatas.filter((destino) => {
    const piezaNueva = Object.freeze({
      id: '__prueba_colocacion__', tipo, bando, columna: destino.columna, fila: destino.fila,
    });
    return !enJaqueConPiezas([...partida.piezas, piezaNueva], bando, partida.variante);
  });
  if (tipo !== 'PEON_SHOGI') return sinDejarElPropioReyEnJaque;
  return sinDejarElPropioReyEnJaque.filter((destino) => !colocarPeonDaJaqueMate(partida, bando, destino));
}

/** Los tipos de la mano del bando en turno que se pueden colocar exactamente en (columna, fila). */
export function tiposDisponiblesParaColocar(partida, columna, fila) {
  const bando = partida.turno;
  return Object.keys(partida.mano[bando])
    .filter((tipo) => partida.mano[bando][tipo] > 0)
    .filter((tipo) => colocacionesLegalesDe(partida, bando, tipo).some((d) => d.columna === columna && d.fila === fila));
}

/**
 * Coloca `tipo` de la mano del bando en turno en `casilla`: la jugada completa del turno, sin capturar nada.
 * `partida.proximoIdDeColocacion` —no una variable del módulo— lleva la cuenta de cuántas piezas se colocaron
 * en esta partida, para que cada una tenga un id propio sin depender de nada fuera del propio valor de
 * `partida`; mismo patrón que `blancasSiguienteId` en Blancas Sin Piezas.
 */
export function colocar(partida, tipo, casilla) {
  const bando = partida.turno;
  const piezaNueva = Object.freeze({
    id: `mano${partida.proximoIdDeColocacion}`, tipo, bando, columna: casilla.columna, fila: casilla.fila,
  });
  const piezas = [...partida.piezas, piezaNueva];
  const mano = restarDeMano(partida.mano, bando, tipo);
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, mano, proximoIdDeColocacion: partida.proximoIdDeColocacion + 1, turno, coronando: null,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- jugar
/** Mueve `pieza` a `destino`: captura (a la mano del capturador, sin coronar), coronación, y el final. */
export function jugar(partida, pieza, destino) {
  const capturada = partida.piezas.find((p) => p.columna === destino.columna && p.fila === destino.fila) ?? null;
  const piezas = piezasTrasJugada(partida.piezas, pieza, destino);
  const mano = capturada === null
    ? partida.mano
    : sumarAMano(partida.mano, pieza.bando, TIPO_ORIGINAL[capturada.tipo] ?? capturada.tipo);

  let coronando = null;
  let piezasFinales = piezas;
  if (PROMOCIONABLE.has(pieza.tipo) && tocaZonaDeCoronacion(pieza.bando, pieza.fila, destino.fila)) {
    if (quedariaSinNingunaJugada(pieza.bando, pieza.tipo, destino.fila)) {
      piezasFinales = piezasReemplazando(piezas, pieza.id, { tipo: TIPO_CORONADO[pieza.tipo] });
    } else {
      coronando = piezas.find((p) => p.id === pieza.id);
    }
  }

  if (coronando !== null) {
    return {
      ...partida, piezas: piezasFinales, mano, coronando,
    };
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas: piezasFinales, mano, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// -------------------------------------------------------------------- el final
/** Jaque mate gana; un ahogado, sin jaque, es tablas —igual criterio que Ajedrez Clásico—. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneAlgunaJugadaLegal(partida, bando)) return { acabada: false, ganador: null };
  if (enJaqueConPiezas(partida.piezas, bando, partida.variante)) {
    return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  }
  return { acabada: true, ganador: null };
}

export const VARIANTE_SHOGI = Object.freeze({
  id: 'SHOGI',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['BLANCO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

const MANO_VACIA = Object.freeze({
  TORRE_SHOGI: 0, ALFIL_SHOGI: 0, ORO: 0, PLATA: 0, CABALLO_SHOGI: 0, LANZA: 0, PEON_SHOGI: 0,
});

/** Arma Shōgi en su posición inicial, con las manos de los dos bandos vacías. */
export function crearPartida() {
  return {
    ...crearPartidaGenerica(VARIANTE_SHOGI),
    mano: Object.freeze({ BLANCO: MANO_VACIA, NEGRO: MANO_VACIA }),
    proximoIdDeColocacion: 0,
    coronando: null,
  };
}

export { piezaEn } from '../partida.js';
