/** Textos dos exemplos do guia (`ayuda/ejemplos/captura.ts`), por jogo e exemplo. */
const capturaZonas = {
  antes: [{ nombre: 'Sua carta' }, { nombre: 'Mesa' }],
  despues: [{ nombre: 'Mesa' }, { nombre: 'Suas cartas' }],
} as const;

export const CAPTURA = {
  escoba: {
    sumas: {
      descripcion:
        'O que cada carta vale para somar: o Ás 1, os números o seu valor, o Valete 8, o Cavalo 9 e o Rei 10.',
      cartas: [
        { etiqueta: '1' },
        { etiqueta: '5' },
        { etiqueta: '7' },
        { etiqueta: '8' },
        { etiqueta: '9' },
        { etiqueta: '10' },
      ],
    },
    captura: {
      descripcion: 'Você joga o Cavalo de ouros (9) e captura o 6 de copas: 9 + 6 = 15.',
      ...capturaZonas,
      explicacion: 'O Cavalo vale 9 e com o 6 dá 15. O 3 e o 2 ficam na mesa.',
    },
    escoba: {
      descripcion:
        'Você joga o 7 de copas e captura o 5 de ouros e o 3 de paus: 7 + 5 + 3 = 15 e a mesa fica vazia.',
      ...capturaZonas,
      explicacion: 'Somam 15 e não sobra nada na mesa: é escova, 1 ponto.',
    },
    premios: {
      descripcion:
        'O que valem os ouros e os setes se você leva os 10 ouros e os 4 setes, sem e com a opção de prêmios.',
      titulo: 'Você leva os 10 ouros e os 4 setes → pontos',
      filas: [
        ['Ouros, sem prêmios', '1'],
        ['Ouros, com prêmios', '2'],
        ['Setes, sem prêmios', '1'],
        ['Setes, com prêmios', '3'],
      ],
    },
  },
  scopa: {
    captura: {
      descripcion:
        'Você joga o 7 de ouros: há um 7 de copas na mesa, então tem que levar esse 7 e não o 3 e o 4.',
      ...capturaZonas,
      explicacion:
        'Se há uma carta igual, é obrigatório levá-la em vez de uma soma. E você leva o settebello, o 7 de ouros.',
    },
  },
  cirulla: {
    quince: {
      descripcion:
        'Você joga o Cavalo de espadas, que vale 9: leva o 6 de copas, porque os dois somam 15.',
      ...capturaZonas,
      explicacion:
        'Não há nenhum 9 na mesa nem cartas que somem 9, então a única captura é a que faz 15.',
    },
    as: {
      descripcion: 'Não há nenhum Ás na mesa: você joga o Ás de paus e leva a mesa inteira.',
      ...capturaZonas,
      explicacion:
        'Você deixa a mesa vazia, então é escova. Se houvesse um Ás na mesa, só poderia levar esse Ás (ou fazer 15).',
    },
    acuses: {
      descripcion:
        'As três cartas que você recebe e as escovas que marca ao mostrá-las. O 7 de copas vale o que for preciso.',
      titulo: 'Declarações',
      filas: [
        ['5 de ouros, 5 de copas, 5 de paus', '10 escovas'],
        ['7 de copas, Valete de ouros, Valete de paus', '10 escovas'],
        ['Ás de paus, 2 de copas, 4 de ouros', '3 escovas'],
        ['7 de copas, 2 de ouros, 6 de paus', '3 escovas'],
        ['Ás de paus, 2 de copas, 7 de ouros', 'Nenhuma'],
      ],
    },
    pequena: {
      descripcion:
        'O que vale a cirulla pequena conforme os ouros baixos que você levou: precisa do Ás, do 2 e do 3.',
      titulo: 'Cirulla pequena',
      filas: [
        ['Ás, 2 e 3 de ouros', '3 pontos'],
        ['Ás, 2, 3 e 4 de ouros', '4 pontos'],
        ['Ás, 2, 3, 4, 5 e 6 de ouros', '6 pontos'],
        ['Ás, 3, 4 e 5 de ouros', '0 pontos'],
      ],
    },
  },
  casino: {
    captura: {
      descripcion: 'Você joga o 8 de paus e captura o 5 de copas e o 3 de espadas, que somam 8.',
      ...capturaZonas,
      explicacion: 'Um 8 captura cartas que somem 8. A Dama só pode ser capturada por outra Dama.',
    },
  },
  cuarenta: {
    captura: {
      descripcion:
        'Você joga o 5 de espadas: leva o 5 de copas e, em sequência, o 6, o 7 e o Valete. A mesa fica vazia: é limpa.',
      ...capturaZonas,
      explicacion: 'O Valete vem depois do 7. Deixar a mesa vazia é limpa: 2 pontos.',
    },
  },
  pishti: {
    pishti: {
      descripcion:
        'O monte só tem o 7 de copas e você joga o 7 de espadas: você o leva e é pishti.',
      antes: [{ nombre: 'Sua carta' }, { nombre: 'Monte' }],
      despues: [{ nombre: 'Monte' }, { nombre: 'Suas cartas' }],
      explicacion: 'Levar uma carta sozinha com outra do mesmo número é pishti: 10 pontos.',
    },
  },
  casitaRobada: {
    captura: {
      descripcion:
        'Há dois cincos e um 7 na mesa; você joga o 5 de espadas e leva os dois cincos para a sua casinha.',
      antes: [{ nombre: 'Sua carta' }, { nombre: 'Mesa' }],
      despues: [{ nombre: 'Mesa' }, { nombre: 'Sua casinha' }],
      explicacion: 'Você leva todas as do mesmo número, e a sua carta fica em cima da sua casinha.',
    },
    robo: {
      descripcion:
        'A casinha de um adversário tem o Rei de copas em cima; você joga o Rei de ouros e rouba a casinha inteira.',
      antes: [
        { nombre: 'Sua carta' },
        { nombre: 'Casinha do adversário' },
        { nombre: 'Sua casinha' },
      ],
      despues: [{ nombre: 'Casinha do adversário' }, { nombre: 'Sua casinha' }],
      explicacion: 'A casinha roubada passa inteira para a sua, com a sua carta em cima.',
    },
  },
  pesca: {
    pedir: {
      descripcion:
        'Você pede oitos ao adversário, ele lhe dá os dois que tem e você baixa a quadra de oitos.',
      antes: [{ nombre: 'Sua mão' }, { nombre: 'Mão do adversário' }],
      despues: [{ nombre: 'Sua mão' }, { nombre: 'Mão do adversário' }, { nombre: 'Sua quadra' }],
      explicacion:
        'Como ele lhe deu, você pede de novo. As cartas do adversário só aparecem aqui para o exemplo.',
    },
  },
} as const;
