/** Textos de los ejemplos de las guías (`ayuda/ejemplos/descarte.ts`), por juego y ejemplo. */
export const DESCARTE = {
  eleusis: {
    jugar: {
      descripcion:
        'Con la regla «Alternar rojo y negro», tras el 4 de picas vale el 7 de corazones y no el 9 de tréboles.',
      etiquetas: ['Anterior', 'Correcta', 'Rechazada'],
    },
    deducir: {
      descripcion:
        'Tras el 4 de picas se jugó el 7 de corazones, que fue correcto, y el 9 de tréboles, que fue rechazado. De las reglas sencillas, solo quedan dos posibles.',
      titulo: 'Las reglas sencillas',
      posible: 'Sigue siendo posible',
      descartada: 'Descartada',
    },
  },
  tamalou: {
    poderes: {
      descripcion: 'Lo que deja hacer cada carta robada del mazo y descartada sin cambiarla.',
      poder: {
        mirar: 'Mirar una tuya',
        espiar: 'Espiar una de un rival',
        intercambiar: 'Cambiar con un rival',
        ninguno: 'Sin poder',
      },
    },
    puntos: {
      descripcion: 'Canta quien suma 8, pero un rival suma 5: el que canta se lleva 10 de castigo.',
      titulo: 'Lo que se apunta cada uno',
      jugadores: ['Canta', 'Rival 1', 'Rival 2', 'Rival 3'],
      fila: (quien: string, suma: number) => `${quien} (suma ${suma})`,
    },
  },
  ochoLoco: {
    jugar: {
      descripcion:
        'Arriba está el 9 de corazones: valen el 2 de corazones, el 9 de picas y cualquier 8, pero no el 5 de picas.',
      cartas: [
        {
          etiqueta: 'Arriba',
        },
        {
          etiqueta: 'Vale',
        },
        {
          etiqueta: 'Vale',
        },
        {
          etiqueta: 'Vale',
        },
        {
          etiqueta: 'No vale',
        },
      ],
    },
    puntos: {
      descripcion:
        'Lo que vale cada carta que se queda en la mano: el 8 50, las figuras 10, el As 1 y el resto su número.',
    },
  },
  culo: {
    orden: {
      descripcion: 'Algunas cartas de menor a mayor: el 3, el 7, la Sota, el Rey, el As y el 2.',
      nota: 'De menor a mayor: el 2 es la carta más alta.',
    },
    ronda: {
      descripcion: 'En la mesa hay una pareja de cincos y la superas con una pareja de caballos.',
      antes: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Hay que jugar el mismo número de cartas, y de un valor más alto. Un 3 solo no vale sobre una pareja.',
    },
  },
  bigTwo: {
    orden: {
      descripcion:
        'Algunas cartas de menor a mayor: el 3 de diamantes, la K de tréboles, el As de corazones, el 2 de diamantes y el 2 de picas.',
      nota: 'El 2 es la carta más alta y, entre dos doses, gana el de picas.',
    },
    jugadas: {
      descripcion:
        'Las jugadas de 5 cartas, de mayor a menor: escalera de color, póker, full, color y escalera.',
      filas: [
        {
          nombre: 'Escalera de color',
        },
        {
          nombre: 'Póker',
        },
        {
          nombre: 'Full',
        },
        {
          nombre: 'Color',
        },
        {
          nombre: 'Escalera',
        },
      ],
    },
  },
  durak: {
    defensa: {
      descripcion:
        'Con triunfo de picas, te atacan con el 10 de diamantes y lo ganas con el As de diamantes.',
      jugadas: [
        {
          quien: 'Ataque',
        },
        {
          quien: 'Defensa',
        },
      ],
      porque: 'Una carta más alta del mismo palo gana el ataque.',
    },
    triunfo: {
      descripcion:
        'Con triunfo de picas, te atacan con el As de corazones y lo ganas con el 6 de picas.',
      jugadas: [
        {
          quien: 'Ataque',
        },
        {
          quien: 'Defensa',
        },
      ],
      porque: 'Cualquier triunfo gana a una carta de otro palo, aunque sea el As.',
    },
  },
  cinquillo: {
    escalera: {
      descripcion: 'La escalera de copas va del 4 al 7: pones la Sota de copas por arriba.',
      antes: [
        {
          nombre: 'Copas',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Copas',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Después del 7 va la Sota. El 2 de copas aún no entra (falta el 3), y el Caballo de oros espera al 5 de oros.',
    },
  },
  cuatroSeises: {
    escalera: {
      descripcion:
        'Con la baraja de 48, la escalera de oros va del 5 al 7: pones el 8 de oros por arriba.',
      antes: [
        {
          nombre: 'Oros',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Oros',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Con la baraja de 48, después del 7 van el 8 y el 9, y luego la Sota: la Sota de oros espera al 9. El 3 de copas no entra hasta que alguien abra las copas con su 6.',
    },
    fondo: {
      descripcion:
        'Una mano de 4: cada uno puso 1 ficha al empezar y otra cada vez que pasó. Te quedas sin cartas sin haber pasado y te llevas las 9 fichas del fondo.',
      titulo: 'Lo que pasó cada uno y lo que gana o paga',
      filas: [
        ['Tú: sin cartas, ningún pase', '+8'],
        ['Derecha: 2 pases', '−3'],
        ['Enfrente: ningún pase', '−1'],
        ['Izquierda: 3 pases', '−4'],
      ],
    },
  },
  sevens: {
    escalera: {
      descripcion: 'La escalera de corazones va del 6 al 8: pones el 9 de corazones por arriba.',
      antes: [
        {
          nombre: 'Corazones',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Corazones',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Siempre la carta justo siguiente: el 4 de corazones espera al 5, y el 5 de picas al 7 de picas.',
    },
  },
  mentiroso: {
    bajar: {
      descripcion: 'Tocan reyes y dices que bajas tres: dos son reyes y la tercera es un 4.',
      cartas: [
        {
          etiqueta: 'Rey',
        },
        {
          etiqueta: 'Rey',
        },
        {
          etiqueta: 'Mentira',
        },
      ],
      nota: 'Si alguien dice «¡Mentiroso!», se descubren: el 4 no es un rey y te llevas el montón.',
    },
  },
  burro: {
    pasar: {
      descripcion: 'Pasas el 2 de bastos y recibes el 7 de bastos: ya tienes los cuatro sietes.',
      antes: [
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Te pasan',
        },
      ],
      despues: [
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Pasas',
        },
      ],
      explicacion: 'Con 4 cartas iguales, ¡plántate!',
    },
  },
  burroBazas: {
    baza: {
      descripcion:
        'Sales con el 9 de copas; el de tu derecha echa el As de copas, el de enfrente el Rey de copas y el de tu izquierda el 4 de copas: gana el Rey.',
      porque:
        'No hay triunfo: gana el Rey, la más alta del palo de salida. El As es la carta más baja.',
    },
    robar: {
      descripcion:
        'Sale el 5 de oros y no tienes oros: robas el 2 de bastos, la Sota de copas y el Caballo de oros, y echas el Caballo.',
      antes: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Mazo',
        },
      ],
      despues: [
        {
          nombre: 'Mesa',
        },
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Mazo',
        },
      ],
      explicacion:
        'Robas hasta sacar una carta del palo de salida y la echas; las otras que has robado se quedan en tu mano.',
    },
  },
  kingsCorner: {
    pilas: {
      descripcion:
        'Pones el 6 de tréboles sobre el 7 de corazones y la K de picas en una esquina vacía; el 6 de diamantes no encaja.',
      antes: [
        {
          nombre: 'Pila',
        },
        {
          nombre: 'Esquina',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Pila',
        },
        {
          nombre: 'Esquina',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Sobre el 7 rojo va un 6 negro. El 6 de diamantes es rojo, como el 7. Las esquinas solo se empiezan con una K.',
    },
  },
  crapette: {
    casillas: {
      descripcion:
        'Sobre el 9 de picas de una casilla bajas el 8 de corazones de tu crapette: color distinto y un número menos.',
      antes: [
        {
          nombre: 'Casilla',
        },
        {
          nombre: 'Tu crapette',
        },
      ],
      despues: [
        {
          nombre: 'Casilla',
        },
        {
          nombre: 'Tu crapette',
        },
      ],
      explicacion: 'Al moverla, se descubre la carta siguiente de tu crapette.',
    },
    cargar: {
      descripcion:
        'La crapette del rival tiene arriba el 8 de diamantes: le cargas el 9 de diamantes que acabas de volver.',
      antes: [
        {
          nombre: 'Crapette del rival',
        },
        {
          nombre: 'Tu vuelta',
        },
      ],
      despues: [
        {
          nombre: 'Crapette del rival',
        },
        {
          nombre: 'Tu vuelta',
        },
      ],
      explicacion:
        'Mismo palo y un número arriba o abajo: una carta más que tendrá que colocar él.',
    },
  },
  spiteMalice: {
    escaleras: {
      descripcion:
        'La escalera va del As al 3: juegas la K de picas como 4 y después el 5 de tu montón.',
      antes: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Tu montón',
        },
      ],
      despues: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Tu mano',
        },
        {
          nombre: 'Tu montón',
        },
      ],
      explicacion:
        'La K vale la carta que haga falta. Al jugar la de tu montón, se descubre la siguiente.',
    },
  },
} as const;
