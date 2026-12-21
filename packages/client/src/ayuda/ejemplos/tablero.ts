import {
  ajedrez,
  CONFIG_AJEDREZ_POR_DEFECTO,
  notacionAjedrez,
  posicionFen,
  REY,
  TORRE,
  VALOR_PIEZA,
  type EstadoAjedrez,
  casillaReversi,
  hojaVaciaGenerala,
  puntosFicha,
  puntosGenerala,
  puntosMano,
  puntosVictoria,
  posicionInicialBackgammon,
  plakoto,
  puntosVictoriaPlakoto,
  aplicarPasosFevga,
  destinoFevga,
  posicionInicialFevga,
  puntosVictoriaFevga,
  relativaFevga,
  turnosFevga,
  FUERA_RIVAL_FEVGA,
  type PasoFevga,
  damas,
  type PiezaDamas,
  type EstadoPlakoto,
  type PasoPlakoto,
  puestasMatador,
  ponerEnTren,
  puestasTren,
  ponerEnBrazo,
  puestasGarrafina,
  compararJugadasPoquer,
  apuestaLegalDudo,
  contarDudo,
  type ApuestaDudo,
  puntosFarkle,
  puntuaFarkle,
  primeroCerdo,
  type Brazo,
  type DestinoTren,
  type Tren,
  type CategoriaGenerala,
  type FichaDomino,
} from '@juegos/engine';
import type { IdJuego } from '../../sesion/juegos';
import { textoDadosPoquer, textoJugadaPoquer } from '../../tablero/jugada-poquer';
import { T } from '../../textos';
import type { EjemplosJuego } from '../tipos';

const E = T.ayuda.ejemplos;

/** Fichas del ejemplo de los puntos del Dominó. */
export const FICHAS_PUNTOS: readonly FichaDomino[] = ['6-6', '3-5', '0-4', '0-0'];
/** Las manos del ejemplo del cierre: las de nuestra pareja y las de la otra. */
export const CIERRE_NOSOTROS: readonly FichaDomino[] = ['1-1', '0-2'];
export const CIERRE_ELLOS: readonly FichaDomino[] = ['5-5', '4-4', '2-2', '3-3'];
/** Las manos al final del ejemplo del Gana-pierde: la tuya, la del rival que dominó y la del otro. */
export const MANOS_GANA_PIERDE: readonly (readonly FichaDomino[])[] = [['6-6', '5-4'], [], ['3-1']];

/** La mano del ejemplo de lo que se puede poner en el Matador, y los extremos que se prueban. */
export const MANO_SUMA_MATADOR: readonly FichaDomino[] = ['2-4', '3-3', '6-1', '0-0'];
export const EXTREMOS_SUMA_MATADOR = [5, 4, 0] as const;
/** Las manos del ejemplo del cierre del Matador: la tuya y las de los dos rivales. */
export const CIERRE_MATADOR: readonly (readonly FichaDomino[])[] = [
  ['1-2'],
  ['5-5'],
  ['6-4', '3-3'],
];

/** Las fichas de la mano que se pueden poner con ese extremo (con doble 6). */
export function fichasSumaMatador(extremo: number): FichaDomino[] {
  const linea = [{ ficha: `${extremo}-${extremo}` as FichaDomino, izq: extremo, der: extremo }];
  return [...new Set(puestasMatador(MANO_SUMA_MATADOR, linea, null, 6).map((a) => a.ficha))];
}

/** La mano del ejemplo de dónde se puede poner en el Tren mexicano. */
export const MANO_DONDE_TREN: readonly FichaDomino[] = ['5-8', '9-1', '3-6', '7-2', '4-4'];

const trenCon = (ficha: FichaDomino, abierto: boolean): Tren => ({
  fichas: ponerEnTren({ fichas: [], abierto }, ficha, 12),
  abierto,
});

/**
 * La mesa del ejemplo, a 3 y con la estación del 12: tu tren (el 0) termina en 5, el del
 * rival 1 está abierto y termina en 3, el del rival 2 está cerrado y termina en 7, y el
 * mexicano termina en 9.
 */
export const MESA_DONDE_TREN = {
  config: { jugadores: 3 as const },
  estacion: 12,
  trenes: [trenCon('12-5', false), trenCon('12-3', true), trenCon('12-7', false)],
  mexicano: trenCon('12-9', true),
  dobleAbierto: null,
};

/** Los trenes del ejemplo, en el orden de la tabla. */
export const TRENES_DONDE_TREN: readonly DestinoTren[] = [0, 'mexicano', 1, 2];

/** Las fichas de la mano que se pueden poner en ese tren. */
export const fichasDondeTren = (d: DestinoTren): FichaDomino[] =>
  puestasTren(MESA_DONDE_TREN, MANO_DONDE_TREN, 0)
    .filter((a) => a.tren === d)
    .map((a) => a.ficha);

const extremoDonde = (d: DestinoTren) =>
  (d === 'mexicano' ? MESA_DONDE_TREN.mexicano : MESA_DONDE_TREN.trenes[d]!).fichas.at(-1)!.der;

/** La mano del ejemplo de dónde se puede poner en la Garrafina. */
export const MANO_DONDE_GARRAFINA: readonly FichaDomino[] = ['2-3', '5-0', '4-0', '1-3'];

const brazoCon = (ficha: FichaDomino, libre: boolean): Brazo => ({
  fichas: ponerEnBrazo({ fichas: [], libre }, ficha, '6-6'),
  libre,
});

/**
 * La cruz del ejemplo, a 4 con el 6-6 en el centro: tu brazo (el 0) termina en 2, el del rival 1
 * (a tu derecha) está libre y termina en 4, el del rival 2 no está libre y termina en 1, y el del
 * rival 3 (a tu izquierda, el que juega antes que tú) está libre y termina en 5.
 */
export const MESA_DONDE_GARRAFINA = {
  config: { jugadores: 4 as const, puntosPartida: 100 as const },
  centro: '6-6' as FichaDomino,
  brazos: [
    brazoCon('6-2', false),
    brazoCon('6-4', true),
    brazoCon('6-1', false),
    brazoCon('6-5', true),
  ],
};

/** Los brazos del ejemplo, en el orden de la tabla. */
export const BRAZOS_DONDE_GARRAFINA = [0, 3, 1, 2] as const;

/** Las fichas de la mano que se pueden poner en ese brazo. */
export const fichasDondeGarrafina = (b: number): FichaDomino[] =>
  puestasGarrafina(MESA_DONDE_GARRAFINA, MANO_DONDE_GARRAFINA, 0)
    .filter((a) => a.brazo === b)
    .map((a) => a.ficha);

/** Las manos del ejemplo de la cruz cerrada: la tuya y las de los dos rivales. */
export const CIERRE_GARRAFINA: readonly (readonly FichaDomino[])[] = [
  ['1-2'],
  ['5-5'],
  ['6-4', '3-3'],
];

/** Los dados de cada jugada del ejemplo de la Generala y la casilla en la que se apuntan. */
export const JUGADAS_GENERALA: readonly (readonly [readonly number[], CategoriaGenerala])[] = [
  [[4, 4, 4, 2, 6], 'n4'],
  [[1, 2, 3, 4, 5], 'escalera'],
  [[3, 3, 5, 5, 5], 'full'],
  [[2, 2, 2, 2, 6], 'poker'],
  [[6, 6, 6, 6, 6], 'generala'],
];
const FULL = [3, 3, 5, 5, 5];
/** Los dados de cada jugada del ejemplo del Yacht y la casilla en la que se apuntan. */
export const JUGADAS_YACHT: readonly (readonly [readonly number[], CategoriaGenerala])[] = [
  [[3, 3, 5, 5, 5], 'full'],
  [[4, 4, 4, 4, 2], 'poker'],
  [[1, 2, 3, 4, 5], 'escaleraMenor'],
  [[2, 3, 4, 5, 6], 'escaleraMayor'],
  [[6, 5, 3, 2, 1], 'eleccion'],
  [[6, 6, 6, 6, 6], 'yacht'],
];

/** Una mano de cada jugada del Póquer de dados, de menor a mayor (1 es el 9 y 6 el A). */
export const JUGADAS_POQUER_EJEMPLO: readonly (readonly number[])[] = [
  [6, 4, 3, 2, 1],
  [5, 5, 4, 3, 1],
  [6, 6, 1, 1, 3],
  [4, 4, 4, 6, 2],
  [3, 3, 3, 1, 1],
  [5, 4, 3, 2, 1],
  [2, 2, 2, 2, 6],
  [6, 6, 6, 6, 6],
];
/** Parejas de jugadas iguales del ejemplo de los desempates. */
export const DESEMPATES_POQUER: readonly (readonly [readonly number[], readonly number[]])[] = [
  [
    [5, 5, 5, 1, 2],
    [4, 4, 4, 6, 3],
  ],
  [
    [5, 5, 5, 6, 6],
    [5, 5, 5, 4, 4],
  ],
  [
    [6, 6, 5, 4, 1],
    [6, 6, 5, 3, 2],
  ],
  [
    [6, 6, 5, 4, 1],
    [4, 6, 1, 5, 6],
  ],
];
/** Quién gana un desempate del ejemplo. */
function ganaDesempate(a: readonly number[], b: readonly number[]) {
  const d = compararJugadasPoquer(a, b, false);
  const textos = E.poquerDados.desempate;
  if (d === 0) return textos.empate;
  return d > 0
    ? textos.ganaPrimero(textoJugadaPoquer(a, false))
    : textos.ganaSegundo(textoJugadaPoquer(b, false));
}
/** Subidas del ejemplo del Dudo: la apuesta anterior y la nueva. */
export const SUBIDAS_DUDO: readonly (readonly [ApuestaDudo, ApuestaDudo])[] = [
  [
    { cantidad: 4, cara: 5 },
    { cantidad: 4, cara: 6 },
  ],
  [
    { cantidad: 4, cara: 5 },
    { cantidad: 5, cara: 3 },
  ],
  [
    { cantidad: 4, cara: 5 },
    { cantidad: 4, cara: 3 },
  ],
  [
    { cantidad: 5, cara: 4 },
    { cantidad: 3, cara: 1 },
  ],
  [
    { cantidad: 5, cara: 4 },
    { cantidad: 2, cara: 1 },
  ],
  [
    { cantidad: 3, cara: 1 },
    { cantidad: 7, cara: 2 },
  ],
  [
    { cantidad: 3, cara: 1 },
    { cantidad: 6, cara: 6 },
  ],
  [
    { cantidad: 3, cara: 1 },
    { cantidad: 4, cara: 1 },
  ],
];
/** Los dados de dos jugadores del ejemplo de contar. */
export const MESA_DUDO: readonly (readonly number[])[] = [
  [4, 4, 1, 2, 6],
  [1, 3, 5, 5, 4],
];
/** Lo que se cuenta en el ejemplo: la cara y si los ases son comodín. */
export const CUENTAS_DUDO: readonly (readonly [number, boolean])[] = [
  [4, true],
  [5, true],
  [1, true],
  [4, false],
];
/** La apuesta del ejemplo de dudar y calzar, y cuántos hay en cada caso. */
export const APUESTA_DUDAR: ApuestaDudo = { cantidad: 5, cara: 4 };
export const CASOS_DUDAR: readonly (readonly ['dudar' | 'calzar', number])[] = [
  ['dudar', 6],
  ['dudar', 5],
  ['dudar', 4],
  ['calzar', 5],
  ['calzar', 6],
];
/** Quién pierde o gana un dado en cada caso, como en el motor. */
export function resultadoDudar(accion: 'dudar' | 'calzar', hay: number) {
  const t = E.dudo.dudar;
  if (accion === 'dudar') return hay >= APUESTA_DUDAR.cantidad ? t.pierdeDuda : t.pierdeApuesta;
  return hay === APUESTA_DUDAR.cantidad ? t.calzaBien : t.calzaMal;
}
const apuestaDudo = (a: ApuestaDudo) => T.dudo.apuesta(a.cantidad, a.cara);

/** Los dados apartados del ejemplo de la puntuación del Farkle. */
export const PUNTUACION_FARKLE: readonly (readonly number[])[] = [
  [1],
  [5],
  [1, 5],
  [2, 2, 2],
  [6, 6, 6],
  [1, 1, 1],
  [1, 1, 1, 1],
  [2, 2, 2, 5],
  [1, 2, 3, 4, 5, 6],
  [3, 5],
];
/** El turno del ejemplo del Farkle: cada tirada y lo que se aparta (nada si es farkle). */
export const TURNO_FARKLE: readonly {
  readonly tirada: readonly number[];
  readonly aparta: readonly number[];
}[] = [
  { tirada: [1, 3, 3, 4, 5, 6], aparta: [1, 5] },
  { tirada: [2, 2, 2, 6], aparta: [2, 2, 2] },
  { tirada: [4], aparta: [] },
];
/** Los puntos del turno tras cada tirada del ejemplo, o `null` si fue farkle. */
export function puntosTurnoFarkle(): (number | null)[] {
  let total = 0;
  return TURNO_FARKLE.map(({ tirada, aparta }) => {
    if (!puntuaFarkle(tirada)) return null;
    total += puntosFarkle(aparta)!;
    return total;
  });
}

/** El turno del ejemplo del Cerdo, con un dado: lo que sale en cada tirada. */
export const TURNO_CERDO: readonly number[] = [4, 6, 3, 1];
/** Los puntos del turno tras cada tirada del ejemplo, o `null` si sale el 1. */
export function puntosTurnoCerdo(): (number | null)[] {
  let total = 0;
  return TURNO_CERDO.map((dado) => (dado === 1 ? null : (total += dado)));
}
/** La última ronda del ejemplo del Cerdo, a 100: lo que tenía cada uno y lo que apunta. */
export const FINAL_CERDO = { antes: [90, 80, 92], apunta: [12, 15, 14] } as const;
/** Cómo queda el final del ejemplo: el marcador, el orden de llegada y quién gana. */
export function finalCerdo() {
  const marcador = FINAL_CERDO.antes.map((m, a) => m + FINAL_CERDO.apunta[a]!);
  const llegada = marcador.flatMap((m, a) => (m >= 100 ? [a] : []));
  return { marcador, llegada, ganador: primeroCerdo({ marcador, llegada }) };
}

const puntosJugada = (dados: readonly number[], c: CategoriaGenerala, servida = false) =>
  T.ayuda.puntos(puntosGenerala(dados, c, servida, hojaVaciaGenerala()));
const puntosYacht = (dados: readonly number[], c: CategoriaGenerala) =>
  T.ayuda.puntos(puntosGenerala(dados, c, false, hojaVaciaGenerala({ reglas: 'yacht' }), 'yacht'));

/** Ejemplos de las guías de los juegos de tablero. */
/** Casilla del Reversi por su nombre: «d3». */
const rev = (n: string) => casillaReversi(Number(n[1]) - 1, n.charCodeAt(0) - 97);

/** Las jugadas del mate del pastor, como casillas de salida y de llegada. */
export const PASTOR = ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6', 'h5f7'] as const;

/** La partida del mate del pastor jugada con el motor. */
export function partidaPastor(): EstadoAjedrez {
  const r = ajedrez.crear(CONFIG_AJEDREZ_POR_DEFECTO, 'pastor');
  if (!r.ok) throw new Error(r.error);
  const casilla = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;
  return PASTOR.reduce(
    (e, j) =>
      ajedrez.transicion(e, e.turno, {
        tipo: 'mover',
        desde: casilla(j.slice(0, 2)),
        hasta: casilla(j.slice(2, 4)),
      }),
    r.valor,
  );
}

/** Los enroques del ejemplo del 960: posición (FEN), columnas de las torres y del rey, y la jugada. */
export const ENROQUES_960 = [
  ['6k1/8/8/8/8/8/8/RK5R w KQ - 0 1', [0, 7], 1, 'b1a1'],
  ['6k1/8/8/8/8/8/8/1R4KR w KQ - 0 1', [1, 7], 6, 'g1h1'],
  ['6k1/8/8/8/8/8/8/R4K1R w KQ - 0 1', [0, 7], 5, 'f1h1'],
] as const;

const nombreCasilla = (i: number) => `${String.fromCharCode(97 + (i & 7))}${(i >> 3) + 1}`;

/** Cada enroque del ejemplo jugado con el motor: la notación, de dónde salen y dónde acaban. */
export function enroques960(): {
  notacion: string;
  antes: [number, number];
  despues: [number, number];
}[] {
  return ENROQUES_960.map(([fen, torres, columnaRey, jugada]) => {
    const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, variante: '960' }, 'enroques');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoAjedrez = {
      ...r.valor,
      ...posicionFen(fen),
      torres: [...torres],
      columnaRey,
      inicio: 0,
      posiciones: [],
    };
    const casilla = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;
    const desde = casilla(jugada.slice(0, 2));
    const hasta = casilla(jugada.slice(2, 4));
    const tras = ajedrez.transicion(e, e.turno, { tipo: 'mover', desde, hasta });
    return {
      notacion: tras.jugadas.at(-1)!.notacion,
      antes: [desde, hasta],
      despues: [
        tras.tablero.indexOf(REY),
        tras.tablero.findIndex((p, i) => p === TORRE && e.tablero[i] !== TORRE),
      ],
    };
  });
}

/** Las fichas de cada salida del Backgammon en cada punto con fichas, del 24 al 1. */
export function filasSalidas(): [string, string][] {
  const clasica = posicionInicialBackgammon('clasica').puntos;
  const nack = posicionInicialBackgammon('nackgammon').puntos;
  const filas: [string, string][] = [];
  for (let p = 24; p >= 1; p--) {
    const [c, n] = [clasica[p - 1]!, nack[p - 1]!];
    if (c <= 0 && n <= 0) continue;
    const e = E.backgammon.salidas;
    filas.push([
      e.punto(p),
      `${e.clasica}: ${Math.max(c, 0)} · ${e.nackgammon}: ${Math.max(n, 0)}`,
    ]);
  }
  return filas;
}

/**
 * El ejemplo de atrapar y soltar del Plakoto: el asiento 0 tiene una ficha en su 10 y el rival una
 * sola en su 18 (el 7 del asiento 0). Con 3-1, 10/7 la atrapa; más tarde, con 3-2, 7/4 la suelta.
 */
export const ATRAPAR_PLAKOTO = [
  {
    dados: [3, 1],
    pasos: [
      { desde: 10, hasta: 7 },
      { desde: 6, hasta: 5 },
    ],
  },
  {
    dados: [3, 2],
    pasos: [
      { desde: 7, hasta: 4 },
      { desde: 6, hasta: 4 },
    ],
  },
] as const satisfies readonly { dados: readonly number[]; pasos: readonly PasoPlakoto[] }[];

/** El ejemplo de la coronación al paso de las Damas: un peón blanco en c6 y negros en d7 y g6. */
export const CORONA_AL_PASO_DAMAS = { blancas: ['c6'], negras: ['d7', 'g6'] } as const;

/** La jugada del ejemplo en las brasileñas y en las rusas, hecha con el motor. */
export function coronaAlPasoDamas(): {
  variante: 'brasilena' | 'rusa';
  recorrido: string;
  capturadas: number;
  corona: boolean;
}[] {
  const c = (n: string) => (Number(n.slice(1)) - 1) * 8 + n.charCodeAt(0) - 97;
  const nombre = (casilla: number) =>
    `${String.fromCharCode(97 + (casilla % 8))}${Math.floor(casilla / 8) + 1}`;
  const tablero = new Array<PiezaDamas | null>(64).fill(null);
  for (const n of CORONA_AL_PASO_DAMAS.blancas) tablero[c(n)] = { duenio: 0, dama: false };
  for (const n of CORONA_AL_PASO_DAMAS.negras) tablero[c(n)] = { duenio: 1, dama: false };
  return (['brasilena', 'rusa'] as const).map((variante) => {
    const r = damas.crear({ variante, blancas: 0 }, 'al-paso');
    if (!r.ok) throw new Error(r.error);
    const e = { ...r.valor, tablero, turno: 0 };
    const [accion] = damas.accionesLegales(e, 0);
    const tras = damas.transicion(e, 0, accion!);
    return {
      variante,
      recorrido: accion!.camino.map(nombre).join(' → '),
      capturadas: accion!.capturadas.length,
      corona: tras.tablero[accion!.camino.at(-1)!]?.dama === true,
    };
  });
}

/** Las dos jugadas del ejemplo hechas con el motor: lo que atrapó y soltó cada una. */
export function atraparPlakoto(): { notacion: string; atrapo: number[]; solto: number[] }[] {
  const r = plakoto.crear({ puntos: 1 }, 'atrapar');
  if (!r.ok) throw new Error(r.error);
  const puntos = new Array<number>(24).fill(0);
  puntos[9] = 1;
  puntos[5] = 14;
  puntos[6] = -1;
  puntos[23] = -14;
  let e: EstadoPlakoto = {
    ...r.valor,
    puntos,
    atrapadas: new Array<null>(24).fill(null),
    fuera: [0, 0],
  };
  return ATRAPAR_PLAKOTO.map(({ dados, pasos }) => {
    e = { ...e, turno: 0, fase: 'mover', dados };
    e = plakoto.transicion(e, 0, { tipo: 'mover', pasos });
    const u = e.ultima!;
    return {
      notacion: u.pasos
        .map((p) => `${p.desde}/${p.hasta}${u.atrapo.includes(p.hasta) ? '*' : ''}`)
        .join(' '),
      atrapo: [...u.atrapo],
      solto: [...u.solto],
    };
  });
}

/** Los dos turnos del ejemplo de la primera ficha, con 5-3 al empezar: si el motor los deja. */
export function primeraFevga(): { notacion: string; vale: boolean }[] {
  const r = relativaFevga(posicionInicialFevga(), 0);
  const legales = new Set(turnosFevga(r, [5, 3]).map((t) => t.posicion.join(',')));
  const turnos: PasoFevga[][] = [
    [
      { desde: 24, hasta: 19 },
      { desde: 19, hasta: 16 },
    ],
    [
      { desde: 24, hasta: 19 },
      { desde: 24, hasta: 21 },
    ],
  ];
  return turnos.map((pasos) => ({
    notacion: pasos.map((p) => `${p.desde}/${p.hasta}`).join(' '),
    vale: legales.has(aplicarPasosFevga(r, pasos).join(',')),
  }));
}

/**
 * El ejemplo de la barrera: dos fichas en cada punto del 18 al 22, una en el 24 y cuatro en el 5;
 * el rival, detrás, o con una ficha delante en el 15. Si el motor deja jugar 24/23 con un 1.
 */
export function barreraFevga(): { conRival: boolean; vale: boolean }[] {
  return [false, true].map((conRival) => {
    const r = new Int8Array(FUERA_RIVAL_FEVGA + 1);
    for (let p = 18; p <= 22; p++) r[p] = 2;
    r[24] = 1;
    r[5] = 4;
    r[10] = conRival ? -14 : -15;
    if (conRival) r[15] = -1;
    return { conRival, vale: destinoFevga(r, 24, 1) !== null };
  });
}

/** Las filas del ejemplo: «1.» y «e4 e5», con las letras del idioma. */
function filasPastor(): [string, string][] {
  const notas = partidaPastor().jugadas.map((j) => notacionAjedrez(j.notacion, T.ajedrez.letras));
  const filas: [string, string][] = [];
  for (let i = 0; i < notas.length; i += 2) {
    filas.push([`${i / 2 + 1}.`, [notas[i], notas[i + 1]].filter(Boolean).join(' ')]);
  }
  return filas;
}

export const TABLERO: Partial<Record<IdJuego, EjemplosJuego>> = {
  ajedrez: {
    valores: {
      tipo: 'tabla',
      descripcion: E.ajedrez.valores.descripcion,
      titulo: E.ajedrez.valores.titulo,
      filas: E.ajedrez.valores.piezas.map((nombre, i) => [
        nombre,
        E.ajedrez.valores.peones(Math.round(VALOR_PIEZA[i + 1]! / 100)),
      ]),
    },
    pastor: {
      tipo: 'tabla',
      descripcion: E.ajedrez.pastor.descripcion,
      titulo: E.ajedrez.pastor.titulo,
      filas: filasPastor(),
    },
    enroques960: {
      tipo: 'tabla',
      descripcion: E.ajedrez.enroques960.descripcion,
      titulo: E.ajedrez.enroques960.titulo,
      filas: enroques960().map((r): [string, string] => [
        E.ajedrez.enroques960.antes(
          r.notacion,
          nombreCasilla(r.antes[0]),
          nombreCasilla(r.antes[1]),
        ),
        E.ajedrez.enroques960.despues(nombreCasilla(r.despues[0]), nombreCasilla(r.despues[1])),
      ]),
    },
  },
  backgammon: {
    valor: {
      tipo: 'tabla',
      descripcion: E.backgammon.valor.descripcion,
      titulo: E.backgammon.valor.titulo,
      filas: [
        [E.backgammon.valor.simple, T.ayuda.puntos(puntosVictoria('simple', 1))],
        [E.backgammon.valor.gammon, T.ayuda.puntos(puntosVictoria('gammon', 2))],
        [E.backgammon.valor.backgammon, T.ayuda.puntos(puntosVictoria('backgammon', 4))],
        [E.backgammon.valor.rechazo, T.ayuda.puntos(puntosVictoria('rechazo', 2))],
      ],
    },
    salidas: {
      tipo: 'tabla',
      descripcion: E.backgammon.salidas.descripcion,
      titulo: E.backgammon.salidas.titulo,
      filas: filasSalidas(),
    },
  },
  plakoto: {
    atrapar: {
      tipo: 'tabla',
      descripcion: E.plakoto.atrapar.descripcion,
      titulo: E.plakoto.atrapar.titulo,
      filas: atraparPlakoto().map((j): [string, string] => [
        j.notacion,
        j.atrapo.length > 0 ? E.plakoto.atrapar.atrapa : E.plakoto.atrapar.suelta,
      ]),
    },
    valor: {
      tipo: 'tabla',
      descripcion: E.plakoto.valor.descripcion,
      titulo: E.plakoto.valor.titulo,
      filas: [
        [E.plakoto.valor.simple, T.ayuda.puntos(puntosVictoriaPlakoto('simple'))],
        [E.plakoto.valor.doble, T.ayuda.puntos(puntosVictoriaPlakoto('doble'))],
        [E.plakoto.valor.madre, T.ayuda.puntos(puntosVictoriaPlakoto('madre'))],
      ],
    },
  },
  fevga: {
    primera: {
      tipo: 'tabla',
      descripcion: E.fevga.primera.descripcion,
      titulo: E.fevga.primera.titulo,
      filas: primeraFevga().map((j): [string, string] => [
        j.notacion,
        j.vale ? E.fevga.primera.vale : E.fevga.primera.noVale,
      ]),
    },
    barrera: {
      tipo: 'tabla',
      descripcion: E.fevga.barrera.descripcion,
      titulo: E.fevga.barrera.titulo,
      filas: barreraFevga().map((j): [string, string] => [
        j.conRival ? E.fevga.barrera.conRival : E.fevga.barrera.sinRival,
        j.vale ? E.fevga.barrera.vale : E.fevga.barrera.noVale,
      ]),
    },
    valor: {
      tipo: 'tabla',
      descripcion: E.fevga.valor.descripcion,
      titulo: E.fevga.valor.titulo,
      filas: [
        [E.fevga.valor.simple, T.ayuda.puntos(puntosVictoriaFevga('simple'))],
        [E.fevga.valor.doble, T.ayuda.puntos(puntosVictoriaFevga('doble'))],
      ],
    },
  },
  damas: {
    mayoria: {
      tipo: 'tabla',
      descripcion: E.damas.mayoria.descripcion,
      titulo: E.damas.mayoria.titulo,
      filas: [
        [E.damas.mayoria.uno, E.damas.mayoria.noVale],
        [E.damas.mayoria.dos, E.damas.mayoria.obligatoria],
      ],
    },
    alPaso: {
      tipo: 'tabla',
      descripcion: E.damas.alPaso.descripcion,
      titulo: E.damas.alPaso.titulo,
      filas: coronaAlPasoDamas().map((j): [string, string] => [
        j.variante === 'rusa' ? E.damas.alPaso.rusas : E.damas.alPaso.brasilenas,
        E.damas.alPaso.jugada(j.recorrido, j.capturadas, j.corona),
      ]),
    },
  },
  molino: {
    // Rojas en 0 y 1, amarillas en 9 y 13: las rojas ponen en 2 y cierran el lado de arriba.
    molino: {
      tipo: 'tablero',
      descripcion: E.molino.molino.descripcion,
      juego: 'molino',
      jugadas: [0, 9, 1, 13],
      marcada: 2,
      efecto: 'molino',
      explicacion: E.molino.molino.explicacion,
    },
  },
  reversi: {
    // Tras d3 y e3, las negras ponen en f3: voltean e3 (en horizontal) y e4 (en diagonal).
    voltear: {
      tipo: 'tablero',
      descripcion: E.reversi.voltear.descripcion,
      juego: 'reversi',
      jugadas: [rev('d3'), rev('e3')],
      marcada: rev('f3'),
      efecto: 'voltea',
      explicacion: E.reversi.voltear.explicacion,
    },
  },
  poquerDados: {
    jugadas: {
      tipo: 'tabla',
      descripcion: E.poquerDados.jugadas.descripcion,
      titulo: E.poquerDados.jugadas.titulo,
      filas: JUGADAS_POQUER_EJEMPLO.map((dados) => [
        textoDadosPoquer(dados),
        textoJugadaPoquer(dados, false),
      ]),
    },
    desempate: {
      tipo: 'tabla',
      descripcion: E.poquerDados.desempate.descripcion,
      titulo: E.poquerDados.desempate.titulo,
      filas: DESEMPATES_POQUER.map(([a, b]) => [
        E.poquerDados.desempate.contra(textoDadosPoquer(a), textoDadosPoquer(b)),
        ganaDesempate(a, b),
      ]),
    },
  },
  farkle: {
    puntuacion: {
      tipo: 'tabla',
      descripcion: E.farkle.puntuacion.descripcion,
      titulo: E.farkle.puntuacion.titulo,
      filas: PUNTUACION_FARKLE.map((dados) => {
        const p = puntosFarkle(dados);
        return [dados.join(' '), p === null ? E.farkle.puntuacion.no : T.farkle.numero(p)];
      }),
    },
    turno: {
      tipo: 'tabla',
      descripcion: E.farkle.turno.descripcion,
      titulo: E.farkle.turno.titulo,
      filas: TURNO_FARKLE.map(({ tirada, aparta }, k) => {
        const total = puntosTurnoFarkle()[k];
        const antes = k === 0 ? 0 : (puntosTurnoFarkle()[k - 1] ?? 0);
        return [
          E.farkle.turno.fila(k + 1, tirada.join(' ')),
          total === null || total === undefined
            ? E.farkle.turno.farkle(T.farkle.numero(antes))
            : E.farkle.turno.aparta(aparta.join(' '), T.farkle.numero(total)),
        ];
      }),
    },
  },
  cerdo: {
    turno: {
      tipo: 'tabla',
      descripcion: E.cerdo.turno.descripcion,
      titulo: E.cerdo.turno.titulo,
      filas: TURNO_CERDO.map((dado, k) => {
        const total = puntosTurnoCerdo()[k];
        const antes = k === 0 ? 0 : (puntosTurnoCerdo()[k - 1] ?? 0);
        return [
          E.cerdo.turno.fila(k + 1, dado),
          total === null || total === undefined
            ? E.cerdo.turno.uno(antes)
            : E.cerdo.turno.suma(total),
        ];
      }),
    },
    final: {
      tipo: 'tabla',
      descripcion: E.cerdo.final.descripcion,
      titulo: E.cerdo.final.titulo,
      filas: [
        ...FINAL_CERDO.antes.map((antes, a): [string, string] => [
          E.cerdo.final.jugador(a + 1),
          E.cerdo.final.fila(
            antes,
            FINAL_CERDO.apunta[a]!,
            finalCerdo().marcador[a]!,
            finalCerdo().llegada.includes(a),
          ),
        ]),
        [E.cerdo.final.gana, E.cerdo.final.jugador(finalCerdo().ganador + 1)],
      ],
    },
  },
  dudo: {
    subidas: {
      tipo: 'tabla',
      descripcion: E.dudo.subidas.descripcion,
      titulo: E.dudo.subidas.titulo,
      filas: SUBIDAS_DUDO.map(([a, b]) => [
        E.dudo.subidas.fila(apuestaDudo(a), apuestaDudo(b)),
        apuestaLegalDudo(a, b, { palafico: false, total: 20 })
          ? E.dudo.subidas.si
          : E.dudo.subidas.no,
      ]),
    },
    contar: {
      tipo: 'tabla',
      descripcion: E.dudo.contar.descripcion(
        MESA_DUDO.map((d) => d.join(' ')).join(E.dudo.contar.y),
      ),
      titulo: E.dudo.contar.titulo,
      filas: CUENTAS_DUDO.map(([cara, comodin]) => [
        E.dudo.contar.fila(T.dudo.numeros[cara - 1]!, comodin),
        String(contarDudo(MESA_DUDO.flat(), cara, comodin)),
      ]),
    },
    dudar: {
      tipo: 'tabla',
      descripcion: E.dudo.dudar.descripcion(apuestaDudo(APUESTA_DUDAR)),
      titulo: E.dudo.dudar.titulo,
      filas: CASOS_DUDAR.map(([accion, hay]) => [
        E.dudo.dudar.caso(accion === 'calzar', hay),
        resultadoDudar(accion, hay),
      ]),
    },
  },
  generala: {
    jugadas: {
      tipo: 'tabla',
      descripcion: E.generala.jugadas.descripcion,
      titulo: E.generala.jugadas.titulo,
      filas: JUGADAS_GENERALA.map(([dados, c], i) => [
        `${E.generala.jugadas.etiquetas[i]!} (${dados.join(' ')})`,
        puntosJugada(dados, c),
      ]),
    },
    servida: {
      tipo: 'tabla',
      descripcion: E.generala.servida.descripcion,
      titulo: E.generala.servida.titulo,
      filas: [
        [E.generala.servida.etiquetas[0]!, puntosJugada(FULL, 'full')],
        [E.generala.servida.etiquetas[1]!, puntosJugada(FULL, 'full', true)],
      ],
    },
    yacht: {
      tipo: 'tabla',
      descripcion: E.generala.yacht.descripcion,
      titulo: E.generala.yacht.titulo,
      filas: JUGADAS_YACHT.map(([dados, c]) => [
        `${T.generala.categorias[c]!} (${dados.join(' ')})`,
        puntosYacht(dados, c),
      ]),
    },
  },
  domino: {
    puntos: {
      tipo: 'tabla',
      descripcion: E.domino.puntos.descripcion,
      titulo: E.domino.puntos.titulo,
      filas: FICHAS_PUNTOS.map((f) => [f, T.ayuda.puntos(puntosFicha(f))]),
    },
    cierre: {
      tipo: 'tabla',
      descripcion: E.domino.cierre.descripcion,
      titulo: E.domino.cierre.titulo,
      filas: [
        [E.domino.cierre.nosotros, T.ayuda.puntos(puntosMano(CIERRE_NOSOTROS))],
        [E.domino.cierre.ellos, T.ayuda.puntos(puntosMano(CIERRE_ELLOS))],
        [E.domino.cierre.ganan, E.domino.cierre.nosotrosSuman(puntosMano(CIERRE_ELLOS))],
      ],
    },
    ganaPierde: {
      tipo: 'tabla',
      descripcion: E.domino.ganaPierde.descripcion,
      titulo: E.domino.ganaPierde.titulo,
      filas: [
        [E.domino.ganaPierde.tu, T.ayuda.puntos(puntosMano(MANOS_GANA_PIERDE[0]!))],
        [E.domino.ganaPierde.rival1, T.ayuda.puntos(puntosMano(MANOS_GANA_PIERDE[1]!))],
        [E.domino.ganaPierde.rival2, T.ayuda.puntos(puntosMano(MANOS_GANA_PIERDE[2]!))],
        [
          E.domino.ganaPierde.ganas,
          `${MANOS_GANA_PIERDE.slice(1)
            .map((m) => puntosMano(m))
            .join(' + ')} = ${MANOS_GANA_PIERDE.slice(1).reduce((s, m) => s + puntosMano(m), 0)}`,
        ],
      ],
    },
  },
  matador: {
    suma: {
      tipo: 'tabla',
      descripcion: E.matador.suma.descripcion,
      titulo: E.matador.suma.titulo,
      filas: EXTREMOS_SUMA_MATADOR.map((n) => [
        E.matador.suma.extremo(n),
        fichasSumaMatador(n).join(', '),
      ]),
    },
    cierre: {
      tipo: 'tabla',
      descripcion: E.matador.cierre.descripcion,
      titulo: E.matador.cierre.titulo,
      filas: [
        [E.matador.cierre.tu, T.ayuda.puntos(puntosMano(CIERRE_MATADOR[0]!))],
        [E.matador.cierre.rival1, T.ayuda.puntos(puntosMano(CIERRE_MATADOR[1]!))],
        [E.matador.cierre.rival2, T.ayuda.puntos(puntosMano(CIERRE_MATADOR[2]!))],
        [
          E.matador.cierre.ganas,
          `${CIERRE_MATADOR.slice(1)
            .map((m) => `(${puntosMano(m)} − ${puntosMano(CIERRE_MATADOR[0]!)})`)
            .join(' + ')} = ${CIERRE_MATADOR.slice(1).reduce(
            (s, m) => s + puntosMano(m) - puntosMano(CIERRE_MATADOR[0]!),
            0,
          )}`,
        ],
      ],
    },
  },
  trenMexicano: {
    donde: {
      tipo: 'tabla',
      descripcion: E.trenMexicano.donde.descripcion,
      titulo: E.trenMexicano.donde.titulo,
      filas: TRENES_DONDE_TREN.map((d, i) => {
        const textos = E.trenMexicano.donde;
        const rotulo = [textos.propio, textos.mexicano, textos.abierto, textos.cerrado][i]!;
        const fichas = fichasDondeTren(d);
        return [rotulo(extremoDonde(d)), fichas.length > 0 ? fichas.join(', ') : textos.ninguna];
      }),
    },
    doble: {
      tipo: 'tabla',
      descripcion: E.trenMexicano.doble.descripcion,
      titulo: E.trenMexicano.doble.titulo,
      filas: E.trenMexicano.doble.filas.map(([a, b]) => [a!, b!]),
    },
  },
  garrafina: {
    donde: {
      tipo: 'tabla',
      descripcion: E.garrafina.donde.descripcion,
      titulo: E.garrafina.donde.titulo,
      filas: BRAZOS_DONDE_GARRAFINA.map((b, i) => {
        const textos = E.garrafina.donde;
        const rotulo = [textos.propio, textos.vecino, textos.derecha, textos.cerrado][i]!;
        const fichas = fichasDondeGarrafina(b);
        const extremo = MESA_DONDE_GARRAFINA.brazos[b]!.fichas.at(-1)!.der;
        return [rotulo(extremo), fichas.length > 0 ? fichas.join(', ') : textos.ninguna];
      }),
    },
    cierre: {
      tipo: 'tabla',
      descripcion: E.garrafina.cierre.descripcion,
      titulo: E.garrafina.cierre.titulo,
      filas: [
        [E.garrafina.cierre.tu, T.ayuda.puntos(puntosMano(CIERRE_GARRAFINA[0]!))],
        [E.garrafina.cierre.rival1, T.ayuda.puntos(puntosMano(CIERRE_GARRAFINA[1]!))],
        [E.garrafina.cierre.rival2, T.ayuda.puntos(puntosMano(CIERRE_GARRAFINA[2]!))],
        [
          E.garrafina.cierre.ganas,
          `${CIERRE_GARRAFINA.slice(1)
            .map((m) => puntosMano(m))
            .join(' + ')} = ${CIERRE_GARRAFINA.slice(1).reduce((s, m) => s + puntosMano(m), 0)}`,
        ],
      ],
    },
  },
  cuatroEnRaya: {
    // Las rojas tienen las columnas 2, 3 y 4 de la fila de abajo; ganan en la 5.
    linea: {
      tipo: 'tablero',
      descripcion: E.cuatroEnRaya.linea.descripcion,
      juego: 'cuatroEnRaya',
      jugadas: [3, 3, 2, 2, 1, 1],
      marcada: 4,
      efecto: 'gana',
      explicacion: E.cuatroEnRaya.linea.explicacion,
    },
    // Las amarillas tienen tres en la columna 7; las rojas no ganan en el acto y la tapan.
    bloquear: {
      tipo: 'tablero',
      descripcion: E.cuatroEnRaya.bloquear.descripcion,
      juego: 'cuatroEnRaya',
      jugadas: [0, 6, 2, 6, 4, 6],
      marcada: 6,
      efecto: 'bloquea',
      explicacion: E.cuatroEnRaya.bloquear.explicacion,
    },
  },
};
