/**
 * Ajedrez de 4 Jugadores (esquinas): cuatro jugadores libres, cada uno con un
 * ejército reducido —rey, torre, caballo, alfil y cuatro peones— arrancando
 * desde una esquina distinta de un tablero de 10×8. El catálogo describe el
 * ejército exacto, el punto de partida y la condición de victoria ("gana
 * quien captura al penúltimo rey"): no hace falta ninguna fuente externa —la
 * "Corner Chess" de Richard Hutnik en chessvariants.com, la más parecida por
 * nombre, reparte un ejército distinto (dama + 2 torres + 2 alfiles + 5
 * peones)—. Todo lo demás —el tablero de 10×8 en vez de 8×8, el orden de las
 * piezas dentro de cada esquina— es asunción propia, documentada en el
 * `design.md` de este change: un tablero de 8 columnas deja a dos reyes
 * rivales a una sola casilla de distancia, capturables en la primerísima
 * jugada.
 *
 * "Captura", no "jaque mate": igual que su variante hermana, Ajedrez para
 * Cuatro Personas (`ajedrez-4-personas-cruz.js`), acá no hay jaque real. El
 * rey se captura como cualquier otra pieza —`REY_ESQUINAS`, no `REY`, que en
 * el resto del catálogo es una cota alta intocable para la CPU—, nadie está
 * obligado a protegerlo, y capturarlo elimina a su bando: sus piezas
 * restantes quedan en el tablero, pero sin ninguna jugada legal de ahí en
 * más. Gana el último bando que conserva el suyo.
 *
 * Torre, alfil y rey reutilizan los generadores de `ajedrez-estandar.js` tal
 * cual —geometría pura, sin jaque adentro—, igual que la variante hermana. El
 * peón es propio, pero más simple que el de la cruz: acá las cuatro esquinas
 * están todas en una fila trasera horizontal (fila 0 o fila 7), así que el
 * avance de cualquier peón es siempre vertical, sin la indirección de
 * "eje"/"brazo" que sí necesita un tablero en cruz.
 *
 * Como `plano/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { dentroDelTablero } from '../tablero.js';
import { PIEZAS as PIEZAS_ESTANDAR } from './ajedrez-estandar.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 10;
const ALTO = 8;
/** El turno gira por las cuatro esquinas en sentido antihorario visto en pantalla (fila 0 abajo): abajo-izquierda, abajo-derecha, arriba-derecha, arriba-izquierda. */
const BANDOS = Object.freeze(['AMARILLO', 'AZUL', 'ROJO', 'VERDE']);

/**
 * Cada esquina: en qué fila está su fila trasera y la de peones, hacia dónde avanza el peón (`avance`, siempre
 * vertical), en qué fila corona, y en qué columnas —de izquierda a derecha— va cada tipo de su fila trasera. El
 * rey siempre va en la columna de la esquina real del tablero —la más alejada de cualquier pieza rival—; el
 * caballo siempre del lado del centro, nunca la torre ni el alfil: con el medio del tablero completamente
 * vacío, una torre o un alfil pegados a esa franja alcanzan de punta a punta del tablero en la primerísima
 * jugada —en línea recta la torre, en diagonal el alfil—, capturando sin ninguna revancha posible. El caballo,
 * que sólo llega a un salto fijo y corto, nunca alcanza tan lejos; y en esta posición, con el alfil una columna
 * más atrás, queda además completamente tapado por sus propios peones, igual que en ajedrez clásico. Ver
 * `design.md`.
 */
const ESQUINAS = Object.freeze({
  AMARILLO: Object.freeze({
    filaBase: 0, filaPeon: 1, avance: 1, coronaEn: 7, columnas: Object.freeze([0, 1, 2, 3]), orden: Object.freeze(['REY_ESQUINAS', 'TORRE', 'ALFIL', 'CABALLO']),
  }),
  AZUL: Object.freeze({
    filaBase: 0, filaPeon: 1, avance: 1, coronaEn: 7, columnas: Object.freeze([6, 7, 8, 9]), orden: Object.freeze(['CABALLO', 'ALFIL', 'TORRE', 'REY_ESQUINAS']),
  }),
  ROJO: Object.freeze({
    filaBase: 7, filaPeon: 6, avance: -1, coronaEn: 0, columnas: Object.freeze([6, 7, 8, 9]), orden: Object.freeze(['CABALLO', 'ALFIL', 'TORRE', 'REY_ESQUINAS']),
  }),
  VERDE: Object.freeze({
    filaBase: 7, filaPeon: 6, avance: -1, coronaEn: 0, columnas: Object.freeze([0, 1, 2, 3]), orden: Object.freeze(['REY_ESQUINAS', 'TORRE', 'ALFIL', 'CABALLO']),
  }),
});

/** Un paso al frente si está despejado —sin doble avance inicial—, más captura en las dos diagonales-adelante. */
function peon(c) {
  const resultado = [];
  const { avance } = ESQUINAS[c.bando];
  const frente = { columna: c.origen.columna, fila: c.origen.fila + avance };
  if (dentroDelTablero(c.tablero, frente.columna, frente.fila) && c.piezaEn(frente.columna, frente.fila) === null) {
    resultado.push(frente);
  }
  for (const dc of [-1, 1]) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + avance };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante !== null && ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  TORRE: PIEZAS_ESTANDAR.TORRE,
  ALFIL: PIEZAS_ESTANDAR.ALFIL,
  DAMA: PIEZAS_ESTANDAR.DAMA,
  CABALLO: PIEZAS_ESTANDAR.CABALLO,
  REY_ESQUINAS: PIEZAS_ESTANDAR.REY,
  PEON: peon,
});

// ------------------------------------------------------------ posición inicial
function piezasDeLaEsquina(bando) {
  const {
    filaBase, filaPeon, columnas, orden,
  } = ESQUINAS[bando];
  const piezas = [];
  columnas.forEach((columna, i) => {
    piezas.push({
      tipo: orden[i], bando, columna, fila: filaBase,
    });
    piezas.push({
      tipo: 'PEON', bando, columna, fila: filaPeon,
    });
  });
  return piezas;
}

const POSICION_INICIAL = Object.freeze(BANDOS.flatMap((bando) => piezasDeLaEsquina(bando)));

// -------------------------------------------------------- turno, rey y victoria
function reyVivo(piezas, bando) {
  return piezas.some((pieza) => pieza.tipo === 'REY_ESQUINAS' && pieza.bando === bando);
}

/**
 * El siguiente bando con rey en la rueda Amarillo→Azul→Rojo→Verde, saltando a los eliminados. En una partida
 * real esto siempre encuentra uno: `condicionDeVictoria` ya termina la partida apenas queda un solo rey.
 */
function siguienteBandoActivo(partida) {
  let bando = siguienteBando(partida.variante, partida.turno);
  for (let vueltas = 0; vueltas < BANDOS.length; vueltas += 1) {
    if (reyVivo(partida.piezas, bando)) return bando;
    bando = siguienteBando(partida.variante, bando);
  }
  throw new RangeError('Ajedrez de 4 Jugadores (esquinas): no queda ningún bando activo al que pasarle el turno.');
}

function condicionDeVictoria(partida) {
  const vivos = BANDOS.filter((bando) => reyVivo(partida.piezas, bando));
  if (vivos.length > 1) return { acabada: false, ganador: null };
  return { acabada: true, ganador: vivos[0] ?? null };
}

// -------------------------------------------------------------------- jugar
/** Sin jaque: las candidatas del generador, nada más —salvo que la partida ya haya terminado, o que a su bando ya le hayan capturado el rey—. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || !reyVivo(partida.piezas, pieza.bando)) return [];
  return jugadasDe(partida, pieza);
}

export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((d) => d.columna === destino.columna && d.fila === destino.fila);
}

/** Mueve `pieza` a `destino`: captura, coronación automática en dama y el final, en ese orden. */
export function jugar(partida, pieza, destino) {
  const sinCaptura = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  let piezas = piezasReemplazando(sinCaptura, pieza.id, { columna: destino.columna, fila: destino.fila });
  if (pieza.tipo === 'PEON' && destino.fila === ESQUINAS[pieza.bando].coronaEn) {
    piezas = piezasReemplazando(piezas, pieza.id, { tipo: 'DAMA' });
  }
  const turno = siguienteBandoActivo({ ...partida, piezas });
  const provisional = {
    ...partida, piezas, turno, coronando: null,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

// ------------------------------------------------------------------- variante
export const VARIANTE_AJEDREZ_4_JUGADORES_ESQUINAS = Object.freeze({
  id: 'AJEDREZ_4_JUGADORES_ESQUINAS',
  ancho: ANCHO,
  alto: ALTO,
  bandos: BANDOS,
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_AJEDREZ_4_JUGADORES_ESQUINAS), coronando: null };
}

/** Sin jaque: siempre `false`, para que `main-plano.js` no necesite ninguna rama nueva ahí. */
export function enJaque() {
  return false;
}
export const CORONACIONES = Object.freeze([]);
/** La coronación es automática, dentro de `jugar`: esto nunca debería llamarse. */
export function coronar() {
  throw new Error('Ajedrez de 4 Jugadores (esquinas) corona en dama automáticamente, nunca por elección.');
}
export { piezaEn } from '../partida.js';
