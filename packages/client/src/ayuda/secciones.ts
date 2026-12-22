import type { IdJuego } from '../sesion/juegos';
import { T } from '../textos';
import { EJEMPLOS } from './ejemplos';
import type { Ejemplo } from './tipos';

/**
 * Las secciones de la guía de un juego, con sus ejemplos ya resueltos (change web-seo, design,
 * decisión 2): las mismas para la guía de la app y para la página de reglas de la web.
 */
export interface Seccion {
  readonly titulo: string;
  readonly texto: readonly string[];
  readonly ejemplo?: string;
  readonly ejemplos?: readonly string[];
  /** Se enseña plegada (como «Un poco de historia»), y se abre al tocar el título. */
  readonly plegada?: true;
}

export interface SeccionGuia extends Seccion {
  /** Los ejemplos de la sección, en orden, con su clave. */
  readonly resueltos: readonly { readonly clave: string; readonly ejemplo: Ejemplo }[];
}

/** Las claves de los ejemplos de una sección, en orden. */
const claves = (s: Seccion) => s.ejemplos ?? (s.ejemplo ? [s.ejemplo] : []);

/** Las secciones de la guía de `juego` (o de la ayuda de jugar en red) en el idioma activo. */
export function seccionesGuia(juego: IdJuego | 'red'): SeccionGuia[] {
  const ejemplos = juego === 'red' ? {} : (EJEMPLOS[juego] ?? {});
  return (T.ayuda[juego] as readonly Seccion[]).map((s) => ({
    ...s,
    resueltos: claves(s).flatMap((clave) => {
      const ejemplo = (ejemplos as Partial<Record<string, Ejemplo>>)[clave];
      return ejemplo ? [{ clave, ejemplo }] : [];
    }),
  }));
}
