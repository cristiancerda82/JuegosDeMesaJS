import { PARTE1 } from './ayuda/parte1';
import { PARTE10 } from './ayuda/parte10';
import { PARTE11 } from './ayuda/parte11';
import { PARTE2 } from './ayuda/parte2';
import { PARTE3 } from './ayuda/parte3';
import { PARTE4 } from './ayuda/parte4';
import { PARTE5 } from './ayuda/parte5';
import { PARTE6 } from './ayuda/parte6';
import { PARTE7 } from './ayuda/parte7';
import { PARTE8 } from './ayuda/parte8';
import { PARTE9 } from './ayuda/parte9';
import { BAZAS_CONTRATO } from './ejemplos/bazas-contrato';
import { BAZAS_EVITAR } from './ejemplos/bazas-evitar';
import { BAZAS_PUNTOS } from './ejemplos/bazas-puntos';
import { CAPTURA } from './ejemplos/captura';
import { COMBINACIONES } from './ejemplos/combinaciones';
import { DESCARTE } from './ejemplos/descarte';
import { ENVITE } from './ejemplos/envite';
import { TABLERO } from './ejemplos/tablero';
import { SOLITARIOS } from './ejemplos/solitarios';

/** The guide for people who have never played (`T.ayuda`), in English. */
export const AYUDA = {
  ...PARTE1,
  ...PARTE2,
  ...PARTE3,
  ...PARTE4,
  ...PARTE5,
  ...PARTE6,
  ...PARTE7,
  ...PARTE8,
  ...PARTE9,
  ...PARTE10,
  ...PARTE11,
  /** The texts of the examples (`ayuda/ejemplos/`), by game and example. */
  ejemplos: {
    ...SOLITARIOS,
    ...BAZAS_PUNTOS,
    ...BAZAS_CONTRATO,
    ...BAZAS_EVITAR,
    ...COMBINACIONES,
    ...CAPTURA,
    ...DESCARTE,
    ...ENVITE,
    ...TABLERO,
  },
};
