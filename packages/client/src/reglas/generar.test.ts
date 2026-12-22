import { expect, test, vi } from 'vitest';
import type { Idioma } from '../textos';
import type { Generador } from './generar';

/** Un juego con cada tipo de ejemplo de la guía. */
const MUESTRA = ['tute', 'holdem', 'whist', 'freecell', 'fevga', 'reversi'];
const TIPOS = ['cartas', 'jugadas', 'baza', 'antesDespues', 'tabla', 'tablero'];

/** Un generador por idioma, cada uno con sus módulos cargados en su idioma. */
async function generador(idioma: Idioma) {
  vi.resetModules();
  const { generar } = await import('./generar');
  const g = await generar(idioma, MUESTRA);
  const { T } = await import('../textos');
  const { seccionesGuia } = await import('../ayuda/secciones');
  const tipos = MUESTRA.flatMap((id) =>
    seccionesGuia(id as 'tute').flatMap((s) => s.resueltos.map((r) => r.ejemplo.tipo)),
  );
  return { g, T, tipos };
}

test(
  'pinta en los tres idiomas un juego de cada tipo de ejemplo',
  { timeout: 300_000 },
  async () => {
    const idiomas: Idioma[] = ['es', 'en', 'pt'];
    const generados: { g: Generador; T: Awaited<ReturnType<typeof generador>>['T'] }[] = [];
    for (const idioma of idiomas) {
      const { g, T, tipos } = await generador(idioma);
      for (const tipo of TIPOS) expect(tipos, `falta un ejemplo de tipo ${tipo}`).toContain(tipo);
      generados.push({ g, T });
    }
    const todos = generados.map(({ g }) => g);
    expect(todos.map((g) => g.rutas.tute)).toEqual([
      'reglas/tute/',
      'en/rules/tute/',
      'pt/regras/tute/',
    ]);
    for (const { g, T } of generados) {
      const paginas = g.pintar(todos);
      expect(paginas.map((p) => p.archivo)).toContain(`${g.indice}index.html`);
      expect(paginas).toHaveLength(MUESTRA.length + 1);
      for (const id of MUESTRA) {
        const p = paginas.find((x) => x.ruta === g.rutas[id])!;
        const guia = T.ayuda[id as 'tute'];
        expect(p.html).toContain(`<html lang="${g.idioma === 'pt' ? 'pt-BR' : g.idioma}">`);
        expect(p.html).toContain(T.ayuda.titulo[id as 'tute']);
        for (const s of guia)
          expect(p.html).toContain(s.titulo.replace(/'/g, '&#39;').replace(/"/g, '&quot;'));
        // La historia, abierta; las cartas, dibujadas; ningún script.
        expect(p.html).toMatch(/<details class="plegada[^"]*" data-testid="historia" open/);
        expect(p.html).not.toContain('<script>');
        for (const otro of todos) {
          expect(p.html).toContain(
            `hreflang="${otro.idioma}" href="${g.urlPublica}${otro.rutas[id]}"`,
          );
        }
      }
      expect(paginas.find((p) => p.ruta === g.rutas.tute)!.html).toContain('<svg');
      const indice = paginas.find((p) => p.ruta === g.indice)!.html;
      expect(indice).toContain(T.reglas.indiceTitulo);
      const raiz = '../'.repeat(g.indice.split('/').filter(Boolean).length);
      for (const id of MUESTRA) expect(indice).toContain(`href="${raiz}${g.rutas[id]}"`);
      expect(indice).not.toContain('<!--');
    }
  },
);
