/** Textos dos exemplos do guia (`ayuda/ejemplos/envite.ts`), por jogo e exemplo. */
export const ENVITE = {
  comun: {
    MANOS_POKER: {
      descripcion: 'As nove mãos do pôquer, da melhor à pior, com um exemplo de cada.',
      nota: 'A sequência do Ás ao 5 é a mais baixa: aqui o Ás vale pouco.',
    },
  },
  mus: {
    ochoReyes: {
      descripcion: 'Com oito reis, o 3 conta como um Rei e o 2 como um Ás.',
      cartas: [{ etiqueta: 'Rei' }, { etiqueta: 'Rei' }, { etiqueta: 'Ás' }, { etiqueta: 'Ás' }],
    },
    jugadas: {
      descripcion:
        'Um 31 (Rei, Cavalo, Valete e Ás), duplas (Rei e 3, que é outro Rei, e dois cincos), trinca de setes e um par de Cavalos.',
      filas: [
        { nombre: 'Jogo: o 31' },
        { nombre: 'Duplas' },
        { nombre: 'Trinca' },
        { nombre: 'Par' },
      ],
    },
    tresJugadores: {
      descripcion:
        'Mus de 3, na Grande: você aposta 2, o Adversário 1 aceita e o Adversário 2 não.',
      filas: [
        {
          nombre: 'Você: aposta 2',
        },
        {
          nombre: 'Adversário 1: quer',
        },
        {
          nombre: 'Adversário 2: não quer',
        },
      ],
      nota: 'A melhor Grande é a do Adversário 2 (o Rei), mas ele desistiu: entre os que continuam ganha o seu Cavalo, e as 2 pedras são suas.',
    },
  },
  truco: {
    jerarquia: {
      descripcion:
        'As cartas mais fortes, da maior à menor: o Ás de espadas, o Ás de paus, o 7 de espadas, o 7 de ouros e um 3.',
      nota: 'Os quatro três empatam entre si, e o mesmo acontece com as outras cartas do mesmo número.',
    },
    envido: {
      descripcion: 'O 7 e o 5 de copas e o Rei de ouros: 20 + 7 + 5 = 32 de envido.',
      resultado: '= 32',
      nota: 'Duas do mesmo naipe: 20 mais os seus valores. O Rei é de outro naipe e não conta.',
    },
  },
  truc: {
    jerarquia: {
      descripcion:
        'As quatro cartas mais fortes: o Ás de espadas, o Ás de paus, o 7 de espadas e o 7 de ouros.',
    },
    envit: {
      descripcion: 'O 7 e o 6 de copas e o Rei de ouros: 20 + 7 + 6 = 33 de envit.',
      resultado: '= 33',
      nota: 'O Rei não conta: é de outro naipe, e as figuras valem 0.',
    },
  },
  omaha: {
    color: {
      descripcion: 'Tem quatro copas, mas na mesa só há uma.',
      filas: ['As suas cartas', 'A mesa'],
      nota: 'Para a cor seriam precisas três copas na mesa: só contam duas das suas cartas. O seu jogo é carta alta.',
    },
    limite: {
      descripcion: 'No flop há 100 no pote, um rival aposta 100 e é a sua vez.',
      titulo: 'O seu aumento máximo',
      filas: [
        ['Para pagar', '100'],
        ['Na mesa depois de pagar', '100 + 100 + 100 = 300'],
        ['Aumento máximo', 'até 400 no total'],
      ],
    },
  },
  pokerChino: {
    filas: {
      descripcion: 'Uma arrumação válida: cada fila vale pelo menos tanto como a de cima.',
      filas: ['Em cima: par', 'No meio: dois pares', 'Embaixo: sequência'],
      nota: 'Com a sequência no meio e os dois pares embaixo seria falta, e pagaria 6 a cada rival.',
    },
    puntos: {
      descripcion:
        'As suas filas de antes contra um rival com carta alta em cima, um par no meio e dois pares embaixo.',
      titulo: 'Fila a fila',
      filas: [
        ['Em cima: par contra carta alta', 'ganha'],
        ['No meio: dois pares contra par', 'ganha'],
        ['Embaixo: sequência contra dois pares', 'ganha'],
        ['As três filas', 'scoop: +6'],
      ],
    },
  },
  giley: {
    puntos: {
      descripcion: 'Os pontos de algumas mãos de quatro cartas: só conta o naipe que soma mais.',
      filas: ['41: giley', '40: giley', '38: giley', '37: giley', '31', '28'],
      nota: 'Com 31 e 28 a quarta carta é de outro naipe e não conta.',
    },
    desempate: {
      descripcion:
        'Dá você, por isso fala primeiro o Rival 1. O Rival 1 e o Rival 2 mostram 40 pontos cada um.',
      filas: ['Rival 1: 40', 'Rival 2: 40'],
      nota: 'Ganha o Rival 1, o primeiro depois de quem dá: no Giley o pote nunca se divide.',
    },
  },
  pokerCinco: {
    descarte: {
      descripcion:
        'Com um par de oitos, trocam-se as outras três cartas e chega um terceiro 8: de par a trinca.',
      antes: [{ nombre: 'Sua mão' }],
      despues: [{ nombre: 'Sua mão' }],
      explicacion: 'Você troca até 3 cartas, ou 4 se ficar com um Ás. As novas saem do monte.',
    },
  },
  blackjack: {
    valores: {
      descripcion: 'O que vale cada carta: o Ás 11 ou 1, as figuras 10 e as demais o seu número.',
      cartas: [{ etiqueta: '11 ou 1' }, { etiqueta: '10' }, { etiqueta: '10' }, { etiqueta: '7' }],
    },
    blackjack: {
      descripcion: 'Um Ás e uma Dama como as duas primeiras cartas: 21, um blackjack.',
      resultado: '= 21',
      nota: 'É blackjack: paga 3 a cada 2 apostados.',
    },
    blanda: {
      descripcion: 'Um Ás, um 6 e um 9: o Ás conta 1 para você não estourar, e tem 16.',
      resultado: '= 16',
      nota: 'Com o Ás valendo 11 você teria 26 e estouraria.',
    },
  },
  sieteYMedia: {
    valores: {
      descripcion: 'O que vale cada carta: do Ás ao 7 o seu número, e as figuras meio ponto.',
    },
    natural: {
      descripcion: 'Um 7 e um Cavalo como as duas primeiras cartas: sete e meio natural.',
      resultado: '= 7,5',
      nota: 'Com as duas primeiras cartas, você recebe o dobro.',
    },
  },
  treintaYUno: {
    manos: {
      descripcion:
        'Três mãos da maior à menor: Ás, Rei e 10 de copas (31), três setes (30,5), e Ás e 9 de espadas com o Rei de ouros (20).',
      filas: [{ nombre: '31' }, { nombre: '30,5' }, { nombre: '20' }],
      nota: 'Só conta o naipe que mais soma: o Rei de ouros não se soma às espadas.',
    },
    viuda: {
      descripcion:
        'Com viúva: você tem o Rei e o 9 de copas e o 2 de espadas, e a viúva tem o Ás de copas. Você troca o 2 de espadas pelo Ás e a sua mão passa de 19 a 30.',
      antes: [{ nombre: 'Sua mão' }, { nombre: 'Viúva' }],
      despues: [{ nombre: 'Sua mão' }, { nombre: 'Viúva' }],
      explicacion: 'A carta que você deixa fica na viúva, à vista de todos.',
    },
  },
  rams: {
    baza: {
      descripcion:
        'Espadas são trunfo. Você sai com o Valete de copas, Direita não tem copas e corta com o Rei de espadas, e Frente também não tem copas: só tem o 8 de espadas e ouros, então tem que jogar o 8 de espadas mesmo sem superar o Rei. Esquerda sobe com a Dama de copas.',
      porque:
        'Ganha o Rei de espadas, o trunfo mais alto. No Rams, sem o naipe e sem poder superar o trunfo, é obrigatório jogar trunfo do mesmo jeito.',
    },
    fichas: {
      descripcion:
        'Uma mão de 4 com o cesto cheio: cada um começa com 3 fichas. Esquerda passa e não joga a mão.',
      titulo: 'Vazas e fichas',
      filas: [
        ['Você: 3 vazas', '0 fichas: você se retira'],
        ['Direita: 2 vazas', '1 ficha'],
        ['Frente: nenhuma vaza', '8 fichas: ramsé'],
        ['Esquerda: passa', '3 fichas'],
      ],
    },
  },
} as const;
