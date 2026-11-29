import { beforeEach, describe, expect, it } from 'vitest';
import { Anuncios, CLAVE_SIN_ANUNCIOS } from './anuncios.svelte';
import type {
  ProveedorAnuncios,
  ResultadoCompra,
  ResultadoRecompensa,
  TiendaCompras,
} from './proveedor';
import { MS_ENTRE_INTERSTICIALES } from './reglas';

/** Proveedor que apunta lo que se le pide y responde lo que se le diga. */
class ProveedorDePrueba implements ProveedorAnuncios {
  pedidos: string[] = [];
  consentimientos = 0;
  hayIntersticial = true;
  recompensa: ResultadoRecompensa = 'visto';
  iniciado = false;

  async iniciar() {
    this.iniciado = true;
  }
  async consentir() {
    this.consentimientos++;
  }
  necesitaOpcionesPrivacidad() {
    return true;
  }
  async abrirOpcionesPrivacidad() {}
  async intersticial() {
    this.pedidos.push('intersticial');
    return this.hayIntersticial;
  }
  async recompensado() {
    this.pedidos.push('recompensado');
    return this.recompensa;
  }
}

class TiendaDePrueba implements TiendaCompras {
  comprada: boolean | null = false;
  respuesta: ResultadoCompra = 'comprado';
  async precio() {
    return '2,99 €';
  }
  async comprar() {
    return this.respuesta;
  }
  async comprobar() {
    return this.comprada;
  }
  async restaurar() {
    return this.comprada;
  }
}

/** `localStorage` en memoria: los tests corren en Node. */
const almacen = new Map<string, string>();
(globalThis as { localStorage?: Pick<Storage, 'getItem' | 'setItem'> }).localStorage = {
  getItem: (k) => almacen.get(k) ?? null,
  setItem: (k, v) => void almacen.set(k, v),
};

let ahora = 0;
let proveedor: ProveedorDePrueba;

function crear(tienda: TiendaCompras | null = null): Anuncios {
  return new Anuncios(
    () => Promise.resolve(proveedor),
    () => Promise.resolve(tienda),
    () => ahora,
  );
}

async function terminarPartidas(a: Anuncios, n: number) {
  for (let i = 0; i < n; i++) a.partidaTerminada();
}

beforeEach(() => {
  almacen.clear();
  ahora = 1_000_000;
  proveedor = new ProveedorDePrueba();
});

describe('estado de los anuncios en la visita', () => {
  it('pide el intersticial desde la tercera partida, con consentimiento antes', async () => {
    const a = crear();
    await a.iniciar();
    await terminarPartidas(a, 2);
    await a.antesDeContinuar('revancha', false);
    expect(proveedor.pedidos).toEqual([]);
    a.partidaTerminada();
    await a.antesDeContinuar('revancha', false);
    expect(proveedor.pedidos).toEqual(['intersticial']);
    expect(proveedor.consentimientos).toBe(1);
    expect(a.opcionesPrivacidad).toBe(true);
  });

  it('cuenta los 3 minutos desde el último intersticial mostrado', async () => {
    const a = crear();
    await a.iniciar();
    await terminarPartidas(a, 3);
    await a.antesDeContinuar('revancha', false);
    a.partidaTerminada();
    ahora += 60_000;
    await a.antesDeContinuar('menu', false);
    expect(proveedor.pedidos).toEqual(['intersticial']);
    ahora += MS_ENTRE_INTERSTICIALES;
    await a.antesDeContinuar('menu', false);
    expect(proveedor.pedidos).toEqual(['intersticial', 'intersticial']);
  });

  it('si no había anuncio preparado, lo intenta de nuevo la vez siguiente', async () => {
    const a = crear();
    await a.iniciar();
    await terminarPartidas(a, 3);
    proveedor.hayIntersticial = false;
    await a.antesDeContinuar('revancha', false);
    proveedor.hayIntersticial = true;
    await a.antesDeContinuar('revancha', false);
    expect(proveedor.pedidos).toEqual(['intersticial', 'intersticial']);
  });

  it('sin proveedor no pide nada y las pistas son gratis', async () => {
    const a = new Anuncios(
      () => Promise.resolve(null),
      () => Promise.resolve(null),
      () => ahora,
    );
    await a.iniciar();
    await terminarPartidas(a, 5);
    await a.antesDeContinuar('revancha', false);
    expect(a.hayAnuncios).toBe(false);
    expect(a.pistaNecesitaAnuncio(7)).toBe(false);
    expect(await a.verAnuncioParaPista()).toBe(true);
  });

  it('la pista solo se da si el anuncio se ve entero o no hay anuncio', async () => {
    const a = crear();
    await a.iniciar();
    expect(a.pistaNecesitaAnuncio(2)).toBe(false);
    expect(a.pistaNecesitaAnuncio(3)).toBe(true);
    expect(await a.verAnuncioParaPista()).toBe(true);
    proveedor.recompensa = 'cancelado';
    expect(await a.verAnuncioParaPista()).toBe(false);
    proveedor.recompensa = 'sin-anuncio';
    expect(await a.verAnuncioParaPista()).toBe(true);
  });
});

describe('«Quitar anuncios»', () => {
  it('al comprar no hay más intersticiales ni pistas con anuncio, y se recuerda', async () => {
    const tienda = new TiendaDePrueba();
    const a = crear(tienda);
    await a.iniciar();
    expect(a.hayTienda).toBe(true);
    await a.comprar();
    expect(a.sinAnuncios).toBe(true);
    expect(almacen.get(CLAVE_SIN_ANUNCIOS)).toBe('si');
    await terminarPartidas(a, 5);
    await a.antesDeContinuar('revancha', false);
    expect(proveedor.pedidos).toEqual([]);
    expect(a.pistaNecesitaAnuncio(9)).toBe(false);
  });

  it('cancelar la compra no cambia nada ni muestra error', async () => {
    const tienda = new TiendaDePrueba();
    tienda.respuesta = 'cancelado';
    const a = crear(tienda);
    await a.iniciar();
    await a.comprar();
    expect(a.sinAnuncios).toBe(false);
    expect(a.avisoCompra).toBeNull();
  });

  it('un pago pendiente no quita los anuncios todavía', async () => {
    const tienda = new TiendaDePrueba();
    tienda.respuesta = 'pendiente';
    const a = crear(tienda);
    await a.iniciar();
    await a.comprar();
    expect(a.sinAnuncios).toBe(false);
    expect(a.avisoCompra).toBe('pendiente');
  });

  it('al arrancar, la tienda restaura la compra (reinstalar) y sin ella no arranca el SDK', async () => {
    const tienda = new TiendaDePrueba();
    tienda.comprada = true;
    almacen.set(CLAVE_SIN_ANUNCIOS, 'si');
    const a = crear(tienda);
    await a.iniciar();
    await Promise.resolve();
    expect(a.sinAnuncios).toBe(true);
    expect(proveedor.iniciado).toBe(false);
  });

  it('sin poder comprobar con la tienda vale lo último que se supo', async () => {
    const tienda = new TiendaDePrueba();
    tienda.comprada = null;
    almacen.set(CLAVE_SIN_ANUNCIOS, 'si');
    const a = crear(tienda);
    await a.iniciar();
    await Promise.resolve();
    expect(a.sinAnuncios).toBe(true);
    await a.restaurar();
    expect(a.sinAnuncios).toBe(true);
    expect(a.avisoCompra).toBe('error');
  });

  it('restaurar sin compra lo dice y deja los anuncios', async () => {
    const tienda = new TiendaDePrueba();
    const a = crear(tienda);
    await a.iniciar();
    await a.restaurar();
    expect(a.sinAnuncios).toBe(false);
    expect(a.avisoCompra).toBe('sin-compra');
  });
});
