import { afterEach, describe, expect, it } from 'vitest';
import { CATALOGOS } from '../src/catalogos';
import { IDS_APPS, IDS_JUEGOS_DE_APP, type MensajeServidor } from '../src/protocolo';
import { Sala, type Dependencias, type IdConexion } from '../src/sala';
import { crearServidor, type Servidor } from '../src/servidor';
import { Vestibulo } from '../src/vestibulo';

/**
 * Salas y vestíbulo por app (change salas-de-realchess3d): cada app tiene su catálogo, sus salas y
 * sus jugadores, y no ve los de las otras.
 */

const CONFIG_BRISCA = { jugadores: 2, cambioMuestra: 'libre', arrastreFinal: false, manos: 1 };
const CONFIG_ESCOBA = {
  jugadores: 4,
  puntosPartida: 21,
  capturaObligatoria: false,
  escobaInicial: true,
};

function deps(): Dependencias & { recibidos: Map<IdConexion, MensajeServidor[]> } {
  const recibidos = new Map<IdConexion, MensajeServidor[]>();
  let n = 0;
  return {
    recibidos,
    enviar: (c, m) => recibidos.set(c, [...(recibidos.get(c) ?? []), m]),
    testigo: () => `t${++n}`,
    semilla: () => `s${++n}`,
  };
}

const crearSala = (datos: {
  juego: string;
  config: unknown;
  app?: 'juegos-de-mesa' | 'realchess3d';
}) =>
  Sala.crear({ codigo: 'ABCDE', nivel: 'normal', nombre: 'Ana', conexion: 1, ...datos }, deps());

describe('catálogos por app', () => {
  it('los ids del protocolo son exactamente los de cada catálogo', () => {
    for (const app of IDS_APPS) {
      expect(Object.keys(CATALOGOS[app]).sort()).toEqual([...IDS_JUEGOS_DE_APP[app]].sort());
    }
  });

  it('crear cubo sin app falla con juego-desconocido', () => {
    expect(crearSala({ juego: 'cubo', config: {} })).toEqual({
      ok: false,
      codigo: 'juego-desconocido',
    });
  });

  it('crear cubo con app realchess3d funciona y guarda su app', () => {
    const r = crearSala({
      juego: 'cubo',
      config: { reparto: 'TRES_JUGADORES' },
      app: 'realchess3d',
    });
    if (!r.ok) throw new Error(r.codigo);
    expect(r.valor.app).toBe('realchess3d');
    expect(r.valor.juego).toBe('cubo');
    expect(r.valor.asientos).toBe(3);
  });

  it('un reparto que no existe es config-invalida', () => {
    expect(crearSala({ juego: 'cubo', config: { reparto: 'CINCO' }, app: 'realchess3d' })).toEqual({
      ok: false,
      codigo: 'config-invalida',
    });
  });

  it('crear Brisca sin app sigue funcionando; con app realchess3d no', () => {
    const r = crearSala({ juego: 'brisca', config: CONFIG_BRISCA });
    expect(r.ok && r.valor.app).toBe('juegos-de-mesa');
    expect(crearSala({ juego: 'brisca', config: CONFIG_BRISCA, app: 'realchess3d' })).toEqual({
      ok: false,
      codigo: 'juego-desconocido',
    });
  });
});

describe('vestíbulo por app', () => {
  function nuevo() {
    const recibidos = new Map<IdConexion, MensajeServidor[]>();
    let ids = 0;
    const v = new Vestibulo({
      enviar: (c, m) => recibidos.set(c, [...(recibidos.get(c) ?? []), m]),
      id: () => (++ids).toString(16).padStart(8, '0'),
      salasAbiertas: (app) => [
        {
          codigo: app === 'realchess3d' ? 'CUBOS' : 'NAIPE',
          juego: (app === 'realchess3d' ? 'cubo' : 'escoba') as 'escoba',
          anfitrion: 'X',
          ocupados: 1,
          asientos: 4,
          quedanMs: 1000,
        },
      ],
    });
    const ultimo = <T extends MensajeServidor['tipo']>(c: IdConexion, tipo: T) =>
      (recibidos.get(c) ?? []).filter((m) => m.tipo === tipo).at(-1) as
        Extract<MensajeServidor, { tipo: T }> | undefined;
    const entrar = (c: IdConexion, nombre: string, app?: 'realchess3d') =>
      v.entrar(
        c,
        { nombre, plataforma: 'web', visible: true, silenciados: [], ...(app ? { app } : {}) },
        0,
      );
    return { v, ultimo, entrar, idDe: (c: IdConexion) => ultimo(c, 'presentes')!.yo, recibidos };
  }

  it('dos presentes de apps distintas no se ven', () => {
    const { ultimo, entrar } = nuevo();
    entrar(1, 'Ana');
    entrar(2, 'Luis', 'realchess3d');
    entrar(3, 'Eva', 'realchess3d');
    expect(ultimo(1, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Ana']);
    expect(ultimo(2, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Luis', 'Eva']);
  });

  it('cada uno recibe solo las salas abiertas de su app', () => {
    const { ultimo, entrar } = nuevo();
    entrar(1, 'Ana');
    entrar(2, 'Luis', 'realchess3d');
    expect(ultimo(1, 'presentes')!.salas!.map((s) => s.codigo)).toEqual(['NAIPE']);
    expect(ultimo(2, 'presentes')!.salas!.map((s) => s.codigo)).toEqual(['CUBOS']);
  });

  it('una invitación a un jugador de otra app da jugador-no-disponible y no le llega', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    entrar(1, 'Ana');
    entrar(2, 'Luis', 'realchess3d');
    expect(
      v.invitar({ conexion: 9, app: 'realchess3d', nombre: 'Eva' }, idDe(1), 'cubo', 'CUBOS', 0),
    ).toEqual({ ok: false, codigo: 'jugador-no-disponible' });
    expect(ultimo(1, 'aviso')).toBeUndefined();
    // Dentro de la misma app, sí.
    expect(
      v.invitar({ conexion: 9, app: 'realchess3d', nombre: 'Eva' }, idDe(2), 'cubo', 'CUBOS', 0).ok,
    ).toBe(true);
    expect(ultimo(2, 'aviso')).toMatchObject({ juego: 'cubo', codigo: 'CUBOS' });
  });

  it('una petición a un jugador de otra app da jugador-no-disponible', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    v.entrar(1, { nombre: 'Ana', plataforma: 'app', visible: true, silenciados: [] }, 0);
    entrar(2, 'Luis', 'realchess3d');
    expect(v.pedir(2, idDe(1), 'cubo', 0)).toEqual({ ok: false, codigo: 'jugador-no-disponible' });
    expect(ultimo(1, 'aviso')).toBeUndefined();
  });

  it('no se pide partida a un juego de otra app', () => {
    const { v, entrar, idDe } = nuevo();
    v.entrar(1, { nombre: 'Ana', plataforma: 'app', visible: true, silenciados: [] }, 0);
    entrar(2, 'Luis');
    expect(v.pedir(2, idDe(1), 'cubo', 0)).toEqual({ ok: false, codigo: 'juego-desconocido' });
  });
});

// ── Con el servidor de verdad ────────────────────────────────────────────────

class Cliente {
  readonly recibidos: MensajeServidor[] = [];
  readonly #ws: WebSocket;

  constructor(puerto: number) {
    this.#ws = new WebSocket(`ws://localhost:${puerto}`);
    this.#ws.addEventListener('message', (ev) => {
      this.recibidos.push(JSON.parse(String(ev.data)) as MensajeServidor);
    });
  }

  abierto(): Promise<void> {
    return new Promise((ok) => this.#ws.addEventListener('open', () => ok()));
  }

  enviar(m: unknown) {
    this.#ws.send(JSON.stringify(m));
  }

  ultimo<T extends MensajeServidor['tipo']>(tipo: T) {
    return this.recibidos.filter((m) => m.tipo === tipo).at(-1) as
      Extract<MensajeServidor, { tipo: T }> | undefined;
  }

  async esperar(cumple: (c: this) => boolean, ms = 5000): Promise<void> {
    const limite = Date.now() + ms;
    while (!cumple(this)) {
      if (Date.now() > limite) throw new Error('Tiempo agotado esperando');
      await new Promise((ok) => setTimeout(ok, 20));
    }
  }
}

let servidor: Servidor | null = null;
afterEach(async () => {
  await servidor?.cerrar();
  servidor = null;
});

async function clientes(n: number) {
  servidor = await crearServidor({ puerto: 0, origenes: '*' });
  const lista = Array.from({ length: n }, () => new Cliente(servidor!.puerto));
  await Promise.all(lista.map((c) => c.abierto()));
  return lista;
}

describe('servidor por app', () => {
  it('unirse o volver con el código de una sala de otra app responde sin-sala', async () => {
    const [ana, luis, eva] = await clientes(3);
    ana!.enviar({
      tipo: 'crear',
      juego: 'escoba',
      config: CONFIG_ESCOBA,
      nivel: 'normal',
      nombre: 'Ana',
    });
    await ana!.esperar((c) => c.ultimo('entrada') !== undefined);
    const { codigo, testigo } = ana!.ultimo('entrada')!;

    luis!.enviar({ tipo: 'unirse', codigo, nombre: 'Luis', app: 'realchess3d' });
    await luis!.esperar((c) => c.ultimo('error') !== undefined);
    expect(luis!.ultimo('error')).toMatchObject({
      codigo: 'sin-sala',
      mensaje: 'No hay ninguna sala con ese código',
    });

    eva!.enviar({ tipo: 'volver', codigo, testigo, app: 'realchess3d' });
    await eva!.esperar((c) => c.ultimo('error') !== undefined);
    expect(eva!.ultimo('error')!.codigo).toBe('sin-sala');

    // Sin app, como un cliente de esta suite, se entra.
    luis!.enviar({ tipo: 'unirse', codigo, nombre: 'Luis' });
    await luis!.esperar((c) => c.ultimo('entrada') !== undefined);
    expect(luis!.ultimo('entrada')!.asiento).toBe(1);
  });

  it('la sala cubo abierta solo le llega a los jugadores de realchess3d', async () => {
    const [ana, luis, eva] = await clientes(3);
    const presencia = { tipo: 'presencia', plataforma: 'web', visible: true, silenciados: [] };
    luis!.enviar({ ...presencia, nombre: 'Luis' });
    eva!.enviar({ ...presencia, nombre: 'Eva', app: 'realchess3d' });
    await luis!.esperar((c) => c.ultimo('presentes') !== undefined);
    await eva!.esperar((c) => c.ultimo('presentes') !== undefined);

    ana!.enviar({
      tipo: 'crear',
      juego: 'cubo',
      config: {},
      nivel: 'normal',
      nombre: 'Ana',
      app: 'realchess3d',
    });
    await eva!.esperar((c) => (c.ultimo('presentes')!.salas ?? []).length > 0);
    const sala = eva!.ultimo('presentes')!.salas![0]!;
    expect(sala).toMatchObject({ juego: 'cubo', anfitrion: 'Ana', ocupados: 1, asientos: 4 });
    // Luis ya recibió la lista nueva (se difunde a todos a la vez) y no la ve.
    expect(luis!.ultimo('presentes')!.salas).toEqual([]);
    expect(luis!.ultimo('presentes')!.lista.map((p) => p.nombre)).toEqual(['Luis']);
  });

  it('un cliente de juegos-de-mesa no puede crear una sala cubo', async () => {
    const [ana] = await clientes(1);
    ana!.enviar({ tipo: 'crear', juego: 'cubo', config: {}, nivel: 'normal', nombre: 'Ana' });
    await ana!.esperar((c) => c.ultimo('error') !== undefined);
    expect(ana!.ultimo('error')!.codigo).toBe('juego-desconocido');
    expect(servidor!.salas.size).toBe(0);
  });
});
