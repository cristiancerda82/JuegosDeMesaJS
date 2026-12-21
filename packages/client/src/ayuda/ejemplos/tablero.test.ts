import {
  VALOR_PIEZA,
  backgammon,
  plakoto,
  fevga,
  CONFIG_BACKGAMMON_POR_DEFECTO,
  damas,
  molino,
  reversi,
  volteadasReversi,
  CONFIG_GENERALA_POR_DEFECTO,
  generala,
  CONFIG_DOMINO_POR_DEFECTO,
  domino,
  esMatadora,
  matador,
  numerosFicha,
  type EstadoMatador,
  trenMexicano,
  type EstadoTrenMexicano,
  garrafina,
  compararJugadasPoquer,
  JUGADAS_POQUER,
  valorJugadaPoquer,
  dudo,
  farkle,
  indicesCanonicosFarkle,
  puntuaFarkle,
  cerdo,
  crearAzar,
  type EstadoCerdo,
  type EstadoFarkle,
  type EstadoDudo,
  ponerEnBrazo,
  type EstadoGarrafina,
  ponerFicha,
  puntosFicha,
  type EnLinea,
  type EstadoDomino,
  columnasLibres,
  filaLibre,
  lineaDesde,
  soltarFicha,
  tableroVacioCuatro,
  type TableroCuatro,
} from '@juegos/engine';
import { expect, test } from 'vitest';
import { T } from '../../textos';
import { posicionEjemplo } from '../posicion-tablero';
import { verificador } from './comprobar';
import {
  atraparPlakoto,
  coronaAlPasoDamas,
  CIERRE_ELLOS,
  CIERRE_GARRAFINA,
  DESEMPATES_POQUER,
  JUGADAS_POQUER_EJEMPLO,
  APUESTA_DUDAR,
  CASOS_DUDAR,
  resultadoDudar,
  puntosTurnoFarkle,
  TURNO_FARKLE,
  finalCerdo,
  FINAL_CERDO,
  puntosTurnoCerdo,
  TURNO_CERDO,
  CIERRE_MATADOR,
  CIERRE_NOSOTROS,
  EXTREMOS_SUMA_MATADOR,
  MANO_SUMA_MATADOR,
  MANO_DONDE_TREN,
  MANOS_GANA_PIERDE,
  MESA_DONDE_TREN,
  FICHAS_PUNTOS,
  JUGADAS_GENERALA,
  JUGADAS_YACHT,
  enroques960,
  filasSalidas,
  partidaPastor,
  TABLERO,
} from './tablero';

const tablero = verificador(TABLERO);

/** ¿Gana en el acto quien juega `asiento` en alguna columna? */
const ganaEnElActo = (t: TableroCuatro, asiento: number) =>
  columnasLibres(t).some((c) => {
    const { tablero: nuevo, casilla } = soltarFicha(t, c, asiento);
    return lineaDesde(nuevo, casilla).length > 0;
  });

test('4 en raya: la jugada que gana y la que tapa la línea del rival', () => {
  const linea = tablero.ejemplo('cuatroEnRaya', 'linea', 'tablero');
  const p1 = posicionEjemplo(linea);
  expect(p1.turno).toBe(0);
  const gana = soltarFicha(p1.tablero, linea.marcada, p1.turno);
  expect(lineaDesde(gana.tablero, gana.casilla)).toHaveLength(4);

  const bloquear = tablero.ejemplo('cuatroEnRaya', 'bloquear', 'tablero');
  const p2 = posicionEjemplo(bloquear);
  // Las rojas no ganan en el acto, las amarillas sí ganarían en la columna marcada.
  expect(ganaEnElActo(p2.tablero, p2.turno)).toBe(false);
  const suya = soltarFicha(p2.tablero, bloquear.marcada, 1 - p2.turno);
  expect(lineaDesde(suya.tablero, suya.casilla).length).toBeGreaterThan(0);
  // Tras taparla, las amarillas ya no ganan en el acto.
  const tapada = soltarFicha(p2.tablero, bloquear.marcada, p2.turno).tablero;
  expect(ganaEnElActo(tapada, 1 - p2.turno)).toBe(false);
});

test('Reversi: la jugada marcada voltea en dos direcciones', () => {
  const e = tablero.ejemplo('reversi', 'voltear', 'tablero');
  const p = posicionEjemplo(e);
  expect(p.turno).toBe(0);
  const inicial = reversi.crear({ negras: 0 }, 'x');
  if (!inicial.ok) throw new Error(inicial.error);
  const legales = reversi.accionesLegales({ ...inicial.valor, tablero: p.tablero, turno: 0 }, 0);
  expect(legales).toContainEqual({ tipo: 'poner', casilla: e.marcada });
  const volteadas = volteadasReversi(p.tablero, e.marcada, 0);
  expect(volteadas).toHaveLength(2);
  // Una en la misma fila y otra en otra fila: dos direcciones.
  const filas = new Set(volteadas.map((i) => Math.floor(i / 8)));
  expect(filas.size).toBe(2);
});

test('Molino: la ficha marcada cierra un molino y obliga a quitar', () => {
  const e = tablero.ejemplo('molino', 'molino', 'tablero');
  const p = posicionEjemplo(e);
  expect(p.turno).toBe(0);
  const inicial = molino.crear({ empieza: 0, volar: true }, 'x');
  if (!inicial.ok) throw new Error(inicial.error);
  const antes = { ...inicial.valor, puntos: p.tablero, porPoner: [7, 7], turno: 0 };
  const tras = molino.transicion(antes, 0, { tipo: 'poner', punto: e.marcada });
  expect(tras.quitando).toBe(0);
  expect(molino.accionesLegales(tras, 0).every((a) => a.tipo === 'quitar')).toBe(true);
});

test('Damas: con una captura de una pieza y otra de dos, solo vale la de dos', () => {
  const e = tablero.ejemplo('damas', 'mayoria', 'tabla');
  expect(e.filas).toHaveLength(2);
  // La posición del ejemplo: c3 puede llevarse d4 y f6; a5 solo puede llevarse b6.
  const inicial = damas.crear({ variante: 'espanola', blancas: 0 }, 'x');
  if (!inicial.ok) throw new Error(inicial.error);
  const c = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;
  const piezas = new Array<{ duenio: number; dama: boolean } | null>(64).fill(null);
  for (const n of ['c3', 'a5']) piezas[c(n)] = { duenio: 0, dama: false };
  for (const n of ['d4', 'f6', 'b6']) piezas[c(n)] = { duenio: 1, dama: false };
  const legales = damas.accionesLegales({ ...inicial.valor, tablero: piezas, turno: 0 }, 0);
  expect(legales).toHaveLength(1);
  expect(legales[0]!.capturadas).toHaveLength(2);
});

test('Damas: el peón ruso corona en mitad de la captura y sigue; el brasileño no', () => {
  const e = tablero.ejemplo('damas', 'alPaso', 'tabla');
  expect(coronaAlPasoDamas()).toEqual([
    { variante: 'brasilena', recorrido: 'c6 → e8', capturadas: 1, corona: true },
    { variante: 'rusa', recorrido: 'c6 → e8 → h5', capturadas: 2, corona: true },
  ]);
  expect(e.filas).toEqual([
    [
      T.ayuda.ejemplos.damas.alPaso.brasilenas,
      T.ayuda.ejemplos.damas.alPaso.jugada('c6 → e8', 1, true),
    ],
    [
      T.ayuda.ejemplos.damas.alPaso.rusas,
      T.ayuda.ejemplos.damas.alPaso.jugada('c6 → e8 → h5', 2, true),
    ],
  ]);
});

test('Backgammon: un gammon con el cubo en 2 vale 4 y rechazar un doble a 4 cuesta 2', () => {
  const e = tablero.ejemplo('backgammon', 'valor', 'tabla');
  expect(e.filas.map((f) => f[1])).toEqual([1, 4, 12, 2].map((n) => T.ayuda.puntos(n)));
  const r = backgammon.crear(CONFIG_BACKGAMMON_POR_DEFECTO, 'x');
  if (!r.ok) throw new Error(r.error);
  // El asiento 0 saca su última ficha y el rival no ha sacado ninguna: gammon.
  const puntos = new Array<number>(24).fill(0);
  puntos[0] = 1;
  puntos[18] = -15;
  const fin = {
    ...r.valor,
    puntos,
    barra: [0, 0],
    fuera: [14, 0],
    turno: 0,
    fase: 'mover' as const,
    dados: [2, 1],
    cubo: { valor: 2, duenio: 1 },
  };
  expect(
    backgammon.transicion(fin, 0, { tipo: 'mover', pasos: [{ desde: 1, hasta: 0 }] }).marcador,
  ).toEqual([4, 0]);
  const doble = {
    ...r.valor,
    fase: 'tirar' as const,
    dados: [],
    turno: 0,
    cubo: { valor: 2, duenio: 0 },
  };
  const rechazo = backgammon.transicion(backgammon.transicion(doble, 0, { tipo: 'doblar' }), 1, {
    tipo: 'rechazar',
  });
  expect(rechazo.marcador).toEqual([2, 0]);
});

test('Ajedrez: los valores son los de la IA y el pastor acaba en mate', () => {
  const valores = tablero.ejemplo('ajedrez', 'valores', 'tabla');
  expect(valores.filas.map((f) => f[1])).toEqual(
    [1, 3, 3, 5, 9].map((n) => T.ayuda.ejemplos.ajedrez.valores.peones(n)),
  );
  expect([1, 2, 3, 4, 5].map((t) => Math.round(VALOR_PIEZA[t]! / 100))).toEqual([1, 3, 3, 5, 9]);
  const pastor = tablero.ejemplo('ajedrez', 'pastor', 'tabla');
  expect(pastor.filas).toEqual([
    ['1.', 'e4 e5'],
    ['2.', 'Ac4 Cc6'],
    ['3.', 'Dh5 Cf6'],
    ['4.', 'Dxf7#'],
  ]);
  expect(partidaPastor().fin).toEqual({ motivo: 'mate', ganador: 0 });
});

test('Backgammon: las dos salidas del ejemplo son las del motor', () => {
  const e = T.ayuda.ejemplos.backgammon.salidas;
  const fila = (p: number, c: number, n: number) => [
    e.punto(p),
    `${e.clasica}: ${c} · ${e.nackgammon}: ${n}`,
  ];
  expect(filasSalidas()).toEqual([
    fila(24, 2, 2),
    fila(23, 0, 2),
    fila(13, 5, 4),
    fila(8, 3, 3),
    fila(6, 5, 4),
  ]);
  expect(tablero.ejemplo('backgammon', 'salidas', 'tabla').filas).toEqual(filasSalidas());
});

test('Ajedrez 960: los enroques del ejemplo, jugados con el motor', () => {
  const nombre = (i: number) => `${String.fromCharCode(97 + (i & 7))}${(i >> 3) + 1}`;
  expect(
    enroques960().map((r) => [r.notacion, ...r.antes.map(nombre), ...r.despues.map(nombre)]),
  ).toEqual([
    ['O-O-O', 'b1', 'a1', 'c1', 'd1'],
    ['O-O', 'g1', 'h1', 'g1', 'f1'],
    ['O-O', 'f1', 'h1', 'g1', 'f1'],
  ]);
  const ejemplo = tablero.ejemplo('ajedrez', 'enroques960', 'tabla');
  expect(ejemplo.filas[0]).toEqual([
    T.ayuda.ejemplos.ajedrez.enroques960.antes('O-O-O', 'b1', 'a1'),
    T.ayuda.ejemplos.ajedrez.enroques960.despues('c1', 'd1'),
  ]);
});

test('las posiciones de los ejemplos son de partida: sin líneas y con la ficha en su sitio', () => {
  for (const ejemplo of [
    tablero.ejemplo('cuatroEnRaya', 'linea', 'tablero'),
    tablero.ejemplo('cuatroEnRaya', 'bloquear', 'tablero'),
  ]) {
    const { tablero: t } = posicionEjemplo(ejemplo);
    expect(t).not.toEqual(tableroVacioCuatro());
    expect(filaLibre(t, ejemplo.marcada)).not.toBeNull();
    for (let i = 0; i < t.length; i++) if (t[i] !== null) expect(lineaDesde(t, i)).toEqual([]);
  }
});

test('Dominó: los puntos de las fichas y el cierre se calculan como en el motor', () => {
  const puntos = tablero.ejemplo('domino', 'puntos', 'tabla');
  expect(puntos.filas.map(([f]) => f)).toEqual(FICHAS_PUNTOS);
  FICHAS_PUNTOS.forEach((f, i) => expect(puntos.filas[i]![1]).toContain(String(puntosFicha(f))));

  // El mismo cierre en el motor: el 0 pone el 0-6 y nadie puede seguir.
  const tablero0 = tablero.ejemplo('domino', 'cierre', 'tabla');
  const r = domino.crear(CONFIG_DOMINO_POR_DEFECTO, 'ejemplo-cierre');
  if (!r.ok) throw new Error(r.error);
  const linea = (['6-5', '5-4', '4-6', '6-3', '3-2', '2-6', '6-6', '6-1', '1-0'] as const).reduce(
    (l, f) => ponerFicha(l, f, 'der'),
    [] as EnLinea[],
  );
  const e: EstadoDomino = {
    ...r.valor,
    manos: [
      ['0-6', CIERRE_NOSOTROS[0]!],
      CIERRE_ELLOS.slice(0, 2),
      [CIERRE_NOSOTROS[1]!],
      CIERRE_ELLOS.slice(2),
    ],
    linea,
    turno: 0,
    salidaObligada: null,
  };
  const tras = domino.transicion(e, 0, { tipo: 'poner', ficha: '0-6', lado: 'der' });
  const res = tras.resultadosManos[0]!;
  expect(res.motivo).toBe('cierre');
  expect(res.ganador).toBe(0);
  expect(tablero0.filas[2]![1]).toContain(String(res.puntos));
});

test('Dominó: en el Gana-pierde gana quien se queda con más puntos, como en el motor', () => {
  const tabla = tablero.ejemplo('domino', 'ganaPierde', 'tabla');
  const r = domino.crear(
    { ...CONFIG_DOMINO_POR_DEFECTO, jugadores: 3, parejas: false, puntuacion: 'ganaPierde' },
    'ejemplo-gana-pierde',
  );
  if (!r.ok) throw new Error(r.error);
  // El rival 1 domina con el 1-0; tú te quedas con el 6-6 y el 5-4, y el rival 2 con el 3-1.
  const linea = (['2-2', '2-1'] as const).reduce(
    (l, f) => ponerFicha(l, f, 'der'),
    [] as EnLinea[],
  );
  const e: EstadoDomino = {
    ...r.valor,
    manos: [MANOS_GANA_PIERDE[0]!, ['1-0'], MANOS_GANA_PIERDE[2]!],
    linea,
    turno: 1,
    salidaObligada: null,
  };
  const tras = domino.transicion(e, 1, { tipo: 'poner', ficha: '1-0', lado: 'der' });
  const res = tras.resultadosManos[0]!;
  expect(res.motivo).toBe('domino');
  expect(res.quien).toBe(1);
  expect(res.ganador).toBe(0);
  expect(tabla.filas[3]![1]).toContain(`= ${res.puntos}`);
});

test('Matador: lo que se puede poner y el cierre por diferencias, como en el motor', () => {
  const suma = tablero.ejemplo('matador', 'suma', 'tabla');
  EXTREMOS_SUMA_MATADOR.forEach((extremo, i) => {
    const esperadas = MANO_SUMA_MATADOR.filter(
      (f) => esMatadora(f, 6) || numerosFicha(f).includes(7 - extremo),
    );
    expect(suma.filas[i]![1]).toBe(esperadas.join(', '));
  });

  // El mismo cierre en el motor: el 0 pone el 0-2 junto al 5 y deja dos blancos sin matadoras.
  const cierre = tablero.ejemplo('matador', 'cierre', 'tabla');
  const r = matador.crear({ jugadores: 3, puntosPartida: 100 }, 'ejemplo-cierre-matador');
  if (!r.ok) throw new Error(r.error);
  const e: EstadoMatador = {
    ...r.valor,
    manos: [['0-2', ...CIERRE_MATADOR[0]!], CIERRE_MATADOR[1]!, CIERRE_MATADOR[2]!],
    pozo: r.valor.pozo.slice(0, 2),
    linea: [{ ficha: '0-5', izq: 0, der: 5 }],
    turno: 0,
    salidaObligada: null,
  };
  const tras = matador.transicion(e, 0, { tipo: 'poner', ficha: '0-2', lado: 'der' });
  const res = tras.resultadosManos[0]!;
  expect(res.motivo).toBe('cierre');
  expect(res.ganador).toBe(0);
  expect(cierre.filas[3]![1]).toContain(`= ${res.puntos}`);
});

test('Tren mexicano: dónde se puede poner y el doble por cubrir, como en el motor', () => {
  const donde = tablero.ejemplo('trenMexicano', 'donde', 'tabla');
  // En tu tren, en el mexicano y en el abierto del rival 1; nunca en el cerrado del rival 2.
  expect(donde.filas.map((f) => f[1])).toEqual([
    '5-8',
    '9-1',
    '3-6',
    T.ayuda.ejemplos.trenMexicano.donde.ninguna,
  ]);

  const r = trenMexicano.crear({ jugadores: 3, manos: 7 }, 'ejemplo-tren');
  if (!r.ok) throw new Error(r.error);
  const base: EstadoTrenMexicano = { ...r.valor, ...MESA_DONDE_TREN, turno: 0 };
  const e: EstadoTrenMexicano = { ...base, manos: [[...MANO_DONDE_TREN], ['1-1'], ['2-2']] };
  const legales = trenMexicano
    .accionesLegales(e, 0)
    .map((a) => (a.tipo === 'poner' ? `${a.ficha}@${a.tren}` : a.tipo));
  expect(legales.sort()).toEqual(['3-6@1', '5-8@0', '9-1@mexicano']);

  // El doble: con el tren propio en 7, pones el 7-7 y vuelves a jugar, solo en ese tren.
  const tren7 = {
    ...base,
    trenes: [MESA_DONDE_TREN.trenes[2]!, MESA_DONDE_TREN.trenes[1]!, MESA_DONDE_TREN.trenes[0]!],
  };
  const conSiete = trenMexicano.transicion(
    { ...tren7, manos: [['7-7', '7-2', '5-5'], ['7-4'], ['2-2']] },
    0,
    { tipo: 'poner', ficha: '7-7', tren: 0 },
  );
  expect(conSiete.turno).toBe(0);
  expect(trenMexicano.accionesLegales(conSiete, 0)).toEqual([
    { tipo: 'poner', ficha: '7-2', tren: 0 },
  ]);

  // Sin un 7: roba, pasa, su tren queda abierto y el siguiente solo puede cubrir el doble.
  const sinSiete = trenMexicano.transicion(
    { ...tren7, pozo: ['1-3', '0-0'], manos: [['7-7', '5-5'], ['7-4', '9-9', '3-3'], ['2-2']] },
    0,
    { tipo: 'poner', ficha: '7-7', tren: 0 },
  );
  expect(trenMexicano.accionesLegales(sinSiete, 0)).toEqual([{ tipo: 'robar' }]);
  const robada = trenMexicano.transicion(sinSiete, 0, { tipo: 'robar' });
  expect(trenMexicano.accionesLegales(robada, 0)).toEqual([{ tipo: 'pasar' }]);
  const pasada = trenMexicano.transicion(robada, 0, { tipo: 'pasar' });
  expect(pasada.trenes[0]!.abierto).toBe(true);
  expect(pasada.turno).toBe(1);
  expect(trenMexicano.accionesLegales(pasada, 1)).toEqual([
    { tipo: 'poner', ficha: '7-4', tren: 0 },
  ]);
  expect(tablero.ejemplo('trenMexicano', 'doble', 'tabla').filas).toHaveLength(4);
});

test('Garrafina: dónde se puede poner y la cruz cerrada, como en el motor', () => {
  const donde = tablero.ejemplo('garrafina', 'donde', 'tabla');
  // En tu brazo y en el libre del vecino de la izquierda; nunca en el libre de la derecha ni en un cerrado.
  const ninguna = T.ayuda.ejemplos.garrafina.donde.ninguna;
  expect(donde.filas.map((f) => f[1])).toEqual(['2-3', '5-0', ninguna, ninguna]);

  // A 3, con todos los brazos cerrados: tú pasas, la cruz se cierra y ganas con menos puntos.
  const cierre = tablero.ejemplo('garrafina', 'cierre', 'tabla');
  const r = garrafina.crear({ jugadores: 3, puntosPartida: 100 }, 'ejemplo-garrafina');
  if (!r.ok) throw new Error(r.error);
  const brazo = (f: '6-0' | '6-1' | '6-2') => ({
    fichas: ponerEnBrazo({ fichas: [], libre: false }, f, '6-6'),
    libre: false,
  });
  const e: EstadoGarrafina = {
    ...r.valor,
    centro: '6-6',
    fase: 'jugar',
    turno: 0,
    brazos: [brazo('6-0'), brazo('6-1'), brazo('6-2')],
    manos: CIERRE_GARRAFINA.map((m) => [...m]),
    pasesSeguidos: 2,
  };
  expect(garrafina.accionesLegales(e, 0)).toEqual([{ tipo: 'pasar' }]);
  const tras = garrafina.transicion(e, 0, { tipo: 'pasar' });
  const res = tras.resultadosManos[0]!;
  expect(res.motivo).toBe('cierre');
  expect(res.ganador).toBe(0);
  expect(cierre.filas[3]![1]).toContain(`= ${res.puntos}`);
});

test('Póquer de dados: las jugadas en orden y los desempates, como en el motor', () => {
  const jugadas = tablero.ejemplo('poquerDados', 'jugadas', 'tabla');
  // Una de cada jugada, de menor a mayor.
  expect(JUGADAS_POQUER_EJEMPLO.map((d) => valorJugadaPoquer(d, false).jugada)).toEqual([
    ...JUGADAS_POQUER,
  ]);
  for (let i = 1; i < JUGADAS_POQUER_EJEMPLO.length; i++) {
    expect(
      compararJugadasPoquer(JUGADAS_POQUER_EJEMPLO[i]!, JUGADAS_POQUER_EJEMPLO[i - 1]!, false),
    ).toBeGreaterThan(0);
  }
  expect(jugadas.filas[0]![0]).toBe('A Q J 10 9');
  expect(jugadas.filas[2]![1]).toBe('Doble pareja de A y 9');

  const desempate = tablero.ejemplo('poquerDados', 'desempate', 'tabla');
  const textos = T.ayuda.ejemplos.poquerDados.desempate;
  // Las tres primeras parejas las gana la primera jugada; la última es un empate.
  DESEMPATES_POQUER.forEach(([a, b], i) => {
    expect(valorJugadaPoquer(a, false).jugada).toBe(valorJugadaPoquer(b, false).jugada);
    const d = compararJugadasPoquer(a, b, false);
    expect(Math.sign(d)).toBe(i < 3 ? 1 : 0);
  });
  expect(desempate.filas[0]![1]).toBe(textos.ganaPrimero('Trío de K'));
  expect(desempate.filas[3]![1]).toBe(textos.empate);
});

test('Dudo: las subidas, la cuenta con los ases y quién pierde el dado, como en el motor', () => {
  const subidas = tablero.ejemplo('dudo', 'subidas', 'tabla');
  const t = T.ayuda.ejemplos.dudo;
  // Las de la spec: subir el número, pasar a ases y volver de ases.
  expect(subidas.filas.map((f) => f[1])).toEqual(
    [true, true, false, true, false, true, false, true].map((si) =>
      si ? t.subidas.si : t.subidas.no,
    ),
  );
  expect(subidas.filas[3]![0]).toBe(t.subidas.fila('5 cuatros', '3 ases'));

  const contar = tablero.ejemplo('dudo', 'contar', 'tabla');
  expect(contar.filas.map((f) => f[1])).toEqual(['5', '4', '2', '3']);

  // Quién pierde o recupera un dado, jugando la ronda en el motor con esa mesa.
  const dudar = tablero.ejemplo('dudo', 'dudar', 'tabla');
  CASOS_DUDAR.forEach(([accion, hay], i) => {
    const r = dudo.crear({ jugadores: 2, calzar: true }, 'ejemplo-dudo');
    if (!r.ok) throw new Error(r.error);
    // El asiento 0 tiene `hay` cuatros (sin ases) entre los dos, y apuesta; el 1 duda o calza.
    const todos = [...Array<number>(hay).fill(4), ...Array<number>(10 - hay).fill(6)];
    const conMesa: EstadoDudo = {
      ...r.valor,
      dados: [todos.slice(0, 5), todos.slice(5, 9)],
    };
    const tras = dudo.transicion(
      dudo.transicion(conMesa, 0, { tipo: 'apostar', ...APUESTA_DUDAR }),
      1,
      { tipo: accion },
    );
    const ronda = tras.resultadosRondas.at(-1)!;
    expect(ronda.hay).toBe(Math.min(hay, 9));
    const esperado =
      ronda.gana === 1
        ? t.dudar.calzaBien
        : ronda.pierde === 1
          ? accion === 'dudar'
            ? t.dudar.pierdeDuda
            : t.dudar.calzaMal
          : t.dudar.pierdeApuesta;
    expect(resultadoDudar(accion, hay)).toBe(esperado);
    expect(dudar.filas[i]![1]).toBe(esperado);
  });
});

test('Generala: lo que vale cada jugada y el full servido, como en el motor', () => {
  const jugadas = tablero.ejemplo('generala', 'jugadas', 'tabla');
  const r = generala.crear(CONFIG_GENERALA_POR_DEFECTO, 'ejemplo-generala');
  if (!r.ok) throw new Error(r.error);
  JUGADAS_GENERALA.forEach(([dados, categoria], i) => {
    // Apuntando esos dados en la segunda tirada, el motor apunta lo mismo que dice la tabla.
    const tras = generala.transicion({ ...r.valor, dados, tiradas: 2 }, 0, {
      tipo: 'anotar',
      categoria,
    });
    expect(jugadas.filas[i]![1]).toBe(T.ayuda.puntos(tras.hojas[0]![categoria]!));
  });
  const servida = tablero.ejemplo('generala', 'servida', 'tabla');
  const full = (tiradas: number) =>
    generala.transicion({ ...r.valor, dados: [3, 3, 5, 5, 5], tiradas }, 0, {
      tipo: 'anotar',
      categoria: 'full',
    }).hojas[0]!.full!;
  expect(servida.filas.map((f) => f[1])).toEqual([
    T.ayuda.puntos(full(2)),
    T.ayuda.puntos(full(1)),
  ]);
  expect(full(1) - full(2)).toBe(5);
});

test('Yacht: lo que vale cada jugada en sus casillas, como en el motor', () => {
  const yacht = tablero.ejemplo('generala', 'yacht', 'tabla');
  const r = generala.crear({ jugadores: 2, servidaGana: true, reglas: 'yacht' }, 'ejemplo-yacht');
  if (!r.ok) throw new Error(r.error);
  JUGADAS_YACHT.forEach(([dados, categoria], i) => {
    const tras = generala.transicion({ ...r.valor, dados, tiradas: 1 }, 0, {
      tipo: 'anotar',
      categoria,
    });
    expect(yacht.filas[i]![1]).toBe(T.ayuda.puntos(tras.hojas[0]![categoria]!));
  });
  expect(yacht.filas.map((f) => f[1])).toEqual(
    [21, 16, 30, 30, 17, 50].map((n) => T.ayuda.puntos(n)),
  );
});

test('Farkle: la puntuación y el turno con farkle, como en el motor', () => {
  const puntuacion = tablero.ejemplo('farkle', 'puntuacion', 'tabla');
  expect(puntuacion.filas.map((f) => f[1])).toEqual([
    ...['100', '50', '150', '200', '600', '1.000', '1.100', '250', '1.000'],
    T.ayuda.ejemplos.farkle.puntuacion.no,
  ]);

  // Cada tirada que puntúa: plantarse con lo apartado apunta lo que dice el ejemplo.
  expect(puntosTurnoFarkle()).toEqual([150, 350, null]);
  let puntosTurno = 0;
  TURNO_FARKLE.forEach(({ tirada, aparta }, k) => {
    if (puntosTurnoFarkle()[k] === null) {
      expect(puntuaFarkle(tirada)).toBe(false);
      return;
    }
    const r = farkle.crear({ jugadores: 2, meta: 10000 }, 'ejemplo-farkle');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoFarkle = { ...r.valor, dados: tirada, puntosTurno, entrado: [true, true] };
    const apartar = indicesCanonicosFarkle(tirada, aparta);
    expect(farkle.accionesLegales(e, 0)).toContainEqual({ tipo: 'plantarse', apartar });
    const tras = farkle.transicion(e, 0, { tipo: 'plantarse', apartar });
    expect(tras.marcador[0]).toBe(puntosTurnoFarkle()[k]);
    puntosTurno = tras.marcador[0]!;
  });
  const turno = tablero.ejemplo('farkle', 'turno', 'tabla');
  expect(turno.filas[2]![1]).toBe(T.ayuda.ejemplos.farkle.turno.farkle('350'));
});

test('Cerdo: el turno con un 1 y la última ronda, como en el motor', () => {
  const r = cerdo.crear({ jugadores: 3, meta: 100 }, 'ejemplo-cerdo');
  if (!r.ok) throw new Error(r.error);
  // El turno: cada dado suma hasta el 1, que lo pierde todo.
  expect(puntosTurnoCerdo()).toEqual([4, 10, 13, null]);
  // Cada dado del ejemplo, con el primer azar que lo saca.
  const tirar = (e: EstadoCerdo, dado: number) => {
    for (let i = 0; i < 1000; i++) {
      const tras = cerdo.transicion({ ...e, azar: crearAzar(`d${i}`) }, e.turno, { tipo: 'tirar' });
      if (tras.ultimaAccion!.tirada[0] === dado) return tras;
    }
    throw new Error('No sale ese dado');
  };
  let e: EstadoCerdo = r.valor;
  TURNO_CERDO.forEach((dado, k) => {
    e = tirar(e, dado);
    const total = puntosTurnoCerdo()[k];
    if (total === null) {
      expect(e.ultimaAccion!.perdidos).toBe(13);
      expect(e.turno).toBe(1);
      expect(e.marcador[0]).toBe(0);
    } else {
      expect(e.puntosTurno).toBe(total);
    }
  });
  const turno = tablero.ejemplo('cerdo', 'turno', 'tabla');
  expect(turno.filas[3]![1]).toBe(T.ayuda.ejemplos.cerdo.turno.uno(13));

  // La última ronda: cada uno se planta con lo del ejemplo, en orden.
  let f: EstadoCerdo = { ...r.valor, marcador: [...FINAL_CERDO.antes] };
  FINAL_CERDO.apunta.forEach((apunta, a) => {
    expect(f.turno).toBe(a);
    expect(cerdo.resultado(f)).toBe(null);
    f = cerdo.transicion({ ...f, puntosTurno: apunta, tirado: true }, a, { tipo: 'plantarse' });
  });
  expect(f.marcador).toEqual(finalCerdo().marcador);
  expect(f.llegada).toEqual(finalCerdo().llegada);
  expect(cerdo.resultado(f)!.ganadores).toEqual([finalCerdo().ganador]);
  expect(finalCerdo().ganador).toBe(2);
  const final = tablero.ejemplo('cerdo', 'final', 'tabla');
  expect(final.filas.at(-1)![1]).toBe(T.ayuda.ejemplos.cerdo.final.jugador(3));
});

test('Plakoto: atrapar y soltar como en el motor, y la madre vale 2', () => {
  const e = tablero.ejemplo('plakoto', 'atrapar', 'tabla');
  const E = T.ayuda.ejemplos.plakoto.atrapar;
  expect(e.filas).toEqual([
    ['10/7* 6/5', E.atrapa],
    ['7/4 6/4', E.suelta],
  ]);
  expect(atraparPlakoto().map((j) => [j.atrapo, j.solto])).toEqual([
    [[7], []],
    [[], [7]],
  ]);
  const valor = tablero.ejemplo('plakoto', 'valor', 'tabla');
  expect(valor.filas.map((f) => f[1])).toEqual([1, 2, 2].map((n) => T.ayuda.puntos(n)));
  // Atrapar la madre con el motor: la ficha del 3 cae en el 1, donde está sola la madre del rival.
  const r = plakoto.crear({ puntos: 5 }, 'madre');
  if (!r.ok) throw new Error(r.error);
  const puntos = new Array<number>(24).fill(0);
  puntos[2] = 1;
  puntos[12] = 14;
  puntos[0] = -1;
  puntos[18] = -14;
  const madre = plakoto.transicion(
    { ...r.valor, puntos, turno: 0, fase: 'mover', dados: [2, 5] },
    0,
    { tipo: 'mover', pasos: [{ desde: 3, hasta: 1 }] },
  );
  expect(madre.partidas[0]).toMatchObject({ tipo: 'madre', puntos: 2 });
});

test('Fevga: la primera ficha y la barrera como en el motor', () => {
  const E = T.ayuda.ejemplos.fevga;
  expect(tablero.ejemplo('fevga', 'primera', 'tabla').filas).toEqual([
    ['24/19 19/16', E.primera.vale],
    ['24/19 24/21', E.primera.noVale],
  ]);
  expect(tablero.ejemplo('fevga', 'barrera', 'tabla').filas).toEqual([
    [E.barrera.sinRival, E.barrera.noVale],
    [E.barrera.conRival, E.barrera.vale],
  ]);
  // La segunda ficha también la rechaza la partida: con 5-3 al empezar solo hay un turno.
  const r = fevga.crear({ puntos: 1 }, 'primera');
  if (!r.ok) throw new Error(r.error);
  const legales = fevga.accionesLegales({ ...r.valor, turno: 0, fase: 'mover', dados: [5, 3] }, 0);
  expect(legales).toHaveLength(1);
  const valor = tablero.ejemplo('fevga', 'valor', 'tabla');
  expect(valor.filas.map((f) => f[1])).toEqual([1, 2].map((n) => T.ayuda.puntos(n)));
});

test('todos los ejemplos de tablero están comprobados', () => {
  expect(tablero.sinComprobar()).toEqual([]);
});
