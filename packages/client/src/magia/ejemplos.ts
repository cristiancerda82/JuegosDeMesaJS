/**
 * Los números de los ejemplos del secreto de cada truco (change trucos-magia, design, decisión 5).
 * Los textos de cada idioma los reciben y un test comprueba con el motor que salen así.
 */
export const EJEMPLOS = {
  /** Tu carta es un 4 y la del mago un 8: 4 × 2 = 8, + 2 = 10, × 5 = 50, − 2 = 48. */
  afinidad: { espectador: 4, mago: 8, clave: 2, doble: 8, suma: 10, por5: 50, resultado: 48 },
  /** Dos montones de 7; la suelta en uno: 8 cartas, 4 parejas justas; en el otro, 3 y sobra una. */
  piano: { monton: 7, conSuelta: 8, justas: 4, otro: 3 },
  /** Con el número 5, la elegida queda la sexta al contar el paquete; pasando 5, arriba. */
  simpaticas: { numero: 5, lugar: 6 },
  /**
   * Con 6 cartas guardadas, la carta vista es la séptima; tras repartir 19 (una por letra) queda
   * la decimotercera, y al poner encima las 6, la decimonovena: la de la última letra.
   */
  frase: { apartadas: 6, lugarVista: 7, letras: 19, tras: 13 },
  /** La carta salió en quinto lugar: está 4 cartas por encima de la clave. */
  tresPaquetes: { lugar: 5, encima: 4 },
  /** En la baraja de 40, la guía es la vigésima desde abajo y debajo de ella quedan 19. */
  siemprePosible: { cartas: 40, lugar: 20, debajo: 19, tercio: 10 },
  /** Aunque se corte 3 veces, la carta mirada sigue justo después de la clave. */
  hazLoMismo: { cortes: 3 },
  /** Paquete de 20; el mago enseña 8 antes de contar: su cuenta es 12. */
  transmision: { cartas: 20, antes: 8, cuenta: 12, lugar: 5 },
} as const;

export type Ejemplos = typeof EJEMPLOS;
