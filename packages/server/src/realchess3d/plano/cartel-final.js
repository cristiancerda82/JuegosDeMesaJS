import { MOTIVO_DE_TABLAS } from './variantes/ajedrez-estandar.js';

/**
 * El texto del cartel que se muestra al terminar una partida en el tablero plano.
 *
 * Sin motivo, es el de siempre: «Ganan Blancas.» si hubo ganador, y el texto de las
 * tablas que dé quien llama si no —«Tablas: ahogado.» en casi todas las variantes,
 * «Tablas.» en Blancas sin Piezas, donde no es un ahogado—. Una variante puede
 * además declarar `motivoDelFinal(partida)`, que devuelve por qué terminó la partida
 * según sus propias reglas —«rey desnudo», «jaque mate»...—, y entonces el cartel lo
 * dice: «Ganan Blancas: rey desnudo.», «Tablas: los dos reyes desnudos.». Las tablas del reglamento
 * (`anotarTablas` en ajedrez-estandar.js) traen su propio motivo en `partida.motivoTablas`.
 *
 * Es una función pura, fuera de `main-plano.js`, que importa Three.js y el DOM y no
 * se puede probar en Node.
 *
 * @param {object} partida una partida acabada
 * @param {Readonly<Record<string, string>>} nombreDeBando cómo se llama cada bando: `{ BLANCO: 'Blancas', ... }`
 * @param {string} tablasPorDefecto qué dice el cartel de tablas si la variante no da motivo
 * @returns {string}
 */
export function textoDelFinal(partida, nombreDeBando, tablasPorDefecto) {
  const motivo = partida.variante.motivoDelFinal?.(partida) ?? MOTIVO_DE_TABLAS[partida.motivoTablas] ?? null;
  if (partida.ganador === null) return motivo === null ? tablasPorDefecto : `Tablas: ${motivo}.`;
  const ganan = `Ganan ${nombreDeBando[partida.ganador]}`;
  return motivo === null ? `${ganan}.` : `${ganan}: ${motivo}.`;
}
