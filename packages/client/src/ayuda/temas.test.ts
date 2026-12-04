import { describe, expect, test } from 'vitest';
import { AYUDA as AYUDA_EN } from '../textos/en/ayuda';
import { AYUDA as AYUDA_ES } from '../textos/es/ayuda';
import { AYUDA as AYUDA_PT } from '../textos/pt/ayuda';
import { JUEGOS_CON_TEMAS, seccionDe } from './temas';

type Guia = readonly { readonly titulo: string }[];
const guia = (a: unknown, juego: string) => (a as Record<string, Guia>)[juego] ?? [];

const CLAVES = [
  'gana-baza',
  'gana-baza-puntos',
  'entrega-poco',
  'triunfo-gastado',
  'evita-baza',
  'escoba',
  'captura',
  'captura-siete-oros',
  'subasta',
  'descartar',
  'pase',
  'bajar',
];

describe.each(JUEGOS_CON_TEMAS)('reglas del asistente en %s', (juego) => {
  test('cada sección existe en los tres idiomas, con el mismo número de secciones', () => {
    const es = guia(AYUDA_ES, juego);
    expect(guia(AYUDA_EN, juego)).toHaveLength(es.length);
    expect(guia(AYUDA_PT, juego)).toHaveLength(es.length);
    for (const clave of CLAVES) {
      const i = seccionDe(juego, clave);
      if (i === null) continue;
      expect(i).toBeLessThan(es.length);
      expect(es[i]!.titulo).not.toMatch(/^(Un poco de historia|Consejos|El objetivo)$/);
    }
  });
});

test('la escoba apunta a su sección y el triunfo de la Brisca al suyo', () => {
  expect(guia(AYUDA_ES, 'escoba')[seccionDe('escoba', 'escoba')!]!.titulo).toBe('La escoba');
  expect(guia(AYUDA_ES, 'brisca')[seccionDe('brisca', 'triunfo-gastado')!]!.titulo).toBe(
    'El triunfo',
  );
  expect(seccionDe('brisca', 'unica')).toBeNull();
});
