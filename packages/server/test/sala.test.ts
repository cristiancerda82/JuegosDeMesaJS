import {
  crearAzar,
  IDS_JUEGOS_EN_RED,
  JUEGOS_EN_RED,
  type IdJuegoRed,
  type NivelIA,
} from '@juegos/engine';
import { describe, expect, it } from 'vitest';
import type { MensajeServidor } from '../src/protocolo';
import {
  PAUSA_IA_MS,
  PAUSA_MAXIMA_MS,
  RELEVO_MS,
  RESERVA_MS,
  ESPERA_INICIO_MS,
  Sala,
  type IdConexion,
} from '../src/sala';

// ── Utilidades ───────────────────────────────────────────────────────────────

/** Una sala de prueba con sus mensajes por conexión. */
function nueva(
  juego: IdJuegoRed = 'brisca',
  config?: unknown,
  nivel: NivelIA = 'normal',
  asistido?: boolean,
  /** Cuenta atrás para empezar sola; por defecto sin ella, como antes de salas-abiertas. */
  espera: number | null = null,
) {
  const recibidos = new Map<IdConexion, MensajeServidor[]>();
  let testigos = 0;
  const deps = {
    enviar(c: IdConexion, m: MensajeServidor) {
      recibidos.set(c, [...(recibidos.get(c) ?? []), m]);
    },
    testigo: () => `testigo-${++testigos}`,
    semilla: () => `semilla-${testigos}`,
  };
  const r = Sala.crear(
    {
      codigo: 'ABCDE',
      juego,
      config: config ?? JUEGOS_EN_RED[juego].configPorDefecto,
      nivel,
      nombre: 'Ana',
      conexion: 1,
      ...(asistido !== undefined && { asistido }),
      espera,
    },
    deps,
  );
  if (!r.ok) throw new Error(r.codigo);
  const ultimo = <T extends MensajeServidor['tipo']>(c: IdConexion, tipo: T) =>
    (recibidos.get(c) ?? []).filter((m) => m.tipo === tipo).at(-1) as
      Extract<MensajeServidor, { tipo: T }> | undefined;
  return { sala: r.valor, recibidos, ultimo };
}

/** Avanza el reloj despertando la sala hasta `hasta` o hasta que deje de pedirlo. */
function correr(sala: Sala, desde: number, hasta: number): number {
  let ahora = desde;
  for (let i = 0; i < 100_000; i++) {
    const espera = sala.proximoDespertar(ahora);
    if (espera === null || ahora + espera > hasta) return hasta;
    ahora += espera;
    sala.despertar(ahora);
  }
  throw new Error('La sala no se detiene');
}

// ── Crear, unirse y asientos ─────────────────────────────────────────────────

describe('crear una sala y unirse', () => {
  it('la sala dice si el anfitrión permite el modo asistido (por defecto, no)', () => {
    expect(nueva('tute').ultimo(1, 'sala')?.asistido).toBe(false);
    const { sala, ultimo } = nueva('tute', undefined, 'normal', true);
    expect(sala.asistido).toBe(true);
    expect(ultimo(1, 'sala')?.asistido).toBe(true);
  });

  it('el anfitrión ocupa el asiento 0 y recibe su testigo', () => {
    const { sala, ultimo } = nueva('mus');
    expect(ultimo(1, 'entrada')).toEqual({
      tipo: 'entrada',
      codigo: 'ABCDE',
      asiento: 0,
      testigo: 'testigo-1',
    });
    expect(sala.asientos).toBe(4);
    expect(ultimo(1, 'sala')?.asientos).toEqual([
      { nombre: 'Ana', conectado: true, relevado: false },
      null,
      null,
      null,
    ]);
  });

  it('quien se une entra en el primer asiento libre, y los dos ven la sala', () => {
    const { sala, ultimo } = nueva('mus');
    expect(sala.unirse('Luis', 2, 0)).toEqual({ ok: true, valor: 1 });
    for (const c of [1, 2]) {
      expect(ultimo(c, 'sala')?.asientos.map((a) => a?.nombre ?? null)).toEqual([
        'Ana',
        'Luis',
        null,
        null,
      ]);
    }
  });

  it('opciones no válidas, sala llena y partida empezada', () => {
    const malas = Sala.crear(
      {
        codigo: 'ABCDE',
        juego: 'brisca',
        config: { jugadores: 5 },
        nivel: 'normal',
        nombre: 'A',
        conexion: 1,
      },
      { enviar: () => {}, testigo: () => 't', semilla: () => 's' },
    );
    expect(malas).toEqual({ ok: false, codigo: 'config-invalida' });
    const { sala } = nueva('brisca');
    expect(sala.unirse('Luis', 2, 0).ok).toBe(true);
    expect(sala.unirse('Eva', 3, 0)).toEqual({ ok: false, codigo: 'sala-llena' });
    const otra = nueva('mus').sala;
    otra.empezar(0, 0);
    expect(otra.unirse('Eva', 3, 0)).toEqual({ ok: false, codigo: 'empezada' });
  });

  it('una Escoba de 3, cada uno por su cuenta, tiene 3 asientos y se juega hasta el final', () => {
    const { sala, ultimo } = nueva('escoba', {
      ...(JUEGOS_EN_RED.escoba.configPorDefecto as object),
      jugadores: 3,
      puntosPartida: 15,
    });
    expect(sala.asientos).toBe(3);
    expect(sala.unirse('Luis', 2, 0).ok).toBe(true);
    expect(sala.unirse('Eva', 3, 0).ok).toBe(true);
    expect(sala.unirse('Mar', 4, 0)).toEqual({ ok: false, codigo: 'sala-llena' });
    expect(sala.empezar(0, 0).ok).toBe(true);
    // Cada humano juega su primera acción legal cuando le toca, hasta el final.
    let ahora = 0;
    for (let i = 0; i < 2_000 && ultimo(1, 'partida')?.fin == null; i++) {
      for (const [conexion, asiento] of [
        [1, 0],
        [2, 1],
        [3, 2],
      ] as const) {
        const p = ultimo(conexion, 'partida');
        if (p && p.fin === null && p.legales.length > 0) {
          sala.jugar(asiento, p.legales[0], p.n, ahora);
        }
      }
      ahora = correr(sala, ahora, ahora + 1_000);
    }
    const fin = ultimo(1, 'partida')?.fin;
    expect(fin?.ganadores).toHaveLength(1);
    expect(fin?.puntos).toHaveLength(3);
  });

  it('cambiar de asiento antes de empezar', () => {
    const { sala, ultimo } = nueva('mus');
    sala.unirse('Luis', 2, 0);
    expect(sala.cambiarAsiento(1, 3, 0).ok).toBe(true);
    expect(ultimo(2, 'entrada')?.asiento).toBe(3);
    expect(ultimo(1, 'sala')?.asientos.map((a) => a?.nombre ?? null)).toEqual([
      'Ana',
      null,
      null,
      'Luis',
    ]);
    expect(sala.cambiarAsiento(3, 0, 0)).toEqual({ ok: false, codigo: 'asiento-ocupado' });
  });

  it('si el anfitrión sale antes de empezar, lo es el siguiente conectado', () => {
    const { sala } = nueva('mus');
    sala.unirse('Luis', 2, 0);
    sala.desconectar(0, 0, true);
    expect(sala.anfitrion).toBe(1);
    expect(sala.empezar(0, 0)).toEqual({ ok: false, codigo: 'no-anfitrion' });
  });
});

// ── Partida ──────────────────────────────────────────────────────────────────

describe('partida en una sala', () => {
  it('solo empieza el anfitrión; cada uno recibe su vista y sus acciones legales', () => {
    const { sala, ultimo } = nueva('brisca');
    sala.unirse('Luis', 2, 0);
    expect(sala.empezar(1, 0)).toEqual({ ok: false, codigo: 'no-anfitrion' });
    expect(sala.empezar(0, 0).ok).toBe(true);
    const j = JUEGOS_EN_RED.brisca.juego;
    for (const [c, a] of [
      [1, 0],
      [2, 1],
    ] as const) {
      const p = ultimo(c, 'partida')!;
      expect(p.vista).toEqual(j.vistaDe(sala.estado, a));
      expect(p.legales).toEqual(j.accionesLegales(sala.estado, a));
      expect(p.n).toBe(0);
    }
  });

  it('rechaza jugadas ilegales, de otro turno o sobre una vista vieja', () => {
    const { sala, ultimo } = nueva('brisca');
    sala.unirse('Luis', 2, 0);
    sala.empezar(0, 0);
    const turno = ultimo(1, 'partida')!.legales.length > 0 ? 0 : 1;
    const otro = 1 - turno;
    const legal = ultimo(turno === 0 ? 1 : 2, 'partida')!.legales[0];
    expect(sala.jugar(otro, legal, 0, 0)).toEqual({ ok: false, codigo: 'accion-ilegal' });
    expect(sala.jugar(turno, { tipo: 'jugar', carta: 'oros-99' }, 0, 0)).toEqual({
      ok: false,
      codigo: 'accion-ilegal',
    });
    expect(sala.jugar(turno, legal, 5, 0)).toEqual({ ok: false, codigo: 'desfase' });
    expect(sala.jugar(turno, legal, 0, 0).ok).toBe(true);
    expect(ultimo(1, 'partida')!.n).toBe(1);
  });

  it('los asientos libres los juega la IA tras una pausa', () => {
    const { sala, ultimo } = nueva('tute', {
      ...(JUEGOS_EN_RED.tute.configPorDefecto as object),
      jugadores: 4,
    });
    sala.unirse('Luis', 2, 0);
    sala.empezar(0, 0);
    // Sale el asiento 1... o quien toque: se juega hasta que les toque a los humanos.
    let ahora = 0;
    for (
      let i = 0;
      i < 20 &&
      ultimo(1, 'partida')!.legales.length === 0 &&
      ultimo(2, 'partida')!.legales.length === 0;
      i++
    ) {
      ahora = correr(sala, ahora, ahora + PAUSA_IA_MS);
    }
    const p = ultimo(1, 'partida')!;
    expect(p.legales.length + ultimo(2, 'partida')!.legales.length).toBeGreaterThan(0);
    // Mientras le toca a un humano, la IA no tiene nada que hacer.
    expect(sala.proximoDespertar(ahora)).toBeNull();
  });

  it('el difícil y el fácil también juegan en los asientos libres', () => {
    for (const nivel of ['facil', 'dificil'] as const) {
      const { sala, ultimo } = nueva('brisca', undefined, nivel);
      sala.empezar(0, 0);
      let ahora = 0;
      for (let i = 0; i < 50 && ultimo(1, 'partida')!.fin === null; i++) {
        const p = ultimo(1, 'partida')!;
        if (p.legales.length > 0) sala.jugar(0, p.legales[0], p.n, ahora);
        ahora = correr(sala, ahora, ahora + 5 * PAUSA_IA_MS);
      }
      expect(ultimo(1, 'partida')!.n).toBeGreaterThan(10);
    }
  });
});

// ── Conexión ─────────────────────────────────────────────────────────────────

describe('desconexión y reconexión', () => {
  /** Brisca de 2 humanos, empezada, con el turno del asiento indicado. */
  function empezada() {
    const s = nueva('brisca');
    s.sala.unirse('Luis', 2, 0);
    s.sala.empezar(0, 0);
    const turno = s.ultimo(1, 'partida')!.legales.length > 0 ? 0 : 1;
    return { ...s, turno };
  }

  it('al volver en menos de 10 s recupera el asiento, sin que haya jugado la IA', () => {
    const { sala, ultimo, turno } = empezada();
    const conexion = turno === 0 ? 1 : 2;
    const testigo = ultimo(conexion, 'entrada')!.testigo;
    sala.desconectar(turno, 0);
    expect(ultimo(turno === 0 ? 2 : 1, 'sala')!.asientos[turno]).toMatchObject({
      conectado: false,
      relevado: false,
    });
    correr(sala, 0, RELEVO_MS - 1);
    expect(sala.volver(testigo, 7, RELEVO_MS - 1)).toEqual({ ok: true, valor: turno });
    const p = ultimo(7, 'partida')!;
    expect(p.n).toBe(0);
    expect(p.legales.length).toBeGreaterThan(0);
  });

  it('si no vuelve, a los 10 s la IA juega por él', () => {
    const { sala, ultimo, turno } = empezada();
    const otra = turno === 0 ? 2 : 1;
    sala.desconectar(turno, 0);
    correr(sala, 0, RELEVO_MS + PAUSA_IA_MS);
    expect(ultimo(otra, 'partida')!.n).toBeGreaterThan(0);
    expect(ultimo(otra, 'sala')!.asientos[turno]).toMatchObject({
      conectado: false,
      relevado: true,
    });
  });

  it('un testigo que no es de la sala no entra', () => {
    const { sala } = empezada();
    expect(sala.volver('falso', 9, 0)).toEqual({ ok: false, codigo: 'testigo' });
  });

  it('antes de empezar, salir deja libre el asiento', () => {
    const { sala, ultimo } = nueva('mus');
    sala.unirse('Luis', 2, 0);
    sala.desconectar(1, 0, true);
    expect(ultimo(1, 'sala')!.asientos[1]).toBeNull();
  });

  it('antes de empezar, quien pierde la conexión conserva su asiento un tiempo y puede volver', () => {
    const { sala, ultimo } = nueva('mus');
    sala.unirse('Luis', 2, 0);
    const testigo = 'testigo-1';
    // El anfitrión comparte la invitación en otra app y su conexión se cierra.
    sala.desconectar(0, 1000);
    expect(ultimo(2, 'sala')!.asientos[0]).toMatchObject({ nombre: 'Ana', conectado: false });
    expect(sala.anfitrion).toBe(0);
    expect(sala.unirse('Eva', 3, 1000)).toEqual({ ok: true, valor: 2 });
    expect(sala.proximoDespertar(1000)).toBe(RESERVA_MS);
    expect(sala.volver(testigo, 4, 1000 + RESERVA_MS - 1)).toEqual({ ok: true, valor: 0 });
    expect(sala.empezar(0, 1000 + RESERVA_MS)).toEqual({ ok: true, valor: undefined });
  });

  it('antes de empezar, el asiento guardado se libera pasado RESERVA_MS', () => {
    const { sala, ultimo } = nueva('mus');
    sala.unirse('Luis', 2, 0);
    sala.desconectar(0, 0);
    sala.despertar(RESERVA_MS - 1);
    expect(ultimo(2, 'sala')!.asientos[0]).not.toBeNull();
    sala.despertar(RESERVA_MS);
    expect(ultimo(2, 'sala')!.asientos[0]).toBeNull();
    expect(sala.anfitrion).toBe(1);
    expect(sala.volver('testigo-1', 4, RESERVA_MS)).toEqual({ ok: false, codigo: 'testigo' });
  });

  it('una sala sin conectados recuerda desde cuándo está vacía', () => {
    const { sala } = nueva('brisca');
    sala.empezar(0, 0);
    expect(sala.vaciaDesde).toBeNull();
    sala.desconectar(0, 500);
    expect(sala.vaciaDesde).toBe(500);
  });
});

// ── Pausas, fin y revancha ───────────────────────────────────────────────────

describe('pausas, fin y revancha', () => {
  it('con una pausa activa la IA espera, como mucho 60 s', () => {
    const { sala, ultimo } = nueva('brisca');
    sala.empezar(0, 0);
    let p = ultimo(1, 'partida')!;
    // Si sale el humano, juega para que le toque a la IA.
    if (p.legales.length > 0) sala.jugar(0, p.legales[0], p.n, 0);
    const n = ultimo(1, 'partida')!.n;
    sala.pausa(0, true, 0);
    correr(sala, 0, PAUSA_MAXIMA_MS - 1);
    expect(ultimo(1, 'partida')!.n).toBe(n);
    correr(sala, PAUSA_MAXIMA_MS - 1, PAUSA_MAXIMA_MS + PAUSA_IA_MS);
    p = ultimo(1, 'partida')!;
    expect(p.n).toBeGreaterThan(n);
  });

  it('al cerrar la pausa la IA sigue', () => {
    const { sala, ultimo } = nueva('brisca');
    sala.empezar(0, 0);
    const p = ultimo(1, 'partida')!;
    if (p.legales.length > 0) sala.jugar(0, p.legales[0], p.n, 0);
    const n = ultimo(1, 'partida')!.n;
    sala.pausa(0, true, 0);
    sala.pausa(0, false, 100);
    correr(sala, 100, 100 + PAUSA_IA_MS);
    expect(ultimo(1, 'partida')!.n).toBeGreaterThan(n);
  });

  it('al terminar, el anfitrión pide la revancha con los mismos asientos', () => {
    const { sala, ultimo } = nueva('brisca');
    sala.unirse('Luis', 2, 0);
    sala.empezar(0, 0);
    expect(sala.revancha(0, 0)).toEqual({ ok: false, codigo: 'empezada' });
    // Los dos humanos juegan su primera acción legal hasta el final.
    for (let i = 0; i < 500 && ultimo(1, 'partida')!.fin === null; i++) {
      for (const [c, a] of [
        [1, 0],
        [2, 1],
      ] as const) {
        const p = ultimo(c, 'partida')!;
        if (p.legales.length > 0) sala.jugar(a, p.legales[0], p.n, 0);
      }
    }
    expect(ultimo(2, 'partida')!.fin).not.toBeNull();
    expect(sala.revancha(1, 0)).toEqual({ ok: false, codigo: 'no-anfitrion' });
    expect(sala.revancha(0, 0).ok).toBe(true);
    expect(ultimo(2, 'partida')).toMatchObject({ partida: 2, n: 0, fin: null });
    expect(ultimo(2, 'sala')!.asientos.map((a) => a?.nombre)).toEqual(['Ana', 'Luis']);
  });
});

// ── Vistas en todos los juegos ───────────────────────────────────────────────

describe('cada asiento recibe solo su vista', () => {
  it.each(IDS_JUEGOS_EN_RED.map((id) => [id]))('%s, con humanos movidos por la IA', (id) => {
    const juego = JUEGOS_EN_RED[id].juego;
    const s = nueva(id);
    const n = s.sala.asientos;
    // Dos humanos (asientos 0 y 1); el resto, la IA del servidor.
    s.sala.unirse('Luis', 2, 0);
    s.sala.empezar(0, 0);
    const ia = JUEGOS_EN_RED[id].ias.normal;
    const azares = [crearAzar('h0'), crearAzar('h1')];
    let ahora = 0;
    for (let paso = 0; paso < 300 && s.ultimo(1, 'partida')!.fin === null; paso++) {
      // Cada mensaje de partida es exactamente la vista y las legales de su asiento.
      for (const [c, a] of [
        [1, 0],
        [2, 1],
      ] as const) {
        const p = s.ultimo(c, 'partida')!;
        expect(p.vista).toEqual(juego.vistaDe(s.sala.estado, a));
        expect(p.legales).toEqual(juego.accionesLegales(s.sala.estado, a));
      }
      const humano = [0, 1].find((a) => s.ultimo(a + 1, 'partida')!.legales.length > 0);
      if (humano !== undefined) {
        const p = s.ultimo(humano + 1, 'partida')!;
        const d = ia.decidir(p.vista, p.legales, azares[humano]!);
        azares[humano] = d.azar;
        expect(s.sala.jugar(humano, d.accion, p.n, ahora).ok).toBe(true);
      } else {
        ahora = correr(s.sala, ahora, ahora + 6_000);
      }
    }
    // Ningún mensaje de sala lleva los testigos de los demás.
    const textoSala = JSON.stringify(s.recibidos.get(2)!.filter((m) => m.tipo === 'sala'));
    expect(textoSala).not.toContain('testigo-1');
    expect(n).toBeGreaterThanOrEqual(2);
  });
});

// ── Terminar antes ───────────────────────────────────────────────────────────

describe('votación para terminar antes', () => {
  /** Una Brisca al mejor de 3, que tiene marcador desde el principio, con Ana y Luis. */
  function conDos() {
    const s = nueva('brisca', { ...(JUEGOS_EN_RED.brisca.configPorDefecto as object), manos: 3 });
    s.sala.unirse('Luis', 2, 0);
    s.sala.empezar(0, 0);
    return s;
  }

  it('con un solo humano, la partida termina al proponer', () => {
    const { sala, ultimo } = nueva('brisca', {
      ...(JUEGOS_EN_RED.brisca.configPorDefecto as object),
      manos: 3,
    });
    sala.empezar(0, 0);
    expect(ultimo(1, 'sala')?.puedeTerminar).toBe(true);
    expect(sala.proponerFin(0, 10).ok).toBe(true);
    const p = ultimo(1, 'partida')!;
    expect(p.fin).toMatchObject({ anticipado: true, empate: true });
    expect(p.legales).toEqual([]);
    expect(sala.proximoDespertar(10)).toBeNull();
    expect(sala.jugar(0, { tipo: 'jugar', carta: 'oros-1' }, p.n, 20)).toEqual({
      ok: false,
      codigo: 'accion-ilegal',
    });
    // La revancha empieza otra partida normal.
    expect(sala.revancha(0, 30).ok).toBe(true);
    expect(ultimo(1, 'partida')?.fin).toBeNull();
  });

  it('con dos humanos, termina cuando el otro acepta y la IA espera mientras se vota', () => {
    const { sala, ultimo } = conDos();
    expect(sala.proponerFin(0, 10).ok).toBe(true);
    const v = ultimo(2, 'sala')!.votacion!;
    expect(v).toMatchObject({ propone: 0, votantes: [0, 1], aceptan: [0], quedanMs: 60_000 });
    expect(v.marcador.anticipado).toBe(true);
    const n = ultimo(1, 'partida')!.n;
    correr(sala, 10, 30_000);
    expect(ultimo(1, 'partida')!.n).toBe(n);
    expect(sala.proponerFin(1, 30_000)).toEqual({ ok: false, codigo: 'votacion-abierta' });
    expect(sala.votarFin(1, true, 30_000).ok).toBe(true);
    expect(ultimo(2, 'partida')?.fin?.anticipado).toBe(true);
    expect(ultimo(2, 'sala')?.votacion).toBeNull();
  });

  it('si alguien rechaza, sigue la partida y quien propuso espera un minuto para repetir', () => {
    const { sala, ultimo } = conDos();
    sala.proponerFin(0, 10);
    expect(sala.votarFin(1, false, 20).ok).toBe(true);
    expect(ultimo(1, 'sala')).toMatchObject({ votacion: null, rechazada: 0 });
    expect(ultimo(1, 'partida')?.fin).toBeNull();
    expect(sala.proponerFin(0, 30)).toEqual({ ok: false, codigo: 'espera-para-proponer' });
    expect(sala.proponerFin(0, 60_030).ok).toBe(true);
    expect(sala.votarFin(0, true, 60_040)).toEqual({ ok: true, valor: undefined });
  });

  it('caduca a los 60 segundos sin respuesta de todos', () => {
    const { sala, ultimo } = conDos();
    sala.proponerFin(1, 10);
    correr(sala, 10, 60_020);
    expect(ultimo(1, 'sala')?.votacion).toBeNull();
    expect(ultimo(1, 'partida')?.fin).toBeNull();
    expect(sala.votarFin(0, true, 60_030)).toEqual({ ok: false, codigo: 'sin-votacion' });
  });

  it('si un votante se desconecta, su voto deja de hacer falta', () => {
    const { sala, ultimo } = conDos();
    sala.proponerFin(0, 10);
    sala.desconectar(1, 20);
    expect(ultimo(1, 'partida')?.fin?.anticipado).toBe(true);
  });

  it('los juegos sin marcador, y la Brisca a una mano, no se pueden terminar antes', () => {
    const durak = nueva('durak').sala;
    durak.empezar(0, 0);
    expect(durak.proponerFin(0, 10)).toEqual({ ok: false, codigo: 'sin-fin-anticipado' });
    const { sala, ultimo } = nueva('brisca');
    sala.empezar(0, 0);
    expect(ultimo(1, 'sala')?.puedeTerminar).toBe(false);
    expect(sala.proponerFin(0, 10)).toEqual({ ok: false, codigo: 'sin-fin-anticipado' });
  });
});

// ── Cuenta atrás (change salas-abiertas) ─────────────────────────────────────

describe('la sala empieza sola', () => {
  it('a los 60 s, con la IA en los asientos libres, y lo dice en la sala', () => {
    const { sala, ultimo } = nueva('brisca', undefined, 'normal', undefined, ESPERA_INICIO_MS);
    expect(ultimo(1, 'sala')!.empiezaEnMs).toBe(ESPERA_INICIO_MS);
    expect(sala.proximoDespertar(0)).toBe(ESPERA_INICIO_MS);
    expect(sala.abierta(10_000)).toMatchObject({
      juego: 'brisca',
      anfitrion: 'Ana',
      ocupados: 1,
      asientos: 2,
      quedanMs: 50_000,
    });
    sala.despertar(ESPERA_INICIO_MS - 1);
    expect(sala.empezada).toBe(false);
    sala.despertar(ESPERA_INICIO_MS);
    expect(sala.empezada).toBe(true);
    expect(ultimo(1, 'sala')!.empiezaEnMs).toBeNull();
    expect(sala.abierta(ESPERA_INICIO_MS)).toBeNull();
  });

  it('el anfitrión puede empezar antes', () => {
    const { sala } = nueva('mus', undefined, 'normal', undefined, ESPERA_INICIO_MS);
    expect(sala.empezar(0, 5000)).toEqual({ ok: true, valor: undefined });
    expect(sala.empezada).toBe(true);
  });
});

// ── Reloj (change reloj-ajedrez-red) ─────────────────────────────────────────

describe('reloj medido por el servidor', () => {
  const MIN = 60_000;
  /** Ana (asiento 0, blancas) y Luis (asiento 1) empiezan una sala de Ajedrez en el instante 0. */
  function ajedrez(reloj: 0 | 5 | 10 = 5) {
    const s = nueva('ajedrez', { blancas: 0, reloj });
    s.sala.unirse('Luis', 2, 0);
    s.sala.empezar(0, 0);
    return s;
  }
  const casilla = (n: string) => (Number(n[1]) - 1) * 8 + n.charCodeAt(0) - 97;
  const e2e4 = { tipo: 'mover', desde: casilla('e2'), hasta: casilla('e4') };
  const fin = (sala: Sala) => (sala.estado as { fin: unknown }).fin;

  it('empieza con el tiempo completo, corre el de las blancas y no ofrece el tiempo agotado', () => {
    const { ultimo } = ajedrez();
    for (const c of [1, 2])
      expect(ultimo(c, 'partida')!.reloj).toEqual({ restante: [5 * MIN, 5 * MIN], corre: 0 });
    expect(ultimo(1, 'partida')!.legales).not.toContainEqual({ tipo: 'sinTiempo' });
    expect(ultimo(1, 'partida')!.legales).toContainEqual(e2e4);
  });

  it('el tiempo gastado se descuenta y pasa a correr el del otro', () => {
    const { sala, ultimo } = ajedrez(10);
    expect(sala.jugar(0, e2e4, 0, 20_000)).toEqual({ ok: true, valor: undefined });
    expect(ultimo(2, 'partida')!.reloj).toEqual({
      restante: [10 * MIN - 20_000, 10 * MIN],
      corre: 1,
    });
    // Un mensaje enviado más tarde lleva descontado lo que va gastando el que corre.
    sala.pausa(0, true, 25_000);
    expect(ultimo(2, 'partida')!.reloj).toEqual({
      restante: [10 * MIN - 20_000, 10 * MIN - 5000],
      corre: 1,
    });
  });

  it('a cero, el servidor juega el tiempo agotado y la partida termina', () => {
    const { sala, ultimo } = ajedrez();
    expect(sala.proximoDespertar(0)).toBe(5 * MIN);
    sala.despertar(5 * MIN - 1);
    expect(fin(sala)).toBeNull();
    sala.despertar(5 * MIN);
    expect(fin(sala)).toEqual({ motivo: 'tiempo', ganador: 1 });
    for (const c of [1, 2]) {
      expect(ultimo(c, 'partida')!.fin).not.toBeNull();
      expect(ultimo(c, 'partida')!.reloj).toEqual({ restante: [0, 5 * MIN], corre: null });
    }
    expect(sala.proximoDespertar(5 * MIN)).toBeNull();
  });

  it('un cliente no puede jugar el tiempo agotado', () => {
    const { sala, ultimo } = ajedrez();
    expect(sala.jugar(0, { tipo: 'sinTiempo' }, 0, 1000)).toEqual({
      ok: false,
      codigo: 'accion-ilegal',
    });
    expect(fin(sala)).toBeNull();
    expect(ultimo(1, 'partida')!.n).toBe(0);
  });

  it('una jugada que llega con el reloj vencido no se aplica: gana el reloj, sin error', () => {
    const { sala } = ajedrez();
    expect(sala.jugar(0, e2e4, 0, 5 * MIN + 1)).toEqual({ ok: true, valor: undefined });
    expect(fin(sala)).toEqual({ motivo: 'tiempo', ganador: 1 });
  });

  it('al contestar unas tablas corre el reloj del que contesta', () => {
    const { sala } = ajedrez();
    sala.jugar(0, { tipo: 'ofrecerTablas' }, 0, 1000);
    correr(sala, 1000, 10 * MIN);
    expect(fin(sala)).toEqual({ motivo: 'tiempo', ganador: 0 });
  });

  it('el reloj sigue corriendo en pausa', () => {
    const { sala } = ajedrez();
    sala.pausa(1, true, 0);
    expect(sala.proximoDespertar(0)).toBe(PAUSA_MAXIMA_MS);
    correr(sala, 0, 5 * MIN);
    expect(fin(sala)).toEqual({ motivo: 'tiempo', ganador: 1 });
  });

  it('con un desconectado corre su reloj y la IA que lo releva gasta el suyo', () => {
    const { sala, ultimo } = ajedrez();
    sala.desconectar(0, 0);
    correr(sala, 0, RELEVO_MS + PAUSA_IA_MS);
    expect(ultimo(2, 'partida')!.n).toBe(1);
    expect(ultimo(2, 'partida')!.reloj).toEqual({
      restante: [5 * MIN - RELEVO_MS - PAUSA_IA_MS, 5 * MIN],
      corre: 1,
    });
  });

  it('la revancha empieza con el tiempo completo', () => {
    const { sala, ultimo } = ajedrez();
    sala.despertar(5 * MIN);
    expect(sala.revancha(0, 5 * MIN + 1000).ok).toBe(true);
    expect(fin(sala)).toBeNull();
    expect(ultimo(1, 'partida')!.reloj).toEqual({ restante: [5 * MIN, 5 * MIN], corre: 0 });
  });

  it('sin reloj no se mide, y los demás juegos no lo envían', () => {
    const { sala, ultimo } = ajedrez(0);
    expect(ultimo(1, 'partida')!.reloj).toBeNull();
    expect(sala.proximoDespertar(0)).toBeNull();
    const brisca = nueva('brisca');
    brisca.sala.unirse('Luis', 2, 0);
    brisca.sala.empezar(0, 0);
    expect('reloj' in brisca.ultimo(1, 'partida')!).toBe(false);
  });
});
