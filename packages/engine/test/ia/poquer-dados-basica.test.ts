import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import { aleatorio } from '../../src/ia/agente';
import { IAS } from '../../src/ia/ias';
import { guardarPoquer, iaPoquerDadosBasica } from '../../src/ia/poquer-dados-basica';
import { reconstruirPoquerDados } from '../../src/ia/reconstruir/poquer-dados';
import {
  poquerDados,
  turnoPoquer,
  type AccionPoquerDados,
  type ConfigPoquerDados,
  type EstadoPoquerDados,
  type VistaPoquerDados,
} from '../../src/juegos/poquer-dados';
import { duelo, unoContraTodos } from './duelo';

const FIGURAS: Record<string, number> = { '9': 1, '10': 2, J: 3, Q: 4, K: 5, A: 6 };
const d = (texto: string) => texto.split(' ').map((x) => FIGURAS[x]!);

/** Un estado en el que juega el asiento `posicion` de la vuelta, con esos dados tras una tirada. */
function estado(
  dados: string,
  cambios: Partial<EstadoPoquerDados> = {},
  config: ConfigPoquerDados = { jugadores: 3, rondas: 3 },
): EstadoPoquerDados {
  const r = poquerDados.crear(config, 'ia-poquer');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, dados: d(dados), tiradas: 1, ...cambios };
}

const decidir = (e: EstadoPoquerDados, ia = iaPoquerDadosBasica) =>
  ia.decidir(
    poquerDados.vistaDe(e, turnoPoquer(e)),
    poquerDados.accionesLegales(e, turnoPoquer(e)),
    crearAzar('p'),
  ).accion;

describe('IA del Póquer de dados', () => {
  it('guarda el trío', () => {
    // Juega el segundo y en la mesa hay un póquer: no le gana.
    const e = estado('K K K 9 J', {
      posicion: 1,
      limite: 3,
      jugadas: [d('Q Q Q Q 9'), null, null],
    });
    expect(decidir(e)).toEqual({ tipo: 'tirar', guardar: [0, 1, 2] });
  });

  it('se planta si ya gana', () => {
    const e = estado('K K 9 J Q', {
      posicion: 1,
      limite: 3,
      jugadas: [d('Q Q A 9 10'), null, null],
    });
    expect(decidir(e)).toEqual({ tipo: 'plantarse' });
  });

  it('al abrir se planta con full o algo mejor, y si no sigue tirando', () => {
    expect(decidir(estado('K K K 9 9'))).toEqual({ tipo: 'plantarse' });
    expect(decidir(estado('K K 9 9 J'))).toEqual({ tipo: 'tirar', guardar: [0, 1, 2, 3] });
  });

  it('guarda cuatro de una escalera, y con comodín los ases', () => {
    expect(guardarPoquer(d('K Q J 10 10'), false)).toEqual([3, 4]);
    expect(guardarPoquer(d('A K Q J 9'), false)).toEqual([0, 1, 2, 3]);
    expect(guardarPoquer(d('A 9 K 10 Q'), true)).toEqual([0, 2]);
    expect(guardarPoquer(d('A Q Q J 9'), true)).toEqual([0, 1, 2]);
  });

  it('la difícil se planta si ya gana seguro', () => {
    const e = estado('K K 9 J Q', {
      posicion: 2,
      limite: 3,
      jugadas: [d('Q Q A 9 10'), d('J J 9 10 A'), null],
    });
    expect(decidir(e, IAS.poquerDados.dificil)).toEqual({ tipo: 'plantarse' });
  });

  it('gana a la aleatoria a 2', () => {
    const r = duelo(
      poquerDados,
      { jugadores: 2, rondas: 3 },
      IAS.poquerDados.normal,
      aleatorio<VistaPoquerDados, AccionPoquerDados>(),
      200,
      unoContraTodos(2),
      'azar-poquer',
    );
    expect(r.ganadas).toBeGreaterThan(120);
  });

  it.each<[string, ConfigPoquerDados]>([
    ['a 2', { jugadores: 2, rondas: 2 }],
    ['a 4 con comodín', { jugadores: 4, rondas: 2, comodin: true }],
    ['a 6', { jugadores: 6, rondas: 2 }],
  ])('las partidas terminan %s con todos los niveles', (_, config) => {
    for (const ia of [IAS.poquerDados.facil, IAS.poquerDados.normal, IAS.poquerDados.dificil]) {
      const r = duelo(
        poquerDados,
        config,
        ia,
        IAS.poquerDados.normal,
        1,
        unoContraTodos(config.jugadores),
        `fin-poquer-${config.jugadores}`,
      );
      expect(r.partidas).toBe(1);
    }
  });
});

describe('Reconstrucción del Póquer de dados', () => {
  it('da la misma vista', () => {
    const e = estado('K K 9 J Q', {
      posicion: 1,
      limite: 2,
      jugadas: [d('Q Q A 9 10'), null, null],
    });
    const vista = poquerDados.vistaDe(e, 1);
    const rec = reconstruirPoquerDados(vista, crearAzar('r'));
    expect(poquerDados.vistaDe(rec, 1)).toEqual(vista);
    expect(poquerDados.accionesLegales(rec, 1)).toEqual(poquerDados.accionesLegales(e, 1));
  });
});
