/** Textos dos exemplos do guia (`ayuda/ejemplos/solitarios.ts`), por jogo e exemplo. */
const col2 = [{ nombre: 'Coluna 1' }, { nombre: 'Coluna 2' }] as const;

export const SOLITARIOS = {
  klondike: {
    escalera: {
      descripcion:
        'O 10 de paus passa para o Valete de ouros: um número abaixo e de cor contrária. A carta virada que estava embaixo se vira.',
      antes: col2,
      despues: col2,
      explicacion:
        'O 10 preto vai sobre o Valete vermelho. A carta virada que fica no fim da coluna se vira sozinha.',
    },
  },
  freecell: {
    escalera: {
      descripcion: 'O 9 de espadas passa para o 10 de copas: um número abaixo e de cor contrária.',
      antes: col2,
      despues: col2,
      explicacion: 'Só se move a última carta de cada coluna: o 9 preto vai sobre o 10 vermelho.',
    },
  },
  spider: {
    escaleraSpider: {
      descripcion:
        'A sequência 8, 7 e 6 de espadas passa inteira para o 9 de copas, porque é toda do mesmo naipe.',
      antes: col2,
      despues: col2,
      explicacion:
        'O 8 vai sobre qualquer 9, seja do naipe que for; e o 8, o 7 e o 6 de espadas se movem juntos por serem do mesmo naipe.',
    },
  },
  belleLucie: {
    mover: {
      descripcion: 'O 6 de espadas, em cima de um leque, passa para o 7 de espadas de outro leque.',
      antes: [{ nombre: 'Leque 1' }, { nombre: 'Leque 2' }],
      despues: [{ nombre: 'Leque 1' }, { nombre: 'Leque 2' }],
      explicacion:
        'Sobre uma carta vai a carta imediatamente menor do mesmo naipe. Agora o 4 de paus fica em cima.',
    },
  },
  scorpion: {
    mover: {
      descripcion:
        'O 6 de espadas passa para o 7 de espadas levando as duas cartas que tem em cima, mesmo fora de ordem.',
      antes: col2,
      despues: col2,
      explicacion:
        'O que conta é a carta que você move: o 6 de espadas vai sobre o 7 de espadas, e o que tiver em cima vai junto.',
    },
  },
  cuarentaLadrones: {
    mover: {
      descripcion: 'O 7 de espadas passa para o 8 de espadas: um número abaixo e do mesmo naipe.',
      antes: col2,
      despues: col2,
      explicacion: 'Aqui a cor contrária não vale: tem que ser do mesmo naipe.',
    },
  },
  canfield: {
    fundacion: {
      descripcion: 'Se a base é o 7, a fundação de ouros continua depois do Rei com o Ás e o 2.',
      cartas: [{ etiqueta: 'Base' }],
      nota: 'Com base 7: 7, 8, 9… Dama, Rei, Ás, 2… até o 6. As outras fundações também começam com um 7.',
    },
    vuelta: {
      descripcion: 'O Rei de espadas do descarte passa para o Ás de copas de uma coluna.',
      antes: [{ nombre: 'Coluna' }, { nombre: 'Descarte' }],
      despues: [{ nombre: 'Coluna' }, { nombre: 'Descarte' }],
      explicacion:
        'Nas colunas se desce alternando cores e dando a volta: o Rei preto vai sobre o Ás vermelho.',
    },
  },
  yukon: {
    mover: {
      descripcion:
        'O 9 de paus passa para o 10 de copas com todas as cartas que tem em cima, mesmo fora de ordem.',
      antes: col2,
      despues: col2,
      explicacion:
        'Só a carta que você move tem que encaixar: o 9 preto sobre o 10 vermelho. As de cima vão junto, e a carta virada se vira.',
    },
  },
  tripeaks: {
    racha: {
      descripcion:
        'Sobre o 8 de espadas do descarte saem seguidos o 9 de ouros, o 10 de paus e o 9 de copas: uma sequência de 3 que soma 1 + 2 + 3 pontos.',
      cartas: [
        { etiqueta: 'Descarte' },
        { etiqueta: '+1' },
        { etiqueta: '+2' },
        { etiqueta: '+3' },
      ],
      resultado: '= 6',
      nota: 'Cada carta é uma acima ou uma abaixo da anterior, seja do naipe que for: 8, 9, 10 e de volta ao 9.',
    },
  },
  golf: {
    mover: {
      descripcion: 'O 6 de copas, no fim de uma coluna, passa para o descarte sobre o 7 de paus.',
      antes: [{ nombre: 'Coluna' }, { nombre: 'Descarte' }],
      despues: [{ nombre: 'Coluna' }, { nombre: 'Descarte' }],
      explicacion:
        'Sobre um 7 vai um 6 ou um 8, de qualquer naipe. Agora a próxima seria um 5 ou um 7.',
    },
  },
  piramide: {
    parejas: {
      descripcion: 'Pares que somam 13: um 8 e um 5, uma Dama e um Ás. O Rei sai sozinho.',
      filas: [
        { nombre: '8 + 5 = 13' },
        { nombre: 'Dama (12) + Ás (1) = 13' },
        { nombre: 'Rei (13), sozinho' },
      ],
    },
  },
} as const;
