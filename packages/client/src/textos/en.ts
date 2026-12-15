import type { Textos } from '../textos';
import { ASISTENTE } from './en/asistente';
import { AYUDA } from './en/ayuda';
import { GENERAL } from './en/general';
import { INTERFAZ } from './en/interfaz';
import { JUEGOS1 } from './en/juegos1';
import { JUEGOS2 } from './en/juegos2';
import { JUEGOS3 } from './en/juegos3';
import { JUEGOS4 } from './en/juegos4';
import { JUEGOS5 } from './en/juegos5';
import { JUEGOS6 } from './en/juegos6';
import { JUEGOS7 } from './en/juegos7';
import { JUEGOS8 } from './en/juegos8';
import { MAGIA } from './en/magia';

/** All the client’s visible texts in English, with the same shape as the Spanish (`Textos`). */
export const EN: Textos = {
  ...INTERFAZ,
  ...JUEGOS1,
  ...JUEGOS2,
  ...JUEGOS3,
  ...JUEGOS4,
  ...JUEGOS5,
  ...JUEGOS6,
  ...JUEGOS7,
  ...JUEGOS8,
  ...GENERAL,
  ayuda: AYUDA,
  asistente: ASISTENTE,
  magia: MAGIA,
};
