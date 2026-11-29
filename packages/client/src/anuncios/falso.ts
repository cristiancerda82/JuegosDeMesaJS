import type { ProveedorAnuncios, ResultadoRecompensa } from './proveedor';

/**
 * Proveedor para los E2E (`?anuncios=falso`): no enseña nada, responde al momento y apunta cada
 * anuncio pedido en `window.__anuncios` y en el atributo `data-anuncios` de `<body>` (los tipos
 * separados por comas). El recompensado responde lo que diga `?recompensa=` (por defecto, visto).
 */
export class ProveedorFalso implements ProveedorAnuncios {
  readonly #recompensa: ResultadoRecompensa;
  readonly #pedidos: string[] = [];

  constructor(recompensa: string | null) {
    this.#recompensa =
      recompensa === 'cancelado' || recompensa === 'sin-anuncio' ? recompensa : 'visto';
    (globalThis as { __anuncios?: string[] }).__anuncios = this.#pedidos;
  }

  #apuntar(tipo: string) {
    this.#pedidos.push(tipo);
    if (typeof document !== 'undefined') document.body.dataset.anuncios = this.#pedidos.join(',');
  }

  async iniciar(): Promise<void> {}

  async consentir(): Promise<void> {}

  necesitaOpcionesPrivacidad(): boolean {
    return false;
  }

  async abrirOpcionesPrivacidad(): Promise<void> {}

  async intersticial(): Promise<boolean> {
    this.#apuntar('intersticial');
    return true;
  }

  async recompensado(): Promise<ResultadoRecompensa> {
    this.#apuntar('recompensado');
    return this.#recompensa;
  }
}
