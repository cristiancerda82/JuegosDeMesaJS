/** Textos dos exemplos do guia (`ayuda/ejemplos/bazas-puntos.ts`), por jogo e exemplo. */
export const BAZAS_PUNTOS = {
  brisca: {
    valores: {
      descripcion: 'As cinco cartas que dão pontos, da mais forte à mais fraca.',
    },
    baza: {
      descripcion:
        'Com copas de trunfo, você joga o Ás de ouros e o adversário o 2 de copas: ganha o adversário.',
      porque:
        'O 2 de copas é trunfo: ganha mesmo sendo a carta mais baixa, e leva os 11 pontos do Ás.',
    },
    alReves: {
      descripcion:
        'Brisca ao contrário com trunfo de copas: o adversário sai com o 3 de ouros e você tem o Ás de ouros, o Valete de copas e o 4 de espadas. Você joga o 4.',
      porque:
        'O Ás de ouros ganharia do 3 e o Valete de copas é trunfo: o 4 de espadas é a única que perde, e os 10 pontos do 3 ficam com o adversário.',
    },
  },
  tute: {
    valores: {
      descripcion: 'As cinco cartas que dão pontos, da mais forte à mais fraca, como na Brisca.',
    },
    baza: {
      descripcion:
        'Com paus de trunfo sai o 3 de espadas, seguem o Rei e o Ás de espadas, e o último joga o 7 de ouros: ganha o Ás do seu parceiro.',
      porque:
        'Ninguém jogou trunfo: ganha a carta mais forte do naipe que saiu, o Ás de espadas. O 7 de ouros não é desse naipe e não conta.',
    },
    cante: {
      descripcion: 'O Rei e o Cavalo de copas: um canto de 20, ou de 40 se copas é trunfo.',
      resultado: '= 20 / 40',
    },
    capote: {
      descripcion:
        'Habanero com trunfo de ouros. Quando o monte acaba você tem estas 8 cartas e, pelas que já saíram, sabe que o seu rival não tem ouros nem copas: Ases, Três, Reis e Cavalos de espadas e paus.',
      resultado:
        'Capote seguro: você sai com os seus ouros e as suas copas, e o rival não consegue ganhar nenhuma vaza.',
    },
  },
  guinote: {
    valoresGuinote: {
      descripcion: 'As cinco cartas que dão pontos no Guiñote: Ás, Três, Rei, Valete e Cavalo.',
    },
    baza: {
      descripcion:
        'Você joga o Valete de ouros e o adversário o Cavalo de ouros: ganha o seu Valete.',
      porque: 'No Guiñote o Valete é mais forte que o Cavalo, ao contrário do Tute.',
    },
    arrastrado: {
      descripcion:
        'Arrastrado a 3 com pinte de ouros. Você sai com o Ás de espadas; Direita não tem espadas e corta com o 2 de ouros; Esquerda também não tem espadas e tem o 4 de ouros.',
      porque:
        'Sem o naipe de saída é preciso cortar, e sobrecortar o corte de outro se puder: Esquerda tem de jogar o 4 de ouros, e ganha a vaza.',
    },
    canteGuinote: {
      descripcion: 'O Rei e o Valete de copas: um canto de 20, ou de 40 se copas é trunfo.',
      resultado: '= 20 / 40',
    },
  },
  tressette: {
    orden: {
      descripcion:
        'A ordem das cartas, da maior à menor: 3, 2, Ás, Rei, Cavalo, Valete, 7… O Ás vale 1 ponto, e o 3, o 2 e as figuras um terço.',
      cartas: [
        { etiqueta: '⅓' },
        { etiqueta: '⅓' },
        { etiqueta: '1' },
        { etiqueta: '⅓' },
        { etiqueta: '⅓' },
        { etiqueta: '⅓' },
        { etiqueta: '0' },
      ],
      nota: 'Embaixo de cada carta, o que ela vale: os terços se juntam de três em três para fazer um ponto.',
    },
    baza: {
      descripcion:
        'Sai o Ás de copas, seguem o 3 e o Rei de copas, e o último joga o 3 de ouros: ganha o 3 de copas.',
      porque:
        'Não há trunfos: ganha a carta mais alta do naipe que saiu, e o 3 fica acima do Ás. O 3 de ouros não é de copas e não ganha.',
    },
  },
  schnapsen: {
    valores: {
      descripcion: 'As cartas do Schnapsen, da maior à menor, com os seus pontos.',
    },
    baza: {
      descripcion:
        'Com espadas de trunfo, você joga o 10 de copas e o adversário o Ás de copas: ganha o adversário.',
      porque:
        'As duas são do naipe que saiu e o Ás é mais alto que o 10. O adversário leva 21 pontos.',
    },
    cante: {
      descripcion: 'O Rei e a Dama de ouros: um canto de 20, ou de 40 se ouros é trunfo.',
      resultado: '= 20 / 40',
    },
  },
  sixtySix: {
    valores: {
      descripcion: 'As cartas do Sixty-Six, da maior à menor, com os seus pontos.',
    },
    baza: {
      descripcion:
        'Com paus de trunfo, o adversário sai com o Rei de ouros e você joga o 9 de paus: você ganha.',
      porque:
        'Enquanto há monte você pode jogar qualquer carta, e um trunfo, mesmo o 9, bate qualquer carta de outro naipe.',
    },
  },
  belote: {
    triunfo: {
      descripcion:
        'No naipe de trunfo mandam o Valete e o 9; depois o Ás, o 10, o Rei, a Dama, o 8 e o 7.',
      nota: 'Com copas de trunfo. Nos outros naipes o Valete vale 2 e o 9 nada.',
    },
    baza: {
      descripcion:
        'Com copas de trunfo jogam-se o Ás, o 10 e o Rei de espadas, e o último corta com o 7 de copas: ele ganha.',
      porque:
        'Quem não tem o naipe que saiu tem que cortar, e o trunfo mais baixo bate qualquer carta de outro naipe.',
    },
    belote: {
      descripcion:
        'O Rei e a Dama de trunfo na mesma mão: «Belote» e «Rebelote», 20 pontos para a sua dupla.',
      resultado: '= 20',
    },
  },
  klaverjas: {
    baza: {
      descripcion:
        'Com espadas de trunfo jogam-se o Ás e o 10 de paus; o seu parceiro corta com o 9 de espadas e o último sobe com o Valete de espadas: ele ganha.',
      porque:
        'No trunfo o Valete é o mais alto e o 9 o segundo. Se já há um trunfo na vaza, é obrigatório jogar um mais alto se puder.',
    },
    roem: {
      descripcion: 'O roem que se marca ao ganhar uma vaza com estas cartas, com copas de trunfo.',
      filas: [
        { nombre: 'Sequência de 3: 20' },
        { nombre: 'Sequência de 4: 50' },
        { nombre: 'Stuk (Rei e Dama de trunfo): 20' },
        { nombre: 'Quatro Reis: 100' },
      ],
      nota: 'Com copas de trunfo.',
    },
  },
  jass: {
    triunfo: {
      descripcion: 'No naipe de trunfo, o Valete (Buur) e o 9 (Nell) são os mais altos.',
      nota: 'Com copas de trunfo, do mais alto ao mais baixo. Nos outros naipes o Valete vale 2 e o 9 nada.',
    },
    baza: {
      descripcion:
        'Em Obenabe sai o Rei de ouros, seguem o Ás e o 6 de ouros e o último joga o Ás de espadas: ganha o Ás de ouros.',
      porque:
        'Em Obenabe não há trunfo e o Ás é o mais alto. O Ás de espadas não é do naipe que saiu e não ganha.',
    },
    weis: {
      descripcion: 'Declarações (Weis) que se marcam ao terminar a primeira vaza.',
      filas: [
        { nombre: 'Três seguidas: 20' },
        { nombre: 'Quatro seguidas: 50' },
        { nombre: 'Quatro noves: 150' },
        { nombre: 'Quatro Valetes: 200' },
      ],
    },
  },
  sueca: {
    valores: {
      descripcion: 'As cartas que dão pontos, da maior à menor: o 7 bate o Rei.',
    },
    baza: {
      descripcion:
        'Com ouros de trunfo jogam-se o Rei e o 7 de espadas, seguidos da Dama e do 2 de espadas: ganha o 7.',
      porque: 'Na Sueca o 7 é a segunda carta mais alta, abaixo só do Ás: bate o Rei.',
    },
  },
  bezique: {
    cantes: {
      descripcion: 'Algumas declarações do Bezique, com espadas de trunfo.',
      filas: [
        { nombre: 'Casamento: 20' },
        { nombre: 'Bezique: 40' },
        { nombre: 'Quatro Ases: 100' },
        { nombre: 'Sequência de trunfo: 250' },
      ],
      nota: 'Com espadas de trunfo. Um casamento de trunfo vale 40.',
    },
    baza: {
      descripcion:
        'O adversário sai com o 10 de paus e você joga o outro 10 de paus: ganha o adversário.',
      porque: 'Há dois baralhos: se as duas cartas são iguais, ganha a primeira jogada.',
    },
  },
  skat: {
    jotas: {
      descripcion:
        'Com copas de trunfo, os trunfos do maior ao menor: os quatro Valetes (paus, espadas, copas, ouros) e depois o Ás e o 10 de copas.',
      cartas: [
        { etiqueta: '1º' },
        { etiqueta: '2º' },
        { etiqueta: '3º' },
        { etiqueta: '4º' },
        { etiqueta: '5º' },
        { etiqueta: '6º' },
      ],
    },
    baza: {
      descripcion:
        'Com paus de trunfo você joga o Ás de copas, segue o 10 de copas e o último joga o Valete de ouros: ganha o Valete.',
      porque:
        'Os Valetes são sempre trunfo: o Valete de ouros, o mais baixo dos quatro, bate o Ás de copas.',
      textoTriunfo: 'Trunfo: os quatro Valetes e os paus',
    },
  },
  doppelkopf: {
    triunfos: {
      descripcion: 'Os trunfos do jogo normal, do maior ao menor.',
      filas: [
        { nombre: 'O 10 de copas' },
        { nombre: 'As Damas' },
        { nombre: 'Os Valetes' },
        { nombre: 'Os ouros' },
      ],
    },
    baza: {
      descripcion:
        'Sai o Valete de ouros, segue a Dama de paus, depois o 9 de ouros e a outra Dama de paus: ganha a primeira Dama.',
      porque:
        'As duas Damas de paus são iguais: ganha a primeira jogada. Quem a jogou é do lado Re.',
      textoTriunfo: 'Trunfo: o 10 de copas, as Damas, os Valetes e os ouros',
    },
  },
  schafkopf: {
    triunfos: {
      descripcion: 'Os trunfos do Rufspiel, do maior ao menor: as Damas, os Valetes e as copas.',
      filas: [
        { nombre: 'As Damas (Ober)' },
        { nombre: 'Os Valetes (Unter)' },
        { nombre: 'As copas' },
      ],
    },
    baza: {
      descripcion:
        'Num Rufspiel jogam-se o Ás e o Rei de espadas, o terceiro joga o 7 de copas e o último o 10 de espadas: ganha o 7.',
      porque: 'No Rufspiel as copas são trunfo: até o 7 bate o Ás de espadas.',
      textoTriunfo: 'Trunfo: as Damas, os Valetes e as copas',
    },
  },
  sheepshead: {
    triunfos: {
      descripcion: 'Os 14 trunfos, do maior ao menor: as Damas, os Valetes e os ouros.',
      filas: [{ nombre: 'As Damas' }, { nombre: 'Os Valetes' }, { nombre: 'Os ouros' }],
    },
    baza: {
      descripcion:
        'Jogam-se o Ás e o 10 de paus, o terceiro joga o 7 de ouros, o quarto o Rei de paus e o quinto o Valete de espadas: ganha o Valete.',
      porque:
        'O 7 de ouros e o Valete de espadas são trunfo, e o Valete é mais alto. Os paus não batem um trunfo.',
      textoTriunfo: 'Trunfo: as Damas, os Valetes e os ouros',
    },
  },
  tysiacha: {
    valores: {
      descripcion: 'As cartas, da maior à menor, com os seus pontos.',
    },
    matrimonios: {
      descripcion: 'O que vale cantar cada casamento (o Rei e a Dama de um naipe).',
      filas: [
        { nombre: 'Copas: 100' },
        { nombre: 'Ouros: 80' },
        { nombre: 'Paus: 60' },
        { nombre: 'Espadas: 40' },
      ],
      nota: 'Ao cantá-lo, o seu naipe passa a ser trunfo.',
    },
    baza: {
      descripcion:
        'Ainda sem trunfo, você sai com o 10 de espadas, segue o Ás de espadas e o último joga o Ás de copas: ganha o Ás de espadas.',
      porque:
        'Sem trunfo ganha a carta mais alta do naipe que saiu. O Ás de copas não é de espadas e não ganha.',
    },
  },
  piquet: {
    declaraciones: {
      descripcion: 'As três declarações do Piquet, com o que valem.',
      filas: [
        { nombre: 'Ponto de 5: 5' },
        { nombre: 'Sequência de 5: 15' },
        { nombre: 'Quadra: 14' },
        { nombre: 'Trinca: 3' },
      ],
    },
    baza: {
      descripcion:
        'Você sai com o Rei de ouros e o adversário joga o Ás de ouros: ganha o adversário.',
      porque: 'Não há trunfo, e o Ás é a carta mais alta de cada naipe.',
    },
  },
  ecarte: {
    orden: {
      descripcion: 'A ordem de cada naipe, da maior à menor: Rei, Dama, Valete, Ás, 10, 9, 8 e 7.',
      cartas: [
        { etiqueta: '1º' },
        { etiqueta: '2º' },
        { etiqueta: '3º' },
        { etiqueta: '4º' },
        { etiqueta: '5º' },
        { etiqueta: '6º' },
      ],
    },
    baza: {
      descripcion:
        'Com paus de trunfo, você sai com o Ás de copas e o adversário joga o Valete de copas: ganha o adversário.',
      porque: 'No Écarté o Ás fica entre o Valete e o 10: o Valete o bate.',
    },
  },
  butifarra: {
    valoresButifarra: {
      descripcion:
        'As cartas que dão pontos, da mais forte à mais fraca: a manilha (o 9), o Ás, o Rei, o Cavalo e o Valete.',
    },
    baza: {
      descripcion:
        'Com espadas de trunfo, você sai com o Ás de paus e o seguinte joga o 9 de paus: ganha o 9.',
      porque: 'A manilha, o 9, é a carta mais forte de cada naipe: bate o Ás.',
    },
  },
  manilla: {
    valoresManilla: {
      descripcion:
        'As cartas que dão pontos, da mais forte à mais fraca: a manilha (o 9), o Ás, o Rei, o Cavalo e o Valete.',
    },
    baza: {
      descripcion:
        'A pinta é o 4 de copas. Você sai com o Ás de ouros, Direita joga o 9 de ouros, o seu parceiro não tem ouros e corta com o 2 de copas, e Esquerda joga o 3 de ouros: ganha o 2 de copas.',
      porque:
        'O 2 de copas é trunfo e bate o 9 de ouros: a sua dupla leva a manilha e o Ás, 10 pontos com a vaza.',
    },
    puntuacion: {
      descripcion:
        'A sua dupla dá as cartas, vira o 9 de ouros e faz 40 pontos entre cartas e vazas: marca 4 por passar de 36 e 5 pela pinta, 9 no total.',
      titulo: 'A sua dupla dá com o 9 de ouros de pinta',
      filas: [
        ['Cartas e vazas', '40'],
        ['Acima de 36', '4'],
        ['A pinta, a manilha', '5'],
        ['Marca', '9'],
      ],
    },
  },
  cuarentaYTres: {
    baza: {
      descripcion:
        'A vira é o 4 de espadas. Você sai com o Ás de copas, Direita não tem copas e corta com o 2 de espadas, e Esquerda, que não pode superar o trunfo, joga o Três de copas: ganha o 2 de espadas.',
      porque:
        'O 2 de espadas é trunfo e bate as copas: Direita leva 21 pontos com a carta mais baixa do baralho.',
    },
    cambio: {
      descripcion:
        'Que carta troca a vira: se ela é maior que o 7, o 7 do seu naipe; se é o 7 ou menor, o 2.',
      titulo: 'A vira e a carta pela qual se troca',
      filas: [
        ['Ás de ouros', '7 de ouros'],
        ['Valete de ouros', '7 de ouros'],
        ['7 de ouros', '2 de ouros'],
        ['5 de ouros', '2 de ouros'],
        ['2 de ouros', 'Não se troca'],
      ],
    },
    liquidacion: {
      descripcion:
        'Os dois exemplos do livro: cada um cobra o que faz acima de 43 pontos e paga o que lhe falta.',
      titulo: 'Pontos dos três e o que cada um cobra (+) ou paga (−)',
      filas: [
        ['50, 55 e 24', '+7, +12 e −19'],
        ['100, 10 e 19', '+57, −33 e −24'],
      ],
    },
  },
} as const;
