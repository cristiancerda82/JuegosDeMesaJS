import { cartaDeId, crearBaraja, type IdCarta } from '@juegos/engine';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { CARGAR, leerTema, POR_DEFECTO, TEMAS } from '.';
import { agrandarIndices, aSimbolo } from './propios/cargar';
import { PROPIOS } from './propios/catalogo';
import type { Baraja, IdTema, Pieza, TemaNaipes } from './tipos';

// Contrato que cumple todo tema ilustrado (spec temas-naipes; design, decisión 4).

const ARTE = import.meta.glob<string>('./*/arte/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Cartas que debe dibujar un tema de cada baraja: la española de 48 y la francesa con los caballos del Tarot. */
const CARTAS: Readonly<Record<Baraja, readonly IdCarta[]>> = {
  espanola: crearBaraja('espanola48'),
  francesa: [
    ...crearBaraja('francesa52'),
    'picas-14',
    'corazones-14',
    'diamantes-14',
    'treboles-14',
  ],
};

const esPropio = (id: IdTema) => PROPIOS.some((d) => d.id === id);

const ilustrados = (Object.keys(TEMAS) as Baraja[]).flatMap((baraja) =>
  TEMAS[baraja].filter((id) => id !== 'minimal').map((id) => ({ baraja, id })),
);

const refs = (piezas: readonly Pieza[]) => piezas.flatMap((p) => (p.tipo === 'uso' ? [p.ref] : []));

describe.each(ilustrados)(
  'tema $id ($baraja)',
  ({ baraja, id }: { baraja: Baraja; id: IdTema }) => {
    const cargar = () => CARGAR[id]();

    it('dibuja todas las cartas de su baraja con símbolos que existen en su sprite', async () => {
      const tema: TemaNaipes = await cargar();
      const sprite = tema.sprite ?? '';
      for (const carta of CARTAS[baraja]) {
        const { palo, valor } = cartaDeId(carta)!;
        const piezas = [
          ...(tema.marco?.(palo) ?? []),
          tema.paloEsquina(palo, 12, 41, 16),
          ...tema.cuerpo(palo, valor),
        ];
        expect(tema.cuerpo(palo, valor).length, carta).toBeGreaterThan(0);
        const completa = tema.completa?.(palo, valor) ?? null;
        // Los diseños propios traen todas sus cartas enteras, salvo el caballo francés del Tarot.
        if (esPropio(id)) expect(completa !== null, carta).toBe(valor !== 14);
        const usadas = completa ? [completa] : refs(piezas);
        for (const ref of usadas) expect(sprite, `${carta}: ${ref}`).toContain(`id="${ref}"`);
      }
    });

    it('el arte es seguro de insertar y no lleva texto (ni marcas)', async () => {
      if (esPropio(id)) {
        // Diseños del usuario: se valida lo que generan (sí llevan texto: sus índices).
        const sprite = (await cargar()).sprite ?? '';
        expect(sprite).not.toMatch(/<script|<foreignObject|<image|\son[a-z]+\s*=/i);
        expect(sprite).not.toMatch(/(?:xlink:)?href\s*=\s*["'](?!#)/i);
        return;
      }
      const archivos = Object.entries(ARTE).filter(([ruta]) => ruta.startsWith(`./${id}/`));
      expect(archivos.length).toBeGreaterThan(0);
      for (const [ruta, svg] of archivos) {
        expect(svg, ruta).not.toMatch(/<script|<foreignObject|<text|\son[a-z]+\s*=/i);
        expect(svg, ruta).not.toMatch(/(?:xlink:)?href\s*=\s*["'](?!#)/i);
      }
    });

    it('el sprite comprimido no pasa de 150 KB', async () => {
      const tema = await cargar();
      expect(gzipSync(tema.sprite ?? '').length).toBeLessThan(150 * 1024);
    });
  },
);

describe('elección guardada', () => {
  it('por defecto, y con un valor que no existe, las barajas clásicas', () => {
    expect(leerTema('espanola', null)).toBe('esp-clasica');
    expect(leerTema('espanola', 'inventado')).toBe('esp-clasica');
    expect(leerTema('francesa', null)).toBe('fr-clasicos');
  });

  it('las barajas por defecto existen en su baraja', () => {
    for (const b of Object.keys(TEMAS) as Baraja[]) expect(TEMAS[b]).toContain(POR_DEFECTO[b]);
  });

  it('un tema solo vale para su baraja', () => {
    expect(leerTema('espanola', 'castizo')).toBe('castizo');
    expect(leerTema('francesa', 'castizo')).toBe('fr-clasicos');
    expect(leerTema('espanola', 'minimal')).toBe('minimal');
  });

  it('cada baraja tiene Minimal como primer tema', () => {
    for (const b of Object.keys(TEMAS) as Baraja[]) expect(TEMAS[b][0]).toBe('minimal');
  });
});

describe('diseños propios: ids de cada carta', () => {
  it('reescribe los ids internos y sus referencias con el id de la carta', () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 336"><defs><linearGradient id="g1"/></defs>' +
      '<rect fill="url(#g1)"/><use href="#g1"/><use href="#otro"/></svg>';
    const simbolo = aSimbolo(svg, 'x-oros-1');
    expect(simbolo).toContain('<symbol id="x-oros-1" viewBox="0 0 240 336">');
    expect(simbolo).toContain('id="x-oros-1-g1"');
    expect(simbolo).toContain('url(#x-oros-1-g1)');
    expect(simbolo).toContain('href="#x-oros-1-g1"');
    expect(simbolo).toContain('href="#otro"');
  });

  it('no se repite ningún id aunque se carguen todas las barajas a la vez', async () => {
    const temas = await Promise.all(PROPIOS.map((d) => CARGAR[d.id]()));
    const ids = temas.flatMap((t) =>
      [...(t.sprite ?? '').matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]),
    );
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('diseños propios: índices agrandados', () => {
  it('escala los índices de las esquinas desde la esquina y deja el resto igual', () => {
    const svg =
      '<svg viewBox="0 0 240 336">' +
      '<text x="20" y="40" font-size="30">7</text>' +
      '<g fill="#000" transform="translate(20 57) translate(-8 -8) scale(0.16)"><path d="M0 0"/></g>' +
      '<text x="223" y="326" font-size="24">7</text>' +
      '<text x="120" y="168" font-size="30">centro</text>' +
      '<g transform="translate(44 42) scale(0.3)"><path d="M0 0"/></g>' +
      '</svg>';
    const r = agrandarIndices(svg, 1.3);
    expect(r).toContain('<text transform="translate(4 4) scale(1.3) translate(-4 -4)" x="20"');
    expect(r).toContain('transform="translate(4 4) scale(1.3) translate(-4 -4) translate(20 57)');
    expect(r).toContain(
      '<text transform="translate(236 332) scale(1.3) translate(-236 -332)" x="223"',
    );
    expect(r).toContain('<text x="120" y="168"');
    expect(r).toContain('<g transform="translate(44 42) scale(0.3)">');
  });
});
