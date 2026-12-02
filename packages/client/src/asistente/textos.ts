import { T } from '../textos';

/**
 * Las frases del modo asistido en el idioma activo; los textos están en `textos/<idioma>/asistente.ts`
 * y se usan como `T.asistente`.
 */
type Asistente = typeof T.asistente;

export const nombreAccion: Asistente['nombreAccion'] = (...a) => T.asistente.nombreAccion(...a);
export const fraseMotivo: Asistente['fraseMotivo'] = (...a) => T.asistente.fraseMotivo(...a);
export const fraseComentario: Asistente['fraseComentario'] = (...a) =>
  T.asistente.fraseComentario(...a);
export const fraseLectura: Asistente['fraseLectura'] = (...a) => T.asistente.fraseLectura(...a);
export const consejoDe: Asistente['consejoDe'] = (...a) => T.asistente.consejoDe(...a);
export const claveConsejo: Asistente['claveConsejo'] = (...a) => T.asistente.claveConsejo(...a);
