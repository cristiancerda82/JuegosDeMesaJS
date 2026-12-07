import { describe, expect, it } from 'vitest';
import type { Fin } from '../../src/motor/contrato';
import { IDS_JUEGOS_EN_RED, JUEGOS_EN_RED, type IdJuegoRed } from '../../src/red';

/** Juegos sin marcador de partida: no ofrecen terminar antes (spec terminar-partida-antes). */
const SIN_MARCADOR: ReadonlySet<IdJuegoRed> = new Set<IdJuegoRed>([
  'ajedrez',
  'burro',
  'casitaRobada',
  'crapette',
  'damas',
  'durak',
  'generala',
  'kingsCorner',
  'mentiroso',
  'molino',
  'pesca',
  'reversi',
  'spiteMalice',
]);

/** Un `Fin` anticipado bien formado para una partida de `asientos` jugadores. */
function comprobar(fin: Fin, asientos: number) {
  expect(fin.anticipado).toBe(true);
  expect(fin.puntos).toHaveLength(asientos);
  for (const a of fin.ganadores) expect(a >= 0 && a < asientos).toBe(true);
  expect(fin.empate).toBe(fin.ganadores.length === 0);
}

describe('finAnticipado en todos los juegos en red', () => {
  for (const id of IDS_JUEGOS_EN_RED) {
    const { juego, configPorDefecto } = JUEGOS_EN_RED[id];

    it(`${id}: ${SIN_MARCADOR.has(id) ? 'no ofrece terminar antes' : 'da un resultado válido sin cambiar el estado'}`, () => {
      if (SIN_MARCADOR.has(id)) {
        expect(juego.finAnticipado).toBeUndefined();
        return;
      }
      expect(juego.finAnticipado).toBeTypeOf('function');
      const r = juego.crear(configPorDefecto, `anticipado-${id}`);
      if (!r.ok) throw new Error(r.error);
      let e = r.valor;
      const n = juego.asientos(e);

      // Sin manos terminadas: empate (o sin opción, en los juegos configurados a una mano).
      const inicial = juego.finAnticipado!(e);
      if (inicial !== null) {
        comprobar(inicial, n);
        expect(inicial.empate).toBe(true);
      }

      // Jugando la primera acción legal de quien pueda, el resultado sigue bien formado y no
      // cambia el estado; al terminar la partida, ya no se puede terminar antes.
      for (let paso = 0; paso < 400 && juego.resultado(e) === null; paso++) {
        const asiento = Array.from({ length: n }, (_, a) => a).find(
          (a) => juego.accionesLegales(e, a).length > 0,
        );
        if (asiento === undefined) break;
        const antes = JSON.stringify(e);
        const fin = juego.finAnticipado!(e);
        expect(JSON.stringify(e)).toBe(antes);
        if (fin !== null) comprobar(fin, n);
        e = juego.transicion(e, asiento, juego.accionesLegales(e, asiento)[0]);
      }
      if (juego.resultado(e) !== null) expect(juego.finAnticipado!(e)).toBeNull();
    });
  }
});
