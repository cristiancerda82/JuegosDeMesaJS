import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { JUEGOS, type DefJuego, type IdJuego } from './juegos';
import { Sesion } from './sesion.svelte';

// Spec modo-asistido, «El modo asistido no cambia el juego»: misma semilla y mismas jugadas del
// jugador, con y sin modo asistido, dan las mismas jugadas de los rivales y el mismo final.

type Def = DefJuego<unknown, unknown, unknown, unknown>;

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

/** Juega la partida entera: el jugador elige siempre su primera acción legal. */
async function jugar(
  id: IdJuego,
  asistido: boolean,
): Promise<{ vistas: string[]; fin: string; asistencias: number; lecturas: number }> {
  const def = JUEGOS[id] as Def;
  const r = Sesion.nueva(def, def.configPorDefecto, `misma-${id}`, 'normal', asistido);
  if (!r.ok) throw new Error(r.error);
  const sesion = r.valor;
  const vistas: string[] = [];
  let asistencias = 0;
  let lecturas = 0;
  for (let paso = 0; paso < 400 && sesion.fin === null; paso++) {
    // Sin workers (en los tests), el asistente calcula tras un temporizador y responde con una
    // promesa: se dejan correr los dos.
    await vi.runOnlyPendingTimersAsync();
    await vi.runOnlyPendingTimersAsync();
    if (sesion.retenida) sesion.seguir();
    if (sesion.asistencia !== null) asistencias++;
    lecturas += sesion.lecturas.length;
    const accion = sesion.legales[0];
    if (accion !== undefined) {
      sesion.jugar(accion);
      vistas.push(JSON.stringify(sesion.vista));
    }
  }
  sesion.cerrar();
  return { vistas, fin: JSON.stringify(sesion.fin), asistencias, lecturas };
}

describe('el modo asistido no cambia la partida', () => {
  it.each(['brisca', 'escoba', 'chinchon', 'sieteYMedia'] as const)(
    '%s',
    async (id) => {
      const sin = await jugar(id, false);
      const con = await jugar(id, true);
      expect(con.asistencias, 'el asistente no llegó a sugerir nada').toBeGreaterThan(0);
      expect(con.lecturas, 'el asistente no explicó ninguna jugada de los rivales').toBeGreaterThan(
        0,
      );
      expect(sin.asistencias).toBe(0);
      expect(sin.lecturas).toBe(0);
      expect(con.vistas).toEqual(sin.vistas);
      expect(con.fin).toBe(sin.fin);
    },
    120_000,
  );
});

describe('terminar antes en local', () => {
  it('termina con el marcador, sin manos terminadas es empate y va aparte en las estadísticas', () => {
    const datos = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => datos.get(k) ?? null,
      setItem: (k: string, v: string) => datos.set(k, v),
      removeItem: (k: string) => datos.delete(k),
    });
    const def = JUEGOS.escoba as Def;
    const r = Sesion.nueva(def, def.configPorDefecto, 'terminar-antes', 'normal');
    if (!r.ok) throw new Error(r.error);
    const sesion = r.valor;
    expect(sesion.puedeTerminar).toBe(true);
    expect(sesion.marcadorAnticipado).toMatchObject({ empate: true });
    sesion.terminar();
    expect(sesion.fin).toMatchObject({ anticipado: true, empate: true });
    expect(sesion.puedeTerminar).toBe(false);
    expect(sesion.legales).toEqual([]);
    expect(sesion.novedades?.resultado).toBe('empatada');
    const est = JSON.parse(datos.get('juegos-de-mesa/estadisticas')!);
    expect(est.juegos.escoba).toMatchObject({ jugadas: 0, terminadasAntes: 1 });
    sesion.cerrar();
    vi.unstubAllGlobals();
  });

  it('un solitario no se puede terminar antes', () => {
    const def = JUEGOS.klondike as Def;
    const r = Sesion.nueva(def, def.configPorDefecto, 'terminar-antes', 'normal');
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.puedeTerminar).toBe(false);
    r.valor.cerrar();
  });
});

// Spec juego-ajedrez y mesa-cliente: deshacer contra la IA y el reloj de la sesión local.
describe('deshacer y reloj', () => {
  const mover = (desde: number, hasta: number) => ({ tipo: 'mover' as const, desde, hasta });

  it('deshacer quita la jugada del jugador y la respuesta de la IA', async () => {
    const def = JUEGOS.ajedrez;
    const r = Sesion.nueva(def, def.configPorDefecto, 'deshacer', 'normal');
    if (!r.ok) throw new Error(r.error);
    const sesion = r.valor;
    expect(sesion.puedeDeshacer).toBe(false);
    sesion.jugar(mover(12, 28));
    await vi.runOnlyPendingTimersAsync();
    await vi.runOnlyPendingTimersAsync();
    expect(sesion.vista.jugadas).toHaveLength(2);
    expect(sesion.puedeDeshacer).toBe(true);
    sesion.deshacer();
    expect(sesion.vista.jugadas).toHaveLength(0);
    expect(sesion.vista.tablero[12]).toBe(1);
    expect(sesion.legales).toContainEqual(mover(12, 28));
    sesion.cerrar();
  });

  it('el reloj corre para el que mueve y, a cero, juega el tiempo agotado', async () => {
    const def = JUEGOS.ajedrez;
    const r = Sesion.nueva(def, { blancas: 0, reloj: 5 }, 'reloj', 'normal');
    if (!r.ok) throw new Error(r.error);
    const sesion = r.valor;
    expect(sesion.reloj?.corriendo).toBe(0);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(sesion.reloj!.restante(0)).toBe(240_000);
    expect(sesion.reloj!.restante(1)).toBe(300_000);
    await vi.advanceTimersByTimeAsync(240_000);
    expect(sesion.fin).toEqual({ ganadores: [1], empate: false });
    expect(sesion.vista.fin?.motivo).toBe('tiempo');
    sesion.cerrar();
  });

  it('sin reloj, no hay reloj; y en los juegos que no lo declaran no se deshace', () => {
    const r = Sesion.nueva(JUEGOS.ajedrez, JUEGOS.ajedrez.configPorDefecto, 'sin', 'normal');
    if (!r.ok) throw new Error(r.error);
    expect(r.valor.reloj).toBeNull();
    r.valor.cerrar();
    const def = JUEGOS.damas as Def;
    const d = Sesion.nueva(def, def.configPorDefecto, 'sin', 'normal');
    if (!d.ok) throw new Error(d.error);
    expect(d.valor.puedeDeshacer).toBe(false);
    d.valor.cerrar();
  });
});
