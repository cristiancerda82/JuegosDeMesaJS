import {
  aplicar,
  CONFIG_MUS_POR_DEFECTO,
  mus,
  type AccionMus,
  type EstadoMus,
  cargaA,
  cumpleEleusis,
  REGLAS_SENCILLAS_ELEUSIS,
  reglasPosiblesEleusis,
  poderTamalou,
  puntuarRondaTamalou,
  vaACasilla,
  type CartaCrapette,
} from '@juegos/engine';
import {
  burroBazas,
  cartasLegalesRams,
  ganadoraRams,
  rams,
  cuatroSeises,
  encajaCuatroSeises,
  posicionCuatroSeises,
  casaOchoLoco,
  CONFIG_BURRO_BAZAS_POR_DEFECTO,
  ganadoraBurroBazas,
  descartePokerCinco,
  esGiley,
  mejorManoOmaha,
  omaha,
  categoriaFila,
  compararPokerChino,
  esFaltaPokerChino,
  giley,
  CONFIG_GILEY_POR_DEFECTO,
  puntosGiley,
  encajaEnMesa,
  encajaKings,
  encajaSevens,
  esBlackjack,
  esReyKings,
  esSieteYMediaNatural,
  ganaDurak,
  jugadaBigTwo,
  mejorManoPoker,
  pares,
  posicionCinquillo,
  puedeIr,
  puntosCartaBlackjack,
  puntosEnvit,
  puntosJuego,
  puntosOchoLoco,
  rango,
  rangoCulo,
  rangoTruc,
  sonCuatroIguales,
  superaCulo,
  treintaYUno,
  valorBigTwo,
  valorBlackjack,
  valorCarta,
  valorManoTreinta,
  valorMentiroso,
  valorSevens,
  type IdCarta,
  type MesaCinquillo,
  type MesaSevens,
  type PaloEspanol,
  type PaloFrances,
} from '@juegos/engine';
import { expect, test } from 'vitest';
import { T } from '../../textos';
import type { EjemploAntesDespues } from '../tipos';
import { triunfoDe, verificador } from './comprobar';
import {
  CARTAS_ELEUSIS,
  CARTAS_PODERES_TAMALOU,
  DESCARTE,
  FILA_ELEUSIS,
  SUMAS_TAMALOU,
} from './descarte';
import {
  CARTAS_OMAHA_EJEMPLO,
  ENVITE,
  FILAS_POKER_CHINO_EJEMPLO,
  FILAS_POKER_CHINO_RIVAL,
  MESA_OMAHA_EJEMPLO,
} from './envite';

const descarte = verificador(DESCARTE);
const envite = verificador(ENVITE);

/** Las cartas de una zona por su nombre. */
const zona = (estado: EjemploAntesDespues['antes'], nombre: string) =>
  estado.find((z) => z.nombre === nombre)!.cartas.filter((c): c is IdCarta => c !== null);

const creciente = (xs: readonly number[]) => xs.every((x, i) => i === 0 || x > xs[i - 1]!);
const palo = (c: IdCarta) => c.split('-')[0]!;

// ── Descarte ─────────────────────────────────────────────────────────────────

test('Ocho loco: qué casa con la carta de arriba y lo que vale cada carta', () => {
  const [arriba, ...resto] = descarte.ejemplo('ochoLoco', 'jugar', 'cartas').cartas;
  for (const { id, etiqueta } of resto) {
    const casa = casaOchoLoco(id, palo(arriba!.id) as PaloFrances, arriba!.id);
    expect(etiqueta, id).toBe(casa ? 'Vale' : 'No vale');
  }
  for (const { id, etiqueta } of descarte.ejemplo('ochoLoco', 'puntos', 'cartas').cartas) {
    expect(etiqueta, id).toBe(T.ayuda.puntos(puntosOchoLoco(id)));
  }
});

test('Culo: el orden de las cartas y una jugada que supera la mesa', () => {
  const orden = descarte.ejemplo('culo', 'orden', 'cartas').cartas.map((c) => rangoCulo(c.id));
  expect(creciente(orden)).toBe(true);
  const e = descarte.ejemplo('culo', 'ronda', 'antesDespues');
  expect(superaCulo(e.resaltadas, zona(e.antes, 'Mesa'))).toBe(true);
  for (const c of zona(e.despues, 'Tu mano'))
    expect(superaCulo([c], zona(e.antes, 'Mesa'))).toBe(false);
});

test('Big Two: el orden de las cartas y las jugadas de 5', () => {
  const orden = descarte.ejemplo('bigTwo', 'orden', 'cartas').cartas.map((c) => valorBigTwo(c.id));
  expect(creciente(orden)).toBe(true);
  const tipos: Record<string, string> = {
    'Escalera de color': 'escaleraColor',
    Póker: 'poker',
    Full: 'full',
    Color: 'color',
    Escalera: 'escalera',
  };
  const filas = descarte.ejemplo('bigTwo', 'jugadas', 'jugadas').filas;
  const jugadas = filas.map((f) => jugadaBigTwo(f.cartas)!);
  filas.forEach((f, i) => expect(jugadas[i]?.tipo, f.nombre).toBe(tipos[f.nombre]));
  expect(creciente(jugadas.map((j) => j.fuerza).reverse())).toBe(true);
});

test('Durak: las defensas ganan el ataque', () => {
  for (const clave of ['defensa', 'triunfo']) {
    const b = descarte.ejemplo('durak', clave, 'baza');
    const [ataque, defensa] = b.jugadas.map((j) => j.id);
    expect(b.gana).toBe(1);
    expect(ganaDurak(defensa!, ataque!, triunfoDe(b) as PaloFrances), clave).toBe(true);
  }
});

test('Cinquillo y Sevens: la carta encaja en la escalera y las demás no', () => {
  const cinquillo = descarte.ejemplo('cinquillo', 'escalera', 'antesDespues');
  const copas = zona(cinquillo.antes, 'Copas').map(posicionCinquillo);
  const mesaC: MesaCinquillo = {
    oros: null,
    copas: { bajo: Math.min(...copas), alto: Math.max(...copas) },
    espadas: null,
    bastos: null,
  };
  expect(encajaEnMesa(mesaC, cinquillo.resaltadas[0]!)).toBe(true);
  for (const c of zona(cinquillo.despues, 'Tu mano')) expect(encajaEnMesa(mesaC, c), c).toBe(false);
  expect(palo(cinquillo.resaltadas[0]!) as PaloEspanol).toBe('copas');

  const sevens = descarte.ejemplo('sevens', 'escalera', 'antesDespues');
  const corazones = zona(sevens.antes, 'Corazones').map(valorSevens);
  const mesaS: MesaSevens = {
    picas: null,
    corazones: { bajo: Math.min(...corazones), alto: Math.max(...corazones) },
    diamantes: null,
    treboles: null,
  };
  expect(encajaSevens(mesaS, sevens.resaltadas[0]!)).toBe(true);
  for (const c of zona(sevens.despues, 'Tu mano')) expect(encajaSevens(mesaS, c), c).toBe(false);
});

test('Cuatro seises: la escalera con la baraja de 48 y la cuenta del fondo', () => {
  const e = descarte.ejemplo('cuatroSeises', 'escalera', 'antesDespues');
  const oros = zona(e.antes, 'Oros').map((c) => posicionCuatroSeises(c, 48));
  const mesa: MesaCinquillo = {
    oros: { bajo: Math.min(...oros), alto: Math.max(...oros) },
    copas: null,
    espadas: null,
    bastos: null,
  };
  expect(encajaCuatroSeises(mesa, e.resaltadas[0]!, 48)).toBe(true);
  for (const c of zona(e.despues, 'Tu mano'))
    expect(encajaCuatroSeises(mesa, c, 48), c).toBe(false);

  // El motor cierra una mano de 4 en la que el asiento 0 pone su última carta con esos pases.
  const t = descarte.ejemplo('cuatroSeises', 'fondo', 'tabla');
  const pases = t.filas.map(([quien]) => Number(/(\d+) pases/.exec(quien)?.[1] ?? 0));
  const r = cuatroSeises.crear({ baraja: 40, jugadores: 4, manos: 3 }, 'guia');
  if (!r.ok) throw new Error(r.error);
  const fondo = 4 + pases.reduce((s, p) => s + p, 0);
  const final = cuatroSeises.transicion(
    {
      ...r.valor,
      manos: [['oros-6'], ['copas-1'], ['copas-2'], ['copas-3']],
      turno: 0,
      pases,
      fondo,
    },
    0,
    { tipo: 'jugar', carta: 'oros-6' },
  );
  const signo = (n: number) => (n > 0 ? `+${n}` : `−${-n}`);
  expect(t.filas.map(([, f]) => f)).toEqual(final.resultadosManos[0]!.fichas.map(signo));
  expect(t.descripcion).toContain(`${fondo} fichas`);
});

test('Rams: echar triunfo sin poder superar el fallo, y la cuenta de las fichas', () => {
  const b = envite.ejemplo('rams', 'baza', 'baza');
  const mesa = b.jugadas.map((j, i) => ({ asiento: i, carta: j.id }));
  expect(ganadoraRams(mesa, 'picas').asiento).toBe(b.gana);
  // Enfrente (asiento 2) tenía el 8 de picas y diamantes: solo podía echar el 8.
  expect(
    cartasLegalesRams(['picas-8', 'diamantes-7', 'diamantes-13'], mesa.slice(0, 2), 'picas', 2),
  ).toEqual(['picas-8']);

  const t = envite.ejemplo('rams', 'fichas', 'tabla');
  const r = rams.crear({ jugadores: 4 }, 'guia');
  if (!r.ok) throw new Error(r.error);
  const bazas = t.filas.map(([quien]) => Number(/(\d+) baza/.exec(quien)?.[1] ?? 0));
  // La última baza de la mano: la gana el asiento 0 con el As de triunfo.
  let e: Parameters<typeof rams.transicion>[0] = {
    ...r.valor,
    repartidor: 0,
    fase: 'jugar',
    triunfo: 'picas',
    pinte: 'picas-9',
    pinteCogido: true,
    manos: [['picas-1'], ['corazones-7'], ['corazones-8'], []],
    dichos: t.filas.map(([quien]) => (quien.includes('pasa') ? 'paso' : 'rams')),
    bazas: bazas.map((x, a) => (a === 0 ? x - 1 : x)),
    fichas: [3, 3, 3, 3],
    mesa: [],
    turno: 0,
  };
  for (const carta of ['picas-1', 'corazones-7', 'corazones-8'] as const) {
    e = rams.transicion(e, e.turno, { tipo: 'jugar', carta });
  }
  const fichas = t.filas.map(([, f]) => Number(/^(\d+)/.exec(f)![1]));
  expect(e.resultadosManos[0]!.fichasTras).toEqual(fichas);
  expect(e.resultadosManos[0]!.ramses).toEqual([2]);
});

test('Mentiroso: las cartas que no son del valor dicho son mentira', () => {
  for (const { id, etiqueta } of descarte.ejemplo('mentiroso', 'bajar', 'cartas').cartas) {
    expect(etiqueta, id).toBe(valorMentiroso(id) === 13 ? 'Rey' : 'Mentira');
  }
});

test('Burro: después de pasar, cuatro cartas iguales', () => {
  const e = descarte.ejemplo('burro', 'pasar', 'antesDespues');
  expect(sonCuatroIguales(zona(e.antes, 'Tu mano'))).toBe(false);
  expect(sonCuatroIguales(zona(e.despues, 'Tu mano'))).toBe(true);
});

test('Burro de bazas: la baza sin triunfo y robar hasta tener el palo, como lo hace el motor', () => {
  const b = descarte.ejemplo('burroBazas', 'baza', 'baza');
  const mesa = b.jugadas.map((j, asiento) => ({ asiento, carta: j.id }));
  expect(ganadoraBurroBazas(mesa).asiento).toBe(b.gana);
  const e = descarte.ejemplo('burroBazas', 'robar', 'antesDespues');
  const inicio = burroBazas.crear(CONFIG_BURRO_BAZAS_POR_DEFECTO, 'ejemplo');
  if (!inicio.ok) throw new Error(inicio.error);
  const [salida] = zona(e.antes, 'Mesa');
  const estado = {
    ...inicio.valor,
    manos: [
      ['oros-1' as IdCarta],
      zona(e.antes, 'Tu mano'),
      ['oros-2' as IdCarta],
      ['oros-3' as IdCarta],
    ],
    mazo: zona(e.antes, 'Mazo'),
    mesa: [{ asiento: 0, carta: salida! }],
    salida: 0,
    turno: 1,
  };
  expect(burroBazas.accionesLegales(estado, 1)).toEqual([{ tipo: 'robar' }]);
  const tras = burroBazas.transicion(estado, 1, { tipo: 'robar' });
  expect(tras.mesa.map((j) => j.carta)).toEqual(zona(e.despues, 'Mesa'));
  expect(tras.manos[1]).toEqual(zona(e.despues, 'Tu mano'));
  expect(tras.mazo).toEqual(zona(e.despues, 'Mazo'));
});

test('Kings Corner: la carta encaja en la pila y la K abre la esquina', () => {
  const e = descarte.ejemplo('kingsCorner', 'pilas', 'antesDespues');
  const arriba = zona(e.antes, 'Pila').at(-1)!;
  const [carta, rey] = e.resaltadas;
  expect(encajaKings(carta!, arriba)).toBe(true);
  expect(esReyKings(rey!)).toBe(true);
  for (const c of zona(e.despues, 'Tu mano')) expect(encajaKings(c, arriba), c).toBe(false);
});

test('Spite & Malice: la K y la carta del montón siguen la escalera', () => {
  const e = descarte.ejemplo('spiteMalice', 'escaleras', 'antesDespues');
  const escalera = [...zona(e.antes, 'Escalera')];
  for (const c of e.resaltadas) {
    expect(puedeIr(c, escalera), c).toBe(true);
    escalera.push(c);
  }
  expect(escalera).toEqual(zona(e.despues, 'Escalera'));
});

test('Crapette: bajar en una casilla y cargar al rival', () => {
  const de = (
    zonas: readonly { nombre: string; cartas: readonly (string | null)[] }[],
    nombre: string,
  ) =>
    zonas
      .find((z) => z.nombre === nombre)!
      .cartas.flatMap((c) => (c ? [`${c}#0` as CartaCrapette] : []));
  const casillas = descarte.ejemplo('crapette', 'casillas', 'antesDespues');
  expect(vaACasilla(de(casillas.antes, 'Tu crapette')[0]!, de(casillas.antes, 'Casilla'))).toBe(
    true,
  );
  expect(vaACasilla('treboles-8#0' as CartaCrapette, de(casillas.antes, 'Casilla'))).toBe(false);
  const cargar = descarte.ejemplo('crapette', 'cargar', 'antesDespues');
  expect(cargaA(de(cargar.antes, 'Tu vuelta')[0]!, de(cargar.antes, 'Crapette del rival'))).toBe(
    true,
  );
});

test('Tamalou: los poderes y la puntuación son los del motor', () => {
  const poderes = descarte.ejemplo('tamalou', 'poderes', 'cartas').cartas;
  expect(poderes.map((c) => c.id)).toEqual([...CARTAS_PODERES_TAMALOU]);
  expect(CARTAS_PODERES_TAMALOU.map(poderTamalou)).toEqual([
    'mirar',
    'espiar',
    'intercambiar',
    null,
  ]);
  const E = T.ayuda.ejemplos.tamalou.poderes.poder;
  expect(poderes.map((c) => c.etiqueta)).toEqual([E.mirar, E.espiar, E.intercambiar, E.ninguno]);
  const puntos = descarte.ejemplo('tamalou', 'puntos', 'tabla').filas;
  expect(puntos.map((f) => f[1])).toEqual([18, 0, 8, 15].map((n) => T.ayuda.puntos(n)));
  expect(puntuarRondaTamalou(SUMAS_TAMALOU, 0)).toEqual([18, 0, 8, 15]);
});

test('Eleusis: la carta correcta, la rechazada y las reglas posibles son las del motor', () => {
  const [anterior, correcta, rechazada] = CARTAS_ELEUSIS as [IdCarta, IdCarta, IdCarta];
  const jugar = descarte.ejemplo('eleusis', 'jugar', 'cartas').cartas;
  expect(jugar.map((c) => c.id)).toEqual([anterior, correcta, rechazada]);
  expect(cumpleEleusis('alternarColor', anterior, correcta)).toBe(true);
  expect(cumpleEleusis('alternarColor', anterior, rechazada)).toBe(false);
  expect(FILA_ELEUSIS.map((p) => p.carta)).toEqual([anterior, correcta]);
  expect(FILA_ELEUSIS[0]!.rechazadas).toEqual([rechazada]);
  const E = T.ayuda.ejemplos.eleusis.deducir;
  const filas = descarte.ejemplo('eleusis', 'deducir', 'tabla').filas;
  const posibles = filas.filter((f) => f[1] === E.posible).map((f) => f[0]);
  expect(posibles).toEqual([T.eleusis.reglas.alternarColor, T.eleusis.reglas.siguientePalo]);
  expect(reglasPosiblesEleusis(FILA_ELEUSIS, REGLAS_SENCILLAS_ELEUSIS, [])).toEqual([
    'alternarColor',
    'siguientePalo',
  ]);
});

test('todos los ejemplos de descarte están comprobados', () => {
  expect(descarte.sinComprobar()).toEqual([]);
});

// ── Envite ───────────────────────────────────────────────────────────────────

test('Mus: los ocho reyes y las jugadas', () => {
  const reyes = envite.ejemplo('mus', 'ochoReyes', 'cartas').cartas;
  for (const { id, etiqueta } of reyes)
    expect(rango(id), id).toBe(rango(etiqueta === 'Rey' ? 'oros-12' : 'oros-1'));
  const [juego, ...resto] = envite.ejemplo('mus', 'jugadas', 'jugadas').filas;
  expect(puntosJuego(juego!.cartas)).toBe(31);
  const tipos = ['duples', 'medias', 'pareja'];
  resto.forEach((f, i) => {
    expect(pares(f.cartas)?.tipo, f.nombre).toBe(tipos[i]);
    expect(f.nombre.toLowerCase()).toBe(tipos[i]);
  });
});

test('Mus de 3: el que se retira no cobra aunque tenga la mejor jugada', () => {
  const filas = envite.ejemplo('mus', 'tresJugadores', 'jugadas').filas;
  const manos = filas.map((f) => [...f.cartas]);
  const creado = mus.crear({ ...CONFIG_MUS_POR_DEFECTO, jugadores: 3 }, 'guia');
  if (!creado.ok) throw new Error(creado.error);
  const enMano = new Set(manos.flat());
  let e: EstadoMus = {
    ...creado.valor,
    manos,
    mazo: creado.valor.mazo.filter((c) => !enMano.has(c)),
  };
  const PASO: AccionMus = { tipo: 'paso' };
  const acciones: AccionMus[] = [
    { tipo: 'cortar' },
    { tipo: 'envidar', piedras: 2 },
    { tipo: 'quiero' },
    { tipo: 'noQuiero' },
    PASO,
    PASO,
    PASO,
    PASO,
    PASO,
    PASO,
  ];
  // Empieza el 0 (tú); el envite lo contestan el Rival 1 y luego el Rival 2.
  expect(e.turno).toBe(0);
  for (const accion of acciones) {
    const r = aplicar(mus, e, e.turno, accion);
    if (!r.ok) throw new Error(r.error);
    e = r.valor;
  }
  const grande = e.resultadosManos[0]!.lances[0]!;
  expect(grande.lance).toBe('grande');
  expect(grande.ganador).toBe(2);
  expect(grande.apuesta).toEqual([2, 0, 0]);
});

test('Truco y Truc: la jerarquía y los puntos de envido', () => {
  for (const juego of ['truco', 'truc'] as const) {
    const cartas = envite.ejemplo(juego, 'jerarquia', 'cartas').cartas;
    expect(creciente(cartas.map((c) => rangoTruc(c.id)).reverse()), juego).toBe(true);
    cartas.forEach((c, i) => expect(c.etiqueta).toBe(`${i + 1}.ª`));
  }
  for (const [juego, clave] of [
    ['truco', 'envido'],
    ['truc', 'envit'],
  ] as const) {
    const e = envite.ejemplo(juego, clave, 'cartas');
    expect(e.resultado).toBe(`= ${puntosEnvit(e.cartas.map((c) => c.id))}`);
  }
});

test("Texas Hold'em: las nueve manos, cada una la que dice y de mayor a menor", () => {
  const filas = envite.ejemplo('holdem', 'manos', 'jugadas').filas;
  const manos = filas.map((f) => mejorManoPoker(f.cartas));
  filas.forEach((f, i) => expect(T.manosPoker[manos[i]!.categoria]).toBe(f.nombre));
  expect(creciente(manos.map((m) => m.valor).reverse())).toBe(true);
  expect(filas).toHaveLength(9);
});

test('Póker de cinco cartas: las manos del póker y un descarte que la IA haría', () => {
  expect(envite.ejemplo('pokerCinco', 'manos', 'jugadas')).toBe(
    envite.ejemplo('holdem', 'manos', 'jugadas'),
  );
  const e = envite.ejemplo('pokerCinco', 'descarte', 'antesDespues');
  const antes = e.antes[0]!.cartas.filter((c): c is IdCarta => c !== null);
  const despues = e.despues[0]!.cartas.filter((c): c is IdCarta => c !== null);
  const cambiadas = antes.filter((c) => !despues.includes(c));
  expect(cambiadas.sort()).toEqual(descartePokerCinco(antes));
  expect(e.resaltadas).toEqual(despues.filter((c) => !antes.includes(c)));
  expect(mejorManoPoker(antes).categoria).toBe('pareja');
  expect(mejorManoPoker(despues).categoria).toBe('trio');
});

test('Blackjack: los valores, el blackjack y el As que vale 1', () => {
  for (const { id, etiqueta } of envite.ejemplo('blackjack', 'valores', 'cartas').cartas) {
    if (id.endsWith('-1')) expect(etiqueta).toBe('11 o 1');
    else expect(etiqueta, id).toBe(String(puntosCartaBlackjack(id)));
  }
  const bj = envite.ejemplo('blackjack', 'blackjack', 'cartas').cartas.map((c) => c.id);
  expect(esBlackjack(bj)).toBe(true);
  const blanda = envite.ejemplo('blackjack', 'blanda', 'cartas');
  expect(blanda.resultado).toBe(`= ${valorBlackjack(blanda.cartas.map((c) => c.id)).total}`);
});

test('Siete y media: los valores y la siete y media natural', () => {
  for (const { id, etiqueta } of envite.ejemplo('sieteYMedia', 'valores', 'cartas').cartas) {
    expect(etiqueta, id).toBe(T.sieteYMedia.valor(valorCarta(id)));
  }
  const natural = envite.ejemplo('sieteYMedia', 'natural', 'cartas').cartas.map((c) => c.id);
  expect(esSieteYMediaNatural(natural)).toBe(true);
});

test('Treinta y uno: el valor de cada mano', () => {
  for (const f of envite.ejemplo('treintaYUno', 'manos', 'jugadas').filas) {
    expect(String(valorManoTreinta(f.cartas)).replace('.', ','), f.nombre).toBe(f.nombre);
  }
});

test('Treinta y uno con viuda: el cambio del ejemplo, como lo hace el motor', () => {
  const e = envite.ejemplo('treintaYUno', 'viuda', 'antesDespues');
  const zona = (estado: EjemploAntesDespues['antes'], nombre: string) =>
    estado.find((z) => z.nombre === nombre)!.cartas.filter((c): c is IdCarta => c !== null);
  const mano = zona(e.antes, 'Tu mano');
  const viuda = zona(e.antes, 'Viuda');
  const r = treintaYUno.crear({ jugadores: 2, vidas: 3, viuda: true }, 'ejemplo');
  if (!r.ok) throw new Error(r.error);
  const [coge, deja] = e.resaltadas as [IdCarta, IdCarta];
  const estado = { ...r.valor, manos: [mano, r.valor.manos[1]!], viuda, turno: 0 };
  expect(treintaYUno.accionesLegales(estado, 0)).toContainEqual({
    tipo: 'cambiar',
    mia: deja,
    mesa: coge,
  });
  const tras = treintaYUno.transicion(estado, 0, { tipo: 'cambiar', mia: deja, mesa: coge });
  expect(tras.manos[0]).toEqual(zona(e.despues, 'Tu mano'));
  expect(tras.viuda).toEqual(zona(e.despues, 'Viuda'));
  expect(valorManoTreinta(mano)).toBe(19);
  expect(valorManoTreinta(tras.manos[0]!)).toBe(30);
});

test('Giley: los puntos de cada mano y el desempate por la mano son los del motor', () => {
  const filas = envite.ejemplo('giley', 'puntos', 'jugadas').filas;
  for (const f of filas) {
    expect(f.nombre.startsWith(`${puntosGiley(f.cartas)}`)).toBe(true);
    expect(f.nombre.includes('giley')).toBe(esGiley(f.cartas));
  }
  const empate = envite.ejemplo('giley', 'desempate', 'jugadas').filas;
  const r = giley.crear(CONFIG_GILEY_POR_DEFECTO, 'ejemplo');
  if (!r.ok) throw new Error(r.error);
  // Das tú (el asiento 0): pasan todos hasta el descarte, con el Rival 1 y el Rival 2 a 40.
  let e = r.valor;
  expect(e.dador).toBe(0);
  while (e.fase !== 'descarte') e = giley.transicion(e, e.turno, { tipo: 'pasar' });
  const pocas: IdCarta[] = ['bastos-7', 'espadas-2'];
  e = { ...e, manos: [pocas, empate[0]!.cartas, empate[1]!.cartas, ['bastos-3', 'espadas-3']] };
  while (e.fase === 'descarte') e = giley.transicion(e, e.turno, { tipo: 'cambiar', cartas: [] });
  while (e.resultadosManos.length === 0) e = giley.transicion(e, e.turno, { tipo: 'pasar' });
  const fin = e.resultadosManos[0]!;
  expect(fin.ensenadas.find((m) => m.asiento === 1)!.puntos).toBe(40);
  expect(fin.ensenadas.find((m) => m.asiento === 2)!.puntos).toBe(40);
  expect(fin.botes[0]!.ganadores).toEqual([1]);
});

test('Póker chino: la colocación del ejemplo es válida y gana con scoop', () => {
  const filas = envite.ejemplo('pokerChino', 'filas', 'jugadas').filas;
  for (const f of filas)
    expect(f.nombre).toContain(T.manosPoker[categoriaFila(f.cartas)].toLowerCase());
  expect(esFaltaPokerChino(FILAS_POKER_CHINO_EJEMPLO)).toBe(false);
  expect(esFaltaPokerChino(FILAS_POKER_CHINO_RIVAL)).toBe(false);
  const puntos = compararPokerChino(
    FILAS_POKER_CHINO_EJEMPLO,
    FILAS_POKER_CHINO_RIVAL,
    false,
    false,
    null,
    null,
  );
  const tabla = envite.ejemplo('pokerChino', 'puntos', 'tabla');
  expect(tabla.filas.at(-1)![1]).toContain(`+${puntos}`);
  // Con la escalera en medio y la doble pareja abajo sería falta.
  expect(
    esFaltaPokerChino({
      ...FILAS_POKER_CHINO_EJEMPLO,
      medio: FILAS_POKER_CHINO_EJEMPLO.abajo,
      abajo: FILAS_POKER_CHINO_EJEMPLO.medio,
    }),
  ).toBe(true);
});

test('Omaha: no hay color con un solo corazón en la mesa, y el límite del bote es 400', () => {
  const e = envite.ejemplo('omaha', 'color', 'jugadas');
  expect(e.filas[0]!.cartas).toEqual(CARTAS_OMAHA_EJEMPLO);
  expect(mejorManoOmaha(CARTAS_OMAHA_EJEMPLO, MESA_OMAHA_EJEMPLO).categoria).toBe('cartaAlta');
  // Hay cinco corazones entre todas: en el Omaha no bastan.
  expect(
    [...CARTAS_OMAHA_EJEMPLO, ...MESA_OMAHA_EJEMPLO].filter((c) => c.startsWith('corazones')),
  ).toHaveLength(5);
  const r = omaha.crear({ jugadores: 2, limite: 'bote' }, 'ejemplo');
  if (!r.ok) throw new Error(r.error);
  let estado = r.valor;
  while (estado.fase === 'preflop') {
    const l = omaha.accionesLegales(estado, estado.turno);
    estado = omaha.transicion(
      estado,
      estado.turno,
      l.find((a) => a.tipo === 'igualar' || a.tipo === 'pasar')!,
    );
  }
  estado = { ...estado, aportado: [50, 50], fichas: [500, 500] };
  estado = omaha.transicion(estado, estado.turno, { tipo: 'subir', hasta: 100 });
  const maximo = Math.max(
    ...omaha
      .accionesLegales(estado, estado.turno)
      .flatMap((a) => (a.tipo === 'subir' ? [a.hasta] : [])),
  );
  const tabla = envite.ejemplo('omaha', 'limite', 'tabla');
  expect(tabla.filas.at(-1)![1]).toContain(String(maximo));
});

test('todos los ejemplos de envite están comprobados', () => {
  expect(envite.sinComprobar()).toEqual([]);
});
