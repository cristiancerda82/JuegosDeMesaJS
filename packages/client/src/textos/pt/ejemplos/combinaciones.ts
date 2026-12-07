/** Textos dos exemplos do guia (`ayuda/ejemplos/combinaciones.ts`), por jogo e exemplo. */
export const COMBINACIONES = {
  continental: {
    contratos: {
      descripcion: 'As sete mãos do Continental, com o seu contrato e as cartas que se dão.',
      titulo: 'Os contratos',
      cartas: (n: number) => `${n} cartas`,
    },
    puntos: {
      descripcion: 'O que soma cada carta que lhe fica na mão quando outro fecha.',
      titulo: 'Valor das cartas na mão',
      etiquetas: ['Curinga', 'Ás', 'Figura (J, Q, K)', 'Um 7'],
    },
  },
  chinchon: {
    combinaciones: {
      descripcion:
        'Três combinações: uma sequência de copas do 6 ao Cavalo, uma trinca de quatros com curinga e uma quadra de reis.',
      filas: [{ nombre: 'Sequência' }, { nombre: 'Trinca com curinga' }, { nombre: 'Quadra' }],
      nota: 'Na sequência, depois do 7 vem o Valete.',
    },
    cerrar: {
      descripcion:
        'Uma mão que pode bater: uma sequência de ouros do 3 ao 5, uma trinca de setes e o 2 de paus solto.',
      filas: [{ nombre: 'Sequência' }, { nombre: 'Trinca' }, { nombre: 'Solta' }],
      nota: 'Só fica solto o 2, que vale menos de 3: você pode bater.',
    },
    puntos: {
      descripcion:
        'O que conta cada carta solta: o Ás 1, os números o seu valor, as figuras 10 e o curinga 25.',
    },
    colocar: {
      descripcion:
        'Com a opção de encaixar soltas: quem bate mostra uma sequência de copas do 4 ao 6, e você encaixa nela o seu 7 de copas solto.',
      antes: [{ nombre: 'Batida' }, { nombre: 'Suas soltas' }],
      despues: [{ nombre: 'Batida' }, { nombre: 'Conta contra você' }],
      explicacion:
        'O 7 de copas continua a sequência: você o encaixa e ele já não conta contra você. Só conta os 2 pontos do 2 de paus.',
    },
  },
  remigio: {
    combinaciones: {
      descripcion:
        'Uma sequência de copas do 7 ao Cavalo, uma trinca de cincos com curinga, e três quatros que não valem porque dois são de ouros.',
      filas: [
        { nombre: 'Sequência' },
        { nombre: 'Trinca com curinga' },
        { nombre: 'Não vale: dois ouros' },
      ],
      nota: 'Com dois baralhos pode haver duas cartas iguais, mas uma trinca não pode repetir naipe.',
    },
  },
  ginRummy: {
    combinaciones: {
      descripcion:
        'Uma trinca de setes e uma sequência de copas do Ás ao 3; a Dama, o Rei e o Ás de espadas não formam sequência.',
      filas: [{ nombre: 'Trinca' }, { nombre: 'Sequência' }, { nombre: 'Não vale: D-R-A' }],
    },
    cerrar: {
      descripcion:
        'Uma mão de 10 cartas com uma sequência de ouros do 4 ao 8, uma trinca de noves, e o 2 de espadas e o 3 de paus soltos: 5 pontos.',
      filas: [{ nombre: 'Sequência' }, { nombre: 'Trinca' }, { nombre: 'Soltas' }],
      nota: 'Você tem 5 pontos soltos, 10 ou menos: pode bater.',
    },
  },
  rummy500: {
    combinaciones: {
      descripcion:
        'O Ás pode ir em cima (D-R-A de copas) ou embaixo (A-2-3 de espadas), mas R-A-2 de ouros não vale.',
      filas: [
        { nombre: 'Sequência alta' },
        { nombre: 'Sequência baixa' },
        { nombre: 'Não vale: R-A-2' },
      ],
    },
    descarte: {
      descripcion:
        'Você pega o 5 de paus do descarte com as duas cartas que tem em cima, e baixa na hora a sequência de paus do 5 ao 7.',
      antes: [{ nombre: 'Descarte' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Descarte' }, { nombre: 'Sua combinação' }, { nombre: 'Sua mão' }],
      explicacion:
        'Você pega a carta que escolher e todas as que estão em cima, e tem que baixar a de baixo nesse mesmo turno.',
    },
  },
  canasta: {
    combinaciones: {
      descripcion:
        'Uma canastra limpa de setes, uma canastra suja de reis com um curinga e um 2, um jogo de noves com um 2, e três cincos que não valem.',
      filas: [
        { nombre: 'Canastra limpa (500)' },
        { nombre: 'Canastra suja (300)' },
        { nombre: 'Jogo' },
        { nombre: 'Não vale: só uma natural' },
      ],
    },
    pozo: {
      descripcion:
        'O 8 de paus está em cima do morto e você tem dois oitos: baixa os três e leva o resto do morto.',
      antes: [{ nombre: 'Morto' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Morto' }, { nombre: 'Sua combinação' }, { nombre: 'Sua mão' }],
      explicacion:
        'Para levar o morto, a carta de cima tem que ir à mesa na hora com cartas da sua mão.',
    },
  },
  handAndFoot: {
    libros: {
      descripcion:
        'Um livro limpo de noves, um livro sujo de Damas com dois curingas, um livro de curingas, e sete Valetes com quatro curingas, que não vale.',
      filas: [
        { nombre: 'Livro limpo (500)' },
        { nombre: 'Livro sujo (300)' },
        { nombre: 'Livro de curingas (1500)' },
        { nombre: 'Não vale: 4 curingas' },
      ],
    },
    descarte: {
      descripcion:
        'O 10 de copas está em cima do descarte e você tem dois dez: baixa os três e pega as 6 cartas seguintes.',
      antes: [{ nombre: 'Descarte' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Descarte' }, { nombre: 'Sua combinação' }, { nombre: 'Sua mão' }],
      explicacion: 'Você só pode pegar o descarte se a sua dupla já tiver baixado.',
    },
  },
  conquian: {
    combinaciones: {
      descripcion:
        'Uma sequência de ouros do 6 ao Valete, uma trinca de reis, e o Cavalo, o Rei e o Ás de paus, que não formam sequência.',
      filas: [{ nombre: 'Sequência' }, { nombre: 'Trinca' }, { nombre: 'Não vale: do Rei ao Ás' }],
    },
    descubierta: {
      descripcion:
        'Sai virado o 5 de copas e você tem o 3 e o 4 de copas: baixa-o com eles em sequência.',
      antes: [{ nombre: 'Carta virada' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Carta virada' }, { nombre: 'Sua combinação' }, { nombre: 'Sua mão' }],
      explicacion:
        'Depois de usá-la, você descarta uma carta, e o adversário pode usar o seu descarte.',
    },
  },
  pinacle: {
    valores: {
      descripcion:
        'O que vale cada carta: o curinga 30, o 2 20, o Ás 15, do 8 ao Rei 10 e do 3 ao 7 5.',
    },
    combinaciones: {
      descripcion:
        'Uma trinca de noves, uma sequência de ouros do 5 ao 7 com um 2 no lugar do 6, e um 10 com dois curingas, que não vale.',
      filas: [
        { nombre: 'Trinca' },
        { nombre: 'Sequência com curinga' },
        { nombre: 'Não vale: dois curingas' },
      ],
      nota: 'Cada combinação tem pelo menos 2 cartas normais.',
    },
  },
  escaleraCuarenta: {
    escaleras: {
      descripcion:
        'O Ás vai em cima (Dama, Rei e Ás de copas) ou embaixo (Ás, 2 e 3 de espadas), e o curinga ocupa o lugar de uma carta; mas o Rei, o Ás e o 2 de ouros não são sequência.',
      filas: [
        { nombre: 'Sequência alta: 31' },
        { nombre: 'Sequência baixa: 6' },
        { nombre: 'Com curinga: 24' },
        { nombre: 'Não vale: R-A-2' },
      ],
      nota: 'No máximo um curinga em cada combinação.',
    },
    tirar: {
      descripcion:
        'O exemplo do livro: você tem três 5 e dois Valetes, e o jogador à sua direita descarta o Valete de ouros. Você o pega e abre com as duas trincas.',
      filas: [{ nombre: 'Trinca de 5: 15' }, { nombre: 'Trinca de Valetes: 30' }],
      nota: 'Somam 45, mais de 40: você abriu.',
    },
    puntos: {
      descripcion:
        'O que conta cada carta que fica na mão quando outro bate: o Ás 11, as figuras 10, as demais o seu número e o curinga 25.',
    },
  },
  cribbage: {
    jugar: {
      descripcion:
        'Jogam-se o 4 de copas, o 6 de espadas e o 5 de ouros: a conta chega a 15 e as três cartas formam uma sequência.',
      cartas: [{ etiqueta: '4' }, { etiqueta: '10' }, { etiqueta: '15' }],
      resultado: '+5',
      nota: 'Quem joga o 5 marca 2 por chegar a 15 e 3 pela sequência do 4 ao 6, mesmo fora de ordem.',
    },
    recuento: {
      descripcion:
        'Uma mão com o 5 de espadas, o 5 de copas, o 10 de ouros e o Valete de paus, com o 4 de paus como carta inicial: 11 pontos.',
      cartas: [null, null, null, null, { etiqueta: 'Inicial' }],
      resultado: '= 11',
      nota: 'Quatro combinações de 15 (8), o par de cincos (2) e o Valete do naipe da inicial (1).',
    },
  },
} as const;
