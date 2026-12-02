import { IDIOMAS_DISPONIBLES, type Idioma } from './textos';

/** Dónde se guarda el idioma elegido en el menú. */
export const CLAVE_IDIOMA = 'juegos-de-mesa/idioma';

/** El idioma de reserva cuando ninguno coincide (spec idiomas). */
const RESERVA: Idioma = 'en';

/**
 * El idioma con el que se abre la aplicación (design, decisión 3): el parámetro `?idioma=`, el
 * elegido en el menú, el primero del dispositivo que tengamos, o el inglés. Solo devuelve idiomas
 * disponibles; si el de reserva no lo está todavía, el primero de la lista.
 */
export function elegirIdioma(
  param: string | null,
  guardado: string | null,
  navegador: readonly string[],
  disponibles: readonly { id: Idioma }[] = IDIOMAS_DISPONIBLES,
): Idioma {
  const disponible = (valor: string | null) =>
    disponibles.find((i) => i.id === valor?.toLowerCase())?.id ?? null;
  const elegido = disponible(param) ?? disponible(guardado);
  if (elegido) return elegido;
  for (const preferido of navegador) {
    const id = disponible(preferido.slice(0, 2));
    if (id) return id;
  }
  return disponible(RESERVA) ?? disponibles[0]!.id;
}

/** El idioma guardado; el almacenamiento puede no existir o fallar (modo privado). */
export function idiomaGuardado(): string | null {
  try {
    return globalThis.localStorage?.getItem(CLAVE_IDIOMA) ?? null;
  } catch {
    return null;
  }
}

/** Guarda el idioma elegido y recarga la página para aplicarlo (design, decisión 2). */
export function cambiarIdioma(id: Idioma): void {
  const url = new URL(location.href);
  try {
    globalThis.localStorage?.setItem(CLAVE_IDIOMA, id);
    url.searchParams.delete('idioma');
  } catch {
    // Sin almacenamiento: el idioma vale solo para esta visita, con el parámetro de la dirección.
    url.searchParams.set('idioma', id);
  }
  location.replace(url);
}
