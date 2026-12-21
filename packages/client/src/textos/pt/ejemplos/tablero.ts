/** Textos dos exemplos dos guias (`ayuda/ejemplos/tablero.ts`), por jogo e exemplo. */
export const TABLERO = {
  ajedrez: {
    valores: {
      descripcion:
        'O que vale cada peça, em peões, para saber se uma troca lhe convém. O rei não tem preço.',
      titulo: 'Valor das peças',
      piezas: ['Peão', 'Cavalo', 'Bispo', 'Torre', 'Dama'],
      peones: (n: number) => (n === 1 ? '1 peão' : `${n} peões`),
    },
    pastor: {
      descripcion:
        'O mate do pastor: a dama e o bispo atacam f7, que só o rei defende, e a dama captura-o com xeque-mate.',
      titulo: 'O mate do pastor',
    },
    enroques960: {
      descripcion:
        'No 960 o rei e a torre ficam onde ficam no clássico, saiam de onde saírem. Estes roques foram jogados com o motor do jogo.',
      titulo: 'Roques do 960',
      antes: (enroque: string, rey: string, torre: string) =>
        `${enroque} com o rei em ${rey} e a torre em ${torre}`,
      despues: (rey: string, torre: string) => `Rei em ${rey}, torre em ${torre}`,
    },
  },
  backgammon: {
    valor: {
      descripcion:
        'O que vale uma partida conforme se ganha e o valor do cubo; se se recusar um dobro, perde-se o que valia antes de dobrar.',
      titulo: 'Valor da partida',
      simple: 'Simples, com o cubo em 1',
      gammon: 'Gammon, com o cubo em 2',
      backgammon: 'Backgammon, com o cubo em 4',
      rechazo: 'Recusar um dobro com o cubo em 2',
    },
    salidas: {
      descripcion: 'Saída de cada jogador, na sua numeração: quantas peças há em cada ponto.',
      titulo: 'As duas saídas',
      punto: (p: number) => `Ponto ${p}`,
      clasica: 'Clássica',
      nackgammon: 'Nackgammon',
    },
  },
  plakoto: {
    atrapar: {
      descripcion:
        'Uma peça sua do ponto 10 cai com um 3 sobre uma peça sozinha do adversário no seu ponto 7 e, mais tarde, sai com outro 3. Esta jogada foi jogada com o motor.',
      titulo: 'Prender e soltar',
      atrapa: 'Prende a peça do adversário: o ponto é seu',
      suelta: 'A peça do adversário fica livre',
    },
    valor: {
      descripcion: 'O que vale cada partida conforme se ganha.',
      titulo: 'Valor da partida',
      simple: 'Tirar todas, tendo o adversário tirado alguma',
      doble: 'Tirar todas sem que o adversário tenha tirado nenhuma',
      madre: 'Prender a mãe do adversário',
    },
  },
  fevga: {
    primera: {
      descripcion:
        'No início tira um 5 e um 3, com as 15 peças no seu ponto 24. As jogadas foram verificadas com o motor.',
      titulo: 'A primeira peça',
      vale: 'Vale: uma só peça joga os dois dados',
      noVale: 'Não vale: sairia uma segunda peça do 24',
    },
    barrera: {
      descripcion:
        'Tem duas peças em cada um dos seus pontos 18 a 22, uma no 24 e as restantes em casa, e tira um 1: 24/23 faria seis pontos seguidos no caminho do adversário. Verificado com o motor.',
      titulo: 'A barreira de seis',
      sinRival: 'Todas as peças do adversário atrás da barreira',
      conRival: 'Uma peça do adversário à frente, no seu ponto 15',
      vale: '24/23 vale',
      noVale: '24/23 não vale',
    },
    valor: {
      descripcion: 'O que vale cada partida conforme a forma de ganhar.',
      titulo: 'Valor da partida',
      simple: 'Tirar todas, tendo o adversário tirado alguma',
      doble: 'Tirar todas sem o adversário ter tirado nenhuma',
    },
  },
  damas: {
    mayoria: {
      descripcion:
        'Um peão branco pode capturar uma peça e outro pode capturar duas seguidas: só vale a de duas.',
      titulo: 'Lei da maioria',
      uno: 'Capturar 1 peça',
      dos: 'Capturar 2 peças em cadeia',
      noVale: 'Não vale',
      obligatoria: 'Obrigatória',
    },
    alPaso: {
      descripcion:
        'Um peão branco em c6 e dois pretos em d7 e g6: o branco salta d7 e chega à última fileira em e8. O que acontece depois depende da variante. Esta jogada foi jogada com o motor.',
      titulo: 'Coroar no meio da captura',
      brasilenas: 'Brasileiras',
      rusas: 'Russas',
      jugada: (recorrido: string, capturadas: number, corona: boolean) =>
        `${recorrido}: leva ${capturadas === 1 ? '1 peça' : `${capturadas} peças`}${corona ? ' e acaba sendo dama' : ''}`,
    },
  },
  molino: {
    molino: {
      descripcion:
        'As vermelhas colocam a terceira peça no lado de cima do quadrado exterior e fazem moinho.',
      explicacion: 'Com o moinho, tiram uma peça amarela.',
    },
  },
  reversi: {
    voltear: {
      descripcion:
        'As pretas jogam em f3 e prendem duas peças brancas: e3 na horizontal e e4 na diagonal.',
      explicacion: 'As duas brancas presas viram ao mesmo tempo.',
    },
  },
  poquerDados: {
    jugadas: {
      descripcion: 'Uma mão de cada jogada, da mais baixa à mais alta.',
      titulo: 'As jogadas',
    },
    desempate: {
      descripcion:
        'Com a mesma jogada decidem a figura, a segunda figura e os dados soltos; se tudo for igual, joga-se de novo.',
      titulo: 'Desempates',
      contra: (a: string, b: string) => `${a} contra ${b}`,
      ganaPrimero: (j: string) => `Ganha o primeiro (${j})`,
      ganaSegundo: (j: string) => `Ganha o segundo (${j})`,
      empate: 'Empate: lance de desempate',
    },
  },
  farkle: {
    puntuacion: {
      descripcion: 'O que valem alguns dados separados de um mesmo lance.',
      titulo: 'A pontuação',
      no: 'Não dá para separar: o 3 não pontua',
    },
    turno: {
      descripcion: 'Uma vez que termina em farkle.',
      titulo: 'Uma vez',
      fila: (k: number, dados: string) => `Lance ${k}: ${dados}`,
      aparta: (dados: string, total: string) => `Separa ${dados}: ${total} na vez`,
      farkle: (total: string) => `Farkle! Perde os ${total} da vez`,
    },
  },
  cerdo: {
    turno: {
      descripcion: 'Uma vez com um dado que termina num 1.',
      titulo: 'Uma vez',
      fila: (k: number, dado: number) => `Lance ${k}: ${dado}`,
      suma: (total: number) => `${total} na vez`,
      uno: (total: number) => `Um 1! Perde os ${total} da vez`,
    },
    final: {
      descripcion: 'A última rodada de uma partida a 100 entre três jogadores.',
      titulo: 'O final',
      jugador: (n: number) => `Jogador ${n}`,
      fila: (antes: number, apunta: number, total: number, llega: boolean) =>
        `Tinha ${antes} e para com ${apunta}: ${total}${llega ? ', chega à meta' : ''}`,
      gana: 'Ganha',
    },
  },
  dudo: {
    subidas: {
      descripcion: 'Se uma aposta pode subir outra, numa rodada normal com 20 dados.',
      titulo: 'As subidas',
      fila: (a: string, b: string) => `De ${a} para ${b}`,
      si: 'Pode',
      no: 'Não pode',
    },
    contar: {
      descripcion: (mesa: string) => `Dois jogadores levantam os copos: ${mesa}.`,
      titulo: 'Contar os dados',
      y: ' e ',
      fila: (numeros: string, comodin: boolean) =>
        comodin ? `Os ${numeros}, com os ases` : `Os ${numeros} na rodada palafico`,
    },
    dudar: {
      descripcion: (a: string) => `A aposta é ${a}, contando os ases.`,
      titulo: 'Duvidar e dizer que é exata',
      caso: (calza: boolean, hay: number) => `${calza ? 'Diz que é exata' : 'Duvida'} e há ${hay}`,
      pierdeDuda: 'Quem duvidou perde um dado',
      pierdeApuesta: 'Quem apostou perde um dado',
      calzaBien: 'Quem disse que era exata recupera um dado',
      calzaMal: 'Quem disse que era exata perde um dado',
    },
  },
  generala: {
    jugadas: {
      descripcion: 'O que vale cada jogada na sua casa.',
      titulo: 'Jogadas e pontos',
      etiquetas: ['Três quatros nos quatros', 'Sequência', 'Full', 'Quadra', 'General'],
    },
    servida: {
      descripcion:
        'Um full tirado no primeiro lançamento vale 5 a mais do que no segundo ou no terceiro.',
      titulo: 'O full, servido ou não',
      etiquetas: ['Full no segundo lançamento', 'Full servido'],
    },
    yacht: {
      descripcion: 'Quanto vale cada jogada nas casas do Yacht.',
      titulo: 'As casas do Yacht',
    },
  },
  domino: {
    puntos: {
      descripcion: 'Os pontos de uma peça são a soma dos seus dois números.',
      titulo: 'Pontos de cada peça',
    },
    cierre: {
      descripcion:
        'Uma mão fechada em duplas: ganha o lado com menos pontos na mão e leva os do outro.',
      titulo: 'Jogo fechado: pontos na mão',
      nosotros: 'Nós: 1-1 e 0-2',
      ellos: 'Eles: 5-5, 4-4, 2-2 e 3-3',
      ganan: 'Ganham',
      nosotrosSuman: (n: number) => `Nós, que marcam ${n}`,
    },
    ganaPierde: {
      descripcion:
        'Uma mão do Ganha-perde entre três em que o adversário 1 bateu: ganha quem fica com mais pontos na mão e marca os dos outros.',
      titulo: 'Ganha-perde: quem ganha a mão',
      tu: 'Você: 6-6 e 5-4',
      rival1: 'Adversário 1: bateu, sem peças',
      rival2: 'Adversário 2: 3-1',
      ganas: 'Você ganha e marca',
    },
  },
  matador: {
    suma: {
      descripcion:
        'Com duplo 6, a peça jogada tem de somar 7 com a ponta que toca; as matadoras (0-0, 6-1, 5-2 e 4-3) entram sempre. Com a mão 2-4, 3-3, 6-1 e 0-0:',
      titulo: 'Que peças se podem jogar',
      extremo: (n: number) => `Ponta ${n}`,
    },
    cierre: {
      descripcion:
        'Uma mão fechada entre três: ganha quem tem menos pontos na mão e marca o que cada adversário tem a mais.',
      titulo: 'Jogo fechado: as diferenças',
      tu: 'Você: 1-2',
      rival1: 'Adversário 1: 5-5',
      rival2: 'Adversário 2: 6-4 e 3-3',
      ganas: 'Você ganha e marca',
    },
  },
  trenMexicano: {
    donde: {
      descripcion:
        'Com o 12 como estação, seu trem termina em 5 e o mexicano em 9; o trem do rival 1 está aberto e termina em 3, e o do rival 2 está fechado e termina em 7. Com a mão 5-8, 9-1, 3-6, 7-2 e 4-4:',
      titulo: 'Onde se pode jogar',
      propio: (n: number) => `Seu trem (${n})`,
      mexicano: (n: number) => `Trem mexicano (${n})`,
      abierto: (n: number) => `Rival 1, aberto (${n})`,
      cerrado: (n: number) => `Rival 2, fechado (${n})`,
      ninguna: 'Nenhuma',
    },
    doble: {
      descripcion:
        'Você joga o 7-7 no seu trem: é preciso cobri-lo com um 7 antes que alguém jogue em outro trem.',
      titulo: 'O duplo por cobrir',
      filas: [
        ['Você joga o 7-7', 'Joga de novo'],
        ['Tem o 7-2', 'Coloca no seu trem e cobre o duplo'],
        ['Não tem um 7', 'Compra; se continuar sem poder, passa e seu trem fica aberto'],
        ['Enquanto não se cobre', 'Os outros só podem jogar um 7 no seu trem'],
      ],
    },
  },
  garrafina: {
    donde: {
      descripcion:
        'Com 4 jogadores e o 6-6 no centro: seu braço termina em 2; o rival 3, que joga antes de você, passou e seu braço livre termina em 5; o rival 1 também passou e o dele termina em 4, e o do rival 2 não está livre e termina em 1. Com a mão 2-3, 5-0, 4-0 e 1-3:',
      titulo: 'Onde se pode jogar',
      propio: (n: number) => `Seu braço (${n})`,
      vecino: (n: number) => `Rival 3, à sua esquerda, livre (${n})`,
      derecha: (n: number) => `Rival 1, à sua direita, livre (${n})`,
      cerrado: (n: number) => `Rival 2, não livre (${n})`,
      ninguna: 'Nenhuma',
    },
    cierre: {
      descripcion:
        'Uma cruz fechada entre três: todos passam seguidos, e quem tem menos pontos na mão ganha e marca os dos outros.',
      titulo: 'A cruz fechada',
      tu: 'Você: 1-2',
      rival1: 'Rival 1: 5-5',
      rival2: 'Rival 2: 6-4 e 3-3',
      ganas: 'Você ganha e marca',
    },
  },
  cuatroEnRaya: {
    linea: {
      descripcion:
        'As vermelhas têm três peças seguidas na linha de baixo: soltando na coluna 5 juntam quatro e ganham a rodada.',
      explicacion: 'Quatro vermelhas na horizontal: ganham a rodada.',
    },
    bloquear: {
      descripcion:
        'As amarelas têm três peças na coluna 7: se as vermelhas não soltarem ali, as amarelas ganham na vez delas.',
      explicacion: 'Tapar a coluna 7 corta a linha das amarelas.',
    },
  },
};
