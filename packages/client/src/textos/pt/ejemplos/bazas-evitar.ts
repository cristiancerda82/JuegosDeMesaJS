/** Textos dos exemplos do guia (`ayuda/ejemplos/bazas-evitar.ts`), por jogo e exemplo. */
export const BAZAS_EVITAR = {
  corazones: {
    puntosCorazones: {
      descripcion: 'As cartas que pontuam: cada copa 1 ponto e a Dama de espadas 13.',
    },
    baza: {
      descripcion:
        'Sai o 10 de paus, segue o Rei de paus, o terceiro, sem paus, descarta a Dama de espadas e o último joga o 4 de paus: o Rei leva a Dama.',
      porque:
        'Ganha a carta mais alta do naipe que saiu, e quem ganha leva o que estiver na vaza: 13 pontos que não queria.',
    },
  },
  barbu: {
    baza: {
      descripcion:
        'Em «Sem Damas» sai a Dama de ouros, segue o Ás de ouros, o terceiro descarta a Dama de copas e o último joga o 5 de ouros: o Ás leva duas Damas.',
      porque: 'Ganha o Ás, o mais alto do naipe que saiu, e leva as duas Damas: −12 pontos.',
    },
    domino: {
      descripcion:
        'No dominó, a fileira de espadas vai do 10 à Dama: o 9 de espadas encaixa embaixo.',
      antes: [{ nombre: 'Fileira de espadas' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Fileira de espadas' }, { nombre: 'Sua mão' }],
      explicacion:
        'Cada fileira cresce de um em um por cima e por baixo: aqui encaixariam o 9 ou o Rei de espadas. O 4 de copas não encaixa até alguém abrir a fileira dele com o Valete.',
    },
  },
  rentz: {
    baza: {
      descripcion:
        'Em «Sem Rei de copas» sai o 8 de copas, segue o Ás de copas, o terceiro joga o Rei de copas e o último o 7 de espadas: o Ás leva o Rei.',
      porque:
        'Não há trunfos: ganha a carta mais alta do naipe que saiu, o Ás, e quem a ganha leva o Rei de copas: −40.',
    },
    domino: {
      descripcion:
        'No dominó, a fileira de ouros vai do Valete à Dama: o Rei de ouros encaixa em cima.',
      antes: [{ nombre: 'Fileira de ouros' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Fileira de ouros' }, { nombre: 'Sua mão' }],
      explicacion: 'Cada naipe começa pelo Valete e cresce de um em um para cima e para baixo.',
    },
  },
  polignac: {
    baza: {
      descripcion:
        'Sai o 10 de ouros, segue o Valete de ouros, o terceiro joga o Ás de ouros e o último, sem ouros, descarta o Valete de espadas: o Ás leva os dois Valetes.',
      porque:
        'Não há trunfos: ganha o Ás, o mais alto do naipe que saiu, e quem o ganha perde 1 pelo Valete de ouros e 2 pelo de espadas: −3.',
    },
    sotas: {
      descripcion: 'O que custa cada Valete: o de espadas, o «Polignac», 2 pontos, e os outros 1.',
      cartas: [{ etiqueta: '−2' }, { etiqueta: '−1' }, { etiqueta: '−1' }, { etiqueta: '−1' }],
      resultado: '= −5',
      nota: 'As outras cartas não custam nada.',
    },
  },
  tuteGanaPierde: {
    cuarenta: {
      descripcion:
        'Ainda não há trunfo. Você sai com o Rei de espadas, Direita joga o Cavalo de espadas e Esquerda o Ás de espadas: ganha o Ás e Esquerda canta quarenta.',
      porque:
        'Ganha o Ás, a carta mais forte do naipe. Com o Rei e o Cavalo na sua vaza, Esquerda canta quarenta: 18 pontos de cartas e 40 do canto. A partir de agora, espadas são trunfo.',
    },
    penalizacion: {
      descripcion:
        'Quem leva a penalidade segundo os pontos dos três: o do meio ou, com empates, os que não têm o mínimo.',
      titulo: 'Pontos dos três e quem leva a penalidade',
      filas: [
        ['120, 10 e 0', 'O de 10'],
        ['100, 15 e 15', 'O de 100'],
        ['10, 60 e 60', 'Os dois de 60'],
        ['130, 0 e 0', 'O de 130'],
      ],
    },
    cabron: {
      descripcion:
        'No Tute cabrón para 4, quem leva a penalidade segundo os pontos e, entre parênteses, as vazas de cada um.',
      titulo: 'Pontos (vazas) dos quatro e quem leva a penalidade',
      filas: [
        ['60 (3), 60 (4), 10 (2) e 0 (1)', 'O de 10'],
        ['70 (4), 40 (3), 20 (3) e 0 (0)', 'O de 0'],
        ['105 (6), 15 (2), 10 (1) e 0 (1)', 'O de 105'],
        ['50 (3), 40 (3), 40 (2) e 0 (2)', 'Os dois de 40'],
      ],
    },
  },
} as const;
