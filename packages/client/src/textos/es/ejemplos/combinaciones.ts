/** Textos de los ejemplos de las guías (`ayuda/ejemplos/combinaciones.ts`), por juego y ejemplo. */
export const COMBINACIONES = {
  continental: {
    contratos: {
      descripcion: 'Las siete manos del Continental, con su contrato y las cartas que se reparten.',
      titulo: 'Los contratos',
      cartas: (n: number) => `${n} cartas`,
    },
    puntos: {
      descripcion: 'Lo que suma cada carta que te queda en la mano cuando otro cierra.',
      titulo: 'Valor de las cartas en la mano',
      etiquetas: ['Comodín', 'As', 'Figura (J, Q, K)', 'Un 7'],
    },
  },
  chinchon: {
    combinaciones: {
      descripcion:
        'Tres combinaciones: una escalera de copas del 6 al Caballo, un trío de cuatros con comodín y un cuarteto de reyes.',
      filas: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Trío con comodín',
        },
        {
          nombre: 'Cuarteto',
        },
      ],
      nota: 'En la escalera, después del 7 va la Sota.',
    },
    cerrar: {
      descripcion:
        'Una mano que puede cerrar: una escalera de oros del 3 al 5, un trío de sietes y el 2 de bastos suelto.',
      filas: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Trío',
        },
        {
          nombre: 'Suelta',
        },
      ],
      nota: 'Solo queda suelto el 2, que vale menos de 3: puedes cerrar.',
    },
    puntos: {
      descripcion:
        'Lo que suma cada carta sin ligar: el As 1, los números su valor, las figuras 10 y el comodín 25.',
    },
    colocar: {
      descripcion:
        'Con la opción de colocar las sueltas: quien cierra enseña una escalera de copas del 4 al 6, y tú colocas en ella tu 7 de copas suelto.',
      antes: [
        {
          nombre: 'Quien cierra',
        },
        {
          nombre: 'Tus sueltas',
        },
      ],
      despues: [
        {
          nombre: 'Quien cierra',
        },
        {
          nombre: 'Te suman',
        },
      ],
      explicacion:
        'El 7 de copas sigue la escalera: lo colocas y ya no te suma. Solo cuentas los 2 puntos del 2 de bastos.',
    },
  },
  remigio: {
    combinaciones: {
      descripcion:
        'Una escalera de copas del 7 al Caballo, un grupo de cincos con comodín, y tres cuatros que no valen porque dos son de oros.',
      filas: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Grupo con comodín',
        },
        {
          nombre: 'No vale: dos de oros',
        },
      ],
      nota: 'Con dos barajas puede haber dos cartas iguales, pero un grupo no puede repetir palo.',
    },
  },
  ginRummy: {
    combinaciones: {
      descripcion:
        'Un grupo de sietes y una escalera de corazones del As al 3; la Q, la K y el As de picas no forman escalera.',
      filas: [
        {
          nombre: 'Grupo',
        },
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'No vale: Q-K-A',
        },
      ],
    },
    cerrar: {
      descripcion:
        'Una mano de 10 cartas con una escalera de diamantes del 4 al 8, un trío de nueves, y el 2 de picas y el 3 de tréboles sueltos: 5 puntos.',
      filas: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Grupo',
        },
        {
          nombre: 'Sueltas',
        },
      ],
      nota: 'Te quedan 5 puntos sueltos, 10 o menos: puedes cerrar.',
    },
  },
  rummy500: {
    combinaciones: {
      descripcion:
        'El As puede ir arriba (Q-K-A de corazones) o abajo (A-2-3 de picas), pero K-A-2 de diamantes no vale.',
      filas: [
        {
          nombre: 'Escalera alta',
        },
        {
          nombre: 'Escalera baja',
        },
        {
          nombre: 'No vale: K-A-2',
        },
      ],
    },
    descarte: {
      descripcion:
        'Tomas el 5 de tréboles del descarte con las dos cartas que tiene encima, y bajas enseguida la escalera de tréboles del 5 al 7.',
      antes: [
        {
          nombre: 'Descarte',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Descarte',
        },
        {
          nombre: 'Tu bajada',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Te llevas la carta que eliges y todas las de encima, y la de más abajo tienes que bajarla en ese turno.',
    },
  },
  canasta: {
    combinaciones: {
      descripcion:
        'Una canasta limpia de sietes, una canasta sucia de reyes con un joker y un 2, una combinación de nueves con un 2, y tres cincos que no valen.',
      filas: [
        {
          nombre: 'Canasta limpia (500)',
        },
        {
          nombre: 'Canasta sucia (300)',
        },
        {
          nombre: 'Combinación',
        },
        {
          nombre: 'No vale: un solo natural',
        },
      ],
    },
    pozo: {
      descripcion:
        'Arriba del pozo está el 8 de tréboles y tienes dos ochos: bajas los tres y te llevas el resto del pozo.',
      antes: [
        {
          nombre: 'Pozo',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Pozo',
        },
        {
          nombre: 'Tu combinación',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion:
        'Para llevarte el pozo, la carta de arriba tiene que ir a la mesa en ese momento con cartas de tu mano.',
    },
  },
  handAndFoot: {
    libros: {
      descripcion:
        'Un libro limpio de nueves, un libro sucio de damas con dos comodines, un libro de comodines, y siete jotas con cuatro comodines, que no valen.',
      filas: [
        {
          nombre: 'Libro limpio (500)',
        },
        {
          nombre: 'Libro sucio (300)',
        },
        {
          nombre: 'Libro de comodines (1500)',
        },
        {
          nombre: 'No vale: 4 comodines',
        },
      ],
    },
    descarte: {
      descripcion:
        'Arriba del descarte está el 10 de corazones y tienes dos dieces: bajas los tres y te llevas las 6 cartas siguientes.',
      antes: [
        {
          nombre: 'Descarte',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Descarte',
        },
        {
          nombre: 'Tu combinación',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion: 'Solo puedes tomar el descarte si tu pareja ya ha bajado.',
    },
  },
  conquian: {
    combinaciones: {
      descripcion:
        'Una escalera de oros del 6 a la Sota, un grupo de reyes, y el Caballo, el Rey y el As de bastos, que no forman escalera.',
      filas: [
        {
          nombre: 'Escalera',
        },
        {
          nombre: 'Grupo',
        },
        {
          nombre: 'No vale: del Rey al As',
        },
      ],
    },
    descubierta: {
      descripcion:
        'Se descubre el 5 de copas y tienes el 3 y el 4 de copas: la bajas con ellos en una escalera.',
      antes: [
        {
          nombre: 'Descubierta',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      despues: [
        {
          nombre: 'Descubierta',
        },
        {
          nombre: 'Tu bajada',
        },
        {
          nombre: 'Tu mano',
        },
      ],
      explicacion: 'Después de usarla, descartas una carta, y tu rival puede usar tu descarte.',
    },
  },
  pinacle: {
    valores: {
      descripcion:
        'Lo que vale cada carta: el comodín 30, el 2 20, el As 15, del 8 al K 10 y del 3 al 7 5.',
    },
    combinaciones: {
      descripcion:
        'Un grupo de nueves, una escalera de diamantes del 5 al 7 con un 2 en el sitio del 6, y un 10 con dos comodines, que no vale.',
      filas: [
        {
          nombre: 'Grupo',
        },
        {
          nombre: 'Escalera con comodín',
        },
        {
          nombre: 'No vale: dos comodines',
        },
      ],
      nota: 'Cada combinación lleva al menos 2 cartas normales.',
    },
  },
  escaleraCuarenta: {
    escaleras: {
      descripcion:
        'El As va arriba (Dama, Rey y As de corazones) o abajo (As, 2 y 3 de picas), y el comodín ocupa el sitio de una carta; pero el Rey, el As y el 2 de diamantes no son escalera.',
      filas: [
        {
          nombre: 'Escalera alta: 31',
        },
        {
          nombre: 'Escalera baja: 6',
        },
        {
          nombre: 'Con comodín: 24',
        },
        {
          nombre: 'No vale: K-A-2',
        },
      ],
      nota: 'Un comodín como mucho en cada combinación.',
    },
    tirar: {
      descripcion:
        'El ejemplo del libro: tienes tres 5 y dos Jotas, y el de tu derecha descarta la Jota de diamantes. La tomas y tiras los dos tríos.',
      filas: [
        {
          nombre: 'Trío de 5: 15',
        },
        {
          nombre: 'Trío de Jotas: 30',
        },
      ],
      nota: 'Suman 45, más de 40: has tirado.',
    },
    puntos: {
      descripcion:
        'Lo que te suma cada carta que te queda en la mano cuando otro cierra: el As 11, las figuras 10, las demás su número y el comodín 25.',
    },
  },
  cribbage: {
    jugar: {
      descripcion:
        'Se juegan el 4 de corazones, el 6 de picas y el 5 de diamantes: la cuenta llega a 15 y las tres cartas forman escalera.',
      cartas: [
        {
          etiqueta: '4',
        },
        {
          etiqueta: '10',
        },
        {
          etiqueta: '15',
        },
      ],
      resultado: '+5',
      nota: 'Quien echa el 5 suma 2 por llegar a 15 y 3 por la escalera del 4 al 6, aunque esté desordenada.',
    },
    recuento: {
      descripcion:
        'Una mano con el 5 de picas, el 5 de corazones, el 10 de diamantes y la J de tréboles, con el 4 de tréboles de starter: 11 puntos.',
      cartas: [
        null,
        null,
        null,
        null,
        {
          etiqueta: 'Starter',
        },
      ],
      resultado: '= 11',
      nota: 'Cuatro sumas de 15 (8), la pareja de cincos (2) y la J del palo del starter (1).',
    },
  },
} as const;
