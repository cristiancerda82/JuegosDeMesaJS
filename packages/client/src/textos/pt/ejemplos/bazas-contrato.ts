/** Textos dos exemplos do guia (`ayuda/ejemplos/bazas-contrato.ts`), por jogo e exemplo. */
const ordinales7 = [
  { etiqueta: '1º' },
  { etiqueta: '2º' },
  { etiqueta: '3º' },
  { etiqueta: '4º' },
  { etiqueta: '5º' },
  { etiqueta: '6º' },
  { etiqueta: '7º' },
] as const;

export const BAZAS_CONTRATO = {
  bridge: {
    baza: {
      descripcion:
        'Em sem trunfo sai o Rei de copas, segue o Ás de copas, o seu parceiro joga o 2 de espadas e o último o 3 de copas: ganha o Ás.',
      porque:
        'Em sem trunfo ganha sempre a carta mais alta do naipe que saiu. O 2 de espadas não é de copas e não ganha.',
    },
    puntos: {
      descripcion: 'O que marcam alguns contratos cumpridos e um que falha.',
      titulo: 'Contrato e resultado → pontos',
      filas: [
        ['4♥ justo, não vulnerável (manche)', '4 × 30 + 300 = 420'],
        ['3 ST justo, vulnerável (manche)', '40 + 30 + 30 + 500 = 600'],
        ['2♣ com uma vaza a mais (parcial)', '2 × 20 + 20 + 50 = 110'],
        ['4♠ com duas abaixo, não vulnerável', '100 para os adversários'],
      ],
    },
  },
  whist: {
    baza: {
      descripcion:
        'Com ouros de trunfo jogam-se a Dama e o Ás de paus; o seu parceiro, sem paus, joga o 2 de ouros, e o último o 5 de paus: ganha o seu parceiro.',
      porque:
        'Quem não tem o naipe que saiu pode jogar trunfo, e o mais baixo bate um Ás de outro naipe.',
    },
  },
  boston: {
    baza: {
      descripcion:
        'O exemplo do livro, com espadas de trunfo: jogam-se o 5 e o 7 de espadas, o terceiro joga a Dama de trunfo e o quarto o Valete de ouros.',
      porque: 'O Valete de ouros é o boston: um trunfo a mais, acima até do Ás de trunfo.',
    },
    fichas: {
      descripcion:
        'O que ganha ou perde quem pediu sozinho (5 vazas), com 20 fichas no prato: com 7 leva o prato e cobra 2 de cada um; com 3 dobra o prato (põe 20) e paga 2 a cada um.',
      titulo: 'Vazas feitas → fichas',
      filas: [
        ['Faz 5', '+20'],
        ['Faz 7', '+26'],
        ['Faz 3', '−26'],
      ],
    },
  },
  picas: {
    baza: {
      descripcion:
        'Jogam-se o Ás e o Rei de copas; o seu parceiro, sem copas, joga o 2 de espadas, e o último o 10 de copas: ganha o 2 de espadas.',
      porque: 'Espadas são sempre trunfo: a mais baixa bate qualquer carta de outro naipe.',
    },
    puntos: {
      descripcion: 'O que marca uma dupla com contrato de 5 vazas, conforme as vazas que faz.',
      titulo: 'Contrato 5 → vazas feitas → pontos',
      filas: [
        ['Faz 5', '+50'],
        ['Faz 7 (2 sobras)', '+52'],
        ['Faz 4', '−50'],
      ],
    },
  },
  ohHell: {
    baza: {
      descripcion:
        'Com paus de trunfo sai o 10 de copas, seguem o Valete de copas e o 3 de paus: ganha o 3.',
      porque:
        'Quem não tem o naipe que saiu pode jogar trunfo, e qualquer trunfo bate as cartas de outro naipe.',
    },
  },
  pocha: {
    baza: {
      descripcion:
        'Com copas de trunfo sai o 3 de ouros, o seguinte joga o Ás de ouros, o terceiro corta com o 2 de copas e o último joga o Rei de ouros: ganha o 2 de copas.',
      porque: 'Sem ouros é obrigatório jogar trunfo: o 2 de copas bate o Ás de ouros.',
    },
    puntosPocha: {
      descripcion: 'Exemplos de pontuação: acertos e erros conforme o pedido e as vazas feitas.',
      filas: [['2 / 2'], ['0 / 0'], ['1 / 3']],
    },
  },
  fiveHundred: {
    triunfos: {
      descripcion:
        'Com copas de trunfo, os trunfos mais altos: o curinga, o Valete de copas, o Valete de ouros (da mesma cor) e depois o Ás, o Rei e a Dama de copas.',
      cartas: [
        { etiqueta: '1º' },
        { etiqueta: '2º' },
        { etiqueta: '3º' },
        { etiqueta: '4º' },
        { etiqueta: '5º' },
        { etiqueta: '6º' },
      ],
      nota: 'O Valete de ouros conta como copas, não como ouros.',
    },
    pujas: {
      descripcion: 'O que valem alguns lances.',
      titulo: 'Lance → valor',
      filas: [
        ['6 espadas', '40'],
        ['7 copas', '200'],
        ['8 sem trunfo', '320'],
        ['Misère', '250'],
        ['10 sem trunfo', '520'],
      ],
    },
  },
  tresillo: {
    matadores: {
      descripcion:
        'Com ouros de trunfo, os três matadores e o ponto: a espadilla, a malilla (o 7 de ouros), o basto e o Ás de ouros.',
      nota: 'Com ouros de trunfo. Com espadas ou paus, a malilla é o 2.',
    },
    baza: {
      descripcion:
        'Com copas de trunfo sai o Rei de ouros, segue o Cavalo de ouros e o último joga o basto: ganha o basto.',
      porque:
        'O basto (o Ás de paus) é sempre trunfo, seja qual for o trunfo: bate o Rei de ouros.',
    },
  },
  twentyNine: {
    orden: {
      descripcion:
        'A ordem de cada naipe e o que vale cada carta: Valete, 9, Ás, 10, Rei, Dama, 8 e 7.',
    },
    baza: {
      descripcion:
        'Com espadas já reveladas como trunfo jogam-se o Ás e o Valete de ouros, o seu parceiro joga o 9 de ouros e o último o 7 de espadas: ganha o 7.',
      porque:
        'Com o trunfo revelado, o 7 de espadas bate o Valete de ouros. Enquanto o trunfo estava escondido, não teria ganhado.',
    },
  },
  briscolaChiamata: {
    valores: {
      descripcion: 'As cinco cartas que dão pontos, da mais forte à mais fraca.',
    },
    baza: {
      descripcion:
        'Com ouros de trunfo jogam-se o 3 e o Ás de copas, o terceiro joga o 2 de ouros, o quarto o Rei de copas e o quinto o 7 de ouros: ganha o 7 de ouros.',
      porque:
        'Não é obrigatório seguir o naipe. Os dois ouros são trunfo, e o 7 é mais forte que o 2.',
    },
  },
  preference: {
    baza: {
      descripcion:
        'Com espadas de trunfo, você sai com o Ás de copas, segue o 7 de copas e o último, sem copas, joga o 7 de espadas: ganha o 7 de espadas.',
      porque: 'Sem o naipe que saiu é obrigatório jogar trunfo, e o trunfo mais baixo bate o Ás.',
    },
    contratos: {
      descripcion: 'O que vale cada contrato.',
      titulo: 'Contrato → valor',
      filas: [
        ['6 vazas', '2'],
        ['7 vazas', '4'],
        ['8 vazas', '6'],
        ['9 vazas', '8'],
        ['10 vazas', '10'],
        ['Misère', '10'],
      ],
    },
  },
  tuteSubastado: {
    valores: {
      descripcion: 'As cinco cartas que dão pontos, da mais forte à mais fraca, como no Tute.',
    },
    cante: {
      descripcion: 'O Rei e o Cavalo de copas: um canto de 20, ou de 40 se copas é trunfo.',
      resultado: '= 20 / 40',
    },
    baza: {
      descripcion:
        'Com ouros de trunfo sai o Rei de copas, seguem o Ás, o 3 e o Cavalo de copas: ganha o Ás.',
      porque:
        'É obrigatório superar a carta que está ganhando se puder, mesmo que seja do parceiro; o Ás é a mais forte.',
    },
  },
  cuatrola: {
    matadores: {
      descripcion:
        'Com ouros de trunfo, os quatro matadores do maior ao menor: a espadilla, a malilla (o 7 de ouros), o basto e o ponto (o Ás de ouros).',
      nota: 'Com ouros de trunfo. São trunfo mesmo sendo de outro naipe.',
    },
    baza: {
      descripcion:
        'Com ouros de trunfo jogam-se o Rei e o 2 de copas, o terceiro joga o basto e o último o Ás de copas: ganha o basto.',
      porque: 'O basto é matador: é trunfo, seja qual for o seu naipe, e bate todas as copas.',
    },
  },
  tomate: {
    baza: {
      descripcion:
        'Com paus de trunfo sai o Rei de copas, a Direita não tem copas e joga o 4 de paus, e a Esquerda o Ás de copas: ganha o 4 de paus.',
      porque:
        'Sem copas é obrigatório cortar com trunfo, e o trunfo mais baixo bate todas as copas.',
    },
    cobro: {
      descripcion:
        'Com um pote de 9 jogam três: cada vaza vale 3. Quem não faz nenhuma leva tomate e paga 9 ao pote da mão seguinte.',
      titulo: 'Vazas e fichas',
      filas: [
        ['Você: 2 vazas', 'cobra 6'],
        ['Direita: 1 vaza', 'cobra 3'],
        ['Esquerda: nenhuma', 'tomate: paga 9'],
      ],
    },
  },
  julepe: {
    baza: {
      descripcion:
        'Com espadas de trunfo jogam-se o Rei e o Ás de ouros, o terceiro corta com o 2 de espadas e o último joga o 3 de ouros: ganha o 2 de espadas.',
      porque:
        'Sem ouros é obrigatório jogar trunfo: o 2 de espadas, mesmo sendo a carta mais baixa, bate os ouros.',
    },
  },
  euchre: {
    jotas: {
      descripcion:
        'Com copas de trunfo, os trunfos do maior ao menor: o Valete de copas, o Valete de ouros, o Ás, o Rei, a Dama, o 10 e o 9 de copas.',
      cartas: ordinales7,
    },
    baza: {
      descripcion:
        'Com copas de trunfo jogam-se o Ás e o Rei de ouros, o seu parceiro joga o Valete de ouros e o último o 9 de ouros: ganha o Valete.',
      porque:
        'Com copas de trunfo, o Valete de ouros é de copas: ganha como trunfo, acima do Ás de ouros.',
    },
  },
  bourre: {
    baza: {
      descripcion:
        'Com espadas de trunfo jogam-se o Rei e o Ás de paus, o terceiro joga o 2 de espadas, o quarto o 5 de paus e o quinto o 10 de espadas: ganha o 10 de espadas.',
      porque:
        'Sem o naipe é obrigatório jogar trunfo e superar o trunfo mais alto se puder: o 10 de espadas bate o 2.',
    },
  },
  tarot: {
    puntos: {
      descripcion:
        'O que vale cada carta: os oudlers e os Reis 4,5; as Damas 3,5; os Cavaleiros 2,5…',
      cartas: [
        { etiqueta: '4,5' },
        { etiqueta: '4,5' },
        { etiqueta: '4,5' },
        { etiqueta: '4,5' },
        { etiqueta: '3,5' },
        { etiqueta: '2,5' },
        { etiqueta: '1,5' },
        { etiqueta: '0,5' },
      ],
    },
    baza: {
      descripcion:
        'Sai o 5 de copas, segue o Rei de copas, o terceiro joga o trunfo 2 e o último o trunfo 15: ganha o 15.',
      porque:
        'Sem copas é obrigatório jogar trunfo, mais alto que os já jogados se puder. O trunfo mais alto ganha a vaza.',
      textoTriunfo: 'Trunfo: os 21 trunfos, do 1 ao 21',
    },
  },
} as const;
