import { describe, expect, it } from 'vitest';
import { crearAzar } from '../../src/baraja/azar';
import type { IdCarta } from '../../src/baraja/cartas';
import { aleatorio } from '../../src/ia/agente';
import { iaGuinoteArrastradoBasica } from '../../src/ia/guinote-arrastrado-basica';
import { IAS } from '../../src/ia/ias';
import { CONFIG_GUINOTE_POR_DEFECTO, guinote, type ConfigGuinote } from '../../src/juegos/guinote';
import {
  guinoteArrastrado,
  type AccionGuinoteArrastrado,
  type EstadoGuinoteArrastrado,
  type VistaGuinoteArrastrado,
} from '../../src/juegos/guinote-arrastrado';
import { duelo, unoContraTodos } from './duelo';

const ARRASTRADO: ConfigGuinote = {
  ...CONFIG_GUINOTE_POR_DEFECTO,
  modalidad: 'arrastrado',
  jugadores: 3,
};

function mesa(parcial: Partial<EstadoGuinoteArrastrado>): EstadoGuinoteArrastrado {
  const r = guinoteArrastrado.crear(ARRASTRADO, 'ia');
  if (!r.ok) throw new Error(r.error);
  return { ...r.valor, mesa: [], bazas: [0, 0, 0], ...parcial };
}

const decide = (e: EstadoGuinoteArrastrado) =>
  iaGuinoteArrastradoBasica.decidir(
    guinoteArrastrado.vistaDe(e, e.turno),
    guinoteArrastrado.accionesLegales(e, e.turno),
    crearAzar('x'),
  ).accion;

describe('IA básica del Guiñote arrastrado', () => {
  it('canta con el Rey y la Sota', () => {
    const e = mesa({
      turno: 0,
      puedeCantar: 0,
      triunfo: 'copas',
      pinte: 'copas-4',
      manos: [['oros-12', 'oros-10', 'bastos-2'], ['espadas-2'], ['espadas-4']],
    });
    expect(decide(e)).toEqual({ tipo: 'cantar', palo: 'oros' });
  });

  it('canta el tute antes que nada', () => {
    const e = mesa({
      turno: 0,
      puedeCantar: 0,
      triunfo: 'copas',
      pinte: 'copas-4',
      manos: [['oros-12', 'copas-12', 'espadas-12', 'bastos-12'], ['espadas-2'], ['espadas-4']],
    });
    expect(decide(e)).toEqual({ tipo: 'cantarTute' });
  });

  it('cambia el pinte salvo que el 7 sea su único triunfo y el pinte no sea el As', () => {
    const base = {
      turno: 0,
      triunfo: 'copas' as const,
      manos: [['copas-7', 'copas-2', 'oros-4'], ['espadas-2'], ['espadas-4']] as IdCarta[][],
    };
    expect(decide(mesa({ ...base, pinte: 'copas-3' }))).toEqual({ tipo: 'cambiarSiete' });
    const soloEl7 = {
      ...base,
      manos: [['copas-7', 'oros-4'], ['espadas-2'], ['espadas-4']] as IdCarta[][],
    };
    expect(decide(mesa({ ...soloEl7, pinte: 'copas-3' }))).not.toEqual({ tipo: 'cambiarSiete' });
    expect(decide(mesa({ ...soloEl7, pinte: 'copas-1' }))).toEqual({ tipo: 'cambiarSiete' });
  });
});

describe('IA del Guiñote arrastrado en partidas', () => {
  it.each([3, 4, 5] as const)('partidas de %i entre IAs sin acciones ilegales', (jugadores) => {
    const r = duelo(
      guinote,
      { ...ARRASTRADO, jugadores },
      IAS.guinote.normal,
      IAS.guinote.facil,
      15,
      unoContraTodos(jugadores),
      `arrastrado-${jugadores}`,
    );
    expect(r.partidas).toBe(15);
  });

  it.each([3, 4, 5] as const)('con %i gana al azar más de lo que le toca', (jugadores) => {
    const azar = aleatorio<VistaGuinoteArrastrado, AccionGuinoteArrastrado>();
    const r = duelo(
      guinoteArrastrado,
      { ...ARRASTRADO, jugadores },
      iaGuinoteArrastradoBasica,
      azar,
      150,
      unoContraTodos(jugadores),
      `azar-${jugadores}`,
    );
    // Con 5 y 8 cartas cada uno la suerte pesa mucho: más de 1,3 veces lo que le toca.
    expect(r.ganadas / r.partidas).toBeGreaterThan(1.3 / jugadores);
  });

  it('la difícil del arrastrado de 5 decide en menos de 500 ms', () => {
    const r = duelo(
      guinote,
      { ...ARRASTRADO, jugadores: 5 },
      IAS.guinote.dificil,
      IAS.guinote.normal,
      1,
      unoContraTodos(5),
      'tiempo-5',
    );
    expect(r.maxMs).toBeLessThan(500);
  });
});
