import { crearAzar, type EstadoAzar } from '@juegos/engine';

/** Un azar nuevo para mezclar en un truco: cada vez que se hace, la baraja es otra. */
export const azarNuevo = (): EstadoAzar => crearAzar(`${Date.now()}:${Math.random()}`);

/** Un entero al azar en [min, max]. */
export const enteroEntre = (min: number, max: number): number =>
  min + Math.floor(Math.random() * (max - min + 1));
