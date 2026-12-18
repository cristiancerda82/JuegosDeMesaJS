/**
 * El tablero en cruz de los ajedreces de cuatro jugadores: un cuadrado central de 8×8 con un brazo de 8×3 en
 * cada lado, dentro de un rectángulo de 14×14 sin sus cuatro esquinas de 3×3. Lo comparten Ajedrez para Cuatro
 * Personas, Ajedrez para Cuatro Jugadores (por equipos) y Ajedrez para 4 Jugadores: la geometría de los brazos,
 * el peón que avanza hacia el centro de su propio brazo, la captura al paso y el enroque por la fila trasera de
 * cada uno. Lo que cambia entre ellas —jaque o rey capturable, alianzas, coronación, final, y si hay doble paso,
 * al paso y enroque (la de equipos no los tiene)— queda en cada una.
 *
 * La posición es la de chess.com, la del diagrama de Wikipedia: Rojo abajo, Azul a la izquierda, Amarillo
 * arriba y Verde a la derecha, en ese orden de turno, en el sentido de las agujas del reloj: la dama roja en g1 y
 * el rey en h1, el rey amarillo en g14 y la dama en h14, la dama azul en a7 y el rey en a8, el rey verde en n7 y la
 * dama en n8. Mirando hacia el centro, Rojo y Amarillo tienen la dama a la izquierda de su rey y Azul y Verde a la
 * derecha, así que ningún rey queda enfrentado con el de enfrente.
 */

import { dentroDelTablero } from '../tablero.js';
import { piezasReemplazando, piezasSinLaDe } from '../partida.js';

export const ANCHO = 14;
export const ALTO = 14;
export const BANDOS_DE_LA_CRUZ = Object.freeze(['ROJO', 'AZUL', 'AMARILLO', 'VERDE']);

/** Las cuatro esquinas de 3×3 quedan fuera del tablero: lo que sobra es la cruz. */
export function esAgujero(columna, fila) {
  const enFranjaDeColumna = columna < 3 || columna >= 11;
  const enFranjaDeFila = fila < 3 || fila >= 11;
  return enFranjaDeColumna && enFranjaDeFila;
}

const TABLERO = Object.freeze({ ancho: ANCHO, alto: ALTO, esAgujero });

/**
 * Cada brazo: por qué eje avanza su peón (`eje`: la coordenada que cambia al avanzar), en qué valor de ese eje
 * está la fila trasera (`backRank`) y la de peones (`pawnRank`).
 */
export const BRAZOS = Object.freeze({
  ROJO: Object.freeze({ eje: 'fila', backRank: 0, pawnRank: 1 }),
  AZUL: Object.freeze({ eje: 'columna', backRank: 0, pawnRank: 1 }),
  AMARILLO: Object.freeze({ eje: 'fila', backRank: 13, pawnRank: 12 }),
  VERDE: Object.freeze({ eje: 'columna', backRank: 13, pawnRank: 12 }),
});
/** El paso de avance de cada bando, hacia el centro de su propio brazo. */
const AVANCE = Object.freeze({
  ROJO: Object.freeze({ dc: 0, df: 1 }),
  AZUL: Object.freeze({ dc: 1, df: 0 }),
  AMARILLO: Object.freeze({ dc: 0, df: -1 }),
  VERDE: Object.freeze({ dc: -1, df: 0 }),
});
/** Las dos diagonales-adelante de cada bando, para la captura del peón. */
const CAPTURAS_DE_PEON = Object.freeze({
  ROJO: Object.freeze([Object.freeze({ dc: 1, df: 1 }), Object.freeze({ dc: -1, df: 1 })]),
  AZUL: Object.freeze([Object.freeze({ dc: 1, df: 1 }), Object.freeze({ dc: 1, df: -1 })]),
  AMARILLO: Object.freeze([Object.freeze({ dc: 1, df: -1 }), Object.freeze({ dc: -1, df: -1 })]),
  VERDE: Object.freeze([Object.freeze({ dc: -1, df: 1 }), Object.freeze({ dc: -1, df: -1 })]),
});

/** La coordenada de `casilla` sobre el eje en que avanza el peón de `bando`. */
export function avanceDe(bando, casilla) {
  return BRAZOS[bando].eje === 'columna' ? casilla.columna : casilla.fila;
}

/**
 * La coordenada de avance de la `n`-ésima fila de `bando`, contada desde su propia fila trasera (la 1): la
 * octava para la coronación del modo libre, la undécima para la de equipos.
 */
export function filaDeAvance(bando, n) {
  return BRAZOS[bando].backRank === 0 ? n - 1 : ALTO - n;
}

// ------------------------------------------------------------ posición inicial
/** Las ocho piezas de la fila trasera por coordenada creciente: la dama antes que el rey, o al revés. */
const ORDEN_DAMA_Y_REY = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'CABALLO', 'TORRE']);
const ORDEN_REY_Y_DAMA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'REY', 'DAMA', 'ALFIL', 'CABALLO', 'TORRE']);
const ORDEN_DE_CADA_BANDO = Object.freeze({
  ROJO: ORDEN_DAMA_Y_REY, AZUL: ORDEN_DAMA_Y_REY, AMARILLO: ORDEN_REY_Y_DAMA, VERDE: ORDEN_REY_Y_DAMA,
});

/** Los cuatro ejércitos en su brazo, con `tipoDeRey` en el lugar del rey (cada variante tiene el suyo). */
export function posicionInicialDeLaCruz(tipoDeRey) {
  return BANDOS_DE_LA_CRUZ.flatMap((bando) => {
    const { eje, backRank, pawnRank } = BRAZOS[bando];
    const en = (valorDelEje, transversal) => (eje === 'columna'
      ? { columna: valorDelEje, fila: transversal }
      : { columna: transversal, fila: valorDelEje });
    return ORDEN_DE_CADA_BANDO[bando].flatMap((tipo, t) => [
      {
        tipo: tipo === 'REY' ? tipoDeRey : tipo, bando, ...en(backRank, 3 + t), seMovio: false,
      },
      {
        tipo: 'PEON', bando, ...en(pawnRank, 3 + t), seMovio: false,
      },
    ]);
  });
}

// -------------------------------------------------------------------- el peón
/** Si `ocupante` es de otro bando, de los que el peón puede capturar: `esRival` lo decide cada variante. */
const DE_OTRO_BANDO = (ocupante, bando) => ocupante.bando !== bando;

/**
 * El generador del peón: un paso al frente si está despejado, dos desde su fila de salida si las dos casillas
 * lo están, y captura en las dos diagonales-adelante, también al paso sobre la casilla que acaba de saltar un
 * peón rival. `esRival(ocupante, bando)` dice a quién puede capturar (en la de equipos, no al compañero), y
 * `doblePaso: false` deja sólo el paso simple (la de equipos, que tampoco tiene captura al paso, nunca guarda
 * `alPaso`).
 */
export function crearPeonDeLaCruz(esRival = DE_OTRO_BANDO, { doblePaso = true } = {}) {
  return function peon(c) {
    const resultado = [];
    const { dc, df } = AVANCE[c.bando];
    const frente = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (dentroDelTablero(c.tablero, frente.columna, frente.fila) && c.piezaEn(frente.columna, frente.fila) === null) {
      resultado.push(frente);
      const doble = { columna: frente.columna + dc, fila: frente.fila + df };
      if (doblePaso && avanceDe(c.bando, c.origen) === BRAZOS[c.bando].pawnRank && c.piezaEn(doble.columna, doble.fila) === null) {
        resultado.push(doble);
      }
    }
    const alPaso = c.partida.alPaso ?? null;
    for (const { dc: cc, df: cf } of CAPTURAS_DE_PEON[c.bando]) {
      const destino = { columna: c.origen.columna + cc, fila: c.origen.fila + cf };
      if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
      const ocupante = c.piezaEn(destino.columna, destino.fila);
      if (ocupante !== null && esRival(ocupante, c.bando)) resultado.push(destino);
      else if (ocupante === null && alPaso !== null && esRival(alPaso, c.bando)
        && alPaso.columna === destino.columna && alPaso.fila === destino.fila) resultado.push(destino);
    }
    return resultado;
  };
}

/** Las casillas diagonales-adelante que un peón amenaza, haya o no algo en ellas: lo que hace falta para el jaque. */
export function amenazaDePeon(pieza) {
  const resultado = [];
  for (const { dc, df } of CAPTURAS_DE_PEON[pieza.bando]) {
    const columna = pieza.columna + dc;
    const fila = pieza.fila + df;
    if (dentroDelTablero(TABLERO, columna, fila)) resultado.push({ columna, fila });
  }
  return resultado;
}

// ------------------------------------------------------- captura al paso y enroque
/** Si mover `pieza` a `destino` es una captura al paso: un peón que va en diagonal a la casilla que saltó un peón de otro bando. */
export function esCapturaAlPaso(partida, pieza, destino) {
  const alPaso = partida.alPaso ?? null;
  return pieza.tipo === 'PEON' && alPaso !== null && alPaso.bando !== pieza.bando
    && alPaso.columna === destino.columna && alPaso.fila === destino.fila;
}

/** La casilla que deja para la captura al paso un peón que salta dos, o `null` si la jugada no es un doble paso. */
export function alPasoTrasJugada(pieza, destino) {
  if (pieza.tipo !== 'PEON' || Math.abs(avanceDe(pieza.bando, destino) - avanceDe(pieza.bando, pieza)) !== 2) return null;
  return {
    columna: (pieza.columna + destino.columna) / 2,
    fila: (pieza.fila + destino.fila) / 2,
    bando: pieza.bando,
    peon: { columna: destino.columna, fila: destino.fila },
  };
}

/** Si mover el rey `pieza` a `destino` es un enroque: dos casillas en línea recta, por su propia fila trasera. */
function esEnroque(pieza, destino, esRey) {
  return esRey(pieza) && (destino.columna === pieza.columna || destino.fila === pieza.fila)
    && Math.abs(destino.columna - pieza.columna) + Math.abs(destino.fila - pieza.fila) === 2;
}

/** La torre propia sin mover del extremo de la fila del rey en la dirección `(dc, df)`, sin nada entre ellos, o `null`. */
function torreDelEnroque(partida, rey, dc, df) {
  let columna = rey.columna + dc;
  let fila = rey.fila + df;
  while (dentroDelTablero(TABLERO, columna, fila)) {
    const pieza = partida.piezas.find((p) => p.columna === columna && p.fila === fila);
    if (pieza !== undefined) {
      return pieza.tipo === 'TORRE' && pieza.bando === rey.bando && pieza.seMovio === false ? pieza : null;
    }
    columna += dc;
    fila += df;
  }
  return null;
}

/**
 * Los enroques de `rey`: hacia cualquiera de sus dos torres, con el rey y esa torre sin mover, nada entre ellos,
 * y ni la casilla del rey ni las dos que recorre amenazadas (`estaAmenazada(casilla)` lo decide cada variante).
 * El rey va dos casillas hacia la torre y la torre salta a la casilla que cruzó el rey.
 */
export function destinosDeEnroque(partida, rey, estaAmenazada) {
  if (rey.seMovio !== false || estaAmenazada(rey)) return [];
  const sentidos = BRAZOS[rey.bando].eje === 'fila' ? [[1, 0], [-1, 0]] : [[0, 1], [0, -1]];
  const resultado = [];
  for (const [dc, df] of sentidos) {
    if (torreDelEnroque(partida, rey, dc, df) === null) continue;
    const cruzadas = [1, 2].map((paso) => ({ columna: rey.columna + dc * paso, fila: rey.fila + df * paso }));
    if (cruzadas.every((casilla) => !estaAmenazada(casilla))) resultado.push(cruzadas[1]);
  }
  return resultado;
}

/**
 * Las piezas después de mover `pieza` a `destino`: lo que hubiera en el destino se retira, y también el peón
 * capturado al paso; el enroque mueve además su torre. `esRey(pieza)` dice cuál es el rey de la variante.
 */
export function piezasTrasJugadaEnLaCruz(partida, pieza, destino, esRey) {
  let piezas = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  if (esCapturaAlPaso(partida, pieza, destino)) piezas = piezasSinLaDe(piezas, partida.alPaso.peon.columna, partida.alPaso.peon.fila);
  piezas = piezasReemplazando(piezas, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
  if (esEnroque(pieza, destino, esRey)) {
    const dc = Math.sign(destino.columna - pieza.columna);
    const df = Math.sign(destino.fila - pieza.fila);
    const torre = torreDelEnroque(partida, pieza, dc, df);
    if (torre !== null) piezas = piezasReemplazando(piezas, torre.id, { columna: pieza.columna + dc, fila: pieza.fila + df, seMovio: true });
  }
  return piezas;
}

/** La pieza que captura `pieza` al ir a `destino`, también al paso, o `null`. */
export function piezaCapturada(partida, pieza, destino) {
  const casilla = esCapturaAlPaso(partida, pieza, destino) ? partida.alPaso.peon : destino;
  return partida.piezas.find((p) => p.columna === casilla.columna && p.fila === casilla.fila) ?? null;
}
