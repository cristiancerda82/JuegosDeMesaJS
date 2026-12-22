import { JUEGOS, type IdJuego } from './juegos';

/**
 * Abrir un juego desde la dirección (spec menu-juegos, «Abrir un juego desde la dirección»):
 * `?juego=<id>`, que ponen las páginas de reglas en «Jugar ahora».
 */

/** El juego de la dirección, o `null` si no lleva uno del catálogo. */
export function juegoDeDireccion(direccion: string): IdJuego | null {
  let id: string | null;
  try {
    id = new URL(direccion).searchParams.get('juego');
  } catch {
    return null;
  }
  return id !== null && Object.hasOwn(JUEGOS, id) ? (id as IdJuego) : null;
}

/** La misma dirección sin `?juego=`. */
export function sinJuego(direccion: string): string {
  const url = new URL(direccion);
  url.searchParams.delete('juego');
  return url.toString();
}
