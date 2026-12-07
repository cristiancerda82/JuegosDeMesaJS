import { Generador } from '../baraja/azar';
import {
  aplicarDamas,
  jugadasDamas,
  ladoDamas,
  SIN_AVANCE_TABLAS,
  type AccionDamas,
  type TableroDamas,
  type VarianteDamas,
  type VistaDamas,
} from '../juegos/damas';
import type { Asiento } from '../motor/contrato';
import { igualesJSON } from '../motor/json';
import type { Agente } from './agente';
import { GANADA, mejorJugada, type Busqueda } from './alfa-beta';

/** Pesos de la valoración (design de juego-damas, decisión 4). */
const PEON = 100;
const AVANCE = 4;
const CENTRO = 6;
const FONDO = 8;

/** Posición de la búsqueda: el tablero del motor, de quién es el turno y la cuenta sin avance. */
interface Posicion {
  readonly tablero: TableroDamas;
  readonly turno: Asiento;
  readonly sinAvance: number;
}

function buscador(variante: VarianteDamas, blancas: Asiento): Busqueda<Posicion, AccionDamas> {
  const n = ladoDamas(variante);
  const dama = variante === 'espanola' ? 280 : 300;
  const centro = (i: number) => {
    const f = Math.floor(i / n);
    const c = i % n;
    return f >= n / 2 - 2 && f < n / 2 + 2 && c >= n / 2 - 2 && c < n / 2 + 2;
  };
  const jugadas = (p: Posicion) => {
    const todas = jugadasDamas(p.tablero, p.turno, variante, blancas);
    // Las que coronan, primero.
    const corona = (a: AccionDamas) => {
      const pieza = p.tablero[a.camino[0]!]!;
      const fila = Math.floor(a.camino.at(-1)! / n);
      return !pieza.dama && fila === (p.turno === blancas ? n - 1 : 0) ? 1 : 0;
    };
    return todas.sort((a, b) => corona(b) - corona(a));
  };
  function valorar(p: Posicion, a: Asiento): number {
    let valor = 0;
    let peonesRival = 0;
    for (let i = 0; i < p.tablero.length; i++) {
      const pz = p.tablero[i];
      if (pz && pz.duenio !== a && !pz.dama) peonesRival++;
    }
    for (let i = 0; i < p.tablero.length; i++) {
      const pz = p.tablero[i];
      if (!pz) continue;
      const fila = Math.floor(i / n);
      const avance = pz.duenio === blancas ? fila : n - 1 - fila;
      let v = pz.dama ? dama : PEON + AVANCE * avance;
      if (centro(i)) v += CENTRO;
      if (!pz.dama && avance === 0 && peonesRival > 0) v += FONDO;
      valor += pz.duenio === a ? v : -v;
    }
    return valor;
  }
  return {
    jugadas,
    aplicar(p, accion) {
      const peon = !p.tablero[accion.camino[0]!]!.dama;
      const { tablero } = aplicarDamas(p.tablero, accion, variante, blancas);
      const avance = peon || accion.capturadas.length > 0;
      return { tablero, turno: 1 - p.turno, sinAvance: avance ? 0 : p.sinAvance + 1 };
    },
    terminal(p) {
      if (jugadasDamas(p.tablero, p.turno, variante, blancas).length === 0) return -GANADA;
      if (p.sinAvance >= SIN_AVANCE_TABLAS) return 0;
      return null;
    },
    valorar: (p) => valorar(p, p.turno),
  };
}

function agenteDamas(
  id: string,
  profundidad: number,
  maxNodos: number,
): Agente<VistaDamas, AccionDamas> {
  return {
    id,
    decidir(vista, acciones, azar) {
      if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
      if (acciones.length === 1) return { accion: acciones[0]!, azar };
      const g = new Generador(azar);
      const elegida = mejorJugada(
        buscador(vista.config.variante, vista.blancas),
        {
          tablero: vista.tablero,
          turno: vista.turno ?? vista.asiento ?? 0,
          sinAvance: vista.sinAvance,
        },
        { profundidad, maxNodos, desempate: g },
      );
      const accion = acciones.find((a) => igualesJSON(a, elegida)) ?? acciones[0]!;
      return { accion, azar: g.estado() };
    },
  };
}

export const PROFUNDIDAD_DAMAS_NORMAL = 4;
export const PROFUNDIDAD_DAMAS_DIFICIL = 7;

/**
 * IA básica de las Damas (spec ia-jugadores): busca unas pocas jugadas por delante valorando el
 * material, el avance de los peones, el centro y la última fila propia. Solo usa su vista.
 */
export const iaDamasBasica = agenteDamas('damas-basica', PROFUNDIDAD_DAMAS_NORMAL, 4_000);

/** IA difícil de las Damas (spec niveles-ia): la misma búsqueda, más honda. */
export const iaDamasDificil = agenteDamas('damas-dificil', PROFUNDIDAD_DAMAS_DIFICIL, 4_000);
