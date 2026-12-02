import { ES, type TextosEs } from './textos/es';

/**
 * Los textos visibles del cliente en el idioma activo (spec idiomas). Cada idioma es un diccionario
 * con la forma del español: TypeScript señala cualquier texto que falte o que no encaje.
 */

/**
 * La forma de los textos sin los literales del español: cada idioma pone los suyos. Las listas
 * conservan su número de elementos.
 */
type Ampliar<V> = V extends string
  ? string
  : V extends (...a: infer A) => infer R
    ? (...a: A) => Ampliar<R>
    : V extends readonly unknown[]
      ? { readonly [K in keyof V]: Ampliar<V[K]> }
      : V extends object
        ? { readonly [K in keyof V]: Ampliar<V[K]> }
        : V;

export type Textos = Ampliar<TextosEs>;

export type Idioma = 'es' | 'en' | 'pt';

/** Los idiomas que se ofrecen, cada uno con su nombre en su propio idioma; un idioma entra cuando está completo. */
export const IDIOMAS_DISPONIBLES: readonly { id: Idioma; nombre: string }[] = [
  { id: 'es', nombre: 'Español' },
  { id: 'en', nombre: 'English' },
  { id: 'pt', nombre: 'Português' },
];

/**
 * Enlace vivo: `cargarIdioma` lo cambia antes de montar la aplicación, y todos los `import { T }`
 * ven el valor nuevo (design, decisión 2).
 */
export let T: Textos = ES;

/** El idioma de `T`. */
export let idiomaActivo: Idioma = 'es';

const CARGADORES: Record<Idioma, () => Promise<Textos>> = {
  es: () => Promise.resolve(ES),
  en: () => import('./textos/en').then((m) => m.EN),
  pt: () => import('./textos/pt').then((m) => m.PT),
};

/** Carga los textos de un idioma (los que no son el español se descargan aparte) y los activa. */
export async function cargarIdioma(id: Idioma): Promise<void> {
  T = await CARGADORES[id]();
  idiomaActivo = id;
}
