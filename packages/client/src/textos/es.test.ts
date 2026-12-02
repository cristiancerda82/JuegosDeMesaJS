import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// `textos.ts` antes que los diccionarios: los nombres de las cartas del asistente leen su `T`.
import { T as ES } from '../textos';
import { recorrer } from './recorrer';

/** Formas de España que no sirven en Latinoamérica (spec idiomas, «Español neutro»). */
const PROHIBIDAS =
  /(?<![\p{L}])([Cc]oger\p{L}*|[Cc]og[eií]\p{L}*|[Cc]óg\p{L}+|[Cc]oj[aeo]\p{L}*|[Vv]osotr[oa]s|[Vv]uestr[oa]s?|[Oo]s|sois|\p{L}+[áé]is)(?![\p{L}])/u;

/** Los textos de las cadenas de un fichero, sin lo que va dentro de `${…}`. */
function cadenas(fuente: string): string[] {
  const sinComentarios = fuente.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  return [...sinComentarios.matchAll(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g)].map((m) =>
    m[0].replace(/\$\{[^}]*\}/g, ' '),
  );
}

const FICHEROS = [
  'es.ts',
  ...readdirSync(new URL('./es', import.meta.url))
    .filter((f) => f.endsWith('.ts'))
    .map((f) => `es/${f}`),
  ...readdirSync(new URL('./es/ejemplos', import.meta.url)).map((f) => `es/ejemplos/${f}`),
  ...readdirSync(new URL('../ayuda/ejemplos', import.meta.url))
    .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
    .map((f) => `../ayuda/ejemplos/${f}`),
];

describe('español neutro', () => {
  it('reconoce las formas de España y deja pasar las demás', () => {
    for (const malo of ['Coger el pozo', 'la coges', 'Cogió', 'os faltan', 'ganáis', 'tenéis'])
      expect(malo).toMatch(PROHIBIDAS);
    for (const bueno of ['Recoger la baza', 'el país', 'Toma el pozo', 'los osos', 'Vosotrosa'])
      expect(bueno).not.toMatch(PROHIBIDAS);
  });

  it('ningún texto usa «coger» ni el «vosotros»', () => {
    const malos = recorrer(ES)
      .hojas.filter((h) => PROHIBIDAS.test(h.texto))
      .map((h) => `${h.ruta}: ${h.texto}`);
    expect(malos).toEqual([]);
  });

  it.each(FICHEROS)('tampoco en las cadenas de %s', (fichero) => {
    const fuente = readFileSync(new URL(`./${fichero}`, import.meta.url), 'utf-8');
    expect(cadenas(fuente).filter((c) => PROHIBIDAS.test(c))).toEqual([]);
  });
});
