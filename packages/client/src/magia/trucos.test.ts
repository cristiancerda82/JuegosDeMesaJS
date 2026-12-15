import { describe, expect, it } from 'vitest';
import { FAMILIA_MAGIA, FAMILIAS, normalizar } from '../menu/catalogo';
import { T } from '../textos';
import { coincideTruco, ID_TRUCOS, TRUCOS } from './trucos';

describe('trucos de magia en el menú', () => {
  it('son los ocho trucos, en el orden del spec', () => {
    expect(ID_TRUCOS).toEqual([
      'afinidad',
      'piano',
      'simpaticas',
      'frase',
      'tresPaquetes',
      'siemprePosible',
      'hazLoMismo',
      'transmision',
    ]);
    expect(TRUCOS.map((t) => T.magia.trucos[t.id].nombre)).toEqual([
      'Afinidad de números',
      'El piano',
      'Cartas simpáticas',
      'La frase mágica',
      'Los tres paquetes',
      'Un truco siempre posible',
      'Haz lo mismo que yo',
      'Transmisión mental',
    ]);
  });

  it('la familia «Magia» va aparte, después de las familias de juegos', () => {
    expect(FAMILIA_MAGIA).toEqual({ id: 'magia', nombre: 'Magia' });
    expect(FAMILIAS.map((f) => f.id)).not.toContain('magia');
  });

  it('cada truco tiene tres cartas de muestra distintas', () => {
    for (const t of TRUCOS) expect(new Set(t.muestra).size).toBe(3);
  });

  it('el buscador encuentra un truco por su nombre, sin tildes', () => {
    const buscar = (texto: string) =>
      ID_TRUCOS.filter((id) => coincideTruco(id, normalizar(texto)));
    expect(buscar('piano')).toEqual(['piano']);
    expect(buscar('transmision')).toEqual(['transmision']);
    expect(buscar('PAQUETES')).toEqual(['tresPaquetes']);
  });

  it('«magia» encuentra todos los trucos, a partir de tres letras', () => {
    const buscar = (texto: string) =>
      ID_TRUCOS.filter((id) => coincideTruco(id, normalizar(texto)));
    expect(buscar('magia')).toEqual(ID_TRUCOS);
    expect(buscar('mag')).toEqual(ID_TRUCOS);
    expect(buscar('')).toEqual([]);
    expect(buscar('brisca')).toEqual([]);
  });
});
