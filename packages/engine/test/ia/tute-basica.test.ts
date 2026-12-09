import { describe, expect, it } from 'vitest';
import { crearAzar, type EstadoAzar } from '../../src/baraja/azar';
import { aleatorio, type Agente } from '../../src/ia/agente';
import { iaTuteBasica } from '../../src/ia/tute-basica';
import {
  CONFIG_TUTE_POR_DEFECTO,
  tute,
  type AccionTute,
  type ConfigTute,
  type EstadoTute,
  type VistaTute,
} from '../../src/juegos/tute';
import { aplicar } from '../../src/motor/aplicar';
import { cartasFuera, crearBaraja, type IdCarta } from '../../src/baraja/cartas';

type AgenteTute = Agente<VistaTute, AccionTute>;
const azarDe = aleatorio<VistaTute, AccionTute>();

// ── Utilidades ───────────────────────────────────────────────────────────────

/** Juega una partida completa con un agente por asiento, cada uno con su propia semilla. */
function jugarPartida(config: ConfigTute, semilla: string, agentes: readonly AgenteTute[]) {
  const creado = tute.crear(config, semilla);
  if (!creado.ok) throw new Error(creado.error);
  let e = creado.valor;
  const azares: EstadoAzar[] = agentes.map((_, a) => crearAzar(`${semilla}/ia${a}`));
  let maxMs = 0;
  for (let pasos = 0; tute.resultado(e) === null; pasos++) {
    if (pasos > 2_000) throw new Error('La partida no termina');
    const a = e.turno;
    const acciones = tute.accionesLegales(e, a);
    const inicio = Date.now();
    const { accion, azar } = agentes[a]!.decidir(tute.vistaDe(e, a), acciones, azares[a]!);
    maxMs = Math.max(maxMs, Date.now() - inicio);
    azares[a] = azar;
    const r = aplicar(tute, e, a, accion);
    if (!r.ok) throw new Error(`Acción ilegal de ${agentes[a]!.id}: ${r.error}`);
    e = r.valor;
  }
  return { final: e, maxMs };
}

/** Vista de 2 jugadores armada a mano; triunfo en oros. */
function vista(parcial: Partial<VistaTute> & Pick<VistaTute, 'miMano'>): VistaTute {
  return {
    config: CONFIG_TUTE_POR_DEFECTO,
    asiento: 0,
    cartasEnMano: [8, 8],
    mazo: 10,
    muestra: 'oros-4',
    cartaTriunfo: null,
    triunfo: 'oros',
    mesa: [],
    turno: 0,
    repartidor: 1,
    bazas: [1, 0],
    ultimaBaza: null,
    puntos: [0, 0],
    jugadas: [],
    puedeCantar: null,
    cantes: [],
    resultadosManos: [],
    manosGanadas: [0, 0],
    ...parcial,
  };
}

const decide = (v: VistaTute, acciones: AccionTute[]) =>
  iaTuteBasica.decidir(v, acciones, crearAzar('x')).accion;
const jugadas = (v: VistaTute): AccionTute[] =>
  v.miMano!.map((carta) => ({ tipo: 'jugar', carta }));

// ── Reglas de la IA básica ───────────────────────────────────────────────────

describe('IA básica del Tute', () => {
  it('canta el tute antes que cualquier otra cosa', () => {
    const v = vista({ miMano: ['oros-12', 'copas-12', 'espadas-12', 'bastos-12'] });
    const acciones: AccionTute[] = [
      { tipo: 'cantar', palo: 'oros' },
      { tipo: 'cantarTute' },
      ...jugadas(v),
    ];
    expect(decide(v, acciones)).toEqual({ tipo: 'cantarTute' });
  });

  it('canta lo que puede: las 40 antes que las 20', () => {
    const v = vista({ miMano: ['oros-12', 'oros-11', 'copas-12', 'copas-11'] });
    const acciones: AccionTute[] = [
      { tipo: 'cantar', palo: 'copas' },
      { tipo: 'cantar', palo: 'oros' },
      ...jugadas(v),
    ];
    expect(decide(v, acciones)).toEqual({ tipo: 'cantar', palo: 'oros' });
  });

  it('cambia el 7 cuando puede', () => {
    const v = vista({ miMano: ['oros-7', 'copas-2'], muestra: 'oros-1' });
    expect(decide(v, [{ tipo: 'cambiarSiete' }, ...jugadas(v)])).toEqual({
      tipo: 'cambiarSiete',
    });
  });

  it('guarda la pareja: al salir no juega el rey ni el caballo que aún puede cantar', () => {
    const v = vista({ miMano: ['espadas-12', 'espadas-11', 'copas-1', 'bastos-1'] });
    const accion = decide(v, jugadas(v));
    expect(accion).not.toEqual({ tipo: 'jugar', carta: 'espadas-12' });
    expect(accion).not.toEqual({ tipo: 'jugar', carta: 'espadas-11' });
  });

  it('una pareja ya cantada no se guarda', () => {
    const v = vista({
      miMano: ['espadas-11', 'espadas-12', 'oros-1'],
      cantes: [{ asiento: 0, palo: 'espadas', puntos: 20 }],
    });
    expect(decide(v, jugadas(v))).toEqual({ tipo: 'jugar', carta: 'espadas-11' });
  });

  it('si solo le quedan cartas de la pareja, juega una', () => {
    const v = vista({ miMano: ['espadas-12', 'espadas-11'] });
    expect(['espadas-12', 'espadas-11']).toContain(
      (decide(v, jugadas(v)) as { carta: string }).carta,
    );
  });
});

// ── Habanero y arrastrado ────────────────────────────────────────────────────

const HABANERO: ConfigTute = { ...CONFIG_TUTE_POR_DEFECTO, modalidad: 'habanero' };

/** Las 24 cartas jugadas con la baceta: todas las que no están en las dos manos ni en la mesa. */
function jugadasMenos(...fuera: IdCarta[][]): IdCarta[] {
  return cartasFuera(crearBaraja('espanola40'), ...fuera);
}

describe('IA del Tute habanero y arrastrado', () => {
  const ganadora: IdCarta[] = [
    'oros-2',
    'oros-4',
    'oros-5',
    'oros-6',
    'oros-7',
    'copas-2',
    'copas-4',
    'copas-5',
  ];
  const sinTriunfo: IdCarta[] = [
    'espadas-1',
    'espadas-3',
    'bastos-1',
    'bastos-3',
    'espadas-12',
    'bastos-12',
    'espadas-11',
    'bastos-11',
  ];

  it('canta capote si lo tiene asegurado', () => {
    const v = vista({
      config: HABANERO,
      miMano: ganadora,
      mazo: 0,
      muestra: null,
      bazas: [6, 6],
      jugadas: jugadasMenos(ganadora, sinTriunfo),
    });
    expect(decide(v, [{ tipo: 'cantarCapote' }, ...jugadas(v)])).toEqual({ tipo: 'cantarCapote' });
  });

  it('no canta un capote dudoso', () => {
    const mia: IdCarta[] = [
      'oros-1',
      'copas-2',
      'copas-4',
      'copas-5',
      'copas-6',
      'copas-7',
      'espadas-2',
      'espadas-4',
    ];
    const rival: IdCarta[] = [
      'copas-1',
      'oros-2',
      'oros-4',
      'bastos-2',
      'bastos-4',
      'bastos-5',
      'bastos-6',
      'bastos-7',
    ];
    const v = vista({
      config: HABANERO,
      miMano: mia,
      mazo: 0,
      muestra: null,
      bazas: [6, 6],
      jugadas: jugadasMenos(mia, rival),
    });
    expect(decide(v, [{ tipo: 'cantarCapote' }, ...jugadas(v)])).not.toEqual({
      tipo: 'cantarCapote',
    });
  });

  it('rompe el capote del rival con la carta más baja que gana la baza', () => {
    const v = vista({
      config: HABANERO,
      miMano: ['copas-1', 'copas-3', 'oros-2', 'bastos-1'],
      mesa: [{ asiento: 1, carta: 'copas-12' }],
      mazo: 0,
      muestra: null,
      capote: 1,
    });
    expect(decide(v, jugadas(v))).toEqual({ tipo: 'jugar', carta: 'copas-3' });
  });

  it('con 3, cambia el pinte salvo que el 7 sea su único triunfo y el pinte no sea el As', () => {
    const tres = (miMano: IdCarta[], pinte: IdCarta) =>
      vista({
        config: { ...CONFIG_TUTE_POR_DEFECTO, jugadores: 3 },
        miMano,
        pinte,
        muestra: null,
        mazo: 0,
        cartasEnMano: [13, 13, 13],
        bazas: [0, 0, 0],
      });
    const cambia = (v: VistaTute) =>
      decide(v, [{ tipo: 'cambiarSiete' }, ...jugadas(v)]).tipo === 'cambiarSiete';
    expect(cambia(tres(['oros-7', 'copas-2', 'bastos-4'], 'oros-3'))).toBe(false);
    expect(cambia(tres(['oros-7', 'copas-2', 'bastos-4'], 'oros-1'))).toBe(true);
    expect(cambia(tres(['oros-7', 'oros-6', 'bastos-4'], 'oros-3'))).toBe(true);
  });
});

// ── Garantías ────────────────────────────────────────────────────────────────

describe('garantías de la IA del Tute', () => {
  const configs: ConfigTute[] = [
    CONFIG_TUTE_POR_DEFECTO,
    { jugadores: 2, cambioSiete: 'libre', montarSobreCompanero: false, manos: 3 },
    {
      jugadores: 2,
      cambioSiete: 'trasGanarBaza',
      montarSobreCompanero: false,
      manos: 3,
      modalidad: 'habanero',
    },
    { jugadores: 3, cambioSiete: 'libre', montarSobreCompanero: false, manos: 1 },
    { jugadores: 4, cambioSiete: 'no', montarSobreCompanero: false, manos: 1 },
    { jugadores: 4, cambioSiete: 'libre', montarSobreCompanero: true, manos: 1 },
  ];

  it('1.000 partidas entre IAs terminan sin acciones ilegales', () => {
    for (let i = 0; i < 1_000; i++) {
      const config = configs[i % configs.length]!;
      const agentes = Array.from({ length: config.jugadores }, (_, a) =>
        (i + a) % 3 === 0 ? azarDe : iaTuteBasica,
      );
      const { final } = jugarPartida(config, `sim-${i}`, agentes);
      expect(tute.resultado(final)).not.toBeNull();
    }
  });

  it('la IA básica gana claramente más de la mitad de 1.000 manos contra el azar', () => {
    let ganadas = 0;
    let perdidas = 0;
    for (let i = 0; i < 1_000; i++) {
      const ia = i % 2;
      const agentes = ia === 0 ? [iaTuteBasica, azarDe] : [azarDe, iaTuteBasica];
      const { final } = jugarPartida(CONFIG_TUTE_POR_DEFECTO, `contra-${i}`, agentes);
      const ganador = final.resultadosManos[0]!.ganador;
      if (ganador === ia) ganadas++;
      else if (ganador !== null) perdidas++;
    }
    expect(ganadas).toBeGreaterThan(600);
    expect(ganadas).toBeGreaterThan(perdidas * 1.5);
  });

  it('en el habanero y con 3 también gana claramente al azar', () => {
    for (const config of [HABANERO, { ...CONFIG_TUTE_POR_DEFECTO, jugadores: 3 as const }]) {
      const n = config.jugadores;
      let ganadas = 0;
      for (let i = 0; i < 300; i++) {
        const ia = i % n;
        const agentes = Array.from({ length: n }, (_, a) => (a === ia ? iaTuteBasica : azarDe));
        const { final } = jugarPartida(config, `contra-${n}-${i}`, agentes);
        if (final.resultadosManos[0]!.ganador === ia) ganadas++;
      }
      // Lo que le tocaría si todos fueran iguales es 300 / n.
      expect(ganadas).toBeGreaterThan((300 / n) * 1.25);
    }
  });

  it('misma vista y misma semilla, misma decisión', () => {
    const r = tute.crear({ ...CONFIG_TUTE_POR_DEFECTO, jugadores: 4 }, 'repro');
    if (!r.ok) throw new Error(r.error);
    const e: EstadoTute = r.valor;
    const v = tute.vistaDe(e, e.turno);
    const acciones = tute.accionesLegales(e, e.turno);
    for (const agente of [iaTuteBasica, azarDe]) {
      const a = agente.decidir(v, acciones, crearAzar('semilla-ia'));
      const b = agente.decidir(
        JSON.parse(JSON.stringify(v)) as VistaTute,
        [...acciones],
        crearAzar('semilla-ia'),
      );
      expect(b).toEqual(a);
    }
  });

  it('decide en menos de 500 ms en cualquier momento de la partida', () => {
    for (const config of configs) {
      const agentes = Array.from({ length: config.jugadores }, () => iaTuteBasica);
      const { maxMs } = jugarPartida(config, 'tiempo', agentes);
      expect(maxMs).toBeLessThan(500);
    }
  });
});
