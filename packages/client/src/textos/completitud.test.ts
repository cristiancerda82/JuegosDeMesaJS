import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// `textos.ts` antes que los diccionarios: los nombres de las cartas del asistente leen su `T`.
import { T, type Textos } from '../textos';
import { EN } from './en';
import { PT } from './pt';
import { recorrer } from './recorrer';

/**
 * Comprobación de completitud de los diccionarios (design, decisión 9): todos los textos tienen
 * contenido y cada función devuelve texto. Cada idioma nuevo se añade a `DICCIONARIOS`.
 */
const DICCIONARIOS: readonly (readonly [string, Textos])[] = [
  ['es', T],
  ['en', EN],
  ['pt', PT],
];

/** Textos vacíos a propósito: huecos de listas por número y una sección que sigue a la anterior. */
const VACIOS = new Set(['cuarenta.numeros[0]', 'truc.nivelesEnvit[0]', 'ayuda.klondike[2].titulo']);

/** Los códigos de una unión de literales del asistente, leídos del motor. */
function codigos(tipo: string): string[] {
  const fuente = readFileSync(
    new URL('../../../engine/src/ia/asistente/explicar.ts', import.meta.url),
    'utf-8',
  );
  const bloque = fuente.split(`export type ${tipo} =`)[1]!.split(';')[0]!;
  return [...bloque.matchAll(/\|\s*'([a-z-]+)'/g)].map((m) => m[1]!);
}

const DATOS = {
  carta: 'oros-1',
  puntos: 10,
  n: 3,
  porcentaje: 60,
  total: 8,
  ganadas: 5,
  peores: 6,
};
const PALOS_CANTE = ['bezique', 'dobleBezique', 'cuatroJ', 'escalera', 'siete', 'cambio'];

/** Las llamadas de las funciones que buscan por clave y no admiten las muestras genéricas. */
const MUESTRAS: Readonly<Record<string, readonly (readonly unknown[])[]>> = {
  'skat.juego': ['picas', 'grand', 'nulo'].map((j) => [j]),
  'skat.nombreAnuncio': ['ninguno', 'schneider', 'schwarz', 'ouvert'].map((a) => [a]),
  'bezique.nombreCante': [['matrimonio', 'picas'], ...PALOS_CANTE.map((c) => [c, null])],
  'bezique.canta': [
    ['Ana', 'matrimonio', 'picas', 20],
    ['Ana', 'bezique', null, 40],
  ],
  'ajedrez.motivo': [
    'mate',
    'ahogado',
    'repeticion',
    'cincuenta',
    'material',
    'rendicion',
    'tiempo',
    'acuerdo',
  ].map((m) => [m]),
  'bridge.denominacion': [['picas'], ['sinTriunfo']],
  'bridge.denominacionLarga': [['picas'], ['sinTriunfo']],
  'treinta.jugada': [
    ['Ana', 'cambiar', 'el As', 'el Rey'],
    ['Tú', 'cambiarTodas', '', ''],
    ['Ana', 'pasar', '', ''],
  ],
  'rentz.nombreContrato': [
    'bazas',
    'corazones',
    'damas',
    'rey',
    'ultima',
    'domino',
    'positivo',
  ].map((c) => [c]),
  'rentz.contrato': [['bazas']],
  'barbu.nombreContrato': [['bazas']],
  'asistente.fraseMotivo': codigos('CodigoMotivo').map((c) => [c, DATOS, 'brisca']),
  'asistente.fraseComentario': codigos('CodigoComentario').map((c) => [c, DATOS]),
  'asistente.fraseLectura': codigos('CodigoMotivo').map((c) => [c, DATOS, 'Ana', 'brisca']),
  'asistente.consejoDe': [
    ['brisca', 'juego'],
    ['tuteSubastado', 'subasta'],
  ],
};

/**
 * Textos que pueden quedar igual que en español: símbolos, números y siglas. El aviso de textos
 * idénticos no los cuenta; los nombres propios (de juegos, de cantes) salen en el aviso y se revisan.
 */
const IGUALES_PERMITIDOS = /^[\d\s♠♥♦♣·×+−–\-/.,:()%A-Z]*$/u;

describe.each(DICCIONARIOS)('diccionario %s', (id, dic) => {
  const { hojas, sinLlamar } = recorrer(dic, MUESTRAS);

  it('ningún texto está vacío', () => {
    expect(hojas.filter((h) => h.texto.trim() === '' && !VACIOS.has(h.ruta))).toEqual([]);
  });

  it('cada función devuelve texto con sus argumentos de muestra', () => {
    expect(sinLlamar).toEqual([]);
  });

  it.runIf(id !== 'es')('avisa de los textos que siguen igual que en español', () => {
    const es = new Map(recorrer(T, MUESTRAS).hojas.map((h) => [h.ruta, h.texto]));
    const iguales = hojas.filter(
      (h) => es.get(h.ruta) === h.texto && !IGUALES_PERMITIDOS.test(h.texto),
    );
    // Solo un aviso: hay palabras que se escriben igual (la revisión decide si se traducen).
    if (iguales.length > 0)
      console.warn(`${id}: ${iguales.length} textos iguales que en español`, iguales.slice(0, 50));
  });
});

it('el recorrido llega a todo el diccionario', () => {
  // Una guarda contra un recorrido que se corta: el español tiene más de 10.000 textos.
  expect(recorrer(T, MUESTRAS).hojas.length).toBeGreaterThan(10_000);
});
