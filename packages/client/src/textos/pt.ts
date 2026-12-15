import type { Textos } from '../textos';
import { ASISTENTE } from './pt/asistente';
import { AYUDA } from './pt/ayuda';
import { GENERAL } from './pt/general';
import { INTERFAZ } from './pt/interfaz';
import { JUEGOS1 } from './pt/juegos1';
import { JUEGOS2 } from './pt/juegos2';
import { JUEGOS3 } from './pt/juegos3';
import { JUEGOS4 } from './pt/juegos4';
import { JUEGOS5 } from './pt/juegos5';
import { JUEGOS6 } from './pt/juegos6';
import { JUEGOS7 } from './pt/juegos7';
import { JUEGOS8 } from './pt/juegos8';
import { MAGIA } from './pt/magia';

/** Todos os textos visíveis do cliente em português do Brasil, com a mesma forma que o espanhol (`Textos`). */
export const PT: Textos = {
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
