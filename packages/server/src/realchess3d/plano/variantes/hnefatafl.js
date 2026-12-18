/**
 * Hnefatafl (ajedrez vikingo): las reglas de Copenhagen Hnefatafl, la
 * reconstrucción moderna de torneo —el Hnefatafl medieval original nunca
 * tuvo un reglamento completo registrado—. Tablero liso de 11×11, con un
 * rey y doce defensores en el centro contra veinticuatro atacantes en los
 * bordes: la primera variante de todo el catálogo donde NINGUNA pieza
 * captura por desplazamiento. Una casilla ocupada por un rival nunca es un
 * destino legal, para nadie: toda captura es un efecto secundario de la
 * jugada, por emparedado.
 *
 * Los bandos son `NEGRO` (los atacantes, "Muscovites", las piezas oscuras)
 * y `BLANCO` (los defensores, "Swedes", las piezas claras) —reutilizados
 * tal cual, sin agregar ningún color nuevo—. Los atacantes mueven primero.
 *
 * Toda pieza se mueve en línea recta, cualquier distancia, bloqueándose en
 * la primera pieza del camino. El trono (el centro) y las cuatro esquinas
 * son casillas restringidas: sólo el rey puede pararse ahí; el trono vacío
 * se puede atravesar, las esquinas nunca hace falta atravesarlas de
 * verdad, porque son el borde mismo del tablero.
 *
 * La captura, después de cada jugada, tiene tres fuentes, juntadas en una
 * sola función para que no se desincronicen entre sí: el emparedado común
 * (un soldado rival entre la pieza recién movida y una pieza propia, o una
 * casilla restringida hostil para ese rival), la captura propia del rey
 * (rodeado en sus cuatro casillas, o en las tres que no son el trono si
 * está pegado a él; nunca en el borde), y el muro de escudos (un tramo
 * entero de piezas del mismo bando contra el borde, capturado en bloque).
 *
 * Gana el defensor si el rey llega a una esquina o arma un fuerte de salida
 * en el borde; gana el atacante si captura al rey, si cerca al rey y a todos
 * los defensores, o si la misma posición se repite por tercera vez; y pierde
 * el bando en turno —cualquiera de los dos— si no le queda ninguna jugada.
 */

import { dentroDelTablero } from '../tablero.js';
import { RECTAS } from '../rayos.js';
import {
  crearPartida as crearPartidaGenerica, jugadasDe, piezasReemplazando, siguienteBando,
} from '../partida.js';

const ANCHO = 11;
const ALTO = 11;
const CENTRO = 5;
const TABLERO = Object.freeze({ ancho: ANCHO, alto: ALTO });

// -------------------------------------------------------- casillas restringidas
function esTrono(columna, fila) {
  return columna === CENTRO && fila === CENTRO;
}
function esEsquina(columna, fila) {
  return (columna === 0 || columna === ANCHO - 1) && (fila === 0 || fila === ALTO - 1);
}
function esRestringida(columna, fila) {
  return esTrono(columna, fila) || esEsquina(columna, fila);
}
function esBorde(columna, fila) {
  return columna === 0 || columna === ANCHO - 1 || fila === 0 || fila === ALTO - 1;
}

// -------------------------------------------------------------------- piezas
/**
 * En línea recta, cualquier distancia, bloqueándose en la primera pieza del camino —nunca la incluye como
 * destino: ninguna pieza captura por desplazamiento—. Una casilla restringida vedada (`puedePararAhi` falso)
 * nunca es un destino; si es el trono y está vacío, el camino la atraviesa igual, sin detenerse.
 */
function pasoRecto(c, puedePararEnRestringidas) {
  const resultado = [];
  for (const [dc, df] of RECTAS) {
    let columna = c.origen.columna + dc;
    let fila = c.origen.fila + df;
    while (dentroDelTablero(c.tablero, columna, fila) && c.piezaEn(columna, fila) === null) {
      const restringida = esRestringida(columna, fila);
      if (!restringida || puedePararEnRestringidas) {
        resultado.push({ columna, fila });
      } else if (!esTrono(columna, fila)) {
        break; // una esquina vedada: ahí termina el tablero en esta dirección, nada que atravesar
      }
      // el trono vacío y vedado no se agrega como destino, pero el camino sigue más allá
      columna += dc;
      fila += df;
    }
  }
  return resultado;
}
function rey(c) {
  return pasoRecto(c, true);
}
function soldado(c) {
  return pasoRecto(c, false);
}

const PIEZAS = Object.freeze({
  REY_HNEFATAFL: rey,
  SOLDADO_HNEFATAFL: soldado,
});

// ------------------------------------------------------------ posición inicial
const DEFENSORES = Object.freeze([
  [3, 5], [4, 5], [6, 5], [7, 5],
  [5, 3], [5, 4], [5, 6], [5, 7],
  [4, 4], [6, 4], [4, 6], [6, 6],
]);
const ATACANTES = Object.freeze([
  ...[3, 4, 5, 6, 7].map((columna) => [columna, 0]), [5, 1],
  ...[3, 4, 5, 6, 7].map((columna) => [columna, ALTO - 1]), [5, ALTO - 2],
  ...[3, 4, 5, 6, 7].map((fila) => [0, fila]), [1, 5],
  ...[3, 4, 5, 6, 7].map((fila) => [ANCHO - 1, fila]), [ANCHO - 2, 5],
]);

const POSICION_INICIAL = Object.freeze([
  Object.freeze({
    tipo: 'REY_HNEFATAFL', bando: 'BLANCO', columna: CENTRO, fila: CENTRO,
  }),
  ...DEFENSORES.map(([columna, fila]) => ({
    tipo: 'SOLDADO_HNEFATAFL', bando: 'BLANCO', columna, fila,
  })),
  ...ATACANTES.map(([columna, fila]) => ({
    tipo: 'SOLDADO_HNEFATAFL', bando: 'NEGRO', columna, fila,
  })),
]);

// -------------------------------------------------------------------- jugadas
/** Sin ningún concepto de jaque: las jugadas legales son el movimiento crudo. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada) return [];
  return jugadasDe(partida, pieza);
}

function piezaEnPos(piezas, columna, fila) {
  return piezas.find((p) => p.columna === columna && p.fila === fila) ?? null;
}

// ----------------------------------------------------------------- captura
/** Si `casilla` es hostil para la captura de una pieza de `bandoVictima`: las esquinas, siempre; el trono,
 * siempre para un atacante, y sólo si está vacío para un defensor. */
function esHostilPara(columna, fila, bandoVictima, piezas) {
  if (esEsquina(columna, fila)) return true;
  if (esTrono(columna, fila)) {
    if (bandoVictima === 'NEGRO') return true;
    return piezaEnPos(piezas, columna, fila) === null;
  }
  return false;
}

/** El emparedado común: un soldado rival junto a la pieza recién movida, con una pieza propia o una casilla
 * hostil al otro lado, en la misma línea. El rey no se captura así. */
function capturasComunes(piezaMovida, piezas) {
  const capturadas = [];
  for (const [dc, df] of RECTAS) {
    const vecino = piezaEnPos(piezas, piezaMovida.columna + dc, piezaMovida.fila + df);
    if (vecino === null || vecino.bando === piezaMovida.bando || vecino.tipo === 'REY_HNEFATAFL') continue;
    const mc = vecino.columna + dc;
    const mf = vecino.fila + df;
    if (!dentroDelTablero(TABLERO, mc, mf)) continue; // el borde del tablero no es hostil
    const masAlla = piezaEnPos(piezas, mc, mf);
    const esPropia = masAlla !== null && masAlla.bando === piezaMovida.bando;
    const esHostil = masAlla === null && esHostilPara(mc, mf, vecino.bando, piezas);
    if (esPropia || esHostil) capturadas.push(vecino);
  }
  return capturadas;
}

/** La captura propia del rey: nunca en el borde; rodeado en las tres casillas que no son el trono si está
 * pegado a él; rodeado en las cuatro si no. */
function reyCapturado(reyPieza, piezas) {
  if (esBorde(reyPieza.columna, reyPieza.fila)) return false;
  const vecinos = RECTAS.map(([dc, df]) => ({ columna: reyPieza.columna + dc, fila: reyPieza.fila + df }));
  const ladosARevisar = vecinos.filter((v) => !esTrono(v.columna, v.fila));
  return ladosARevisar.every((v) => piezaEnPos(piezas, v.columna, v.fila)?.bando === 'NEGRO');
}

// Cada borde: la posición a lo largo del borde, y la casilla "enfrente", un paso hacia el interior.
const BORDES = Object.freeze([
  { recorrido: (i) => ({ columna: i, fila: 0 }), enfrente: (i) => ({ columna: i, fila: 1 }) },
  { recorrido: (i) => ({ columna: i, fila: ALTO - 1 }), enfrente: (i) => ({ columna: i, fila: ALTO - 2 }) },
  { recorrido: (i) => ({ columna: 0, fila: i }), enfrente: (i) => ({ columna: 1, fila: i }) },
  { recorrido: (i) => ({ columna: ANCHO - 1, fila: i }), enfrente: (i) => ({ columna: ANCHO - 2, fila: i }) },
]);

function cierreValido(borde, indice, bandoDelTramo, piezas) {
  const casilla = borde.recorrido(indice);
  if (esEsquina(casilla.columna, casilla.fila)) return true; // una esquina sirve de comodín
  const pieza = piezaEnPos(piezas, casilla.columna, casilla.fila);
  return pieza !== null && pieza.bando !== bandoDelTramo;
}

/** El muro de escudos: un tramo contiguo de dos o más piezas del rival de `piezaMovida` contra el borde, cada una
 * con una pieza de quien movió exactamente delante, cerrado en sus dos extremos por una de ellas o por una esquina.
 * Como cualquier captura, sólo la provoca la jugada del rival, y con la pieza recién movida como parte del cerco
 * —uno de los dos cierres o una de las de delante—: un tramo ya rodeado no cae por una jugada en otro lado. */
function capturasPorMuroDeEscudos(piezas, piezaMovida) {
  const esLaMovida = (casilla) => casilla.columna === piezaMovida.columna && casilla.fila === piezaMovida.fila;
  const capturadas = [];
  for (const borde of BORDES) {
    let i = 0;
    while (i < ANCHO) {
      const casilla = borde.recorrido(i);
      const pieza = piezaEnPos(piezas, casilla.columna, casilla.fila);
      if (pieza === null) { i += 1; continue; }
      let fin = i;
      while (fin + 1 < ANCHO) {
        const siguiente = borde.recorrido(fin + 1);
        const piezaSiguiente = piezaEnPos(piezas, siguiente.columna, siguiente.fila);
        if (piezaSiguiente === null || piezaSiguiente.bando !== pieza.bando) break;
        fin += 1;
      }
      if (fin > i && pieza.bando !== piezaMovida.bando) {
        let todasConRivalEnfrente = true;
        for (let k = i; k <= fin && todasConRivalEnfrente; k += 1) {
          const frente = borde.enfrente(k);
          const piezaFrente = piezaEnPos(piezas, frente.columna, frente.fila);
          if (piezaFrente === null || piezaFrente.bando === pieza.bando) todasConRivalEnfrente = false;
        }
        let participaLaMovida = esLaMovida(borde.recorrido(i - 1)) || esLaMovida(borde.recorrido(fin + 1));
        for (let k = i; k <= fin; k += 1) if (esLaMovida(borde.enfrente(k))) participaLaMovida = true;
        if (todasConRivalEnfrente && participaLaMovida
          && cierreValido(borde, i - 1, pieza.bando, piezas) && cierreValido(borde, fin + 1, pieza.bando, piezas)) {
          for (let k = i; k <= fin; k += 1) {
            const c = borde.recorrido(k);
            capturadas.push(piezaEnPos(piezas, c.columna, c.fila));
          }
        }
      }
      i = fin + 1;
    }
  }
  return capturadas;
}

// ------------------------------------------------------- cerco y fuerte de salida
const clave = (columna, fila) => columna * ALTO + fila;

/** Las casillas alcanzables desde `inicios` dando pasos rectos por casillas que cumplen `sePuedePasar`. */
function relleno(inicios, sePuedePasar) {
  const vistas = new Set(inicios.map(({ columna, fila }) => clave(columna, fila)));
  const pendientes = [...inicios];
  while (pendientes.length > 0) {
    const { columna, fila } = pendientes.pop();
    for (const [dc, df] of RECTAS) {
      const c = columna + dc;
      const f = fila + df;
      if (!dentroDelTablero(TABLERO, c, f) || vistas.has(clave(c, f)) || !sePuedePasar(c, f)) continue;
      vistas.add(clave(c, f));
      pendientes.push({ columna: c, fila: f });
    }
  }
  return vistas;
}

/**
 * El cerco del Copenhagen: los atacantes ganan si rodean al rey y a todos los defensores que quedan, es decir,
 * si ninguna pieza blanca puede llegar al borde pasando sólo por casillas sin atacantes.
 */
function defensoresCercados(piezas) {
  const blancas = piezas.filter((p) => p.bando === 'BLANCO');
  if (blancas.length === 0) return false;
  const alcanzables = relleno(blancas, (c, f) => piezaEnPos(piezas, c, f)?.bando !== 'NEGRO');
  for (const k of alcanzables) {
    if (esBorde(Math.floor(k / ALTO), k % ALTO)) return false;
  }
  return true;
}

/**
 * El fuerte de salida del Copenhagen: el rey toca el borde, puede moverse, y los atacantes no pueden romper el
 * fuerte. Se resuelve de forma conservadora: el hueco vacío alrededor del rey no toca ningún atacante, y cada
 * pieza blanca del muro —y cada pieza blanca en la que se apoya— es imposible de capturar suponiendo que las demás
 * siguen ahí —en cada eje, al menos uno de sus dos lados es el borde, el interior del fuerte o una pieza blanca—,
 * ni por muro de escudos si está en el borde. Un fuerte que sólo se podría romper con una combinación de varias jugadas no cuenta.
 */
function fuerteDeSalida(partida) {
  const { piezas } = partida;
  const reyPieza = piezas.find((p) => p.tipo === 'REY_HNEFATAFL');
  if (reyPieza === undefined || !esBorde(reyPieza.columna, reyPieza.fila)) return false;
  if (jugadasDe(partida, reyPieza).length === 0) return false;
  const interior = relleno([reyPieza], (c, f) => piezaEnPos(piezas, c, f) === null);
  const muro = new Map();
  for (const k of interior) {
    const columna = Math.floor(k / ALTO);
    const fila = k % ALTO;
    for (const [dc, df] of RECTAS) {
      const vecino = piezaEnPos(piezas, columna + dc, fila + df);
      if (vecino === null || vecino.id === reyPieza.id) continue;
      if (vecino.bando === 'NEGRO') return false;
      muro.set(vecino.id, vecino);
    }
  }
  /** Si un atacante podría estar en (c, f), o la casilla es hostil, para capturar a un defensor del muro. */
  const amenazable = (c, f) => {
    if (!dentroDelTablero(TABLERO, c, f)) return false;
    if (esEsquina(c, f)) return true;
    if (interior.has(clave(c, f))) return false;
    const ocupante = piezaEnPos(piezas, c, f);
    if (ocupante !== null) return ocupante.bando === 'NEGRO';
    return true;
  };
  // Una pieza blanca en la que se apoya un defensor del muro también tiene que ser imposible de capturar: se
  // revisa igual, y así hasta que no aparezca ninguna nueva.
  const pendientes = [...muro.values()];
  const revisadas = new Set(pendientes.map((p) => p.id));
  const apoyo = (c, f) => {
    const ocupante = piezaEnPos(piezas, c, f);
    if (ocupante !== null && ocupante.bando === 'BLANCO' && !revisadas.has(ocupante.id)) {
      revisadas.add(ocupante.id);
      pendientes.push(ocupante);
    }
  };
  while (pendientes.length > 0) {
    const { columna, fila } = pendientes.pop();
    const ejes = [
      [[columna - 1, fila], [columna + 1, fila]],
      [[columna, fila - 1], [columna, fila + 1]],
    ];
    for (const [[c1, f1], [c2, f2]] of ejes) {
      const amenaza1 = amenazable(c1, f1);
      const amenaza2 = amenazable(c2, f2);
      if (amenaza1 && amenaza2) return false;
      // Si un lado está expuesto, el otro aguanta sólo mientras su pieza blanca siga ahí.
      if (amenaza1) apoyo(c2, f2);
      if (amenaza2) apoyo(c1, f1);
    }
    // Contra el borde, el muro de escudos necesita un atacante justo delante: la casilla de adentro tiene que estar a salvo.
    const adentro = [];
    if (columna === 0) adentro.push([1, fila]);
    if (columna === ANCHO - 1) adentro.push([ANCHO - 2, fila]);
    if (fila === 0) adentro.push([columna, 1]);
    if (fila === ALTO - 1) adentro.push([columna, ALTO - 2]);
    for (const [c, f] of adentro) {
      if (amenazable(c, f)) return false;
      apoyo(c, f);
    }
  }
  return true;
}

/** La posición, para contar repeticiones: dónde está cada pieza y a quién le toca. */
function claveDePosicion(piezas, turno) {
  return `${turno}|${piezas.map((p) => `${p.bando[0]}${p.tipo[0]}${p.columna},${p.fila}`).sort().join(';')}`;
}

// -------------------------------------------------------------------- jugar
/** Mueve `pieza` a `destino`, aplica las tres fuentes de captura juntas, y evalúa el final. */
export function jugar(partida, pieza, destino) {
  const esRey = pieza.tipo === 'REY_HNEFATAFL';
  const piezasMovidas = piezasReemplazando(partida.piezas, pieza.id, { columna: destino.columna, fila: destino.fila });
  if (esRey && esEsquina(destino.columna, destino.fila)) {
    return {
      ...partida, piezas: piezasMovidas, coronando: null, acabada: true, ganador: 'BLANCO', motivo: 'el rey llegó a una esquina',
    };
  }
  const piezaMovida = piezasMovidas.find((p) => p.id === pieza.id);
  const idsCapturados = new Set();
  for (const c of capturasComunes(piezaMovida, piezasMovidas)) idsCapturados.add(c.id);
  for (const c of capturasPorMuroDeEscudos(piezasMovidas, piezaMovida)) {
    if (c.tipo !== 'REY_HNEFATAFL') idsCapturados.add(c.id);
  }
  let piezasFinales = piezasMovidas.filter((p) => !idsCapturados.has(p.id));
  // El rey sólo cae por una jugada del atacante: puede meterse él mismo entre atacantes sin quedar capturado.
  const reyEnTablero = piezasFinales.find((p) => p.tipo === 'REY_HNEFATAFL');
  if (piezaMovida.bando === 'NEGRO' && reyEnTablero !== undefined && reyCapturado(reyEnTablero, piezasFinales)) {
    piezasFinales = piezasFinales.filter((p) => p.id !== reyEnTablero.id);
  }
  const turno = siguienteBando(partida.variante, partida.turno);
  const posicion = claveDePosicion(piezasFinales, turno);
  // Después de una captura ninguna posición anterior puede volver: el conteo empieza de nuevo.
  const anteriores = piezasFinales.length < partida.piezas.length ? {} : (partida.repeticiones ?? {});
  const repeticiones = Object.freeze({ ...anteriores, [posicion]: (anteriores[posicion] ?? 0) + 1 });
  const provisional = {
    ...partida, piezas: piezasFinales, coronando: null, turno, repeticiones,
  };
  const final = motivoDeFinal(provisional, piezaMovida.bando);
  if (final !== null) return { ...provisional, acabada: true, ganador: final.ganador, motivo: final.motivo };
  const { acabada, ganador } = condicionDeVictoria(provisional);
  return { ...provisional, acabada, ganador };
}

/**
 * Los finales propios del Copenhagen, después de la jugada de `bandoQueMovio`: el rey capturado, el cerco de
 * todos los defensores (jugada del atacante), el fuerte de salida (jugada del defensor) y la repetición: a la
 * tercera vez que se repite la misma posición, con el mismo bando en turno, pierde el defensor.
 */
function motivoDeFinal(partida, bandoQueMovio) {
  if (!partida.piezas.some((p) => p.tipo === 'REY_HNEFATAFL')) return { ganador: 'NEGRO', motivo: 'rey capturado' };
  if (bandoQueMovio === 'NEGRO' && defensoresCercados(partida.piezas)) return { ganador: 'NEGRO', motivo: 'defensores cercados' };
  if (bandoQueMovio === 'BLANCO' && fuerteDeSalida(partida)) return { ganador: 'BLANCO', motivo: 'fuerte de salida' };
  if (partida.repeticiones[claveDePosicion(partida.piezas, partida.turno)] >= 3) return { ganador: 'NEGRO', motivo: 'repetición' };
  return null;
}

// -------------------------------------------------------------------- el final
/** El atacante gana si el rey ya no está; cualquiera de los dos bandos pierde si no le queda ninguna jugada. */
function condicionDeVictoria(partida) {
  const reySigueEnTablero = partida.piezas.some((p) => p.tipo === 'REY_HNEFATAFL');
  if (!reySigueEnTablero) return { acabada: true, ganador: 'NEGRO' };
  const bando = partida.turno;
  const tieneJugada = partida.piezas.some((p) => p.bando === bando && jugadasLegalesDe(partida, p).length > 0);
  if (!tieneJugada) return { acabada: true, ganador: siguienteBando(partida.variante, bando) };
  return { acabada: false, ganador: null };
}

/** Por qué terminó la partida, para el cartel del final. */
function motivoDelFinal(partida) {
  if (!partida.acabada) return null;
  return partida.motivo ?? null;
}

export const VARIANTE_HNEFATAFL = Object.freeze({
  id: 'HNEFATAFL',
  ancho: ANCHO,
  alto: ALTO,
  bandos: Object.freeze(['NEGRO', 'BLANCO']),
  piezas: PIEZAS,
  posicionInicial: POSICION_INICIAL,
  condicionDeVictoria,
  motivoDelFinal,
});

/** Arma Hnefatafl en su posición inicial "Fetlar": el rey y doce defensores en el centro, veinticuatro atacantes en los bordes. */
export function crearPartida() {
  const partida = crearPartidaGenerica(VARIANTE_HNEFATAFL);
  return {
    ...partida, coronando: null, repeticiones: Object.freeze({ [claveDePosicion(partida.piezas, partida.turno)]: 1 }),
  };
}

// ------------------------------------------------------- interfaz genérica
/** Sin rey tradicional ni jaque: nunca hay jaque en este sentido. */
export function enJaque() {
  return false;
}

export const CORONACIONES = Object.freeze([]);

/** Hnefatafl no corona nunca: si alguna vez se llama, es un error de integración. */
export function coronar() {
  throw new Error('Hnefatafl no corona ninguna pieza.');
}

export { piezaEn } from '../partida.js';
