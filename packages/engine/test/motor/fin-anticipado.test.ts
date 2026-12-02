import { describe, expect, it } from 'vitest';
import { finPorMarcador } from '../../src/motor/fin-anticipado';

describe('finPorMarcador', () => {
  it('gana el único que tiene más, con los puntos por asiento', () => {
    expect(finPorMarcador([14, 9], 'mas', 2)).toEqual({
      ganadores: [0],
      empate: false,
      puntos: [14, 9],
      anticipado: true,
    });
  });

  it('en parejas ganan los dos asientos del bando', () => {
    const fin = finPorMarcador([3, 7], 'mas', 4, (a) => a % 2);
    expect(fin.ganadores).toEqual([1, 3]);
    expect(fin.puntos).toEqual([3, 7, 3, 7]);
  });

  it('con menos es mejor gana el que menos tiene', () => {
    expect(finPorMarcador([40, 22, 65, 31], 'menos', 4).ganadores).toEqual([1]);
  });

  it('con empate en lo mejor, o sin manos terminadas, es empate', () => {
    expect(finPorMarcador([20, 20, 5], 'mas', 3)).toMatchObject({ ganadores: [], empate: true });
    expect(finPorMarcador([0, 0], 'mas', 2)).toMatchObject({ empate: true });
  });
});

describe('finAnticipado de algunos juegos', () => {
  it('Escoba: cuentan las manos terminadas, no lo que se lleva recogido en la mano en curso', async () => {
    const { escoba, puntuarMano, CONFIG_ESCOBA_POR_DEFECTO } =
      await import('../../src/juegos/escoba');
    const r = escoba.crear(CONFIG_ESCOBA_POR_DEFECTO, 'anticipada');
    if (!r.ok) throw new Error(r.error);
    const e = {
      ...r.valor,
      resultadosManos: [puntuarMano([[], []], [14, 9])],
      // En la mano en curso el bando 1 lleva muchas más cartas y escobas.
      recogidas: [[], ['oros-1', 'oros-2', 'oros-3', 'oros-4', 'oros-5'] as const],
      escobas: [0, 3],
    };
    expect(escoba.finAnticipado!(e)).toEqual({
      ganadores: [0],
      empate: false,
      puntos: [14, 9],
      anticipado: true,
    });
  });

  it('Corazones: gana quien tiene menos', async () => {
    const { corazones, CONFIG_CORAZONES_POR_DEFECTO } = await import('../../src/juegos/corazones');
    const r = corazones.crear(CONFIG_CORAZONES_POR_DEFECTO, 'anticipada');
    if (!r.ok) throw new Error(r.error);
    const ultima = { totalesTras: [40, 22, 65, 31] };
    const e = { ...r.valor, resultadosManos: [ultima as never] };
    expect(corazones.finAnticipado!(e)?.ganadores).toEqual([1]);
  });

  it('Brisca: a una mano no hay marcador; al mejor de 3, cuentan las manos ganadas', async () => {
    const { brisca, CONFIG_BRISCA_POR_DEFECTO } = await import('../../src/juegos/brisca');
    const una = brisca.crear(CONFIG_BRISCA_POR_DEFECTO, 'anticipada');
    if (!una.ok) throw new Error(una.error);
    expect(brisca.finAnticipado!(una.valor)).toBeNull();
    const tres = brisca.crear({ ...CONFIG_BRISCA_POR_DEFECTO, manos: 3 }, 'anticipada');
    if (!tres.ok) throw new Error(tres.error);
    const e = { ...tres.valor, resultadosManos: [{ puntos: [70, 50], ganador: 0 }] };
    expect(brisca.finAnticipado!(e)).toMatchObject({ ganadores: [0], puntos: [1, 0] });
  });
});
