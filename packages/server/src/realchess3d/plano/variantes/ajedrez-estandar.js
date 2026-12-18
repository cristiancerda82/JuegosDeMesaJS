/**
 * El ajedrez estándar completo, compartido entre las variantes de familia A
 * que lo heredan sin cambios: mismas piezas, mismo peón, mismo jaque, mismo
 * jaque mate, mismo enroque, misma captura al paso. Lo usan tanto
 * `ajedrez-clasico.js` como `revuelta-de-campesinos.js` —dos variantes que
 * sólo difieren en su posición inicial—; `ajedrez-nuclear.js` es la
 * excepción, porque su explosión cambia qué pasa al capturar, qué casillas
 * amenaza cada pieza y cómo se decide la victoria, así que sigue teniendo su
 * propia versión de todo eso (ver el `design.md` de `ajedrez-nuclear`).
 *
 * Cada función de acá recibe la `partida` —o la variante— como dato, nunca la
 * tiene fija adentro: es lo que permite que dos variantes con posiciones
 * iniciales distintas usen exactamente el mismo código de reglas. La única
 * pieza de estado fijo es la posición inicial misma
 * (`POSICION_INICIAL_ESTANDAR`), que cada variante puede usar tal cual o
 * reemplazar por la suya.
 *
 * Como el resto de `plano/`, todo esto son funciones puras: no tocan ningún
 * estado propio.
 */

import { dentroDelTablero, mismaCasilla } from '../tablero.js';
import { RECTAS, DIAGONALES, RECTAS_Y_DIAGONALES, casillasDeRayo } from '../rayos.js';
import { SALTOS_DE_CABALLO, PASOS_DE_REY, casillasDeSalto } from '../saltos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezaEn, piezasReemplazando, piezasSinLaDe, siguienteBando,
} from '../partida.js';

/** Hacia dónde avanza el peón de cada bando, y su fila de salida y de coronación. */
export const AVANCE = Object.freeze({ BLANCO: 1, NEGRO: -1 });
export const FILA_INICIAL_PEON = Object.freeze({ BLANCO: 1, NEGRO: 6 });
export const ULTIMA_FILA = Object.freeze({ BLANCO: 7, NEGRO: 0 });
const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: 7 });

/** En qué puede coronar un peón, en el orden en que se ofrece. */
export const CORONACIONES = Object.freeze(['DAMA', 'TORRE', 'ALFIL', 'CABALLO']);

// --------------------------------------------------------- movimiento del peón
/**
 * El peón: un paso al frente si está libre —dos desde su fila inicial, si
 * ambas casillas lo están—, y captura sólo en diagonal, ahí también al paso.
 */
export function movimientoDePeon({
  tablero, piezaEn: hayPiezaEn, origen, bando, partida, pieza,
}) {
  const paso = AVANCE[bando];
  const resultado = [];
  const unPaso = { columna: origen.columna, fila: origen.fila + paso };
  if (dentroDelTablero(tablero, unPaso.columna, unPaso.fila) && hayPiezaEn(unPaso.columna, unPaso.fila) === null) {
    resultado.push(unPaso);
    if (!pieza.seMovio) {
      const dosPasos = { columna: origen.columna, fila: origen.fila + 2 * paso };
      if (dentroDelTablero(tablero, dosPasos.columna, dosPasos.fila) && hayPiezaEn(dosPasos.columna, dosPasos.fila) === null) {
        resultado.push(dosPasos);
      }
    }
  }
  for (const dc of [-1, 1]) {
    const diagonal = { columna: origen.columna + dc, fila: origen.fila + paso };
    if (!dentroDelTablero(tablero, diagonal.columna, diagonal.fila)) continue;
    const ocupante = hayPiezaEn(diagonal.columna, diagonal.fila);
    if (ocupante !== null && ocupante.bando !== bando) resultado.push(diagonal);
    else if (partida.alPaso !== null && mismaCasilla(partida.alPaso, diagonal)) resultado.push(diagonal);
  }
  return resultado;
}

/** Las casillas diagonales que un peón amenaza, haya o no algo en ellas: lo que hace falta para el jaque. */
export function casillasAmenazadasPorPeon(tablero, pieza) {
  const paso = AVANCE[pieza.bando];
  const resultado = [];
  for (const dc of [-1, 1]) {
    const columna = pieza.columna + dc;
    const fila = pieza.fila + paso;
    if (dentroDelTablero(tablero, columna, fila)) resultado.push({ columna, fila });
  }
  return resultado;
}

// ---------------------------------------------------------------- las piezas
export const PIEZAS = Object.freeze({
  TORRE: (c) => casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS, c.bando),
  ALFIL: (c) => casillasDeRayo(c.tablero, c.piezaEn, c.origen, DIAGONALES, c.bando),
  DAMA: (c) => casillasDeRayo(c.tablero, c.piezaEn, c.origen, RECTAS_Y_DIAGONALES, c.bando),
  CABALLO: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, SALTOS_DE_CABALLO, c.bando),
  // El generador del rey no incluye el enroque: cada variante lo añade por
  // encima, porque necesita mirar casillas atacadas y no es un simple salto.
  REY: (c) => casillasDeSalto(c.tablero, c.piezaEn, c.origen, PASOS_DE_REY, c.bando),
  PEON: movimientoDePeon,
});

const ORDEN_PRIMERA_FILA = Object.freeze(['TORRE', 'CABALLO', 'ALFIL', 'DAMA', 'REY', 'ALFIL', 'CABALLO', 'TORRE']);

function filaBaseDe(bando) {
  return ORDEN_PRIMERA_FILA.map((tipo, columna) => ({ tipo, bando, columna, fila: FILA_BASE[bando], seMovio: false }));
}
function filaDePeonesDe(bando) {
  return Array.from({ length: 8 }, (_, columna) => (
    { tipo: 'PEON', bando, columna, fila: FILA_INICIAL_PEON[bando], seMovio: false }
  ));
}

/** La posición inicial del ajedrez estándar: 32 piezas, la misma para cualquier variante que la herede sin cambios. */
export const POSICION_INICIAL_ESTANDAR = Object.freeze([
  ...filaBaseDe('BLANCO'), ...filaDePeonesDe('BLANCO'),
  ...filaDePeonesDe('NEGRO'), ...filaBaseDe('NEGRO'),
]);

// ------------------------------------------------------------- coronación
/**
 * Corona el peón que estaba esperando en el tipo elegido, y recién ahí pasa
 * el turno. Coronar nunca es una captura —no dispara ninguna explosión en las
 * variantes que la tienen—, así que este paso es idéntico en todas.
 */
export function coronarPieza(partida, tipo) {
  const piezas = piezasReemplazando(partida.piezas, partida.coronando.id, { tipo });
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = { ...partida, piezas, coronando: null, turno };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  return anotarTablas({ ...provisional, acabada, ganador }, true);
}

// ------------------------------------------------------- tablas reglamentarias
/**
 * Las tablas del reglamento que no dependen de quedarse sin jugadas: triple repetición, cincuenta
 * jugadas de cada bando sin captura ni movimiento de peón, y —en las variantes que se ganan dando
 * jaque mate con las piezas de siempre— material insuficiente para darlo.
 *
 * La partida lleva para eso dos datos más: `jugadasSinCambio`, las medias jugadas desde la última
 * captura o el último movimiento de peón, y `repeticiones`, la huella de cada posición desde ese
 * mismo momento —antes de una jugada irreversible ninguna posición puede volver, así que la lista
 * se vacía ahí y nunca crece demasiado—. `motivoTablas` dice cuál de las tres terminó la partida.
 */
export const MOTIVO_DE_TABLAS = Object.freeze({
  REPETICION: 'triple repetición',
  CINCUENTA: 'cincuenta jugadas sin capturas ni peones',
  MATERIAL: 'no queda material para dar jaque mate',
});

/** La huella de una posición para la triple repetición: piezas, turno, derechos de enroque y al paso. */
export function huellaDePosicion(partida) {
  const piezas = partida.piezas
    .map((p) => `${p.tipo}:${p.bando}:${p.columna},${p.fila}${(p.tipo === 'REY' || p.tipo === 'TORRE') && !p.seMovio ? '*' : ''}`)
    .sort()
    .join(' ');
  const alPaso = partida.alPaso ? `${partida.alPaso.columna},${partida.alPaso.fila}` : '-';
  return `${partida.turno} ${alPaso} ${piezas}`;
}

/**
 * Si con estas piezas ya nadie puede dar jaque mate: sólo reyes, más a lo sumo un caballo, o sólo
 * alfiles y todos en casillas del mismo color. Cualquier otra pieza —peones, torres, damas o una
 * pieza inventada— cuenta como suficiente.
 */
export function materialInsuficiente(piezas) {
  const resto = piezas.filter((p) => p.tipo !== 'REY');
  if (resto.length === 0) return true;
  if (resto.length === 1 && resto[0].tipo === 'CABALLO') return true;
  if (resto.every((p) => p.tipo === 'ALFIL')) {
    const colores = new Set(resto.map((p) => (p.columna + p.fila) % 2));
    return colores.size === 1;
  }
  return false;
}

/** Anota la jugada recién hecha para las tablas reglamentarias, y termina la partida si corresponde. */
export function anotarTablas(partida, irreversible) {
  const huella = huellaDePosicion(partida);
  const jugadasSinCambio = irreversible ? 0 : (partida.jugadasSinCambio ?? 0) + 1;
  const repeticiones = irreversible ? [huella] : [...(partida.repeticiones ?? []), huella];
  const anotada = { ...partida, jugadasSinCambio, repeticiones };
  if (partida.acabada) return anotada;
  let motivoTablas = null;
  if (repeticiones.filter((otra) => otra === huella).length >= 3) motivoTablas = 'REPETICION';
  else if (jugadasSinCambio >= 100) motivoTablas = 'CINCUENTA';
  else if (conTablasPorMaterial(partida.variante) && materialInsuficiente(partida.piezas)) motivoTablas = 'MATERIAL';
  if (motivoTablas === null) return anotada;
  return {
    ...anotada, acabada: true, ganador: null, motivoTablas,
  };
}

/**
 * El material insuficiente sólo vale donde se gana dando jaque mate: las variantes que usan la
 * `condicionDeVictoria` de este módulo, y las que la copian para apagar el enroque y lo declaran con
 * `tablasPorMaterial: true`. En Masacre, Pierde-Gana o Carrera de Reyes un rey solo todavía gana.
 */
function conTablasPorMaterial(variante) {
  return variante.tablasPorMaterial ?? variante.condicionDeVictoria === condicionDeVictoria;
}

// -------------------------------------------------------------- amenazas
/** Lo que amenaza una pieza: igual que sus jugadas, salvo el peón —que amenaza en diagonal aunque esté vacía. */
export function casillasAmenazadasPor(partida, pieza) {
  if (pieza.tipo === 'PEON') {
    return casillasAmenazadasPorPeon(
      { ancho: partida.variante.ancho, alto: partida.variante.alto, esAgujero: partida.variante.esAgujero },
      pieza,
    );
  }
  return jugadasDe(partida, pieza);
}

export function estaAtacada(partida, columna, fila, porBando) {
  return partida.piezas.some((pieza) => pieza.bando === porBando
    && casillasAmenazadasPor(partida, pieza).some((c) => c.columna === columna && c.fila === fila));
}

// -------------------------------------------------------------------- jaque
export function reyDe(piezas, bando) {
  return piezas.find((pieza) => pieza.tipo === 'REY' && pieza.bando === bando) ?? null;
}

export function enJaqueConPiezas(piezas, bando, variante) {
  const rey = reyDe(piezas, bando);
  if (rey === null) return false;
  const rival = siguienteBando(variante, bando);
  const partidaMinima = { variante, piezas, alPaso: null };
  return piezas.some((pieza) => pieza.bando === rival
    && casillasAmenazadasPor(partidaMinima, pieza).some((c) => c.columna === rey.columna && c.fila === rey.fila));
}

/** Si el rey de `bando` está en jaque en esta partida. */
export function enJaque(partida, bando) {
  return enJaqueConPiezas(partida.piezas, bando, partida.variante);
}

// ----------------------------------------- la mecánica de una jugada (sin turno)
function piezaEnDeLista(piezas, columna, fila) {
  return piezas.find((pieza) => pieza.columna === columna && pieza.fila === fila) ?? null;
}

function esEnroque(partida, pieza, destino) {
  const distancia = partida.variante.distanciaDeEnroque ?? 2;
  return pieza.tipo === 'REY' && Math.abs(destino.columna - pieza.columna) === distancia;
}

function esCapturaAlPaso(partida, pieza, destino) {
  return pieza.tipo === 'PEON' && destino.columna !== pieza.columna && piezaEn(partida, destino.columna, destino.fila) === null;
}

/** Las piezas después de mover `pieza` a `destino`: captura, enroque (mueve la torre) y captura al paso incluidos. */
export function piezasTrasJugada(partida, pieza, destino) {
  let piezas = piezasSinLaDe(partida.piezas, destino.columna, destino.fila);
  if (esCapturaAlPaso(partida, pieza, destino)) piezas = piezasSinLaDe(piezas, destino.columna, pieza.fila);
  piezas = piezasReemplazando(piezas, pieza.id, { columna: destino.columna, fila: destino.fila, seMovio: true });
  if (esEnroque(partida, pieza, destino)) {
    const alLadoDelRey = destino.columna > pieza.columna;
    const columnaTorreOrigen = alLadoDelRey ? partida.variante.ancho - 1 : 0;
    const columnaTorreDestino = alLadoDelRey ? destino.columna - 1 : destino.columna + 1;
    const torre = piezaEnDeLista(piezas, columnaTorreOrigen, pieza.fila);
    if (torre !== null) piezas = piezasReemplazando(piezas, torre.id, { columna: columnaTorreDestino, fila: pieza.fila, seMovio: true });
  }
  return piezas;
}

// ----------------------------------------------------------------- enroque
/**
 * El rey enroca a `distanciaDeEnroque` casillas de su origen —2 si la variante no dice nada, el enroque de
 * siempre—; Ajedrez de Capablanca es la primera en fijar otro valor (3), porque en su tablero más ancho el rey
 * enroca tres casillas en vez de dos. La torre siempre termina junto al rey, del lado del centro.
 */
export function destinosDeEnroque(partida, rey) {
  if (rey.seMovio || enJaque(partida, rey.bando)) return [];
  const { ancho } = partida.variante;
  const distancia = partida.variante.distanciaDeEnroque ?? 2;
  const rival = siguienteBando(partida.variante, rey.bando);
  const resultado = [];
  for (const alLadoDelRey of [true, false]) {
    const columnaTorre = alLadoDelRey ? ancho - 1 : 0;
    const torre = piezaEn(partida, columnaTorre, rey.fila);
    if (torre === null || torre.tipo !== 'TORRE' || torre.bando !== rey.bando || torre.seMovio) continue;
    const paso = alLadoDelRey ? 1 : -1;
    const columnasEntre = [];
    for (let c = rey.columna + paso; c !== columnaTorre; c += paso) columnasEntre.push(c);
    if (!columnasEntre.every((c) => piezaEn(partida, c, rey.fila) === null)) continue;
    const columnasQuePasa = Array.from({ length: distancia }, (_, i) => rey.columna + (i + 1) * paso);
    if (columnasQuePasa.every((c) => !estaAtacada(partida, c, rey.fila, rival))) {
      resultado.push({ columna: rey.columna + distancia * paso, fila: rey.fila });
    }
  }
  return resultado;
}

// -------------------------------------------------------------- jugadas legales
/** Las jugadas legales de `pieza`: sus candidatas, sin ninguna que deje al propio rey en jaque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const candidatas = [...jugadasDe(partida, pieza)];
  if (pieza.tipo === 'REY') candidatas.push(...destinosDeEnroque(partida, pieza));
  return candidatas.filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugada(partida, pieza, destino);
    return !enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante);
  });
}

/** Si `destino` es una de las jugadas legales de `pieza`. */
export function sePuede(partida, pieza, destino) {
  return jugadasLegalesDe(partida, pieza).some((c) => mismaCasilla(c, destino));
}

function tieneJugadas(partida, bando) {
  return partida.piezas.some((pieza) => pieza.bando === bando && jugadasLegalesDe(partida, pieza).length > 0);
}

/** Jaque mate si no hay jugadas y el rey está en jaque; ahogado —tablas— si no hay jugadas y no lo está. */
export function condicionDeVictoria(partida) {
  const bando = partida.turno;
  if (tieneJugadas(partida, bando)) return { acabada: false, ganador: null };
  if (enJaque(partida, bando)) return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  return { acabada: true, ganador: null };
}

/** Arma la partida en la posición inicial de `variante`, con el estado propio del ajedrez estándar (al paso, coronando). */
export function crearPartidaEstandar(variante) {
  const base = { ...crearPartidaGenerica(variante), alPaso: null, coronando: null };
  return { ...base, jugadasSinCambio: 0, repeticiones: [huellaDePosicion(base)] };
}

/**
 * Mueve `pieza` a `destino`. No valida que sea legal — eso lo decide
 * `jugadasLegalesDe` o `sePuede`, antes de llamar aquí, igual que en el motor
 * genérico.
 *
 * Si la jugada corona un peón, la partida queda con `coronando` puesto y **sin
 * pasar el turno**: hace falta llamar a `coronarPieza` con la pieza elegida
 * para que la jugada termine de verdad.
 */
function ultimaFilaDe(bando, alto) {
  return AVANCE[bando] === 1 ? alto - 1 : 0;
}

export function jugar(partida, pieza, destino) {
  const alPasoTrasEsteMovimiento = pieza.tipo === 'PEON' && Math.abs(destino.fila - pieza.fila) === 2
    ? { columna: pieza.columna, fila: (pieza.fila + destino.fila) / 2 }
    : null;
  const piezas = piezasTrasJugada(partida, pieza, destino);
  if (pieza.tipo === 'PEON' && destino.fila === ultimaFilaDe(pieza.bando, partida.variante.alto)) {
    return { ...partida, piezas, alPaso: null, coronando: piezaEnDeLista(piezas, destino.columna, destino.fila) };
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const provisional = { ...partida, piezas, alPaso: alPasoTrasEsteMovimiento, coronando: null, turno };
  const { acabada, ganador } = partida.variante.condicionDeVictoria(provisional);
  const irreversible = pieza.tipo === 'PEON' || piezas.length < partida.piezas.length;
  return anotarTablas({ ...provisional, acabada, ganador }, irreversible);
}

export { piezaEn };
