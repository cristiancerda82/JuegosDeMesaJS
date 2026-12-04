import { SALAS_WEB } from './ajustes';

/**
 * ¿Corre la app dentro de la app nativa (Capacitor)? Capacitor inyecta el objeto global
 * `Capacitor` en su WebView; en el navegador no existe.
 */
export function esNativa(): boolean {
  const capacitor = (globalThis as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return capacitor?.isNativePlatform?.() ?? false;
}

/** Las salas en red solo se crean en la app; en la web solo se entra como invitado. */
export function puedeCrearSalas(): boolean {
  return esNativa() || SALAS_WEB;
}

/** La ficha de la app en Google Play. */
export const ENLACE_PLAY =
  'https://play.google.com/store/apps/details?id=com.crissdeveloper.juegosdemesa';
