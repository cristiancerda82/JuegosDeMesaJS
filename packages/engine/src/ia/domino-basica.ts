import { Generador } from '../baraja/azar';
import {
  esDoble,
  extremosDomino,
  numerosFicha,
  ponerFicha,
  puntosFicha,
  puntosJugadaDomino,
  puntuacionDe,
  puntuaDuranteMano,
  type AccionDomino,
  type PuntuacionDomino,
  type VistaDomino,
} from '../juegos/domino';
import type { Agente } from './agente';

/** Pesos de la puntuación de cada jugada (design de juego-domino, decisión 6). */
const DOBLE = 6;
const CONTROL = 2;
const AHOGA = 8;
/**
 * Peso de los puntos de la jugada (design de puntuacion-domino, decisión 10): en Siempre cinco
 * los puntos ya son grandes; en Treses y cincos y en Bergen son pocos y pesan más.
 */
const PUNTUA: Record<Exclude<PuntuacionDomino, 'clasica' | 'ganaPierde'>, number> = {
  cinco: 4,
  tresCinco: 10,
  bergen: 10,
};

/**
 * Lo que vale para la IA básica poner esa ficha en ese lado: soltar dobles y fichas pesadas,
 * quedarse con números para responder, y dejar números que el rival siguiente no tiene y el
 * compañero sí.
 */
export function valorPuestaDomino(
  vista: VistaDomino,
  accion: Extract<AccionDomino, { tipo: 'poner' }>,
): number {
  const yo = vista.asiento ?? 0;
  const n = vista.config.jugadores;
  const resto = (vista.miMano ?? []).filter((f) => f !== accion.ficha);
  const linea = ponerFicha(vista.linea, accion.ficha, accion.lado);
  const nuevo = accion.lado === 'izq' ? linea[0]!.izq : linea.at(-1)!.der;
  const puntuacion = puntuacionDe(vista.config);
  const peso = puntosFicha(accion.ficha) + (esDoble(accion.ficha) ? DOBLE : 0);
  // En el Gana-pierde se sueltan las ligeras y se guardan los dobles y las pesadas.
  let valor = puntuacion === 'ganaPierde' ? -peso : peso;
  // Con puntos durante la mano, los de la jugada van por delante de lo demás.
  if (puntuaDuranteMano(puntuacion))
    valor += PUNTUA[puntuacion] * puntosJugadaDomino(puntuacion, linea);
  // En el Gana-pierde también al revés: no tener respuesta deja pasar y guardar los puntos, y
  // ahogar al siguiente le ayuda a guardar los suyos.
  const signo = puntuacion === 'ganaPierde' ? -1 : 1;
  valor += signo * CONTROL * resto.filter((f) => numerosFicha(f).includes(nuevo)).length;
  const siguiente = (yo + 1) % n;
  if (vista.noTiene[siguiente]?.includes(nuevo)) valor += signo * AHOGA;
  if (vista.config.parejas && vista.noTiene[(yo + 2) % n]?.includes(nuevo)) valor -= AHOGA;
  // Una ficha que deja los dos extremos iguales a un número que tengo me da el control.
  const ext = extremosDomino(linea);
  if (ext && ext[0] === ext[1] && resto.some((f) => numerosFicha(f).includes(ext[0]))) valor += 1;
  return valor;
}

/**
 * IA básica del Dominó (spec ia-jugadores): pone la ficha que más vale según
 * `valorPuestaDomino`, desempatando con su azar; si no puede, roba o pasa. Solo usa su vista.
 */
export const iaDominoBasica: Agente<VistaDomino, AccionDomino> = {
  id: 'domino-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    const puestas = acciones.filter(
      (a): a is Extract<AccionDomino, { tipo: 'poner' }> => a.tipo === 'poner',
    );
    if (puestas.length === 0) return { accion: acciones[0]!, azar };
    const valores = puestas.map((a) => valorPuestaDomino(vista, a));
    const max = Math.max(...valores);
    const mejores = puestas.filter((_, i) => valores[i] === max);
    const g = new Generador(azar);
    return { accion: mejores[g.enteroHasta(mejores.length)]!, azar: g.estado() };
  },
};
