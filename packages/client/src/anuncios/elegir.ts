import { ANUNCIOS_FALSOS, RECOMPENSA_FALSA } from '../ajustes';
import { esNativa } from '../plataforma';
import { ProveedorFalso } from './falso';
import type { ProveedorAnuncios, TiendaCompras } from './proveedor';

/**
 * Qué proveedor de anuncios toca (spec anuncios, «Proveedor de anuncios según la plataforma»;
 * design, decisión 3): el falso con `?anuncios=falso`, AdMob en la app, H5 Games Ads en la web
 * si el build lleva AdSense, y si no ninguno (`null`). `VITE_ANUNCIOS=nulo` los apaga todos
 * (interruptor de emergencia). Los SDK se cargan solo cuando hacen falta.
 */
export function proveedorDeAnuncios(): Promise<ProveedorAnuncios | null> {
  if (ANUNCIOS_FALSOS) return Promise.resolve(new ProveedorFalso(RECOMPENSA_FALSA));
  const env = import.meta.env as Record<string, string | undefined>;
  if (env.VITE_ANUNCIOS === 'nulo') return Promise.resolve(null);
  if (esNativa()) return import('./admob').then((m) => new m.ProveedorAdMob());
  const adsense = env.VITE_ADSENSE_CLIENTE;
  if (adsense) return import('./web').then((m) => new m.ProveedorWeb(adsense));
  return Promise.resolve(null);
}

/** La compra «Quitar anuncios» solo existe en la app (Google Play) y si hay anuncios. */
export function tiendaDeCompras(): Promise<TiendaCompras | null> {
  const env = import.meta.env as Record<string, string | undefined>;
  if (!esNativa() || ANUNCIOS_FALSOS || env.VITE_ANUNCIOS === 'nulo') return Promise.resolve(null);
  return import('./compras-play').then((m) => new m.ComprasPlay());
}
