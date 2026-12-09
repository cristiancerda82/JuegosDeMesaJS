/** Textos de los ejemplos de las guías (`ayuda/ejemplos/bazas-evitar.ts`), por juego y ejemplo. */
export const BAZAS_EVITAR = {
  corazones: {
    puntosCorazones: {
      descripcion: 'Las cartas que puntúan: cada corazón 1 punto y la Q de picas 13.',
    },
    baza: {
      descripcion:
        'Sale el 10 de tréboles, sigue el K de tréboles, el tercero, sin tréboles, suelta la Q de picas y el último echa el 4 de tréboles: el K se lleva la Q.',
      porque:
        'Gana la carta más alta del palo de salida, y quien gana se lleva lo que haya en la baza: 13 puntos que no quería.',
    },
  },
  barbu: {
    baza: {
      descripcion:
        'En «Sin damas» sale la Q de diamantes, sigue el As de diamantes, el tercero suelta la Q de corazones y el último echa el 5 de diamantes: el As se lleva dos damas.',
      porque: 'Gana el As, la más alta del palo de salida, y se lleva las dos damas: −12 puntos.',
    },
    domino: {
      descripcion:
        'En el dominó, la fila de picas va del 10 a la Q: encaja el 9 de picas por abajo.',
      antes: [
        {
          nombre: 'Fila de picas',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Fila de picas',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Cada fila crece de uno en uno por arriba y por abajo: aquí encajarían el 9 o el K de picas. El 4 de corazones no encaja hasta que se abra su fila con la J.',
    },
  },
  rentz: {
    baza: {
      descripcion:
        'En «Sin el K de corazones» sale el 8 de corazones, sigue el As de corazones, el tercero echa el K de corazones y el último el 7 de picas: el As se lleva el K.',
      porque:
        'No hay triunfo: gana la más alta del palo de salida, el As, y quien la gana se lleva el K de corazones: −40.',
    },
    domino: {
      descripcion:
        'En el dominó, la fila de diamantes va de la J a la Q: encaja el K de diamantes por arriba.',
      antes: [
        {
          nombre: 'Fila de diamantes',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Fila de diamantes',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion: 'Cada palo empieza por su J y crece de uno en uno hacia arriba y hacia abajo.',
    },
  },
  polignac: {
    baza: {
      descripcion:
        'Sale el 10 de diamantes, sigue la J de diamantes, el tercero echa el As de diamantes y el último, sin diamantes, suelta la J de picas: el As se lleva las dos J.',
      porque:
        'No hay triunfo: gana el As, la más alta del palo de salida, y quien la gana resta 1 por la J de diamantes y 2 por la de picas: −3.',
    },
    sotas: {
      descripcion: 'Lo que resta cada J: la de picas, el «Polignac», 2 puntos, y las otras 1.',
      cartas: [
        {
          etiqueta: '−2',
        },
        {
          etiqueta: '−1',
        },
        {
          etiqueta: '−1',
        },
        {
          etiqueta: '−1',
        },
      ],
      resultado: '= −5',
      nota: 'Las demás cartas no restan nada.',
    },
  },
  tuteGanaPierde: {
    cuarenta: {
      descripcion:
        'Aún no hay triunfo. Sales con el Rey de espadas, la Derecha echa el Caballo de espadas y la Izquierda el As de espadas: gana el As y la Izquierda canta las cuarenta.',
      porque:
        'Gana el As, la carta más fuerte del palo. Con el Rey y el Caballo en su baza, la Izquierda canta las cuarenta: 18 tantos de cartas y 40 del cante. Desde ahora, las espadas son triunfo.',
    },
    penalizacion: {
      descripcion:
        'Quién se lleva la penalización según los tantos de los tres: el del medio o, con empates, los que no tienen el mínimo.',
      titulo: 'Tantos de los tres y quién se lleva la penalización',
      filas: [
        ['120, 10 y 0', 'El de 10'],
        ['100, 15 y 15', 'El de 100'],
        ['10, 60 y 60', 'Los dos de 60'],
        ['130, 0 y 0', 'El de 130'],
      ],
    },
    cabron: {
      descripcion:
        'En el Tute cabrón de 4, quién se lleva la penalización según los tantos y, entre paréntesis, las bazas de cada uno.',
      titulo: 'Tantos (bazas) de los cuatro y quién se lleva la penalización',
      filas: [
        ['60 (3), 60 (4), 10 (2) y 0 (1)', 'El de 10'],
        ['70 (4), 40 (3), 20 (3) y 0 (0)', 'El de 0'],
        ['105 (6), 15 (2), 10 (1) y 0 (1)', 'El de 105'],
        ['50 (3), 40 (3), 40 (2) y 0 (2)', 'Los dos de 40'],
      ],
    },
  },
} as const;
