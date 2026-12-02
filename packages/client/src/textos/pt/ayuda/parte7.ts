/** Guia em português, parte 7: Euchre, Durak, Cassino, Sevens, Whist, Canastra, Presidente, Hold’em, Pôquer de Cinco Cartas e Rummy 500. */
export const PARTE7 = {
  euchre: [
    {
      titulo: 'O objetivo',
      texto: [
        'Quatro jogadores em duas duplas: o seu parceiro fica à sua frente. Joga-se com 24 cartas do baralho francês, do 9 ao Ás, e trata-se de fazer pelo menos 3 das 5 vazas de cada mão.',
        'Ganha a dupla que chegar primeiro a 10 pontos.',
      ],
    },
    {
      titulo: 'Escolher o trunfo',
      texto: [
        'Cada um recebe 5 cartas e uma se põe virada para cima: a carta virada. Por turnos, cada jogador pode pedir o seu naipe como trunfo; se alguém pede, quem dá fica com a carta virada e descarta outra.',
        'Se todos passam, há uma segunda volta para nomear qualquer outro naipe. Se todos passam de novo, distribuem-se as cartas outra vez. Quem escolhe o trunfo pode ir sozinho: o seu parceiro fica de fora nessa mão.',
      ],
    },
    {
      titulo: 'Os Valetes',
      texto: [
        'O Valete de trunfo é a carta mais alta. Segundo é o Valete do outro naipe da mesma cor, que passa a ser trunfo: com copas de trunfo, o Valete de ouros é de copas. Depois vêm o Ás, o Rei, a Dama, o 10 e o 9.',
        'É obrigatório seguir o naipe que saiu se puder, e ganha a vaza o trunfo mais alto ou a carta mais alta do naipe que saiu.',
      ],
      ejemplos: ['jotas', 'baza'],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Se a dupla que escolheu o trunfo faz 3 ou 4 vazas, ganha 1 ponto; se faz as 5, 2 pontos, ou 4 se jogou sozinho.',
        'Se faz menos de 3, leva euchre: os adversários ganham 2 pontos.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Peça o trunfo com os dois Valetes ou com três trunfos bons. Se quem dá é adversário, lembre que ele fica com a carta virada.',
        'Se o seu parceiro escolheu o trunfo, não gaste os seus trunfos em vazas que ele já está ganhando.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Acredita-se que tenha chegado aos Estados Unidos com os imigrantes alemães, a partir de um jogo da Alsácia, e no século XIX era um dos jogos mais populares do país. Para jogá-lo acrescentou-se ao baralho uma carta especial, e assim nasceu o curinga.',
      ],
    },
  ],

  durak: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 2 a 6 jogadores, cada um por si, com um baralho francês de 36 cartas: do 6 ao Ás, com o Ás como a mais alta. É preciso livrar-se das cartas: o último que fica com elas é o durak, o bobo, e perde.',
        'Cada um recebe 6 cartas. A última carta do monte se põe virada para cima embaixo dele e marca o trunfo.',
      ],
    },
    {
      titulo: 'Atacar e defender-se',
      texto: [
        'Começa quem tiver o trunfo mais baixo, atacando quem está à sua esquerda com qualquer carta. Quem defende tem que batê-la com uma carta mais alta do mesmo naipe ou com um trunfo, ou levar as cartas da mesa.',
        'Depois de bater tudo o que há na mesa, os outros podem acrescentar mais cartas de um número que já esteja na mesa, começando por quem ataca. Há no máximo 6 ataques por rodada.',
      ],
      ejemplos: ['defensa', 'triunfo'],
    },
    {
      titulo: 'Fim da rodada',
      texto: [
        'Se quem defende bate tudo, as cartas vão para o descarte e ele ataca em seguida. Se as leva, perde a vez de atacar.',
        'Depois todos compram até ter 6, quem defende por último. Com o monte vazio, quem fica sem cartas sai e se salva.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde os trunfos para o final: com o monte vazio eles decidem a partida.',
        'Ataque com números de que tem mais de uma carta, para poder acrescentar o par depois. Às vezes compensa levar cartas baixas cedo em vez de gastar um trunfo alto.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o jogo de cartas mais popular da Rússia, difundido por toda a antiga União Soviética. «Durak» quer dizer «bobo»: não há ganhador, só um perdedor, o último que fica com cartas.',
      ],
    },
  ],

  casino: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 2 a 4 jogadores com o baralho francês de 52 cartas; a 4 pode-se jogar em duplas. Trata-se de capturar cartas da mesa, sobretudo as que dão pontos.',
        'Cada um recebe 4 cartas e põem-se 4 viradas para cima na mesa. Quando todos ficam sem cartas, distribuem-se outras 4 até o baralho acabar. Ganha quem chegar primeiro a 21 pontos.',
      ],
    },
    {
      titulo: 'Capturar',
      texto: [
        'No seu turno você joga uma carta. O Ás vale 1 e do 2 ao 10 o seu número. Com ela você captura as cartas iguais da mesa, as combinações que somam o seu valor (um 8 captura um 5 com um 3) e as construções desse valor.',
        'As figuras (Valete, Dama e Rei) só capturam outra igual. Se ao capturar você deixa a mesa vazia, faz uma varrida.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Construir',
      texto: [
        'Você também pode juntar a sua carta com cartas da mesa numa pilha com um valor, se tiver outra carta desse valor para capturá-la depois: com um 3 sobre um 5, tendo um 8, você constrói um 8.',
        'Pode aumentar uma construção, inclusive a de um adversário (um 2 sobre um 6 a sobe para 8), ou fazê-la múltipla acrescentando cartas que somem o mesmo; uma construção múltipla já não se pode aumentar. Enquanto tiver uma construção na mesa, não pode só deixar cartas.',
      ],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Ao fim da mão, o que resta na mesa vai para o último que capturou. Mais cartas: 3 pontos. Mais espadas: 1. O 10 de ouros (Big Casino): 2. O 2 de espadas (Little Casino): 1. Cada Ás: 1. Cada varrida: 1.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Construa para garantir cartas que ninguém mais pode levar, mas cuidado: um adversário pode aumentar a sua construção e tirá-la de você.',
        'Não deixe na mesa Ases, espadas ou os dois Casinos se puder evitar.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de capturar que já se jogava na Inglaterra no fim do século XVIII, parente da Escova e da Scopa. Acredita-se que o nome venha do italiano «casino», que era uma casinha ou um clube, e não das casas de jogo.',
      ],
    },
  ],

  sevens: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 3 a 6 jogadores, cada um por si, com o baralho francês de 52 cartas. É preciso ficar sem cartas antes de todos.',
        'Ao fim de cada mão, os outros marcam um ponto por cada carta que lhes resta. Quando alguém chega a 50, ganha quem tiver menos pontos.',
      ],
    },
    {
      titulo: 'As sequências',
      texto: [
        'Quem tem o 7 de ouros abre a mão. Cada naipe forma na mesa uma sequência que começa pelo seu 7.',
        'Você pode jogar o 7 de um naipe que ainda não esteja na mesa, ou estender uma sequência com a carta seguinte: para cima até o Rei e para baixo até o Ás.',
      ],
      ejemplo: 'escalera',
    },
    {
      titulo: 'Jogar ou passar',
      texto: ['Se pode jogar, é obrigado. Se não tem nenhuma carta que encaixe, passa.'],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Segure as cartas que abrem caminho aos adversários e jogue primeiro as que aproximam as suas outras cartas.',
        'Os setes dos naipes de que você tem poucas cartas podem esperar: abri-los ajuda os outros.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É a versão inglesa do jogo de colocar cartas em fileiras a partir dos setes, como o Cinquillo espanhol. Também é chamado de «Fan Tan» ou «Dominó».',
      ],
    },
  ],

  whist: [
    {
      titulo: 'O objetivo',
      texto: [
        'Quatro jogadores em duas duplas: o seu parceiro fica à sua frente. Joga-se com o baralho francês de 52 cartas e trata-se de ganhar vazas.',
        'A partida é a melhor de três jogos, e cada jogo se ganha ao chegar a 5 pontos.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Cada jogador recebe 13 cartas. A última fica com quem dá e é mostrada: o seu naipe é o trunfo da mão.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai quem está à esquerda de quem dá. É obrigatório seguir o naipe que saiu se puder; se não, joga qualquer carta.',
        'Ganha a vaza o trunfo mais alto ou, se não há trunfos, a carta mais alta do naipe que saiu (o Ás é a mais alta). Quem a ganha sai na seguinte.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Ao fim da mão, a dupla que fez mais de 6 vazas marca 1 ponto por cada vaza a mais: com 9 vazas, 3 pontos.',
        'A primeira dupla a chegar a 5 ganha o jogo; os pontos que sobram se perdem e o jogo seguinte começa do 0.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Se o seu parceiro já está ganhando a vaza, não a tire dele: jogue uma carta baixa.',
        'Saia pelo seu naipe mais longo e guarde os trunfos para cortar as cartas boas dos adversários.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É o grande jogo inglês de vazas dos séculos XVIII e XIX, e dele vêm o Bridge e o Spades. Edmond Hoyle escreveu o seu famoso tratado de Whist em 1742. Acredita-se que o nome venha de «whist!», «silêncio!», porque se jogava calado.',
      ],
    },
  ],

  canasta: [
    {
      titulo: 'O objetivo',
      texto: [
        'Quatro jogadores em duas duplas, com dois baralhos franceses e quatro curingas. Joga-se a 5.000 pontos: ganha a primeira dupla que chegar lá.',
        'Os pontos se ganham baixando jogos de cartas do mesmo número, e sobretudo canastras: jogos de sete cartas.',
      ],
    },
    {
      titulo: 'O turno',
      texto: [
        'Compre uma carta do monte ou leve o morto inteiro. Depois baixe jogos ou acrescente cartas aos da sua dupla, e termine descartando uma carta.',
        'Um jogo tem 3 ou mais cartas do mesmo número, pelo menos duas naturais e no máximo três curingas (os curingas e os dois). Uma canastra de sete sem curingas é limpa (500) e com curingas, suja (300).',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'A primeira baixada',
      texto: [
        'Da primeira vez que a sua dupla baixa em cada mão, o que você baixar nesse turno tem que somar um mínimo: 50 no começo, 90 a partir de 1.500 e 120 a partir de 3.000 (15 se a sua pontuação é negativa).',
        'Até chegar ao mínimo você pode desfazer o que baixou.',
      ],
    },
    {
      titulo: 'O morto',
      texto: [
        'Para levar o morto é preciso baixar na hora a sua carta de cima com cartas da sua mão. Se ele está congelado (tem um curinga, ou a sua dupla ainda não baixou), você precisa de duas naturais desse número.',
        'Com um 3 preto ou um curinga em cima não se pode levá-lo: descartar um 3 preto bloqueia o morto para o próximo jogador.',
      ],
      ejemplo: 'pozo',
    },
    {
      titulo: 'Os três vermelhos e bater',
      texto: [
        'Os três vermelhos se baixam sozinhos e valem 100 (800 os quatro), a favor se a sua dupla baixou e contra se não.',
        'Para ficar sem cartas e bater, a sua dupla precisa de pelo menos uma canastra. Bater vale 100. No final, o que resta na mão conta contra você.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Um morto grande vale muito: guarde pares para poder levá-lo, e congele-o com um curinga se os adversários estiverem a ponto de levá-lo.',
        'Não descarte cartas dos números dos jogos dos adversários.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Nasceu no Uruguai nos anos 1940, provavelmente em Montevidéu, e o seu nome quer dizer «cesta» em espanhol. Chegou aos Estados Unidos e à Europa por volta de 1950, onde foi uma verdadeira febre.',
      ],
    },
  ],

  culo: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 3 a 6 jogadores, cada um por si, com o baralho espanhol de 40 cartas. Em cada mão é preciso ficar sem cartas antes dos outros.',
        'A partida dura 5 mãos. Cada posição dá pontos: o último 0, o penúltimo 1, e assim por diante até o primeiro. Ganha quem marcar mais.',
      ],
    },
    {
      titulo: 'As cartas',
      texto: [
        'Da menor à maior: 3, 4, 5, 6, 7, Valete, Cavalo, Rei, Ás e 2. Os naipes não contam.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'As rodadas',
      texto: [
        'Quem sai joga de 1 a 4 cartas do mesmo número. Os seguintes têm que jogar o mesmo número de cartas de um valor mais alto, ou passar.',
        'Passar não tira você da rodada: se voltar a sua vez, pode jogar. Quando todos os outros passam, a rodada se limpa e sai quem jogou por último.',
        'Os dois cortam: limpam a rodada na hora e quem os jogou sai de novo.',
        'Na primeira mão sai quem tem o 3 de ouros; nas seguintes, o escravo.',
      ],
      ejemplo: 'ronda',
    },
    {
      titulo: 'Os cargos e a troca',
      texto: [
        'O primeiro a ficar sem cartas é o presidente e o último o escravo. A 4 ou mais, o segundo é o vice-presidente e o penúltimo o vice-escravo.',
        'A partir da segunda mão, o escravo dá as suas 2 melhores cartas ao presidente, que lhe devolve 2 que escolher. O vice-escravo dá a sua melhor carta ao vice-presidente, que lhe devolve 1.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Livre-se cedo das cartas baixas, de preferência em pares ou trincas, e não desfaça grupos se puder evitar.',
        'Guarde os dois para o final: cortar e sair com as últimas cartas é a forma mais segura de terminar.',
        'Se você é presidente, devolva as suas cartas soltas mais baixas.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de descarte muito difundido em reuniões de amigos, com nomes diferentes em cada país: «Presidente» na França ou «Daifugō» no Japão. Quem termina primeiro manda na mão seguinte, e quem termina por último é o «escravo», que tem que lhe dar as suas melhores cartas.',
      ],
    },
  ],

  holdem: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um torneio de pôquer de 2 a 6 jogadores. Cada um começa com 100 fichas; quem fica sem elas é eliminado, e ganha o último que restar.',
        'Os blinds começam em 1/2 e sobem a cada 10 mãos.',
      ],
    },
    {
      titulo: 'A mão',
      texto: [
        'Cada jogador recebe duas cartas escondidas. Há quatro rodadas de apostas: antes do flop, com o flop (três cartas comunitárias), com o turn (mais uma) e com o river (a quinta).',
        'No seu turno você pode desistir, passar se não houver nada a pagar, pagar ou aumentar. Sem limite: pode aumentar quanto quiser, até todas as suas fichas (all-in). O aumento mínimo é o último aumento da rodada.',
      ],
    },
    {
      titulo: 'O showdown',
      texto: [
        'Se todos desistem menos um, ele leva o pote. Se não, as cartas são mostradas e ganha a melhor mão de cinco cartas entre as suas duas e as cinco comunitárias.',
        'Se alguém vai all-in, o que os outros apostam acima disso vai para um pote paralelo que só eles podem ganhar.',
      ],
    },
    {
      titulo: 'As mãos',
      texto: [
        'Ganha a mais alta das nove mãos do exemplo. O Ás pode ser alto ou baixo numa sequência (A-2-3-4-5). Com a mesma mão, ganha a de cartas mais altas.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Jogue poucas mãos antes do flop e aposte forte nas boas.',
        'Compare o que lhe custa pagar com o que há no pote: se é caro e a sua mão é fraca, desista.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Acredita-se que tenha nascido em Robstown, no Texas, no começo do século XX, e chegou a Las Vegas nos anos 1960. Desde que os torneios passaram a ser televisionados e chegou o pôquer on-line, no começo deste século, é a forma de pôquer mais jogada do mundo.',
      ],
    },
  ],

  pokerCinco: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um torneio de pôquer de 2 a 6 jogadores. Cada um começa com 100 fichas; quem fica sem elas é eliminado, e ganha o último que restar.',
        'Os blinds começam em 1/2 e sobem a cada 10 mãos, como no Texas Hold’em.',
      ],
    },
    {
      titulo: 'A mão',
      texto: [
        'Cada jogador recebe cinco cartas escondidas e há uma rodada de apostas: fala primeiro quem vem depois do big blind.',
        'No seu turno você pode desistir, passar se não houver nada a pagar, pagar ou aumentar. Sem limite: pode aumentar quanto quiser, até todas as suas fichas (all-in).',
      ],
    },
    {
      titulo: 'A troca',
      texto: [
        'Depois, começando por quem vem depois do botão, cada um troca de 0 a 3 cartas, ou 4 se ficar com um Ás e mostrá-lo. Todos veem quantas cada um troca: quem não troca nenhuma está «servido».',
        'Depois há outra rodada de apostas, na qual fala primeiro quem vem depois do botão.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'O showdown e as mãos',
      texto: [
        'Se todos desistem menos um, ele leva o pote. Se não, as cartas são mostradas e ganha a melhor das nove mãos do exemplo.',
        'Se alguém vai all-in, o que os outros apostam acima disso vai para um pote paralelo que só eles podem ganhar.',
      ],
      ejemplo: 'manos',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com um par, troque três; com dois pares, uma; com trinca, duas. Com quatro cartas para um flush, troque a outra.',
        'Repare no que os outros trocam: quem troca três costuma ter um par, e quem está servido, uma mão feita ou um blefe.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'O pôquer nasceu em Nova Orleans no começo do século XIX, a partir de jogos de apostas europeus, e se espalhou rio Mississippi acima nos barcos a vapor. O de cinco cartas com troca é a forma clássica, a dos filmes de faroeste.',
      ],
    },
  ],

  rummy500: [
    {
      titulo: 'O objetivo',
      texto: [
        'De 2 a 4 jogadores, cada um por si, com o baralho francês. Distribuem-se 13 cartas a cada um a 2 jogadores e 7 a 3 ou 4.',
        'Ganha quem tiver mais pontos quando alguém chegar a 500.',
      ],
    },
    {
      titulo: 'As combinações',
      texto: [
        'Trincas de 3 ou 4 cartas do mesmo número, ou sequências de 3 ou mais cartas seguidas do mesmo naipe. O Ás vai embaixo (A-2-3) ou em cima (D-R-A), mas não dá a volta (R-A-2 não vale).',
        'Você pode acrescentar cartas a qualquer combinação da mesa, inclusive às dos outros: a quarta de uma trinca ou a carta que estende uma sequência. Cada carta conta para quem a joga.',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'O turno',
      texto: [
        'Compre a carta de cima do monte, ou pegue qualquer carta do descarte (que fica aberto em leque) junto com todas as que estão em cima dela. Se pegar mais de uma, tem que baixar ou encaixar a de baixo na hora.',
        'Depois baixe e encaixe o que quiser e termine descartando uma carta. Uma carta que você pega sozinha de cima do descarte não pode ser descartada no mesmo turno.',
      ],
      ejemplo: 'descarte',
    },
    {
      titulo: 'Fim da mão',
      texto: [
        'A mão termina quando alguém descarta a última carta (sempre é preciso guardar uma para descartar) ou quando o monte acaba.',
        'Cada jogador soma os pontos do que pôs na mesa e subtrai os do que resta na mão. O Ás vale 15 (1 em A-2-3), as figuras 10 e as demais o seu número.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Baixe cedo: o que você tiver quando alguém bater conta contra você.',
        'Olhe o descarte inteiro: às vezes compensa pegar muitas cartas por uma que lhe permita baixar.',
        'Não descarte cartas que encaixem na mesa: o próximo as aproveita.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um Rummy americano do século XX no qual também se podem acrescentar cartas às combinações dos outros. Chama-se assim porque a partida termina quando alguém chega a 500 pontos.',
      ],
    },
  ],
} as const;
