/**
 * Janggi (ajedrez coreano): comparte con Xiangqi el tablero (9×10) y las
 * siete familias de pieza, pero casi ningún movimiento, valor ni regla de
 * final coincide entre las dos. Reutiliza de Xiangqi sólo el tipo `GENERAL`
 * —mismo rol, misma cota alta sin captura— y la lógica de movimiento del
 * caballo —idéntica a la del corcel, reescrita acá porque `xiangqi.js` no
 * exporta sus generadores, mismo motivo ya documentado en Mini Xiangqi—. El
 * resto —guardia, elefante, carro, cañón, soldado— son tipos internos
 * nuevos, cada uno con su propio valor de CPU (la tabla de puntos propia de
 * Janggi) pero con la silueta ya cargada de la pieza de Xiangqi que más se
 * le parece, vía `CLAVE_DE_PERFIL` en `scene-plano/piezas.js`.
 *
 * Sin río: ninguna pieza tiene una restricción de «no cruzar» ni de
 * «antes/después» ligada a ninguna fila. El palacio de cada bando —el mismo
 * cuadrado de 3×3 que en Xiangqi— tiene además cuatro líneas diagonales
 * marcadas —dos por palacio, cada una un segmento de tres puntos, esquina-
 * centro-esquina—, la base del movimiento del general, la guardia, el carro,
 * el cañón y, en un caso raro, el soldado. Se modelan como datos explícitos,
 * `LINEAS_DE_PALACIO`, en vez de calcularse por geometría de cuadrícula: un
 * general en una casilla del borde del palacio que no es una esquina NO
 * tiene ningún movimiento diagonal, aunque la cuadrícula sugiera que sí —el
 * tablero real simplemente no tiene una línea dibujada ahí—.
 *
 * El general arranca en el centro de su palacio, no en la fila trasera —a
 * diferencia de Xiangqi—, y se mueve en cualquiera de las cuatro rectas
 * dentro del palacio, más en diagonal cuando el origen o el destino es el
 * centro exacto de una de esas líneas. La guardia se mueve igual, con su
 * propio tipo, `GUARDIA` (silueta alias al asesor de Xiangqi).
 *
 * El elefante (`ELEFANTE_COREANO`) salta un paso recto más dos en la misma
 * diagonal —una distancia total de (±2,±3) o (±3,±2)—, bloqueado si
 * cualquiera de sus DOS casillas intermedias está ocupada, sin ninguna
 * restricción de lado del tablero: una geometría y un bloqueo distintos del
 * elefante de Xiangqi, no una variación de escala.
 *
 * El carro (`CARRO_COREANO`) se mueve como una torre, más un deslizamiento
 * por la línea diagonal de un palacio cuando está parado en uno de sus tres
 * puntos. El cañón (`CANON_COREANO`) necesita saltar exactamente una pieza
 * —que no sea otro cañón— para CUALQUIER jugada, no sólo para capturar —a
 * diferencia de Xiangqi—, nunca puede capturar a otro cañón, y puede saltar
 * en diagonal desde una esquina de palacio si el centro está ocupado por
 * algo que no sea un cañón. El soldado (`SOLDADO_COREANO`) se mueve al
 * frente o a los costados desde su primera jugada —sin río que cruzar—, y
 * gana un movimiento diagonal hacia adelante cuando está parado en una línea
 * del palacio RIVAL.
 *
 * Final de la partida, con dos simplificaciones documentadas en el design de
 * este change —el juego real deja pasar el turno sin jugadas legales, y dejar
 * los reyes enfrentados es una elección del rival, no tablas automáticas—:
 * el jaque mate gana; quedarse sin ninguna jugada legal pierde, jaque o no;
 * los dos generales enfrentados en la misma columna sin nada en el medio
 * terminan la partida en tablas de inmediato.
 */

import { dentroDelTablero, mismaCasilla } from '../tablero.js';
import { casillasDeRayo, RECTAS } from '../rayos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

const ANCHO = 9;
const ALTO = 10;
const COLUMNAS_PALACIO = Object.freeze([3, 4, 5]);
const FILAS_PALACIO = Object.freeze({ AZUL: Object.freeze([0, 1, 2]), ROJO: Object.freeze([7, 8, 9]) });
const AVANCE = Object.freeze({ AZUL: 1, ROJO: -1 });

function estaEnElPalacioDe(columna, fila, bando) {
  return COLUMNAS_PALACIO.includes(columna) && FILAS_PALACIO[bando].includes(fila);
}

// Las cuatro líneas diagonales de los dos palacios: cada una, tres puntos —esquina, centro, esquina opuesta—.
const LINEAS_DE_PALACIO = Object.freeze({
  AZUL: Object.freeze([
    Object.freeze([[3, 0], [4, 1], [5, 2]]),
    Object.freeze([[5, 0], [4, 1], [3, 2]]),
  ]),
  ROJO: Object.freeze([
    Object.freeze([[3, 7], [4, 8], [5, 9]]),
    Object.freeze([[5, 7], [4, 8], [3, 9]]),
  ]),
});

/**
 * Todas las líneas de palacio que pasan por (columna, fila), cada una con su índice ahí (0, 1 o 2) y de qué
 * bando es ese palacio. El centro de un palacio es el cruce de sus dos líneas, así que ahí siempre hay dos
 * resultados; una esquina o un punto fuera de toda línea da uno o ninguno.
 */
function lineasDePalacioEn(columna, fila) {
  const resultado = [];
  for (const bandoDePalacio of ['AZUL', 'ROJO']) {
    for (const linea of LINEAS_DE_PALACIO[bandoDePalacio]) {
      const indice = linea.findIndex(([c, f]) => c === columna && f === fila);
      if (indice !== -1) resultado.push({ linea, indice, bandoDePalacio });
    }
  }
  return resultado;
}

// ------------------------------------------------------------------- piezas
/**
 * El general y la guardia: un paso en cualquiera de las cuatro rectas, más un paso en diagonal sólo cuando
 * el origen o el destino es el centro de una línea de palacio —nunca entre dos casillas del borde—.
 */
function generalOGuardia(c) {
  const ortogonales = RECTAS
    .map(([dc, df]) => ({ columna: c.origen.columna + dc, fila: c.origen.fila + df }))
    .filter((d) => estaEnElPalacioDe(d.columna, d.fila, c.bando));
  const diagonales = [];
  for (const { linea, indice, bandoDePalacio } of lineasDePalacioEn(c.origen.columna, c.origen.fila)) {
    if (bandoDePalacio !== c.bando) continue;
    diagonales.push(...(indice === 1 ? [linea[0], linea[2]] : [linea[1]]));
  }
  const candidatas = [...ortogonales, ...diagonales.map(([columna, fila]) => ({ columna, fila }))];
  return candidatas.filter((d) => c.piezaEn(d.columna, d.fila)?.bando !== c.bando);
}

// Cada salto del elefante: un paso ortogonal, más dos pasos en la misma diagonal.
const SALTOS_DE_ELEFANTE_COREANO = Object.freeze([
  Object.freeze({ orto: [0, -1], diag: [-1, -1] }), Object.freeze({ orto: [0, -1], diag: [1, -1] }),
  Object.freeze({ orto: [0, 1], diag: [-1, 1] }), Object.freeze({ orto: [0, 1], diag: [1, 1] }),
  Object.freeze({ orto: [-1, 0], diag: [-1, -1] }), Object.freeze({ orto: [-1, 0], diag: [-1, 1] }),
  Object.freeze({ orto: [1, 0], diag: [1, -1] }), Object.freeze({ orto: [1, 0], diag: [1, 1] }),
]);
function elefanteCoreano(c) {
  const resultado = [];
  for (const { orto: [odc, odf], diag: [ddc, ddf] } of SALTOS_DE_ELEFANTE_COREANO) {
    const punto1 = { columna: c.origen.columna + odc, fila: c.origen.fila + odf };
    if (!dentroDelTablero(c.tablero, punto1.columna, punto1.fila) || c.piezaEn(punto1.columna, punto1.fila) !== null) continue;
    const punto2 = { columna: punto1.columna + ddc, fila: punto1.fila + ddf };
    if (!dentroDelTablero(c.tablero, punto2.columna, punto2.fila) || c.piezaEn(punto2.columna, punto2.fila) !== null) continue;
    const destino = { columna: punto2.columna + ddc, fila: punto2.fila + ddf };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

// Cada salto del caballo, con la casilla ortogonal («la pata») que lo puede trabar: idéntico al corcel de Xiangqi.
const SALTOS_DE_CABALLO_COREANO = Object.freeze([
  Object.freeze({ salto: [1, 2], pata: [0, 1] }), Object.freeze({ salto: [2, 1], pata: [1, 0] }),
  Object.freeze({ salto: [2, -1], pata: [1, 0] }), Object.freeze({ salto: [1, -2], pata: [0, -1] }),
  Object.freeze({ salto: [-1, -2], pata: [0, -1] }), Object.freeze({ salto: [-2, -1], pata: [-1, 0] }),
  Object.freeze({ salto: [-2, 1], pata: [-1, 0] }), Object.freeze({ salto: [-1, 2], pata: [0, 1] }),
]);
function corcelCoreano(c) {
  const resultado = [];
  for (const { salto: [dc, df], pata: [pc, pf] } of SALTOS_DE_CABALLO_COREANO) {
    if (c.piezaEn(c.origen.columna + pc, c.origen.fila + pf) !== null) continue;
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  return resultado;
}

/** Lo que hay más allá de `indiceOrigen`, deslizando dentro de una línea de palacio de sólo tres puntos. */
function deslizarEnLineaDePalacio(linea, indiceOrigen, piezaEn, bando) {
  const resultado = [];
  for (const paso of [1, -1]) {
    let i = indiceOrigen + paso;
    while (i >= 0 && i <= 2) {
      const [columna, fila] = linea[i];
      const ocupante = piezaEn(columna, fila);
      if (ocupante === null) {
        resultado.push({ columna, fila });
      } else {
        if (ocupante.bando !== bando) resultado.push({ columna, fila });
        break;
      }
      i += paso;
    }
  }
  return resultado;
}

function carroCoreano(c) {
  const resultado = [...casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando)];
  for (const { linea, indice } of lineasDePalacioEn(c.origen.columna, c.origen.fila)) {
    resultado.push(...deslizarEnLineaDePalacio(linea, indice, c.piezaEn, c.bando));
  }
  return resultado;
}

/**
 * Ninguna jugada sin saltar exactamente una pieza —que no sea otro cañón—; nunca captura a otro cañón. Más el
 * salto diagonal de palacio, sólo desde una esquina, con el centro ocupado por algo que no sea un cañón.
 */
function canonCoreano(c) {
  const resultado = [];
  for (const [dc, df] of RECTAS) {
    let columna = c.origen.columna + dc;
    let fila = c.origen.fila + df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      columna += dc;
      fila += df;
    }
    if (!dentroDelTablero(c.tablero, columna, fila)) continue; // sin ninguna pantalla en esta recta
    const pantalla = c.piezaEn(columna, fila);
    if (pantalla.tipo === 'CANON_COREANO') continue; // no se puede saltar sobre otro cañón
    columna += dc;
    fila += df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      resultado.push({ columna, fila });
      columna += dc;
      fila += df;
    }
    if (dentroDelTablero(c.tablero, columna, fila)) {
      const ocupante = c.piezaEn(columna, fila);
      if (ocupante !== null && ocupante.bando !== c.bando && ocupante.tipo !== 'CANON_COREANO') resultado.push({ columna, fila });
    }
  }
  // Una esquina de palacio pertenece a una sola línea —el centro es el único punto compartido por las dos—.
  const esquina = lineasDePalacioEn(c.origen.columna, c.origen.fila).find(({ indice }) => indice !== 1);
  if (esquina !== undefined) {
    const [ccolumna, cfila] = esquina.linea[1];
    const pantalla = c.piezaEn(ccolumna, cfila);
    if (pantalla !== null && pantalla.tipo !== 'CANON_COREANO') {
      const [ocolumna, ofila] = esquina.indice === 0 ? esquina.linea[2] : esquina.linea[0];
      const ocupante = c.piezaEn(ocolumna, ofila);
      if ((ocupante === null || ocupante.bando !== c.bando) && ocupante?.tipo !== 'CANON_COREANO') {
        resultado.push({ columna: ocolumna, fila: ofila });
      }
    }
  }
  return resultado;
}

/** Al frente o a los costados desde el arranque; más un paso en diagonal hacia adelante dentro del palacio rival. */
function soldadoCoreano(c) {
  const resultado = [];
  for (const [dc, df] of [[0, AVANCE[c.bando]], [1, 0], [-1, 0]]) {
    const destino = { columna: c.origen.columna + dc, fila: c.origen.fila + df };
    if (!dentroDelTablero(c.tablero, destino.columna, destino.fila)) continue;
    const ocupante = c.piezaEn(destino.columna, destino.fila);
    if (ocupante === null || ocupante.bando !== c.bando) resultado.push(destino);
  }
  const rival = c.bando === 'AZUL' ? 'ROJO' : 'AZUL';
  for (const { linea, indice, bandoDePalacio } of lineasDePalacioEn(c.origen.columna, c.origen.fila)) {
    if (bandoDePalacio !== rival) continue;
    const candidatas = indice === 1 ? [linea[0], linea[2]] : [linea[1]];
    for (const [columna, fila] of candidatas) {
      if (Math.sign(fila - c.origen.fila) !== AVANCE[c.bando]) continue; // sólo hacia adelante
      const ocupante = c.piezaEn(columna, fila);
      if (ocupante === null || ocupante.bando !== c.bando) resultado.push({ columna, fila });
    }
  }
  return resultado;
}

const PIEZAS = Object.freeze({
  GENERAL: generalOGuardia,
  GUARDIA: generalOGuardia,
  ELEFANTE_COREANO: elefanteCoreano,
  CORCEL_COREANO: corcelCoreano,
  CARRO_COREANO: carroCoreano,
  CANON_COREANO: canonCoreano,
  SOLDADO_COREANO: soldadoCoreano,
});

// --------------------------------------------------------------- posición inicial (Outer Elephant Setup)
// De columna 0 a 8: carro, elefante, caballo, guardia, (el general no va en la fila trasera), guardia, caballo, elefante, carro.
const FILA_TRASERA = Object.freeze([
  'CARRO_COREANO', 'ELEFANTE_COREANO', 'CORCEL_COREANO', 'GUARDIA', null, 'GUARDIA', 'CORCEL_COREANO', 'ELEFANTE_COREANO', 'CARRO_COREANO',
]);

function filaTraseraDe(bando, fila) {
  return FILA_TRASERA
    .map((tipo, columna) => (tipo === null ? null : {
      tipo, bando, columna, fila, seMovio: false,
    }))
    .filter((pieza) => pieza !== null);
}
function generalDe(bando, fila) {
  return {
    tipo: 'GENERAL', bando, columna: 4, fila, seMovio: false,
  };
}
function canonesDe(bando, fila) {
  return [1, 7].map((columna) => ({
    tipo: 'CANON_COREANO', bando, columna, fila, seMovio: false,
  }));
}
function soldadosDe(bando, fila) {
  return [0, 2, 4, 6, 8].map((columna) => ({
    tipo: 'SOLDADO_COREANO', bando, columna, fila, seMovio: false,
  }));
}

const POSICION_INICIAL = Object.freeze([
  ...filaTraseraDe('AZUL', 0), generalDe('AZUL', 1), ...canonesDe('AZUL', 2), ...soldadosDe('AZUL', 3),
  ...soldadosDe('ROJO', 6), ...canonesDe('ROJO', 7), generalDe('ROJO', 8), ...filaTraseraDe('ROJO', 9),
]);

// --------------------------------------------------------------------- jaque
/** Si los dos generales están en la misma columna, sin ninguna pieza entre los dos. */
function generalesEnfrentados(piezas) {
  const ga = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === 'AZUL');
  const gr = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === 'ROJO');
  if (ga === undefined || gr === undefined || ga.columna !== gr.columna) return false;
  const desde = Math.min(ga.fila, gr.fila);
  const hasta = Math.max(ga.fila, gr.fila);
  return !piezas.some((p) => p.columna === ga.columna && p.fila > desde && p.fila < hasta);
}

function enJaqueConPiezas(piezas, bando, variante) {
  const propio = piezas.find((p) => p.tipo === 'GENERAL' && p.bando === bando);
  if (propio === undefined) return false;
  const rival = siguienteBando(variante, bando);
  const partidaMinima = { variante, piezas };
  return piezas.some((pieza) => pieza.bando === rival
    && jugadasDe(partidaMinima, pieza).some((d) => d.columna === propio.columna && d.fila === propio.fila));
}

/** Si el general de `bando` está amenazado en esta partida. Los generales enfrentados NO cuentan como jaque en Janggi: terminan la partida en tablas aparte, en `condicionDeVictoria`. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ------------------------------------------------------------ jugadas legales
function piezasTrasJugada(partida, pieza, destino) {
  const sinLaCapturada = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  return piezasReemplazando(sinLaCapturada, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
}

/** Las jugadas legales de `pieza`: sus candidatas, sin ninguna que deje al propio general amenazado. */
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
/**
 * Tablas de inmediato si los dos generales quedan enfrentados sin nada en el medio —una simplificación de la
 * regla real del bikjang, que deja elegir al rival—; si no, el que se queda sin ninguna jugada legal pierde,
 * jaque o no —una simplificación de la regla real, que deja pasar el turno en vez de perder—.
 */
function condicionDeVictoria(partida) {
  if (generalesEnfrentados(partida.piezas)) return { acabada: true, ganador: null };
  const bando = partida.turno;
  const tieneJugadas = partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
  if (tieneJugadas) return { acabada: false, ganador: null };
  return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
}

export const VARIANTE_JANGGI = Object.freeze({
  id: 'JANGGI',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['AZUL', 'ROJO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
});

export const CORONACIONES = Object.freeze([]);

/** Arma Janggi en su posición inicial. */
export function crearPartida() {
  return { ...crearPartidaGenerica(VARIANTE_JANGGI), coronando: null };
}

/** Mueve `pieza` a `destino`, pasa el turno y evalúa `condicionDeVictoria`: Janggi no corona nunca. */
export function jugar(partida, pieza, destino) {
  const piezas = piezasTrasJugada(partida, pieza, destino);
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = {
    ...partida, piezas, coronando: null, turno,
  };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

export { piezaEn } from '../partida.js';
