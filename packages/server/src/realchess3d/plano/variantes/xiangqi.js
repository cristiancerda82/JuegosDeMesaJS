/**
 * Xiangqi (ajedrez chino): la primera variante de familia B que casi no
 * comparte ninguna pieza con el ajedrez. De las siete piezas, sólo el carro
 * se mueve como una torre; el resto —general, asesor, elefante, corcel y
 * cañón— tiene un movimiento propio. Por eso este módulo no depende de
 * `ajedrez-estandar.js` en nada: se apoya sólo en el motor genérico
 * (`plano/partida.js`), en las direcciones de `rayos.js` y en
 * `dentroDelTablero` de `tablero.js`.
 *
 * El tablero es un rectángulo liso de 9 columnas por 10 filas: el río y los
 * palacios son zonas de reglas para el movimiento de ciertas piezas, no una
 * forma de tablero irregular, así que no hace falta `esAgujero`. Tampoco se
 * dibujan como líneas: el tablero plano ya trata cada punto como una celda de
 * una grilla, y una intersección —así se paran las piezas en el juego real,
 * no dentro de las casillas— se representa igual que una casilla cualquiera.
 *
 * Los bandos son `ROJO` y `NEGRO` —no `BLANCO`/`NEGRO`, como el resto del
 * catálogo—: llamar «Blancas» a un ejército rojo sería una discordancia rara.
 * Rojo mueve primero.
 *
 * El general y el asesor no salen nunca de su propio palacio, el cuadrado de
 * 3×3 centrado en la fila trasera de cada bando: el general se mueve una
 * casilla en cualquiera de las cuatro rectas; el asesor, una casilla en
 * cualquiera de las cuatro diagonales. Acotar el asesor al palacio alcanza
 * para restringirlo a sus cinco puntos de siempre —el centro y las cuatro
 * esquinas—, sin enumerarlos a mano: ninguna casilla del borde del palacio es
 * alcanzable en diagonal desde otra casilla del palacio.
 *
 * El elefante salta dos casillas en diagonal, sin cruzar nunca el río, y se
 * bloquea si la casilla intermedia —«el ojo»— está ocupada, por cualquier
 * pieza: a diferencia del pil de Shatranj/Chaturanga, que ignora la casilla
 * intermedia, acá si está ocupada el salto no se puede hacer. El corcel se
 * mueve un paso recto más uno en diagonal hacia afuera, pero se bloquea si la
 * casilla ortogonal de ese primer paso —«la pata»— está ocupada, por
 * cualquier pieza: a diferencia del caballo de ajedrez, que salta sin mirar
 * nada en el medio. Ninguna de las dos es reutilizable de `PIL` ni de
 * `SALTOS_DE_CABALLO`.
 *
 * El cañón se mueve como una torre para las jugadas sin captura; para
 * capturar, tiene que saltar exactamente una pieza —de cualquier bando, la
 * «pantalla»— y la primera pieza que encuentre después, si es rival, es su
 * única captura posible en esa línea.
 *
 * El soldado avanza una sola casilla al frente; al cruzar el río gana la
 * posibilidad de moverse también a los costados, y nunca retrocede. Como la
 * fuente da valores de CPU distintos antes y después de cruzar, el paso se
 * modela con un tipo interno propio, `SOLDADO_CRUZADO` —mismo patrón de
 * auto-coronación sin preguntar que ya usan Shatranj, Makruk y Chaturanga—,
 * aunque la fuente aclara que esto no es una promoción real: es una decisión
 * de implementación, no una regla nueva.
 *
 * Los dos generales no pueden quedar enfrentados en la misma columna sin
 * ninguna pieza en el medio (el «general volador»): se suma esa condición a
 * la detección de jaque, así que el filtro de siempre —ninguna jugada que
 * deje al propio general inseguro— también descarta esas.
 *
 * El que se queda sin ninguna jugada legal pierde, jaque o no: el ahogado no
 * es tablas, a diferencia de Ajedrez Clásico.
 */

import { dentroDelTablero, mismaCasilla } from '../tablero.js';
import { casillasDeRayo, DIAGONALES, RECTAS } from '../rayos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 9;
const ALTO = 10;
const COLUMNAS_PALACIO = Object.freeze([3, 4, 5]);
const FILAS_PALACIO = Object.freeze({ ROJO: Object.freeze([0, 1, 2]), NEGRO: Object.freeze([7, 8, 9]) });
const AVANCE = Object.freeze({ ROJO: 1, NEGRO: -1 });

function estaEnElPalacioDe(columna, fila, bando) {
  return COLUMNAS_PALACIO.includes(columna) && FILAS_PALACIO[bando].includes(fila);
}
/** Si (columna, fila) está del lado del río que le toca a `bando` —Rojo en las filas 0 a 4, Negro en las 5 a 9—. */
function esDelPropioLado(fila, bando) {
  return bando === 'ROJO' ? fila <= 4 : fila >= 5;
}
/** Si un peón de `bando` que llega a `fila` ya cruzó el río. */
function haCruzadoElRio(fila, bando) {
  return bando === 'ROJO' ? fila >= 5 : fila <= 4;
}

// ------------------------------------------------------------------- piezas
function general(c) {
  return RECTAS
    .map(([dc, df]) => ({ columna: c.origen.columna + dc, fila: c.origen.fila + df }))
    .filter((d) => estaEnElPalacioDe(d.columna, d.fila, c.bando))
    .filter((d) => c.piezaEn(d.columna, d.fila)?.bando !== c.bando);
}
function asesor(c) {
  return DIAGONALES
    .map(([dc, df]) => ({ columna: c.origen.columna + dc, fila: c.origen.fila + df }))
    .filter((d) => estaEnElPalacioDe(d.columna, d.fila, c.bando))
    .filter((d) => c.piezaEn(d.columna, d.fila)?.bando !== c.bando);
}

const SALTOS_DE_ELEFANTE = Object.freeze([[2, 2], [2, -2], [-2, 2], [-2, -2]]);
function elefante(c) {
  const resultado = [];
  for (const [dc, df] of SALTOS_DE_ELEFANTE) {
    const ojo = { columna: c.origen.columna + dc / 2, fila: c.origen.fila + df / 2 };
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    if (!esDelPropioLado(destino.fila, c.bando)) continue;
    if (c.piezaEn(ojo.columna, ojo.fila) !== null) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

// Cada salto del corcel, con la casilla ortogonal («la pata») que lo puede trabar.
const SALTOS_DE_CORCEL = Object.freeze([
  Object.freeze({ salto: [1, 2], pata: [0, 1] }), Object.freeze({ salto: [2, 1], pata: [1, 0] }),
  Object.freeze({ salto: [2, -1], pata: [1, 0] }), Object.freeze({ salto: [1, -2], pata: [0, -1] }),
  Object.freeze({ salto: [-1, -2], pata: [0, -1] }), Object.freeze({ salto: [-2, -1], pata: [-1, 0] }),
  Object.freeze({ salto: [-2, 1], pata: [-1, 0] }), Object.freeze({ salto: [-1, 2], pata: [0, 1] }),
]);
function corcel(c) {
  const resultado = [];
  for (const { salto: [dc, df], pata: [pc, pf] } of SALTOS_DE_CORCEL) {
    if (c.piezaEn(c.origen.columna + pc, c.origen.fila + pf) !== null) continue;
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

function carro(c) {
  return casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando);
}

/** Como una torre para las jugadas sin captura; para capturar, salta exactamente una pieza (la «pantalla»). */
function canon(c) {
  const resultado = [];
  for (const [dc, df] of RECTAS) {
    let columna = c.origen.columna + dc;
    let fila = c.origen.fila + df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      resultado.push({ columna, fila });
      columna += dc;
      fila += df;
    }
    if (!dentroDelTablero(c.tablero, columna, fila)) continue; // se acabó el tablero sin ninguna pantalla
    columna += dc; // saltar la pantalla, sin importar de qué bando es
    fila += df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      columna += dc;
      fila += df;
    }
    if (dentroDelTablero(c.tablero, columna, fila)) {
      const ocupante = c.piezaEn(columna, fila);
      if (ocupante !== null && ocupante.bando !== c.bando) resultado.push({ columna, fila });
    }
  }
  return resultado;
}

function soldado(c) {
  const destino = { columna: c.origen.columna, fila: c.origen.fila + AVANCE[c.bando] };
  if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) return [];
  const ocupante = c.piezaEn(destino.columna, destino.fila);
  return ocupante === null || ocupante.bando !== c.bando ? [destino] : [];
}
function soldadoCruzado(c) {
  const resultado = [];
  for (const [dc, df] of [[0, AVANCE[c.bando]], [1, 0], [-1, 0]]) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  GENERAL: general,
  ASESOR: asesor,
  ELEFANTE: elefante,
  CORCEL: corcel,
  CARRO: carro,
  CANON: canon,
  SOLDADO: soldado,
  SOLDADO_CRUZADO: soldadoCruzado,
});

// --------------------------------------------------------------- posición inicial
// De columna 0 a 8: carro, corcel, elefante, asesor, general, asesor, elefante, corcel, carro.
const FILA_TRASERA = Object.freeze(['CARRO', 'CORCEL', 'ELEFANTE', 'ASESOR', 'GENERAL', 'ASESOR', 'ELEFANTE', 'CORCEL', 'CARRO']);

function filaTraseraDe(bando, fila) {
  return FILA_TRASERA.map((tipo, columna) => ({
    tipo, bando, columna, fila, seMovio: false,
  }));
}
function canonesDe(bando, fila) {
  return [1, 7].map((columna) => ({
    tipo: 'CANON', bando, columna, fila, seMovio: false,
  }));
}
function soldadosDe(bando, fila) {
  return [0, 2, 4, 6, 8].map((columna) => ({
    tipo: 'SOLDADO', bando, columna, fila, seMovio: false,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('ROJO', 0), ...canonesDe('ROJO', 2), ...soldadosDe('ROJO', 3),
  ...soldadosDe('NEGRO', 6), ...canonesDe('NEGRO', 7), ...filaTraseraDe('NEGRO', 9),
]);

// --------------------------------------------------------------------- jaque
/** Si los dos generales están en la misma columna, sin ninguna pieza entre los dos —el «general volador»—. */
function generalesEnfrentados(piezas) {
  const gr = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === 'ROJO');
  const gn = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === 'NEGRO');
  if (gr === undefined || gn === undefined || gr.columna !== gn.columna) return false;
  const desde = Math.min(gr.fila, gn.fila);
  const hasta = Math.max(gr.fila, gn.fila);
  return !piezas.some((p) => p.columna === gr.columna && p.fila > desde && p.fila < hasta);
}

function enJaqueConPiezas(piezas, bando, variante) {
  if (generalesEnfrentados(piezas)) return true;
  const propio = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === bando);
  if (propio === undefined) return false;
  const rival = siguienteBando(variante, bando);
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando === rival
    && jugadasDe(partidaMinima, pieza).some((d) => d.columna === propio.columna && d.fila === propio.fila));
}

/** Si el general de `bando` está en jaque en esta partida —amenazado, o con los dos generales enfrentados—. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ------------------------------------------------------------ jugadas legales
function piezasTrasJugada(partida, pieza, destino) {
  const sinLaCapturada = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
}

/** Las jugadas legales de `pieza`: sus candidatas, sin ninguna que deje al propio general inseguro. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza).filter(
    (destino) => !enJaqueConPiezas(piezasTrasJugada(partida, pieza, destino), pieza.bando, partida.variante),
  );
}

/** Si `destino` es una de las jugadas legales de `pieza`. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((d) => mismaCasilla(d, destino));
}

// -------------------------------------------------------------------- el final
/** El que se queda sin ninguna jugada legal pierde, esté o no en jaque: el ahogado no es tablas. */
function condicionDeVictoria(partida) {
  const bando = partida.turno;
  const tieneJugadas = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (tieneJugadas) return { acabada: false, ganador: null };
  return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
}

export const VARIANTE_XIANGQI = Object.freeze({
  id: 'XIANGQI',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['ROJO', 'NEGRO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

export const CORONACIONES = Object.freeze([]);

/** Arma Xiangqi en su posición inicial. */
export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_XIANGQI), coronando: null };
}

/**
 * Mueve `pieza` a `destino`. Si es un soldado que llega al otro lado del río, pasa solo a soldado cruzado,
 * sin ofrecer ninguna elección: no es una promoción real, es sólo cómo se modela puertas adentro que su valor
 * y su movimiento cambien con la posición.
 */
export function jugar(partida, pieza, destino) {
  let piezas = piezasTrasJugada(partida, pieza, destino);
  if (pieza.tipo === 'SOLDADO' && haCruzadoElRio(destino.fila, pieza.bando)) {
    piezas = piezasReemplazando(piezas, pieza.id, { tipo: 'SOLDADO_CRUZADO' });
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export { piezaEn } from '../partida.js';
