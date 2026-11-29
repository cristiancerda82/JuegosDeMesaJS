import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import type { ResultadoCompra, TiendaCompras } from './proveedor';

/**
 * La compra «Quitar anuncios» con Google Play Billing (change anuncios, design, decisión 5):
 * un producto no consumible, que el plugin acusa de recibo automáticamente al comprarlo.
 */
export const PRODUCTO = 'quitar_anuncios';

/** En Android, una compra válida tiene `purchaseState` 1 (PURCHASED); 2 es pendiente de pago. */
const COMPRADA = '1';

function codigo(error: unknown): string {
  return typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
}

export class ComprasPlay implements TiendaCompras {
  async precio(): Promise<string | null> {
    try {
      const { products } = await NativePurchases.getProducts({
        productIdentifiers: [PRODUCTO],
        productType: PURCHASE_TYPE.INAPP,
      });
      return products.find((p) => p.identifier === PRODUCTO)?.priceString ?? null;
    } catch {
      return null;
    }
  }

  async comprar(): Promise<ResultadoCompra> {
    try {
      const compra = await NativePurchases.purchaseProduct({
        productIdentifier: PRODUCTO,
        productType: PURCHASE_TYPE.INAPP,
      });
      return compra.purchaseState === undefined || compra.purchaseState === COMPRADA
        ? 'comprado'
        : 'pendiente';
    } catch (error) {
      const c = codigo(error);
      if (c === 'USER_CANCELED') return 'cancelado';
      if (c === 'ITEM_ALREADY_OWNED') return 'comprado';
      return 'error';
    }
  }

  async comprobar(): Promise<boolean | null> {
    try {
      const { purchases } = await NativePurchases.getPurchases({
        productType: PURCHASE_TYPE.INAPP,
      });
      return purchases.some(
        (p) => p.productIdentifier === PRODUCTO && p.purchaseState === COMPRADA,
      );
    } catch {
      return null;
    }
  }

  async restaurar(): Promise<boolean | null> {
    try {
      await NativePurchases.restorePurchases();
    } catch {
      return null;
    }
    return this.comprobar();
  }
}
