import { describe, expect, it } from 'vitest';
import { ID_JUEGOS, JUEGOS } from '../sesion/juegos';
import {
  CATALOGO,
  coincideBusqueda,
  FAMILIAS,
  juegosDeFamilia,
  juegosEnOrden,
  normalizar,
  pasaFiltro,
} from './catalogo';

describe('catálogo del menú', () => {
  it('tiene todos los juegos de la suite, y solo esos', () => {
    expect(Object.keys(CATALOGO).sort()).toEqual([...ID_JUEGOS].sort());
  });

  it('cada juego aparece exactamente una vez al recorrer las familias', () => {
    const recorridos = FAMILIAS.flatMap((f) => juegosDeFamilia(f.id));
    expect(recorridos).toHaveLength(ID_JUEGOS.length);
    expect(new Set(recorridos).size).toBe(ID_JUEGOS.length);
    expect(juegosEnOrden()).toEqual(recorridos);
  });

  it('cada familia tiene al menos un juego', () => {
    for (const f of FAMILIAS) expect(juegosDeFamilia(f.id).length).toBeGreaterThan(0);
  });

  it('clasifica los juegos como la tabla del spec', () => {
    expect(juegosDeFamilia('solitarios')).toHaveLength(11);
    expect(juegosDeFamilia('bazasPuntos')).toHaveLength(21);
    expect(juegosDeFamilia('bazasContrato')).toHaveLength(18);
    expect(juegosDeFamilia('bazasEvitar')).toEqual([
      'corazones',
      'barbu',
      'rentz',
      'polignac',
      'tuteGanaPierde',
    ]);
    expect(juegosDeFamilia('combinaciones')).toHaveLength(11);
    expect(juegosDeFamilia('captura')).toHaveLength(8);
    expect(juegosDeFamilia('descarte')).toHaveLength(15);
    expect(juegosDeFamilia('envite')).toHaveLength(12);
    expect(juegosDeFamilia('tablero')).toEqual([
      'cuatroEnRaya',
      'domino',
      'matador',
      'trenMexicano',
      'garrafina',
      'reversi',
      'molino',
      'damas',
      'backgammon',
      'plakoto',
      'fevga',
      'ajedrez',
    ]);
    expect(juegosDeFamilia('dados')).toEqual([
      'generala',
      'poquerDados',
      'dudo',
      'farkle',
      'cerdo',
    ]);
  });

  it('cada juego de cartas tiene al menos una baraja, descripción y tres cartas', () => {
    for (const id of ID_JUEGOS) {
      const { barajas, desc, muestra } = CATALOGO[id];
      expect(desc.length).toBeGreaterThan(0);
      if (muestra.tipo === 'cartas') {
        expect(barajas.length).toBeGreaterThan(0);
        expect(muestra.cartas).toHaveLength(3);
      } else {
        // Los juegos de tablero no usan baraja.
        expect(barajas).toEqual([]);
        expect(['tablero', 'dados']).toContain(CATALOGO[id].familia);
      }
    }
  });

  it('los juegos sin baraja pasan «Todas» y «Otros», y no las barajas', () => {
    expect(pasaFiltro('cuatroEnRaya', 'todas')).toBe(true);
    expect(pasaFiltro('cuatroEnRaya', 'otros')).toBe(true);
    expect(pasaFiltro('cuatroEnRaya', 'espanola')).toBe(false);
    expect(pasaFiltro('cuatroEnRaya', 'francesa')).toBe(false);
    expect(pasaFiltro('generala', 'otros')).toBe(true);
    expect(pasaFiltro('brisca', 'otros')).toBe(false);
  });

  it('con «Otros» quedan exactamente las familias Tablero y Dados', () => {
    const familias = new Set(
      ID_JUEGOS.filter((id) => pasaFiltro(id, 'otros')).map((id) => CATALOGO[id].familia),
    );
    expect([...familias].sort()).toEqual(['dados', 'tablero']);
  });

  it('todo juego pasa «Otros» o alguna baraja, nunca los dos', () => {
    for (const id of ID_JUEGOS) {
      const conBaraja = pasaFiltro(id, 'espanola') || pasaFiltro(id, 'francesa');
      expect(pasaFiltro(id, 'otros'), id).toBe(!conBaraja);
    }
  });

  it('filtra por baraja como los ejemplos del spec', () => {
    for (const id of ['brisca', 'tute', 'guinote'] as const)
      expect(pasaFiltro(id, 'espanola')).toBe(true);
    expect(pasaFiltro('skat', 'espanola')).toBe(false);
    expect(juegosDeFamilia('solitarios').some((id) => pasaFiltro(id, 'espanola'))).toBe(false);
    expect(pasaFiltro('tarot', 'francesa')).toBe(true);
    // El Remigio admite las dos: la francesa con la opción «Diez cartas».
    expect(pasaFiltro('remigio', 'espanola')).toBe(true);
    expect(pasaFiltro('remigio', 'francesa')).toBe(true);
    for (const id of ID_JUEGOS) expect(pasaFiltro(id, 'todas')).toBe(true);
  });

  it('encuentra el Tute gana-pierde por el Tute cabrón', () => {
    expect(
      coincideBusqueda(JUEGOS.tuteGanaPierde.nombre, normalizar('cabrón'), 'tuteGanaPierde'),
    ).toBe(true);
    expect(coincideBusqueda(JUEGOS.tute.nombre, normalizar('cabrón'), 'tute')).toBe(false);
  });

  it('encuentra el Dominó por «cubano» y por «capicúa»', () => {
    for (const texto of ['cubano', 'capicua'])
      expect(coincideBusqueda(JUEGOS.domino.nombre, normalizar(texto), 'domino')).toBe(true);
  });

  it('encuentra el Dominó por sus puntuaciones', () => {
    for (const texto of ['siempre cinco', 'muggins', 'treses y cincos', 'bergen'])
      expect(coincideBusqueda(JUEGOS.domino.nombre, normalizar(texto), 'domino')).toBe(true);
    expect(coincideBusqueda(JUEGOS.generala.nombre, normalizar('muggins'), 'generala')).toBe(false);
  });

  it('encuentra el Guiñote y el Tute por sus variantes arrastradas', () => {
    const arrastrado = normalizar('arrastrado');
    expect(coincideBusqueda(JUEGOS.guinote.nombre, arrastrado, 'guinote')).toBe(true);
    expect(coincideBusqueda(JUEGOS.tute.nombre, arrastrado, 'tute')).toBe(true);
    expect(coincideBusqueda(JUEGOS.brisca.nombre, arrastrado, 'brisca')).toBe(false);
  });

  it('normaliza sin tildes ni mayúsculas', () => {
    expect(normalizar(JUEGOS.guinote.nombre)).toContain('guinote');
    expect(normalizar('  ÉCARTÉ ')).toBe('ecarte');
  });
});
