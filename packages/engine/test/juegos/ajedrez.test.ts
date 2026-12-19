import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import {
  ajedrez,
  CONFIG_AJEDREZ_POR_DEFECTO,
  hacer,
  legalesAjedrez,
  notacionAjedrez,
  posicionDe,
  posicionFen,
  posicion960,
  atacada,
  ALFIL,
  REY,
  TORRE,
  type AccionAjedrez,
  type ConfigAjedrez,
  type EstadoAjedrez,
  type LetraPromocion,
  type PosicionAjedrez,
} from '../../src/juegos/ajedrez';
import { describirContrato } from '../contrato/verificar-contrato';

function nueva(config: Partial<ConfigAjedrez> = {}, semilla = 'aj'): EstadoAjedrez {
  const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, ...config }, semilla);
  if (!r.ok) throw new Error(r.error);
  return r.valor;
}

/** Un estado desde un FEN, con las blancas en el asiento 0. */
function fen(texto: string, config: Partial<ConfigAjedrez> = {}): EstadoAjedrez {
  const base = nueva(config);
  const p = posicionFen(texto);
  return { ...base, ...p, posiciones: [] };
}

const c = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;

/** Juega «e2e4» (o «e7e8D») con quien tenga el turno, comprobando que es legal. */
function mover(e: EstadoAjedrez, jugada: string): EstadoAjedrez {
  const desde = c(jugada.slice(0, 2));
  const hasta = c(jugada.slice(2, 4));
  const promocion = jugada[4] as LetraPromocion | undefined;
  const accion: AccionAjedrez = promocion
    ? { tipo: 'mover', desde, hasta, promocion }
    : { tipo: 'mover', desde, hasta };
  const legales = ajedrez.accionesLegales(e, e.turno);
  expect(legales, `${jugada} no es legal`).toContainEqual(accion);
  return ajedrez.transicion(e, e.turno, accion);
}

const jugar = (e: EstadoAjedrez, jugadas: string) => jugadas.split(' ').reduce(mover, e);

const destinos = (e: EstadoAjedrez, desde: string) =>
  ajedrez
    .accionesLegales(e, e.turno)
    .flatMap((a) => (a.tipo === 'mover' && a.desde === c(desde) ? [a.hasta] : []));

function perft(p: PosicionAjedrez, profundidad: number): number {
  if (profundidad === 0) return 1;
  const legales = legalesAjedrez(p);
  if (profundidad === 1) return legales.length;
  let n = 0;
  for (const m of legales) n += perft(hacer(p, m).posicion, profundidad - 1);
  return n;
}

describirContrato(ajedrez, {
  configs: [
    CONFIG_AJEDREZ_POR_DEFECTO,
    { blancas: 1, reloj: 5 },
    { blancas: 'azar', reloj: 0 },
    { blancas: 0, reloj: 0, variante: '960' },
    { blancas: 'azar', reloj: 5, variante: '960' },
  ],
  cartasOcultas: () => [],
  pasosMaximos: 300,
  evitar: (a) => a.tipo === 'rendirse' || a.tipo === 'ofrecerTablas' || a.tipo === 'sinTiempo',
});

describe('Recuento de jugadas (perft)', () => {
  it.each([
    ['inicial', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', [20, 400, 8902]],
    [
      'Kiwipete',
      'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',
      [48, 2039, 97862],
    ],
    ['posición 3', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812]],
    [
      'posición 4',
      'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1',
      [6, 264, 9467],
    ],
    ['posición 5', 'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379]],
  ] as const)('%s', (_n, texto, esperados) => {
    const p = posicionDe(fen(texto));
    esperados.forEach((n, i) => expect(perft(p, i + 1)).toBe(n));
  });
});

describe('Tablero y movimientos del Ajedrez', () => {
  it('posición inicial: 16 piezas cada uno, empiezan las blancas con 20 jugadas', () => {
    const e = nueva();
    expect(e.tablero.filter((p) => p > 0)).toHaveLength(16);
    expect(e.tablero.filter((p) => p < 0)).toHaveLength(16);
    expect(e.turno).toBe(0);
    expect(ajedrez.accionesLegales(e, 0).filter((a) => a.tipo === 'mover')).toHaveLength(20);
    expect(ajedrez.accionesLegales(e, 1)).toEqual([]);
  });

  it('con las blancas en el segundo asiento, empieza el segundo', () => {
    const e = nueva({ blancas: 1 });
    expect(e.turno).toBe(1);
    expect(e.blancas).toBe(1);
  });

  it('un peón en su casilla inicial avanza una o dos', () => {
    expect(destinos(nueva(), 'e2').sort()).toEqual([c('e3'), c('e4')]);
  });

  it('una pieza no salta por encima de otra propia', () => {
    expect(destinos(nueva(), 'c1')).toEqual([]);
    const e = jugar(nueva(), 'd2d4 a7a6');
    expect(destinos(e, 'c1')).toContain(c('h6'));
  });
});

describe('Enroque, captura al paso y promoción', () => {
  it('enroque corto: el rey a g1 y la torre a f1', () => {
    const e = fen('4k3/8/8/8/8/8/8/4K2R w K - 0 1');
    const tras = mover(e, 'e1g1');
    expect(tras.tablero[c('g1')]).toBe(6);
    expect(tras.tablero[c('f1')]).toBe(4);
    expect(tras.tablero[c('h1')]).toBe(0);
    expect(tras.jugadas[0]!.notacion).toBe('O-O');
  });

  it('sin enroque en jaque ni pasando por una casilla atacada', () => {
    expect(destinos(fen('4r1k1/8/8/8/8/8/8/4K2R w K - 0 1'), 'e1')).not.toContain(c('g1'));
    expect(destinos(fen('5rk1/8/8/8/8/8/8/4K2R w K - 0 1'), 'e1')).not.toContain(c('g1'));
  });

  it('se pierde el enroque al mover el rey', () => {
    const e = jugar(fen('4k3/8/8/8/8/8/8/4K2R w K - 0 1'), 'e1f1 e8d8 f1e1 d8e8');
    expect(destinos(e, 'e1')).not.toContain(c('g1'));
  });

  it('captura al paso, solo en la jugada siguiente', () => {
    const e = jugar(nueva(), 'e2e4 a7a6 e4e5 d7d5');
    const tras = mover(e, 'e5d6');
    expect(tras.tablero[c('d5')]).toBe(0);
    expect(tras.jugadas.at(-1)!.notacion).toBe('exd6');
    const tarde = jugar(e, 'h2h3 h7h6');
    expect(destinos(tarde, 'e5')).not.toContain(c('d6'));
  });

  it('promoción: una jugada por cada una de las cuatro piezas', () => {
    const e = fen('8/4P1k1/8/8/8/8/8/4K3 w - - 0 1');
    const promos = ajedrez
      .accionesLegales(e, 0)
      .flatMap((a) => (a.tipo === 'mover' && a.desde === c('e7') ? [a.promocion] : []));
    expect(promos.sort()).toEqual(['A', 'C', 'D', 'T']);
    const tras = mover(e, 'e7e8D');
    expect(tras.tablero[c('e8')]).toBe(5);
    expect(tras.jugadas[0]!.notacion).toBe('e8=D');
  });
});

describe('Jaque y jugadas legales', () => {
  it('una pieza clavada no se mueve', () => {
    expect(destinos(fen('4r1k1/8/8/8/8/8/4N3/4K3 w - - 0 1'), 'e2')).toEqual([]);
  });

  it('en jaque, todas las jugadas lo quitan', () => {
    const e = fen('4k3/8/8/8/8/8/8/r3K3 w - - 0 1');
    const p = posicionDe(e);
    for (const m of legalesAjedrez(p)) {
      const tras = hacer(p, m).posicion;
      const rey = Array.from(tras.b).indexOf(6);
      expect(rey).not.toBe(-1);
    }
    expect(destinos(e, 'e1').sort()).toEqual([c('d2'), c('e2'), c('f2')].sort());
  });
});

describe('Fin de la partida', () => {
  it('jaque mate del pastor', () => {
    const e = jugar(nueva(), 'e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7');
    expect(e.fin).toEqual({ motivo: 'mate', ganador: 0 });
    expect(ajedrez.resultado(e)).toEqual({ ganadores: [0], empate: false });
    expect(ajedrez.accionesLegales(e, 1)).toEqual([]);
  });

  it('rey ahogado', () => {
    const e = mover(fen('7k/8/5Q2/8/8/8/8/K7 w - - 0 1'), 'f6g6');
    expect(e.fin).toEqual({ motivo: 'ahogado', ganador: null });
  });

  it('triple repetición', () => {
    let e = nueva();
    for (let i = 0; i < 2; i++) e = jugar(e, 'g1f3 g8f6 f3g1 f6g8');
    expect(e.fin).toEqual({ motivo: 'repeticion', ganador: null });
  });

  it('regla de los 50 movimientos', () => {
    const e = { ...fen('7k/8/8/8/8/8/R7/K7 w - - 99 1') };
    expect(mover(e, 'a2b2').fin).toEqual({ motivo: 'cincuenta', ganador: null });
  });

  it('material insuficiente tras una captura', () => {
    const e = mover(fen('7k/8/8/8/8/8/1r6/KN6 w - - 0 1'), 'a1b2');
    expect(e.fin).toEqual({ motivo: 'material', ganador: null });
  });
});

describe('Rendirse, tablas y reloj', () => {
  it('rendirse en su turno', () => {
    const e = mover(nueva(), 'e2e4');
    const tras = ajedrez.transicion(e, 1, { tipo: 'rendirse' });
    expect(tras.fin).toEqual({ motivo: 'rendicion', ganador: 0 });
  });

  it('tablas rechazadas: vuelve a tocar al que las ofreció, que no puede repetir la oferta', () => {
    const e = ajedrez.transicion(nueva(), 0, { tipo: 'ofrecerTablas' });
    expect(ajedrez.accionesLegales(e, 0)).toEqual([]);
    expect(ajedrez.accionesLegales(e, 1)).toEqual([
      { tipo: 'aceptarTablas' },
      { tipo: 'rechazarTablas' },
    ]);
    expect(ajedrez.vistaDe(e, 0).turno).toBe(1);
    const rechazadas = ajedrez.transicion(e, 1, { tipo: 'rechazarTablas' });
    const acciones = ajedrez.accionesLegales(rechazadas, 0);
    expect(acciones).not.toContainEqual({ tipo: 'ofrecerTablas' });
    expect(acciones).toContainEqual({ tipo: 'rendirse' });
    // En el turno siguiente ya puede volver a ofrecerlas.
    const despues = jugar(rechazadas, 'e2e4 e7e5');
    expect(ajedrez.accionesLegales(despues, 0)).toContainEqual({ tipo: 'ofrecerTablas' });
  });

  it('tablas aceptadas', () => {
    const e = ajedrez.transicion(nueva(), 0, { tipo: 'ofrecerTablas' });
    expect(ajedrez.transicion(e, 1, { tipo: 'aceptarTablas' }).fin).toEqual({
      motivo: 'acuerdo',
      ganador: null,
    });
  });

  it('sin tiempo: pierde, salvo que el rival no pueda dar mate', () => {
    expect(ajedrez.accionesLegales(nueva(), 0)).not.toContainEqual({ tipo: 'sinTiempo' });
    const torre = fen('7k/8/8/8/8/8/r7/K7 w - - 0 1', { reloj: 5 });
    expect(ajedrez.transicion(torre, 0, { tipo: 'sinTiempo' }).fin).toEqual({
      motivo: 'tiempo',
      ganador: 1,
    });
    const solo = fen('7k/8/8/8/8/8/n7/K7 w - - 0 1', { reloj: 5 });
    expect(ajedrez.transicion(solo, 0, { tipo: 'sinTiempo' }).fin).toEqual({
      motivo: 'tiempo',
      ganador: null,
    });
  });

  it('sin tiempo al contestar unas tablas: pierde quien contesta', () => {
    const sinReloj = ajedrez.transicion(nueva(), 0, { tipo: 'ofrecerTablas' });
    expect(ajedrez.accionesLegales(sinReloj, 1)).not.toContainEqual({ tipo: 'sinTiempo' });
    const torre = fen('7k/8/8/8/8/8/R7/K7 w - - 0 1', { reloj: 5 });
    const ofrecidas = ajedrez.transicion(torre, 0, { tipo: 'ofrecerTablas' });
    expect(ajedrez.accionesLegales(ofrecidas, 1)).toContainEqual({ tipo: 'sinTiempo' });
    expect(ajedrez.accionesLegales(ofrecidas, 0)).toEqual([]);
    const fin = ajedrez.transicion(ofrecidas, 1, { tipo: 'sinTiempo' });
    expect(fin.fin).toEqual({ motivo: 'tiempo', ganador: 0 });
    expect(fin.tablas).toBeNull();
  });
});

describe('Notación', () => {
  it('el mate del pastor en español y en inglés', () => {
    const e = jugar(nueva(), 'e2e4 e7e5 f1c4 b8c6 d1h5 g8f6 h5f7');
    const notas = e.jugadas.map((j) => j.notacion);
    expect(notas).toEqual(['e4', 'e5', 'Ac4', 'Cc6', 'Dh5', 'Cf6', 'Dxf7#']);
    const ingles = { R: 'K', D: 'Q', T: 'R', A: 'B', C: 'N' };
    expect(notas.map((n) => notacionAjedrez(n, ingles))).toEqual([
      'e4',
      'e5',
      'Bc4',
      'Nc6',
      'Qh5',
      'Nf6',
      'Qxf7#',
    ]);
  });

  it('desambigua por columna y por fila, y marca el jaque', () => {
    const e = jugar(nueva(), 'g1f3 a7a6 d2d4 a6a5');
    expect(mover(e, 'b1d2').jugadas.at(-1)!.notacion).toBe('Cbd2');
    const torres = fen('4k3/8/8/R7/8/8/8/R3K3 w - - 0 1');
    expect(mover(torres, 'a1a3').jugadas[0]!.notacion).toBe('T1a3');
    expect(mover(torres, 'a5e5').jugadas[0]!.notacion).toBe('Te5+');
  });
});

describe('Vista del Ajedrez', () => {
  it('es la misma para todos, sin el azar, y dice si hay jaque', () => {
    const e = jugar(nueva(), 'e2e4 f7f6 d1h5');
    const v = ajedrez.vistaDe(e, 1);
    expect(v).not.toHaveProperty('azar');
    expect(v.jaque).toBe(true);
    expect(v.jugadas.at(-1)!.notacion).toBe('Dh5+');
    expect(ajedrez.vistaDe(e, null)).toEqual({ ...v, asiento: null });
  });
});

/** Un estado 960 desde un FEN con las columnas de las torres y del rey de la partida. */
function fen960(texto: string, torres: [number, number], columnaRey: number): EstadoAjedrez {
  return { ...fen(texto, { variante: '960' }), torres, columnaRey, inicio: 0 };
}

describe('Variante 960', () => {
  it('sin la opción, la posición clásica y sin número', () => {
    const e = nueva();
    expect(e.inicio ?? null).toBeNull();
    expect(e.tablero).toEqual(nueva({ variante: 'clasico' }).tablero);
    expect(e.tablero.slice(0, 8)).toEqual(posicion960(518));
  });

  it('la 518 es la clásica y las 960 son distintas y válidas', () => {
    const vistas = new Set<string>();
    for (let n = 0; n < 960; n++) {
      const fila = posicion960(n);
      vistas.add(fila.join(','));
      const alfiles = fila.flatMap((p, col) => (p === ALFIL ? [col % 2] : []));
      expect(alfiles.sort()).toEqual([0, 1]);
      const torres = fila.flatMap((p, col) => (p === TORRE ? [col] : []));
      const rey = fila.indexOf(REY);
      expect(torres[0]! < rey && rey < torres[1]!).toBe(true);
      expect([...fila].sort()).toEqual([2, 2, 3, 3, 4, 4, 5, 6]);
    }
    expect(vistas.size).toBe(960);
  });

  it('posición válida en espejo, con su número, y la misma semilla da la misma', () => {
    fc.assert(
      fc.property(fc.string(), (semilla) => {
        const e = nueva({ variante: '960' }, semilla);
        expect(e.inicio).toBeGreaterThanOrEqual(0);
        expect(e.inicio).toBeLessThan(960);
        const fila = posicion960(e.inicio!);
        expect(e.tablero.slice(0, 8)).toEqual(fila);
        expect(e.tablero.slice(56)).toEqual(fila.map((p) => -p));
        expect(e.tablero.slice(8, 16).every((p) => p === 1)).toBe(true);
        expect(e.torres).toEqual(fila.flatMap((p, col) => (p === TORRE ? [col] : [])));
        expect(e.columnaRey).toBe(fila.indexOf(REY));
        expect(nueva({ variante: '960' }, semilla).inicio).toBe(e.inicio);
        expect(ajedrez.vistaDe(e, null).inicio).toBe(e.inicio);
      }),
      { numRuns: 50 },
    );
  });

  it('semillas distintas dan posiciones distintas', () => {
    const numeros = new Set(
      Array.from({ length: 30 }, (_, i) => nueva({ variante: '960' }, `s${i}`).inicio),
    );
    expect(numeros.size).toBeGreaterThan(20);
  });

  it('sin la variante, la misma semilla da la misma partida que antes', () => {
    const e = nueva({ blancas: 'azar' }, 'misma');
    const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, blancas: 'azar' }, 'misma');
    expect(r.ok && r.valor).toEqual(e);
    expect(Object.keys(e)).not.toContain('inicio');
  });

  it('rechaza otra variante', () => {
    const r = ajedrez.crear({ ...CONFIG_AJEDREZ_POR_DEFECTO, variante: 'x' as never }, 'v');
    expect(r.ok).toBe(false);
  });

  it('recuento de jugadas (perft) de posiciones 960 conocidas', () => {
    const casos = [
      [
        'bqnb1rkr/pp3ppp/3ppn2/2p5/5P2/P2P4/NPP1P1PP/BQ1BNRKR w KQkq - 2 9',
        [5, 7],
        6,
        [21, 528, 12189],
      ],
      [
        '2nnrbkr/p1qppppp/8/1ppb4/6PP/3PP3/PPP2P2/BQNNRBKR w KQkq - 1 9',
        [4, 7],
        6,
        [21, 807, 18002],
      ],
    ] as const;
    for (const [texto, torres, rey, esperados] of casos) {
      const p = posicionDe(fen960(texto, [...torres], rey));
      esperados.forEach((n, i) => expect(perft(p, i + 1), `${texto} ${i + 1}`).toBe(n));
    }
  });

  it('enroque con el rey en su casilla: se queda en g1 y la torre va a f1', () => {
    const e = fen960('6k1/8/8/8/8/8/8/1R4KR w KQ - 0 1', [1, 7], 6);
    const tras = mover(e, 'g1h1');
    expect(tras.tablero[c('g1')]).toBe(REY);
    expect(tras.tablero[c('f1')]).toBe(TORRE);
    expect(tras.tablero[c('h1')]).toBe(0);
    expect(tras.jugadas[0]!.notacion).toBe('O-O');
    expect(tras.capturadas[0]).toEqual([]);
  });

  it('enroque largo con el rey en b1: el rey a c1 y la torre a d1', () => {
    const e = fen960('6k1/8/8/8/8/8/8/RK5R w KQ - 0 1', [0, 7], 1);
    const tras = mover(e, 'b1a1');
    expect(tras.tablero[c('c1')]).toBe(REY);
    expect(tras.tablero[c('d1')]).toBe(TORRE);
    expect(tras.tablero[c('a1')]).toBe(0);
    expect(tras.tablero[c('b1')]).toBe(0);
    expect(tras.jugadas[0]!.notacion).toBe('O-O-O');
  });

  it('sin enroque con una casilla del camino ocupada o atacada', () => {
    const ocupada = fen960('6k1/8/8/8/8/8/8/R4KNR w KQ - 0 1', [0, 7], 5);
    expect(destinos(ocupada, 'f1')).not.toContain(c('h1'));
    const atacada = fen960('6k1/8/8/8/8/8/8/R4K1R b KQ - 0 1', [0, 7], 5);
    const conTorre = {
      ...atacada,
      tablero: atacada.tablero.map((p, i) => (i === c('g8') ? -TORRE : i === c('a8') ? -REY : p)),
    };
    expect(destinos({ ...conTorre, turno: 0 }, 'f1')).not.toContain(c('h1'));
    // Sin estorbos ni ataques, sí; y el rey en f1 puede también ir a g1 sin enrocar.
    const libre = fen960('6k1/8/8/8/8/8/8/R4K1R w KQ - 0 1', [0, 7], 5);
    expect(destinos(libre, 'f1')).toEqual(expect.arrayContaining([c('h1'), c('g1')]));
  });

  it('en partidas 960 al azar, los enroques dejan el rey en g o c y la torre en f o d', () => {
    fc.assert(
      fc.property(fc.string(), fc.array(fc.nat(), { maxLength: 60 }), (semilla, elecciones) => {
        let e = nueva({ variante: '960' }, semilla);
        for (const k of elecciones) {
          if (e.fin) break;
          const movs = ajedrez.accionesLegales(e, e.turno).filter((a) => a.tipo === 'mover');
          const a = movs[k % movs.length]!;
          const antes = e;
          e = ajedrez.transicion(e, e.turno, a);
          const notacion = e.jugadas.at(-1)!.notacion.replace(/[+#]$/, '');
          if (notacion === 'O-O' || notacion === 'O-O-O') {
            const base = a.desde & 56;
            const corto = notacion === 'O-O';
            const s = antes.tablero[a.desde]! > 0 ? 1 : -1;
            expect(e.tablero[base + (corto ? 6 : 2)]).toBe(s * REY);
            expect(e.tablero[base + (corto ? 5 : 3)]).toBe(s * TORRE);
            expect(e.tablero.filter((p) => p !== 0)).toHaveLength(
              antes.tablero.filter((p) => p !== 0).length,
            );
          }
        }
      }),
      { numRuns: 60 },
    );
  });
});

/** El enroque de antes del 960, copiado para comprobar que el clásico no cambia. */
function enroquesAntiguos(p: PosicionAjedrez): number[] {
  const { b, color } = p;
  const s = color === 0 ? 1 : -1;
  const rival = color === 0 ? 1 : 0;
  const base = color === 0 ? 0 : 56;
  const corto = color === 0 ? 1 : 4;
  const largo = color === 0 ? 2 : 8;
  const lista: number[] = [];
  if (b[base + 4] !== s * REY) return lista;
  const ataca = (i: number) => atacada(b, i, rival);
  if (
    p.enroques & corto &&
    b[base + 7] === s * TORRE &&
    b[base + 5] === 0 &&
    b[base + 6] === 0 &&
    !ataca(base + 4) &&
    !ataca(base + 5) &&
    !ataca(base + 6)
  )
    lista.push(base + 4 + ((base + 6) << 6));
  if (
    p.enroques & largo &&
    b[base] === s * TORRE &&
    b[base + 1] === 0 &&
    b[base + 2] === 0 &&
    b[base + 3] === 0 &&
    !ataca(base + 4) &&
    !ataca(base + 3) &&
    !ataca(base + 2)
  )
    lista.push(base + 4 + ((base + 2) << 6));
  return lista;
}

describe('El clásico no cambia con el enroque generalizado', () => {
  it('en partidas clásicas al azar, los enroques son los de antes', () => {
    fc.assert(
      fc.property(fc.string(), fc.array(fc.nat(), { maxLength: 80 }), (semilla, elecciones) => {
        let e = nueva({}, semilla);
        for (const k of elecciones) {
          if (e.fin) break;
          const p = posicionDe(e);
          const legales = legalesAjedrez(p);
          const enroques = legales.filter(
            (m) => Math.abs(p.b[m & 63]!) === REY && Math.abs(((m >> 6) & 63) - (m & 63)) === 2,
          );
          const antiguos = enroquesAntiguos(p).filter((m) => legales.includes(m));
          expect(enroques.sort()).toEqual(antiguos.sort());
          const movs = ajedrez.accionesLegales(e, e.turno).filter((a) => a.tipo === 'mover');
          e = ajedrez.transicion(e, e.turno, movs[k % movs.length]!);
        }
      }),
      { numRuns: 60 },
    );
  });
});
