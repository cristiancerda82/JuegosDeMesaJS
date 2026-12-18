/**
 * Banqi: el ajedrez chino a ciegas. Tablero liso de 8 columnas por 4 filas
 * —32 casillas—, con las 32 piezas de Xiangqi boca abajo, mezcladas al azar
 * por TODO el tablero: a diferencia de cualquier otra variante del catálogo,
 * arranca completo, sin ninguna casilla vacía, y sin ninguna zona propia de
 * cada bando.
 *
 * Ninguna pieza tiene, al empezar, un bando utilizable por el resto del
 * motor: nace con una etiqueta de grupo interna y transitoria —`'A'` o
 * `'B'`, 16 de cada una—, sin ningún significado propio, porque mientras
 * está boca abajo lo único que se puede hacer con ella es destaparla, y
 * destapar no distingue bando. El bando de verdad se decide con la PRIMERA
 * pieza que se destapa en toda la partida: `voltear` reescribe, en ese
 * momento, el bando de las 32 piezas a la vez —el grupo de la destapada pasa
 * a ser el de quien jugó, el otro grupo pasa a ser el otro bando—, y desde
 * ahí en más `pieza.bando` es siempre `'ROJO'`/`'NEGRO'`, como en cualquier
 * otra variante.
 *
 * Las siete piezas se mueven igual —un paso ortogonal a una casilla vacía—;
 * seis de ellas capturan por una jerarquía de rango (reglas taiwanesas),
 * con dos excepciones cruzadas (el general no come soldado; el soldado sí
 * come general). El cañón queda fuera del ranking: nunca captura por
 * adyacencia, sólo saltando exactamente una pieza —de cualquier bando o
 * estado, la pantalla— y comiendo lo primero que encuentra después, si está
 * boca arriba y es rival, sin importar su rango; en cambio, cualquier pieza
 * salvo el soldado puede comerse a un cañón rival por adyacencia.
 *
 * Sin rey ni jaque: se pierde cuando no queda ninguna casilla boca abajo
 * para destapar y ninguna pieza propia boca arriba tiene ninguna jugada.
 * Mientras quede una sola casilla boca abajo, siempre hay algo legal para
 * hacer, sin importar el bando.
 */

import { dentroDelTablero } from '../tablero.js';
import { RECTAS } from '../rayos.js';
import {
  jugadasDe, piezaEn, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 8;
const ALTO = 4;

const RANGO = Object.freeze({
  SOLDADO_BANQI: 0, CABALLO_BANQI: 1, CARRO_BANQI: 2, ELEFANTE_BANQI: 3, ASESOR_BANQI: 4, GENERAL_BANQI: 5,
});

/** Si `atacante` puede capturar a `victima`, por la jerarquía de rango, con las dos excepciones cruzadas. */
function puedeCapturarPorRango(atacante, victima) {
  if (victima === 'CANON_BANQI') return atacante !== 'SOLDADO_BANQI';
  if (atacante === 'SOLDADO_BANQI' && victima === 'GENERAL_BANQI') return true;
  if (atacante === 'GENERAL_BANQI' && victima === 'SOLDADO_BANQI') return false;
  return RANGO[atacante] >= RANGO[victima];
}

// -------------------------------------------------------------------- piezas
/** Las seis piezas rankeadas: un paso ortogonal a una casilla vacía, o captura por rango contra un rival boca arriba. */
function piezaRanqueada(c) {
  const resultado = [];
  for (const [dc, df] of RECTAS) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null) { resultado.push(destino); continue; }
    if (ocupante.bando === c.bando || ocupante.bocaAbajo) continue;
    if (puedeCapturarPorRango(c.pieza.tipo, ocupante.tipo)) resultado.push(destino);
  }
  return resultado;
}

/** Los saltos de captura del cañón: pantalla —cualquier pieza— y, después, el primer blanco rival boca arriba. */
function saltosDeCanon(c) {
  const resultado = [];
  for (const [dc, df] of RECTAS) {
    let columna = c.origen.columna + dc;
    let fila = c.origen.fila + df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      columna += dc;
      fila += df;
    }
    if (!dentroDelTablero(c.tablero, columna, fila)) continue; // ninguna pantalla antes del borde
    columna += dc; // saltar la pantalla, sin importar de qué bando o estado es
    fila += df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      columna += dc;
      fila += df;
    }
    if (!dentroDelTablero(c.tablero, columna, fila)) continue; // nada después de la pantalla
    const objetivo = c.piezaEn(columna, fila);
    if (objetivo !== null && objetivo.bando !== c.bando && !objetivo.bocaAbajo) {
      resultado.push({ columna, fila });
    }
  }
  return resultado;
}

/** El cañón: el mismo paso ortogonal a una casilla vacía que el resto —nunca captura por adyacencia—, más sus saltos. */
function canon(c) {
  const pasos = [];
  for (const [dc, df] of RECTAS) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (dentroDelTablero(c.tablero, destino.columna, destino.fila) && c.piezaEn(destino.columna, destino.fila) === null) {
      pasos.push(destino);
    }
  }
  return [...pasos, ...saltosDeCanon(c)];
}

const PIEZAS = Object.freeze({
  GENERAL_BANQI: piezaRanqueada,
  ASESOR_BANQI: piezaRanqueada,
  ELEFANTE_BANQI: piezaRanqueada,
  CARRO_BANQI: piezaRanqueada,
  CABALLO_BANQI: piezaRanqueada,
  SOLDADO_BANQI: piezaRanqueada,
  CANON_BANQI: canon,
});

// ------------------------------------------------------------ reparto al azar
const INVENTARIO = Object.freeze({
  GENERAL_BANQI: 1, ASESOR_BANQI: 2, ELEFANTE_BANQI: 2, CARRO_BANQI: 2, CABALLO_BANQI: 2, CANON_BANQI: 2, SOLDADO_BANQI: 5,
});

function tiposDelGrupo() {
  const tipos = [];
  for (const [tipo, cantidad] of Object.entries(INVENTARIO)) {
    for (let i = 0; i < cantidad; i += 1) tipos.push(tipo);
  }
  return tipos;
}

/** Fisher-Yates con `azar` inyectable, mismo patrón que los dados de Chaturaji: para que las pruebas fijen un reparto. */
function barajar(lista, azar) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(azar() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export const VARIANTE_BANQI = Object.freeze({
  id: 'BANQI',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['ROJO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: Object.freeze([]), // el reparto real es al azar: lo arma `crearPartida`, no un fijo por variante
  condicionDeVictoria,
});

/**
 * Arma Banqi con las 32 piezas —16 del grupo `'A'`, 16 del `'B'`, sin ningún significado todavía— barajadas y
 * repartidas, boca abajo, por las 32 casillas del tablero.
 */
export function crearPartida(azar = Math.random) {
  const descriptores = barajar([
    ...tiposDelGrupo().map((tipo) => ({ tipo, bando: 'A' })),
    ...tiposDelGrupo().map((tipo) => ({ tipo, bando: 'B' })),
  ], azar);
  const piezas = descriptores.map((descriptor, indice) => Object.freeze({
    id: `p${indice}`,
    tipo: descriptor.tipo,
    bando: descriptor.bando,
    columna: indice % ANCHO,
    fila: Math.floor(indice / ANCHO),
    bocaAbajo: true,
  }));
  return {
    variante: VARIANTE_BANQI,
    piezas,
    turno: 'ROJO',
    acabada: false,
    ganador: null,
    colorAsignado: false,
    coronando: null,
  };
}

// -------------------------------------------------------------------- jugadas
/** `[]` para una pieza boca abajo o que no es del bando en turno: sólo se mueven/capturan piezas propias boca arriba. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || pieza.bocaAbajo || pieza.bando !== partida.turno) return [];
  return jugadasDe(partida, pieza);
}

/** Mueve o captura con `pieza`: nunca destapa. Ver `voltear` para esa jugada. */
export function jugar(partida, pieza, destino) {
  const sinCapturada = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  const piezas = piezasReemplazando(sinCapturada, pieza.id, { columna: destino.columna, fila: destino.fila });
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return {
    ...provisional, acabada, ganador,
  };
}

// -------------------------------------------------------------- destapar
/** Todas las casillas boca abajo del tablero: cualquiera es un destape legal, sin importar el bando en turno. */
export function casillasVolteablesDe(partida) {
  if (partida.acabada) return [];
  return partida.piezas.filter((p) => p.bocaAbajo).map((p) => ({ columna: p.columna, fila: p.fila }));
}

/**
 * Destapa la pieza en `casilla`. Si es el primer destape de toda la partida, reescribe en bloque el bando de las
 * 32 piezas —incluidas las que siguen boca abajo—: el grupo de la pieza recién destapada pasa a ser el bando de
 * quien jugó, el otro grupo pasa a ser el otro bando. Siempre pasa el turno y evalúa el final.
 */
export function voltear(partida, casilla) {
  const objetivo = piezaEn(partida, casilla.columna, casilla.fila);
  let { piezas, colorAsignado } = partida;
  if (!colorAsignado) {
    const grupoRevelado = objetivo.bando;
    const bandoPropio = partida.turno;
    const bandoRival = siguienteBando(partida.variante, partida.turno);
    piezas = piezas.map((p) => Object.freeze({ ...p, bando: p.bando === grupoRevelado ? bandoPropio : bandoRival }));
    colorAsignado = true;
  }
  piezas = piezasReemplazando(piezas, objetivo.id, { bocaAbajo: false });
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, colorAsignado, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return {
    ...provisional, acabada, ganador,
  };
}

// -------------------------------------------------------------------- el final
/** Si a `bando` le queda alguna jugada legal: destapar, mientras quede algo boca abajo, o mover/capturar. */
function tieneAlgunaJugadaLegal(partida, bando) {
  if (partida.piezas.some((p) => p.bocaAbajo)) return true;
  return partida.piezas.some((p) => !p.bocaAbajo && p.bando === bando && jugadasLegalesDe(partida, p).length > 0);
}

/** Sin ningún concepto de jaque ni de pieza real: se pierde al quedarse sin ninguna jugada legal. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneAlgunaJugadaLegal(partida, bando)) return { acabada: false, ganador: null };
  return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
}

// ------------------------------------------------------- interfaz genérica
/** Sin rey en Banqi: nunca hay jaque. */
export function enJaque() {
  return false;
}

export const CORONACIONES = Object.freeze([]);

/** Banqi no corona nunca: si alguna vez se llama, es un error de integración. */
export function coronar() {
  throw new Error('Banqi no corona ninguna pieza.');
}

export { piezaEn };
