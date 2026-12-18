/**
 * Ajedrez Mezclado: el ajedrez estándar completo —de `ajedrez-estandar.js`,
 * igual que `ajedrez-clasico.js`— con una posición inicial que se sortea de
 * nuevo en cada partida, al estilo Ajedrez960 (Fischer Random): la primera
 * fila de cada bando —rey, dama, torres, alfiles y caballos— se reparte al
 * azar entre las ocho columnas, por separado para Blancas y para Negras (no
 * es la misma distribución en espejo). Los peones quedan en su fila de
 * siempre.
 *
 * El sorteo sigue las reglas de Ajedrez960 para que la posición resultante
 * sea siempre jugable: los dos alfiles en casillas de distinto color, y de
 * las tres columnas que le quedan a la fila después de ubicar alfiles, dama
 * y caballos, la torre en los dos extremos y el rey en el medio —entre las
 * dos torres, sin ningún chequeo aparte, por construcción—.
 *
 * El enroque queda apagado para los dos bandos: con las torres en columnas
 * arbitrarias, el enroque estilo Ajedrez960 completo (rey y torre a columnas
 * fijas, sea cual sea su columna de arranque) choca con la interfaz de clic
 * origen→destino de este proyecto —el rey podría necesitar "moverse" cero
 * casillas, o salirse del tablero—. Resolverlo en general es bastante más
 * trabajo que el resto de las variantes de esta sesión (confirmado con el
 * usuario durante el propose de este change); acá se apaga directamente,
 * mismo patrón ya usado en Ajedrez Separados: `jugadasLegalesDe` y
 * `condicionDeVictoria` propias, sin agregar nunca `destinosDeEnroque` para
 * el rey. No hace falta tocar `destinosDeEnroque` ni `piezasTrasJugada` de
 * `ajedrez-estandar.js`: como esta variante nunca ofrece un movimiento de
 * rey de más de una casilla como jugada legal, ese camino nunca se ejecuta.
 *
 * Como `board/partida.js`, la partida es un valor: cada jugada devuelve otra.
 */

import { mismaCasilla } from '../tablero.js';
import { jugadasDe, siguienteBando } from '../partida.js';
import {
  CORONACIONES, PIEZAS, coronarPieza as coronar, crearPartidaEstandar, enJaque, enJaqueConPiezas,
  jugar, piezaEn, piezasTrasJugada, POSICION_INICIAL_ESTANDAR,
} from './ajedrez-estandar.js';

export {
  CORONACIONES, PIEZAS, coronar, enJaque, jugar, piezaEn,
};

const FILA_BASE = Object.freeze({ BLANCO: 0, NEGRO: 7 });

/** Toma una columna al azar de `columnas` y devuelve `[columna, resto]`, sin tocar el arreglo original. */
function elegirYQuitar(columnas, azar) {
  const indice = Math.floor(azar() * columnas.length);
  const columna = columnas[indice];
  const resto = columnas.filter((c) => c !== columna);
  return [columna, resto];
}

/** Las ocho piezas de la fila trasera de `bando`, sorteadas al estilo Ajedrez960. */
function filaTraseraAlAzar(bando, azar) {
  const fila = FILA_BASE[bando];
  const columnas = [0, 1, 2, 3, 4, 5, 6, 7];
  const claras = columnas.filter((c) => (c + fila) % 2 === 0);
  const oscuras = columnas.filter((c) => (c + fila) % 2 === 1);

  const [alfilClaro] = elegirYQuitar(claras, azar);
  const [alfilOscuro] = elegirYQuitar(oscuras, azar);

  let libres = columnas.filter((c) => c !== alfilClaro && c !== alfilOscuro);
  let columnaDama;
  [columnaDama, libres] = elegirYQuitar(libres, azar);
  let columnaCaballo1;
  [columnaCaballo1, libres] = elegirYQuitar(libres, azar);
  let columnaCaballo2;
  [columnaCaballo2, libres] = elegirYQuitar(libres, azar);

  // De las tres columnas que quedan, ordenadas de menor a mayor: torre, rey, torre.
  // Así el rey siempre termina entre las dos torres, sin ningún chequeo aparte.
  const [columnaTorre1, columnaRey, columnaTorre2] = [...libres].sort((a, b) => a - b);

  const tipoDeColumna = {
    [alfilClaro]: 'ALFIL',
    [alfilOscuro]: 'ALFIL',
    [columnaDama]: 'DAMA',
    [columnaCaballo1]: 'CABALLO',
    [columnaCaballo2]: 'CABALLO',
    [columnaTorre1]: 'TORRE',
    [columnaRey]: 'REY',
    [columnaTorre2]: 'TORRE',
  };

  return columnas.map((columna) => ({
    tipo: tipoDeColumna[columna], bando, columna, fila, seMovio: false,
  }));
}

function posicionInicialMezclado(azar) {
  return [
    ...filaTraseraAlAzar('BLANCO', azar),
    ...filaTraseraAlAzar('NEGRO', azar),
    ...POSICION_INICIAL_ESTANDAR.filter((datos) => datos.tipo === 'PEON'),
  ];
}

/** Igual que `jugadasLegalesDe` de `ajedrez-estandar.js`, pero sin agregar nunca el enroque. */
export function jugadasLegalesDe(partida, pieza) {
  if (partida.acabada || partida.coronando !== null) return [];
  const candidatas = jugadasDe(partida, pieza);
  return candidatas.filter((destino) => {
    const piezasTrasLaJugada = piezasTrasJugada(partida, pieza, destino);
    return !enJaqueConPiezas(piezasTrasLaJugada, pieza.bando, partida.variante);
  });
}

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

/** Arma Ajedrez Mezclado: primera fila sorteada por bando, resto de siempre. */
export function crearPartida({ azar = Math.random } = {}) {
  const variante = Object.freeze({
    id: 'AJEDREZ_MEZCLADO',
    ancho: 8,
    alto: 8,
    bandos: Object.freeze(['BLANCO', 'NEGRO']),
    piezas: PIEZAS,
    posicionInicial: posicionInicialMezclado(azar),
    condicionDeVictoria,
    // Se gana dando mate como en el clásico: también hay tablas por material insuficiente.
    tablasPorMaterial: true,
  });
  return crearPartidaEstandar(variante);
}
