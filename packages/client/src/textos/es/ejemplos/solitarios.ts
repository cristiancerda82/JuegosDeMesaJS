/** Textos de los ejemplos de las guías (`ayuda/ejemplos/solitarios.ts`), por juego y ejemplo. */
export const SOLITARIOS = {
  klondike: {
    escalera: {
      descripcion:
        'El 10 de tréboles pasa sobre la J de diamantes: un valor menos y de color contrario. La carta tapada de debajo se da la vuelta.',
      antes: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      despues: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      explicacion:
        'El 10 negro va sobre la J roja. La carta tapada que queda al final de la columna se da la vuelta sola.',
    },
  },
  freecell: {
    escalera: {
      descripcion:
        'El 9 de picas pasa sobre el 10 de corazones: un valor menos y de color contrario.',
      antes: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      despues: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      explicacion: 'Solo se mueve la última carta de cada columna: el 9 negro va sobre el 10 rojo.',
    },
  },
  spider: {
    escaleraSpider: {
      descripcion:
        'La escalera 8, 7 y 6 de picas se mueve entera sobre el 9 de corazones, porque es del mismo palo.',
      antes: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      despues: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      explicacion:
        'El 8 va sobre cualquier 9, sea del palo que sea; y el 8, el 7 y el 6 de picas se mueven juntos porque son del mismo palo.',
    },
  },
  belleLucie: {
    mover: {
      descripcion: 'El 6 de picas, arriba de un abanico, pasa sobre el 7 de picas de otro abanico.',
      antes: [
        {
          nombre: 'Abanico 1',
        },
        {
          nombre: 'Abanico 2',
        },
      ],
      despues: [
        {
          nombre: 'Abanico 1',
        },
        {
          nombre: 'Abanico 2',
        },
      ],
      explicacion:
        'Sobre una carta va la siguiente más baja de su mismo palo. Ahora el 4 de tréboles queda arriba.',
    },
  },
  scorpion: {
    mover: {
      descripcion:
        'El 6 de picas pasa sobre el 7 de picas llevándose las dos cartas que tiene encima, aunque estén desordenadas.',
      antes: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      despues: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      explicacion:
        'Lo que importa es la carta que mueves: el 6 de picas va sobre el 7 de picas, y lo que tiene encima viaja con ella.',
    },
  },
  cuarentaLadrones: {
    mover: {
      descripcion: 'El 7 de picas pasa sobre el 8 de picas: un número menos y del mismo palo.',
      antes: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      despues: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      explicacion: 'Aquí no vale el color contrario: tiene que ser del mismo palo.',
    },
  },
  canfield: {
    fundacion: {
      descripcion:
        'Si la base es el 7, la fundación de diamantes sigue después del Rey con el As y el 2.',
      cartas: [
        {
          etiqueta: 'Base',
        },
      ],
      nota: 'Con base 7: 7, 8, 9… Q, K, As, 2… hasta el 6. Las otras fundaciones también empiezan por un 7.',
    },
    vuelta: {
      descripcion: 'La K de picas del descarte pasa sobre el As de corazones de una columna.',
      antes: [
        {
          nombre: 'Columna',
        },
        {
          nombre: 'Descarte',
        },
      ],
      despues: [
        {
          nombre: 'Columna',
        },
        {
          nombre: 'Descarte',
        },
      ],
      explicacion:
        'En las columnas se baja alternando colores, con vuelta: la K negra va sobre el As rojo.',
    },
  },
  yukon: {
    mover: {
      descripcion:
        'El 9 de tréboles pasa sobre el 10 de corazones con todas las cartas que tiene encima, aunque no estén ordenadas.',
      antes: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      despues: [
        {
          nombre: 'Columna 1',
        },
        {
          nombre: 'Columna 2',
        },
      ],
      explicacion:
        'Solo la carta que mueves tiene que encajar: el 9 negro sobre el 10 rojo. Las de encima van con ella, y la tapada se da la vuelta.',
    },
  },
  tripeaks: {
    racha: {
      descripcion:
        'Sobre el 8 de picas del descarte se quitan seguidas el 9 de diamantes, el 10 de tréboles y el 9 de corazones: una racha de 3 que suma 1 + 2 + 3 puntos.',
      cartas: [
        {
          etiqueta: 'Descarte',
        },
        {
          etiqueta: '+1',
        },
        {
          etiqueta: '+2',
        },
        {
          etiqueta: '+3',
        },
      ],
      resultado: '= 6',
      nota: 'Cada carta vale uno más o uno menos que la anterior, sin importar el palo: 8, 9, 10 y vuelta al 9.',
    },
  },
  golf: {
    mover: {
      descripcion:
        'El 6 de corazones, al final de una columna, pasa al descarte sobre el 7 de tréboles.',
      antes: [
        {
          nombre: 'Columna',
        },
        {
          nombre: 'Descarte',
        },
      ],
      despues: [
        {
          nombre: 'Columna',
        },
        {
          nombre: 'Descarte',
        },
      ],
      explicacion:
        'Sobre un 7 va un 6 o un 8, del palo que sea. Ahora la siguiente sería un 5 o un 7.',
    },
  },
  piramide: {
    parejas: {
      descripcion: 'Parejas que suman 13: un 8 y un 5, una Q y un As. La K se quita sola.',
      filas: [
        {
          nombre: '8 + 5 = 13',
        },
        {
          nombre: 'Q (12) + As (1) = 13',
        },
        {
          nombre: 'K (13), sola',
        },
      ],
    },
  },
} as const;
