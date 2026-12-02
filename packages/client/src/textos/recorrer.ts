/**
 * Recorre un diccionario de textos y devuelve cada texto con su ruta (`menu.titulo`,
 * `fin.puntos()`…). Las funciones se llaman con argumentos de muestra; sirve para las comprobaciones
 * de los idiomas (design, decisión 9).
 */

/** Argumentos de muestra: se prueba cada juego hasta que la función devuelve algo. */
const MUESTRAS: readonly ((n: number) => unknown[])[] = [
  (n) => Array<number>(n).fill(2),
  (n) => Array<string>(n).fill('Ana'),
  (n) => Array<number>(n).fill(1),
  (n) => Array<boolean>(n).fill(true),
  (n) => Array<boolean>(n).fill(false),
  (n) => Array<number>(n).fill(0),
  (n) => Array<string>(n).fill('picas'),
  (n) => Array<string[]>(n).fill(['Ana', 'Luis']),
];

export interface Hoja {
  ruta: string;
  texto: string;
}

export interface Recorrido {
  hojas: Hoja[];
  /** Las funciones que no devolvieron texto con ninguna muestra. */
  sinLlamar: string[];
}

/**
 * Todas las hojas de texto. `muestras` da, para la ruta de una función, las llamadas que hay que
 * hacerle (cada una debe devolver texto); las demás funciones prueban las muestras genéricas.
 */
export function recorrer(
  valor: unknown,
  muestras: Readonly<Record<string, readonly (readonly unknown[])[]>> = {},
  ruta = '',
  r: Recorrido = { hojas: [], sinLlamar: [] },
): Recorrido {
  if (typeof valor === 'string') r.hojas.push({ ruta, texto: valor });
  else if (typeof valor === 'function') {
    const f = valor as (...a: unknown[]) => unknown;
    const llamar = (args: readonly unknown[]) => {
      try {
        const v = f(...args);
        return v === undefined || v === null || v === '' ? null : v;
      } catch {
        return null;
      }
    };
    const propias = muestras[ruta];
    if (propias) {
      for (const args of propias) {
        const v = llamar(args);
        if (v === null) r.sinLlamar.push(`${ruta}(${JSON.stringify(args)})`);
        else recorrer(v, muestras, `${ruta}()`, r);
      }
    } else {
      const resultados = MUESTRAS.map((m) => llamar(m(Math.max(f.length, 1)))).filter(
        (v) => v !== null,
      );
      if (resultados.length === 0) r.sinLlamar.push(ruta);
      resultados.forEach((v) => recorrer(v, muestras, `${ruta}()`, r));
    }
  } else if (Array.isArray(valor))
    valor.forEach((v, i) => recorrer(v, muestras, `${ruta}[${i}]`, r));
  else if (typeof valor === 'object' && valor !== null)
    for (const [k, v] of Object.entries(valor)) recorrer(v, muestras, ruta ? `${ruta}.${k}` : k, r);
  return r;
}
