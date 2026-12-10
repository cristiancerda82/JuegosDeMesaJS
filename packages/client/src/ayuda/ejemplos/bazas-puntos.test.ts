import {
  aplicar,
  crearAzar,
  brisca,
  CONFIG_BRISCA_POR_DEFECTO,
  IAS,
  type EstadoBrisca,
  cartaDeCapote,
  cartasFuera,
  CONFIG_TUTE_POR_DEFECTO,
  CONFIG_GUINOTE_POR_DEFECTO,
  estadoArrastrado,
  guinote,
  crearBaraja,
  tute,
  anotarManilla,
  cartaDeCambio,
  liquidacion,
  cartaDeId,
  cartaGanadora,
  fuerza,
  fuerzaDoppelkopf,
  fuerzaSchafkopf,
  fuerzaSheepshead,
  ganadoraBelote,
  ganadoraDoppelkopf,
  ganadoraJass,
  ganadoraKlaverjas,
  ganadoraSchafkopf,
  ganadoraSchnapsen,
  ganadoraSheepshead,
  ganadoraSkat,
  ganadoraSueca,
  ganadoraTressette,
  ganadoraTysiacha,
  ganaSegundaBezique,
  ganaSegundaEcarte,
  ganaSegundaPiquet,
  conjuntosPiquet,
  esTriunfoSheepshead,
  MATRIMONIO_TYSIACHA,
  matrimoniosEnManoTysiacha,
  puntosCanteBezique,
  puntosCartaJass,
  puntosCartaSueca,
  puntosCartaTysiacha,
  puntosConjuntoPiquet,
  puntosDe,
  puntosSecuenciaPiquet,
  rangoBelote,
  rangoEcarte,
  rangoJass,
  rangoSchnapsen,
  rangoSueca,
  rangoTressette,
  rangoTysiacha,
  roemBaza,
  secuenciasPiquet,
  terciosCartaTressette,
  valorBelote,
  valorSchnapsen,
  VALORES_BRISCA,
  VALORES_BUTIFARRA,
  VALORES_GUINOTE,
  weisJass,
  type IdCarta,
  type PaloFrances,
  type TipoCanteBezique,
  type ValoresBazas,
} from '@juegos/engine';
import { describe, expect, test } from 'vitest';
import type { IdJuego } from '../../sesion/juegos';
import { T } from '../../textos';
import type { EjemploBaza, EjemploCartas } from '../tipos';
import { BAZAS_PUNTOS, CAPOTE_RIVAL_TUTE, CAPOTE_TUTE } from './bazas-puntos';
import { mesaDe, triunfoDe, verificador } from './comprobar';

const v = verificador(BAZAS_PUNTOS);

/** Las cartas van de mayor a menor según `rango`. */
function descendente(cartas: readonly IdCarta[], rango: (c: IdCarta) => number) {
  for (let i = 1; i < cartas.length; i++) {
    expect(rango(cartas[i - 1]!), `${cartas[i - 1]} > ${cartas[i]}`).toBeGreaterThan(
      rango(cartas[i]!),
    );
  }
}

/** Cada carta lleva como etiqueta sus puntos y van de mayor a menor. */
function valores(e: EjemploCartas, puntos: (c: IdCarta) => number, rango: (c: IdCarta) => number) {
  for (const { id, etiqueta } of e.cartas) expect(etiqueta, id).toBe(T.ayuda.puntos(puntos(id)));
  descendente(
    e.cartas.map((c) => c.id),
    rango,
  );
}

/** La carta que el ejemplo resalta es la que gana según el motor. */
function gana(e: EjemploBaza, ganadora: (e: EjemploBaza) => number) {
  expect(ganadora(e), e.descripcion).toBe(e.gana);
}

/** Un cante de Rey y Caballo (o Sota, o Dama) del mismo palo. */
function cante(e: EjemploCartas, valores: readonly [number, number]) {
  const [a, b] = e.cartas.map((c) => cartaDeId(c.id)!);
  expect(a!.palo).toBe(b!.palo);
  expect([a!.valor, b!.valor]).toEqual(valores);
}

const numeroFinal = (texto: string) => Number(/(\d+)\D*$/.exec(texto)![1]);

describe.each([
  ['brisca', VALORES_BRISCA, 'valores'],
  ['tute', VALORES_BRISCA, 'valores'],
  ['guinote', VALORES_GUINOTE, 'valoresGuinote'],
  ['butifarra', VALORES_BUTIFARRA, 'valoresButifarra'],
  ['manilla', VALORES_BUTIFARRA, 'valoresManilla'],
] as [IdJuego, ValoresBazas, string][])('%s', (juego, tabla, clave) => {
  test('valores y baza', () => {
    valores(
      v.ejemplo(juego, clave, 'cartas'),
      (c) => puntosDe(c, tabla),
      (c) => fuerza(c, tabla),
    );
    gana(v.ejemplo(juego, 'baza', 'baza'), (e) => {
      const triunfo = triunfoDe(e) as Parameters<typeof cartaGanadora>[1];
      return cartaGanadora(mesaDe(e), triunfo, tabla).asiento;
    });
  });
});

test('Brisca al revés: la IA echa la única carta que pierde y la baza es del rival', () => {
  const e = v.ejemplo('brisca', 'alReves', 'baza');
  gana(e, (b) => cartaGanadora(mesaDe(b), triunfoDe(b) as 'copas').asiento);
  // La mano del ejemplo, con el rival saliendo, y la decisión de la IA normal.
  const creado = brisca.crear({ ...CONFIG_BRISCA_POR_DEFECTO, alReves: true }, 'guia');
  if (!creado.ok) throw new Error(creado.error);
  const manos = [
    ['oros-3', 'bastos-2', 'bastos-4'],
    ['oros-1', 'copas-10', 'espadas-4'],
  ] as IdCarta[][];
  const fuera = new Set<IdCarta>([...manos.flat(), 'copas-4']);
  let estado: EstadoBrisca = {
    ...creado.valor,
    manos,
    muestra: 'copas-4',
    triunfo: 'copas',
    mazo: creado.valor.mazo.filter((c) => !fuera.has(c)).slice(0, 4),
    turno: 0,
  };
  const paso = (asiento: number, accion: Parameters<typeof brisca.transicion>[2]) => {
    const r = aplicar(brisca, estado, asiento, accion);
    if (!r.ok) throw new Error(r.error);
    estado = r.valor;
  };
  paso(0, { tipo: 'jugar', carta: e.jugadas[0]!.id });
  const { accion } = IAS.brisca.normal.decidir(
    brisca.vistaDe(estado, 1),
    brisca.accionesLegales(estado, 1),
    crearAzar('x'),
  );
  expect(accion).toEqual({ tipo: 'jugar', carta: e.jugadas[1]!.id });
  paso(1, accion);
  expect(estado.ultimaBaza!.ganador).toBe(e.gana);
});

test('cantes de Rey y Caballo, Rey y Sota, K y Q', () => {
  cante(v.ejemplo('tute', 'cante', 'cartas'), [12, 11]);
  cante(v.ejemplo('guinote', 'canteGuinote', 'cartas'), [12, 10]);
  cante(v.ejemplo('schnapsen', 'cante', 'cartas'), [13, 12]);
  const belote = v.ejemplo('belote', 'belote', 'cartas');
  cante(belote, [13, 12]);
  expect(cartaDeId(belote.cartas[0]!.id)!.palo).toBe(
    triunfoDe(v.ejemplo('belote', 'baza', 'baza')),
  );
});

test('Tressette: orden, tercios y baza', () => {
  const e = v.ejemplo('tressette', 'orden', 'cartas');
  descendente(
    e.cartas.map((c) => c.id),
    rangoTressette,
  );
  const etiqueta = { 3: '1', 1: '⅓', 0: '0' } as Record<number, string>;
  for (const { id, etiqueta: et } of e.cartas)
    expect(et, id).toBe(etiqueta[terciosCartaTressette(id)]);
  gana(v.ejemplo('tressette', 'baza', 'baza'), (b) => ganadoraTressette(mesaDe(b)).asiento);
});

test.each(['schnapsen', 'sixtySix'] as const)('%s: valores y baza', (juego) => {
  valores(v.ejemplo(juego, 'valores', 'cartas'), valorSchnapsen, rangoSchnapsen);
  gana(
    v.ejemplo(juego, 'baza', 'baza'),
    (e) => ganadoraSchnapsen(mesaDe(e), triunfoDe(e) as PaloFrances).asiento,
  );
});

test('Belote: el triunfo y la baza', () => {
  valores(
    v.ejemplo('belote', 'triunfo', 'cartas'),
    (c) => valorBelote(c, 'corazones'),
    (c) => rangoBelote(c, 'corazones'),
  );
  gana(
    v.ejemplo('belote', 'baza', 'baza'),
    (e) => ganadoraBelote(mesaDe(e), triunfoDe(e) as PaloFrances).asiento,
  );
});

test('Klaverjas: la baza y el roem', () => {
  gana(
    v.ejemplo('klaverjas', 'baza', 'baza'),
    (e) => ganadoraKlaverjas(mesaDe(e), triunfoDe(e) as PaloFrances).asiento,
  );
  for (const fila of v.ejemplo('klaverjas', 'roem', 'jugadas').filas) {
    expect(roemBaza(fila.cartas, 'corazones'), fila.nombre).toBe(numeroFinal(fila.nombre));
  }
});

test('Jass: el triunfo, la baza en Obenabe y los weis', () => {
  valores(
    v.ejemplo('jass', 'triunfo', 'cartas'),
    (c) => puntosCartaJass(c, 'corazones'),
    (c) => rangoJass(c, 'corazones'),
  );
  const baza = v.ejemplo('jass', 'baza', 'baza');
  expect(baza.triunfo).toBeUndefined();
  gana(baza, (e) => ganadoraJass(mesaDe(e), 'obenabe').asiento);
  for (const fila of v.ejemplo('jass', 'weis', 'jugadas').filas) {
    expect(
      weisJass(fila.cartas).map((w) => w.puntos),
      fila.nombre,
    ).toEqual([numeroFinal(fila.nombre)]);
  }
});

test('Sueca: valores y baza', () => {
  valores(v.ejemplo('sueca', 'valores', 'cartas'), puntosCartaSueca, rangoSueca);
  gana(
    v.ejemplo('sueca', 'baza', 'baza'),
    (e) => ganadoraSueca(mesaDe(e), triunfoDe(e) as PaloFrances).asiento,
  );
});

test('Bezique: los cantes y la baza de cartas iguales', () => {
  const tipos: Record<string, TipoCanteBezique> = {
    Matrimonio: 'matrimonio',
    Bézique: 'bezique',
    'Cuatro Ases': 'cuatroA',
    'Escalera de triunfo': 'escalera',
  };
  for (const fila of v.ejemplo('bezique', 'cantes', 'jugadas').filas) {
    const tipo = tipos[fila.nombre.split(':')[0]!]!;
    expect(puntosCanteBezique(tipo, fila.cartas, 'picas'), fila.nombre).toBe(
      numeroFinal(fila.nombre),
    );
  }
  gana(v.ejemplo('bezique', 'baza', 'baza'), (e) =>
    ganaSegundaBezique(e.jugadas[0]!.id, e.jugadas[1]!.id, triunfoDe(e) as PaloFrances) ? 1 : 0,
  );
});

test('Skat: las J y la baza', () => {
  const jotas = v.ejemplo('skat', 'jotas', 'cartas').cartas.map((c) => c.id);
  for (let i = 1; i < jotas.length; i++) {
    const mesa = [
      { asiento: 0, carta: jotas[i]! },
      { asiento: 1, carta: jotas[i - 1]! },
    ];
    expect(ganadoraSkat(mesa, 'corazones').asiento).toBe(1);
  }
  gana(
    v.ejemplo('skat', 'baza', 'baza'),
    (e) => ganadoraSkat(mesaDe(e), triunfoDe(e) as PaloFrances).asiento,
  );
});

test('Doppelkopf, Schafkopf y Sheepshead: los triunfos y la baza', () => {
  const triunfos = (juego: IdJuego) =>
    v.ejemplo(juego, 'triunfos', 'jugadas').filas.flatMap((f) => f.cartas);
  descendente(triunfos('doppelkopf'), (c) => fuerzaDoppelkopf(c, 'normal'));
  gana(
    v.ejemplo('doppelkopf', 'baza', 'baza'),
    (e) => ganadoraDoppelkopf(mesaDe(e), 'normal').asiento,
  );

  const rufspiel = { tipo: 'rufspiel', palo: 'treboles' } as const;
  descendente(triunfos('schafkopf'), (c) => fuerzaSchafkopf(c, rufspiel));
  gana(
    v.ejemplo('schafkopf', 'baza', 'baza'),
    (e) => ganadoraSchafkopf(mesaDe(e), rufspiel).asiento,
  );

  expect(triunfos('sheepshead').every(esTriunfoSheepshead)).toBe(true);
  expect(triunfos('sheepshead')).toHaveLength(14);
  descendente(triunfos('sheepshead'), fuerzaSheepshead);
  gana(v.ejemplo('sheepshead', 'baza', 'baza'), (e) => ganadoraSheepshead(mesaDe(e)).asiento);
});

test('Tysiacha: valores, matrimonios y baza sin triunfo', () => {
  valores(v.ejemplo('tysiacha', 'valores', 'cartas'), puntosCartaTysiacha, rangoTysiacha);
  for (const fila of v.ejemplo('tysiacha', 'matrimonios', 'jugadas').filas) {
    const [palo] = matrimoniosEnManoTysiacha(fila.cartas);
    expect(MATRIMONIO_TYSIACHA[palo!], fila.nombre).toBe(numeroFinal(fila.nombre));
  }
  gana(v.ejemplo('tysiacha', 'baza', 'baza'), (e) => ganadoraTysiacha(mesaDe(e), null).asiento);
});

test('Piquet: las declaraciones y la baza', () => {
  const [punto, secuencia, cuatro, tres] = v.ejemplo('piquet', 'declaraciones', 'jugadas').filas;
  expect(new Set(punto!.cartas.map((c) => cartaDeId(c)!.palo)).size).toBe(1);
  expect(numeroFinal(punto!.nombre)).toBe(punto!.cartas.length);
  expect(secuenciasPiquet(secuencia!.cartas).map((s) => s.length)).toEqual([5]);
  expect(puntosSecuenciaPiquet(5)).toBe(numeroFinal(secuencia!.nombre));
  for (const fila of [cuatro!, tres!]) {
    const [conjunto] = conjuntosPiquet(fila.cartas);
    expect(puntosConjuntoPiquet(conjunto!.length), fila.nombre).toBe(numeroFinal(fila.nombre));
  }
  gana(v.ejemplo('piquet', 'baza', 'baza'), (e) =>
    ganaSegundaPiquet(e.jugadas[0]!.id, e.jugadas[1]!.id) ? 1 : 0,
  );
});

test('Écarté: el orden y la baza', () => {
  descendente(
    v.ejemplo('ecarte', 'orden', 'cartas').cartas.map((c) => c.id),
    rangoEcarte,
  );
  gana(v.ejemplo('ecarte', 'baza', 'baza'), (e) =>
    ganaSegundaEcarte(e.jugadas[0]!.id, e.jugadas[1]!.id, triunfoDe(e) as PaloFrances) ? 1 : 0,
  );
});

test('Manilla: la puntuación del ejemplo, como la anota el motor', () => {
  const e = v.ejemplo('manilla', 'puntuacion', 'tabla');
  const fila = (nombre: string) => Number(e.filas.find(([n]) => n === nombre)![1]);
  const { anotados, pinteAnotado } = anotarManilla(
    [fila('Cartas y bazas'), 72 - fila('Cartas y bazas')],
    [0, 0],
    0,
    'oros-9',
    40,
  );
  expect(pinteAnotado).toBe(true);
  expect(fila('Lo que pasa de 36') + fila('El pinte, la manilla')).toBe(anotados[0]);
  expect(fila('Se anota')).toBe(anotados[0]);
});

test('Cuarenta y tres: la baza, el cambio de la muestra y la liquidación', () => {
  const b = v.ejemplo('cuarentaYTres', 'baza', 'baza');
  gana(b, (e) => {
    const triunfo = triunfoDe(e) as Parameters<typeof cartaGanadora>[1];
    return cartaGanadora(mesaDe(e), triunfo).asiento;
  });
  expect(b.jugadas.reduce((s, j) => s + puntosDe(j.id), 0)).toBe(21);
  const palabras: Record<string, number> = { As: 1, Sota: 10 };
  const carta = (texto: string) => {
    const [, valor, palo] = /^(\S+) de (\S+)$/.exec(texto)!;
    return `${palo}-${palabras[valor!] ?? Number(valor)}` as IdCarta;
  };
  for (const [muestra, con] of v.ejemplo('cuarentaYTres', 'cambio', 'tabla').filas) {
    const cambio = cartaDeCambio(carta(muestra));
    expect(cambio === carta(muestra) ? 'No se puede cambiar' : con, muestra).toBe(con);
    if (con !== 'No se puede cambiar') expect(cambio, muestra).toBe(carta(con));
  }
  for (const [tantos, cuentas] of v.ejemplo('cuarentaYTres', 'liquidacion', 'tabla').filas) {
    const valores = tantos.split(/, | y /).map(Number);
    expect(
      valores.reduce((s, x) => s + x, 0),
      tantos,
    ).toBe(129);
    const signo = (n: number) => (n > 0 ? `+${n}` : `−${-n}`);
    const [x, y, z] = valores.map(liquidacion).map(signo);
    expect(cuentas, tantos).toBe(`${x}, ${y} y ${z}`);
  }
});

test('Guiñote arrastrado: sin el palo hay que pisar el fallo, y gana quien lo pisa', () => {
  const ejemplo = v.ejemplo('guinote', 'arrastrado', 'baza');
  expect(triunfoDe(ejemplo)).toBe('oros');
  gana(ejemplo, (e) => cartaGanadora(mesaDe(e), 'oros', VALORES_GUINOTE).asiento);
  const r = guinote.crear(
    { ...CONFIG_GUINOTE_POR_DEFECTO, jugadores: 3, modalidad: 'arrastrado' },
    'ej',
  );
  if (!r.ok) throw new Error(r.error);
  if (!estadoArrastrado(r.valor)) throw new Error('no es el arrastrado');
  const [as, dos, cuatro] = ejemplo.jugadas.map((j) => j.id);
  // Izquierda (asiento 2) no tiene espadas: el 4 de oros, que pisa el 2, y otras de bastos.
  const estado = {
    ...r.valor,
    triunfo: 'oros' as const,
    turno: 2,
    mesa: [
      { asiento: 0, carta: as! },
      { asiento: 1, carta: dos! },
    ],
    manos: [['copas-5'], ['copas-6'], [cuatro!, 'bastos-1', 'bastos-12']] as IdCarta[][],
  };
  const legales = guinote.accionesLegales(estado, 2);
  expect(legales).toEqual([{ tipo: 'jugar', carta: cuatro }]);
  // El contrafallo solo libra a quien no puede pisar: aquí el 4 sigue siendo obligado.
  const libre = { ...estado, config: { ...estado.config, sobrefalloLibre: true } };
  expect(guinote.accionesLegales(libre, 2)).toEqual(legales);
});

test('el capote del Tute habanero es seguro', () => {
  const ejemplo = v.ejemplo('tute', 'capote', 'cartas');
  const mia = ejemplo.cartas.map((c) => c.id);
  expect(mia).toEqual([...CAPOTE_TUTE]);
  const r = tute.crear({ ...CONFIG_TUTE_POR_DEFECTO, modalidad: 'habanero' }, 'capote');
  if (!r.ok) throw new Error(r.error);
  const jugadas = cartasFuera(crearBaraja('espanola40'), CAPOTE_TUTE, CAPOTE_RIVAL_TUTE);
  const vista = {
    ...tute.vistaDe(r.valor, 0),
    miMano: [...CAPOTE_TUTE],
    mazo: 0,
    muestra: null,
    triunfo: 'oros' as const,
    mesa: [],
    bazas: [6, 6],
    jugadas,
  };
  expect(cartaDeCapote(vista)).not.toBeNull();
  // Con un solo oro en la mano del rival ya no es seguro.
  const conTriunfo = cartasFuera(jugadas, ['oros-1']);
  expect(cartaDeCapote({ ...vista, jugadas: conTriunfo, miMano: vista.miMano })).toBeNull();
});

test('todos los ejemplos de las bazas por puntos están comprobados', () => {
  expect(v.sinComprobar()).toEqual([]);
});
