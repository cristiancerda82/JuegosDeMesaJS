/** Textos de los ejemplos de las guías (`ayuda/ejemplos/captura.ts`), por juego y ejemplo. */
export const CAPTURA = {
  escoba: {
    sumas: {
      descripcion:
        'Lo que vale cada carta para sumar: el As 1, los números su valor, la Sota 8, el Caballo 9 y el Rey 10.',
      cartas: [
        {
          etiqueta: '1',
        },
        {
          etiqueta: '5',
        },
        {
          etiqueta: '7',
        },
        {
          etiqueta: '8',
        },
        {
          etiqueta: '9',
        },
        {
          etiqueta: '10',
        },
      ],
    },
    captura: {
      descripcion: 'Juegas el Caballo de oros (9) y recoges el 6 de copas: 9 + 6 = 15.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion: 'El Caballo vale 9 y el 6 completa 15. El 3 y el 2 se quedan en la mesa.',
    },
    escoba: {
      descripcion:
        'Juegas el 7 de copas y recoges el 5 de oros y el 3 de bastos: 7 + 5 + 3 = 15 y la mesa queda vacía.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion: 'Suman 15 y no queda nada en la mesa: es escoba, 1 punto.',
    },
    premios: {
      descripcion:
        'Lo que valen los oros y los sietes si te llevas los 10 oros y los 4 sietes, sin la opción de premios y con ella.',
      titulo: 'Te llevas los 10 oros y los 4 sietes → puntos',
      filas: [
        ['Oros, sin premios', '1'],
        ['Oros, con premios', '2'],
        ['Sietes, sin premios', '1'],
        ['Sietes, con premios', '3'],
      ],
    },
  },
  scopa: {
    captura: {
      descripcion:
        'Juegas el 7 de oros: en la mesa hay un 7 de copas, así que tienes que llevarte ese 7 y no el 3 y el 4.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion:
        'Si hay una carta igual, hay que llevarse esa antes que una suma. Además, te llevas el settebello, el 7 de oros.',
    },
  },
  cirulla: {
    quince: {
      descripcion:
        'Juegas el Caballo de espadas, que vale 9: te llevas el 6 de copas, porque los dos suman 15.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion:
        'En la mesa no hay ningún 9 ni cartas que sumen 9, así que la única captura es la del 15.',
    },
    as: {
      descripcion: 'En la mesa no hay ningún As: juegas el As de bastos y te la llevas entera.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion:
        'Dejas la mesa vacía, así que es escoba. Si hubiera un As en la mesa, solo podrías llevarte ese As (o sumar 15).',
    },
    acuses: {
      descripcion:
        'Las tres cartas que recibes y las escobas que te anotas al enseñarlas. El 7 de copas vale lo que haga falta.',
      titulo: 'Acuses',
      filas: [
        ['5 de oros, 5 de copas, 5 de bastos', '10 escobas'],
        ['7 de copas, Sota de oros, Sota de bastos', '10 escobas'],
        ['As de bastos, 2 de copas, 4 de oros', '3 escobas'],
        ['7 de copas, 2 de oros, 6 de bastos', '3 escobas'],
        ['As de bastos, 2 de copas, 7 de oros', 'Ninguna'],
      ],
    },
    pequena: {
      descripcion:
        'Lo que vale la cirulla pequeña según los oros bajos que te has llevado: hacen falta el As, el 2 y el 3.',
      titulo: 'Cirulla pequeña',
      filas: [
        ['As, 2 y 3 de oros', '3 puntos'],
        ['As, 2, 3 y 4 de oros', '4 puntos'],
        ['As, 2, 3, 4, 5 y 6 de oros', '6 puntos'],
        ['As, 3, 4 y 5 de oros', '0 puntos'],
      ],
    },
  },
  casino: {
    captura: {
      descripcion:
        'Juegas el 8 de tréboles y recoges el 5 de corazones y el 3 de picas, que suman 8.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion: 'Un 8 recoge cartas que sumen 8. La Q solo la recoge otra Q.',
    },
  },
  cuarenta: {
    captura: {
      descripcion:
        'Juegas el 5 de picas: te llevas el 5 de corazones y, en escalera, el 6, el 7 y la J. La mesa queda vacía: es limpia.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion: 'Después del 7 va la J. Dejar la mesa vacía es limpia: 2 puntos.',
    },
  },
  pishti: {
    pishti: {
      descripcion:
        'En el montón solo hay el 7 de corazones y echas el 7 de picas: te lo llevas y es pishti.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Montón',
        },
      ],
      despues: [
        {
          nombre: 'Montón',
        },
        {
          nombre: 'Tus cartas',
        },
      ],
      explicacion: 'Llevarte una carta sola con otra del mismo número es pishti: 10 puntos.',
    },
  },
  casitaRobada: {
    captura: {
      descripcion:
        'En la mesa hay dos cincos y un 7; juegas el 5 de espadas y te llevas los dos cincos a tu casita.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Mesa',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tu casita',
        },
      ],
      explicacion: 'Te llevas todas las del mismo número, y tu carta queda arriba de tu casita.',
    },
    robo: {
      descripcion:
        'La casita de un rival tiene el Rey de copas arriba; juegas el Rey de oros y se la robas entera.',
      antes: [
        {
          nombre: 'Tu carta',
        },
        {
          nombre: 'Casita del rival',
        },
        {
          nombre: 'Tu casita',
        },
      ],
      despues: [
        {
          nombre: 'Casita del rival',
        },
        {
          nombre: 'Tu casita',
        },
      ],
      explicacion: 'La casita robada pasa entera a la tuya, con tu carta arriba.',
    },
  },
  pesca: {
    pedir: {
      descripcion:
        'Pides los ochos al rival, te da los dos que tiene y bajas el cuarteto de ochos.',
      antes: [
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Mano del rival',
        },
      ],
      despues: [
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Mano del rival',
        },
        {
          nombre: 'Tu cuarteto',
        },
      ],
      explicacion:
        'Como te los ha dado, vuelves a pedir. Las cartas del rival se ven aquí solo para el ejemplo.',
    },
  },
} as const;
