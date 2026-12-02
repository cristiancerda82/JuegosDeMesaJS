/** Guia em português, parte 3: Conquian, Tresillo, Bourré, Rentz, Polignac, Sheepshead, Mil, Écarté e Casita Robada. */
export const PARTE3 = {
  conquian: [
    {
      titulo: 'O objetivo',
      texto: [
        'O rummy mexicano, um contra um com o baralho espanhol de 40 cartas. Cada um recebe 10 cartas; ganha a mão quem conseguir ter 11 cartas baixadas em combinações.',
        'A partida é a melhor de 5: ganha quem vencer 3 mãos. As mãos empatadas não contam.',
      ],
    },
    {
      titulo: 'As combinações',
      texto: [
        'Trinca: 3 ou 4 cartas do mesmo número. Sequência: 3 ou mais cartas seguidas do mesmo naipe, na ordem Ás, 2… 7, Valete, Cavalo e Rei (o 7 e o Valete são seguidos, e não se dá a volta do Rei ao Ás).',
      ],
      ejemplo: 'combinaciones',
    },
    {
      titulo: 'A carta virada',
      texto: [
        'Nunca se compra para a mão. Em cada turno vira-se a carta de cima do monte: quem a vira pode usá-la e, se não, pode o adversário. Se ninguém a usa, ela morre e o outro vira a seguinte.',
        'Usá-la é baixá-la: escolha cartas da mão e aperte «Baixar» para formar com ela uma combinação nova, ou toque numa das suas combinações para acrescentá-la (com as cartas escolhidas, se precisar).',
        'Depois de usá-la, descarte uma carta. O seu descarte só é oferecido ao adversário.',
      ],
      ejemplo: 'descubierta',
    },
    {
      titulo: 'Ganhar a mão',
      texto: [
        'Quando você baixa a última carta, tem 11 baixadas e ganha a mão. Se o monte acabar sem que ninguém consiga, a mão empata.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde pares e cartas seguidas do mesmo naipe: deixam você aproveitar mais cartas viradas. E não descarte uma carta que encaixe nas combinações do adversário.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Acredita-se que seja o antepassado dos jogos de Rummy, nascido no México ou no sul dos Estados Unidos no século XIX. Joga-se com o baralho espanhol de 40 cartas.',
      ],
    },
  ],

  tresillo: [
    {
      titulo: 'O objetivo',
      texto: [
        'O grande jogo espanhol de vazas, para três, com o baralho de 40 cartas. Quem ganha o leilão (o hombre) joga sozinho contra os outros dois.',
        'Cada um começa com 100 fichas e põe 1 no pote a cada mão. Depois de 12 mãos (ou quando alguém ficar sem fichas) ganha quem tiver mais.',
      ],
    },
    {
      titulo: 'Os matadores e a ordem',
      texto: [
        'A espadilla (Ás de espadas) e o basto (Ás de paus) são sempre trunfo. A malilla é o 2 de trunfo se o trunfo é espadas ou paus, e o 7 se é ouros ou copas. São os três trunfos mais altos: espadilla, malilla e basto.',
        'Com espadas ou paus de trunfo, seguem o Rei, o Cavalo, o Valete e do 7 ao 3. Com ouros ou copas, depois dos matadores vem o ponto (o Ás de trunfo), e depois o Rei, o Cavalo, o Valete e do 2 ao 6.',
        'Nos naipes que não são trunfo: os pretos vão Rei, Cavalo, Valete e do 7 ao 2; os vermelhos, Rei, Cavalo, Valete, Ás e do 2 ao 7.',
      ],
      ejemplo: 'matadores',
    },
    {
      titulo: 'O leilão',
      texto: [
        'Cada um recebe 9 cartas e 13 ficam no talão. Começando pelo primeiro a falar, licita-se mais alto ou passa-se (e quem passa não volta). Do menor ao maior:',
        'Entrada: você escolhe o trunfo e troca cartas com o talão. Volta: vira-se a primeira carta do talão, o seu naipe é o trunfo e você fica com ela ao trocar. Solo: você escolhe o trunfo e joga sem trocar.',
        'Depois do hombre, cada defensor também pode trocar cartas com o que restar do talão. Se os três passam, a mão não se joga e o pote cresce.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Jogam-se 9 vazas e sai o primeiro a falar. É obrigatório seguir o naipe; se não puder, pode jogar qualquer carta, sem obrigação de cortar.',
        'Se sair trunfo e você só tiver matadores, não é obrigado a jogá-los, a não ser que a carta que saiu seja um matador maior que o seu.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Sacada, posta e codilho',
      texto: [
        'O contrato vale 2 pela entrada, 4 pela volta e 6 pelo solo. Sacada: se o hombre faz mais vazas que cada defensor, leva o pote e cada defensor lhe paga o contrato.',
        'Posta: se empata com o defensor que mais faz, põe no pote o que havia nele e paga o contrato a cada defensor. Codilho: se um defensor o supera, paga a esse defensor o que houver no pote, e o contrato a cada um.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os matadores são a chave: com dois ou três e alguns trunfos a mais, dê lance. Como defensor, ajude o seu parceiro e não desperdice cartas altas numa vaza que já é dele.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Vem do «Hombre», o jogo espanhol do século XVII que conquistou as cortes da Europa: na Inglaterra chamavam-no «Ombre». Foi o jogo de vazas mais importante da Europa durante dois séculos, e chama-se Tresillo porque se joga a três.',
      ],
    },
  ],

  bourre: [
    {
      titulo: 'O objetivo',
      texto: [
        'O jogo de vazas e apostas da Louisiana, para cinco. Cada um começa com 100 fichas; depois de 15 mãos (ou quando só um tiver fichas) ganha quem tiver mais.',
        'Joga-se com o baralho francês, na ordem Ás, Rei, Dama, Valete, 10… até o 2.',
      ],
    },
    {
      titulo: 'A mão',
      texto: [
        'No começo, cada jogador põe 1 ficha no pote e recebe 5 cartas. A última carta de quem dá é mostrada: o seu naipe é o trunfo.',
        'Por turnos, cada um decide se joga ou passa. Quem joga pode trocar de 0 a 5 cartas por outras do monte.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Se você sai e tem o Ás de trunfo, tem que sair com ele. É obrigatório seguir o naipe e ganhar a vaza se puder.',
        'Sem o naipe é obrigatório jogar trunfo, e superar o trunfo mais alto da vaza se puder.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'O pote e o bourré',
      texto: [
        'Quem faz mais vazas leva o pote; se houver empate, fica para a mão seguinte.',
        'Quem joga e não faz nenhuma vaza fica «bourré»: põe no pote o que havia nele. Se só um jogador joga, leva o pote sem jogar.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Passe com uma mão fraca: ficar bourré sai caro quando o pote cresceu. Com dois ou três trunfos altos, jogue e troque o resto.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Vem de um jogo francês e se joga sobretudo na Louisiana, nos Estados Unidos, aonde chegou com os colonos franceses. Quem não ganha nenhuma vaza fica «bourré» e tem que pagar o pote.',
      ],
    },
  ],

  rentz: [
    {
      titulo: 'O objetivo',
      texto: [
        'O grande jogo alemão de vários contratos, para quatro. Joga-se com 32 cartas, do 7 ao Ás, na ordem Ás, Rei, Dama, Valete, 10, 9, 8 e 7, sem trunfo.',
        'Cada jogador escolhe, ao dar, um dos seus sete contratos. Depois de 28 mãos (os sete de cada um), ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai quem escolheu. É obrigatório seguir o naipe que saiu; se não puder, pode jogar qualquer carta. Ganha a carta mais alta do naipe que saiu.',
      ],
    },
    {
      titulo: 'Os contratos',
      texto: [
        'Sem vazas: −5 por vaza. Sem copas: −5 por copa. Sem Damas: −10 por Dama. Sem Rei de copas: −40 para quem o levar. Sem a última: −40 para quem a ganhar.',
        'Vazas: +5 por cada vaza que ganhar. Em sem copas, sem Damas e sem Rei, a mão termina assim que todas as cartas que castigam tiverem sido ganhas.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'O dominó',
      texto: [
        'Abre quem escolheu. Cada naipe começa pelo Valete e cresce de um em um para cima e para baixo. Se você não tem nenhuma carta que encaixe, passa.',
        'Pela ordem em que terminam, marcam +40, +20, +10 e 0.',
      ],
      ejemplo: 'domino',
    },
    {
      titulo: 'Dicas',
      texto: [
        'Guarde o contrato de vazas para uma mão com muitos Ases e Reis, e o dominó para uma com Valetes e cartas seguidas.',
        'Nos contratos de evitar, livre-se cedo das cartas altas quando ficar sem o naipe.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo de vários contratos, parecido com o Barbu francês, jogado no centro e no leste da Europa. Em cada rodada muda o que é preciso conseguir ou evitar.',
      ],
    },
  ],

  polignac: [
    {
      titulo: 'O objetivo',
      texto: [
        'O clássico francês de evitar vazas, de 3 a 6 jogadores. Joga-se com 32 cartas, do 7 ao Ás, na ordem Ás, Rei, Dama, Valete, 10, 9, 8 e 7, sem trunfo. A 3, 5 ou 6 jogadores tiram-se o 7 de espadas e o 7 de paus, e ficam 30.',
        'Distribuem-se todas as cartas. Cada Valete que você leva conta contra você, e a partida termina quando alguém chega ao limite (−10 se não escolher outro). Ganha quem tiver mais pontos.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai quem vem depois de quem dá. É obrigatório seguir o naipe que saiu; se não puder, pode jogar qualquer carta. Ganha a carta mais alta do naipe que saiu, e quem ganha sai na seguinte.',
        'Variante (opção «Ordem antiga»): o Ás fica abaixo do Valete (Rei, Dama, Valete, Ás, 10, 9, 8 e 7), então os Valetes ganham mais vazas. E quem não tem o naipe que saiu tem que jogar um Valete se tiver: primeiro o de espadas, depois qualquer outro. Só sem Valetes você pode jogar o que quiser, e então todos sabem que não lhe resta nenhum.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os Valetes',
      texto: [
        'Cada Valete que você ganha custa 1 ponto, e o Valete de espadas, o «Polignac», custa 2. A mão termina assim que os quatro Valetes tiverem sido ganhos.',
      ],
      ejemplo: 'sotas',
    },
    {
      titulo: 'O general',
      texto: [
        'Antes da primeira vaza, começando por quem sai, cada jogador pode anunciar que vai ganhar todas as vazas. Quem anuncia primeiro sai.',
        'Se ganhar todas, cada um dos outros marca −5. Assim que perder uma, a mão termina e ele marca −5. Nessa mão os Valetes não contam.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Quando ficar sem o naipe, livre-se primeiro do Valete de espadas e depois dos outros Valetes.',
        'Saia com cartas baixas dos seus naipes curtos e não ganhe uma vaza com um Valete se puder evitar. Anuncie o general só se as suas cartas forem as mais altas de cada naipe.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo francês do século XIX que leva o nome de Jules de Polignac, ministro de Carlos X. Conta-se que o nome era uma piada: o ministro seria o Valete de espadas, a carta que ninguém quer.',
      ],
    },
  ],

  sheepshead: [
    {
      titulo: 'O objetivo',
      texto: [
        'O grande jogo de vazas de Wisconsin, para cinco. Joga-se com 32 cartas, do 7 ao Ás, que valem Ás 11, 10 10, Rei 4, Dama 3 e Valete 2 (120 ao todo).',
        'Jogam-se 10 mãos e ganha quem tiver mais pontos no final.',
      ],
    },
    {
      titulo: 'O trunfo',
      texto: [
        'Há 14 trunfos: as quatro Damas (paus, espadas, copas e ouros), os quatro Valetes na mesma ordem e os ouros (Ás, 10, Rei, 9, 8 e 7).',
        'Nos outros naipes a ordem é Ás, 10, Rei, 9, 8 e 7.',
      ],
      ejemplo: 'triunfos',
    },
    {
      titulo: 'Tomar e enterrar',
      texto: [
        'Cada um recebe 6 cartas e 2 ficam viradas para baixo: o blind. Por turnos, cada jogador o pega ou passa. Quem o pega é o picker: fica com as 2 cartas e enterra outras 2, que contam para ele.',
        'O seu parceiro é quem tem o Valete de ouros, e ninguém sabe até ele ser jogado. Se o picker o tiver, joga sozinho.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'É obrigatório seguir o naipe que saiu; todos os trunfos contam como um naipe. Se não puder, pode jogar qualquer carta. Não é obrigatório ganhar nem cortar.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'O lado do picker ganha com 61 ou mais: o picker marca +2, o parceiro +1 e cada adversário −1. Com 91 ou mais (schneider) dobra, e com todas as vazas (schwarz), triplica.',
        'Se perder, o picker marca −4, o parceiro −2 e cada adversário +2, o dobro com 30 ou menos e o triplo sem vazas. Sozinho, o picker leva a sua parte e a do parceiro.',
      ],
    },
    {
      titulo: 'O leaster',
      texto: [
        'Se ninguém pega, cada um joga por si e ganha quem fizer menos pontos com pelo menos uma vaza: marca +4 e os outros −1. O blind vai para quem ganhar a última vaza.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É a versão americana do Schafkopf bávaro, levada aos Estados Unidos pelos imigrantes alemães no século XIX. É muito popular em Wisconsin, onde se organizam torneios.',
      ],
    },
  ],

  tysiacha: [
    {
      titulo: 'O objetivo',
      texto: [
        'O grande jogo de vazas para três da Rússia, da Polônia e da Ucrânia. Joga-se com 24 cartas: Ás, 10, Rei, Dama, Valete e 9 de cada naipe, que valem 11, 10, 4, 3, 2 e 0 (120 ao todo).',
        'Ganha quem, como declarante, cumprir o contrato e chegar a 1000 pontos.',
      ],
      ejemplo: 'valores',
    },
    {
      titulo: 'O leilão',
      texto: [
        'Cada um recebe 7 cartas e 3 ficam viradas para baixo: o prikup. Quem vem depois de quem dá abre com 100; depois cada um sobe de 5 em 5 ou passa, e quem passa não volta.',
        'Para licitar mais de 120 é preciso ter um casamento (o Rei e a Dama de um naipe).',
      ],
    },
    {
      titulo: 'O prikup e o contrato',
      texto: [
        'Quem ganha o leilão mostra o prikup, fica com ele e dá uma carta a cada adversário. Depois pode subir o contrato, até 120 mais o valor dos seus casamentos.',
      ],
    },
    {
      titulo: 'Vazas e casamentos',
      texto: [
        'Sai o declarante. É obrigatório seguir o naipe; sem ele, é preciso jogar trunfo se houver. Não é obrigatório ganhar a vaza.',
        'No começo não há trunfo. Se você já ganhou uma vaza e sai com o Rei ou a Dama de um casamento, canta-o: copas 100, ouros 80, paus 60 e espadas 40, e o seu naipe passa a ser trunfo.',
      ],
      ejemplos: ['matrimonios', 'baza'],
    },
    {
      titulo: 'Os pontos',
      texto: [
        'O declarante soma as suas cartas e casamentos: se chega ao contrato, marca-o, e se não, subtrai-o. Os adversários marcam os seus, arredondados a 5.',
        'Quem chega a 880 sobe no barril: a partir daí só marca ganhando um contrato que o leve a 1000. Se não conseguir em 3 mãos, cai para 760.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Os casamentos dão muitos pontos: dê lance com força se tiver um, e procure ganhar cedo uma vaza para poder cantá-lo.',
        'Dê aos adversários as suas cartas mais fracas, os noves e os Valetes soltos.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'É um jogo russo e ucraniano de vazas e cantos. «Tysiacha» quer dizer «mil», os pontos que é preciso fazer para ganhar. É parente do Sixty-Six.',
      ],
    },
  ],

  ecarte: [
    {
      titulo: 'O objetivo',
      texto: [
        'O clássico francês de vazas para dois, com 32 cartas (do 7 ao Ás). Cada mão tem só 5 vazas: quem faz 3 ganha a mão. Quem chegar primeiro a 5 pontos ganha a partida.',
        'Em cada naipe, a ordem é Rei, Dama, Valete, Ás, 10, 9, 8 e 7: o Ás fica entre o Valete e o 10.',
      ],
      ejemplo: 'orden',
    },
    {
      titulo: 'A distribuição',
      texto: [
        'Cada um recebe 5 cartas e se vira a seguinte: é a vira, e o seu naipe é o trunfo. Se a vira é um Rei, quem dá marca 1 ponto.',
      ],
    },
    {
      titulo: 'Propor ou jogar',
      texto: [
        'Quem não dá (o mão) pode propor uma troca de cartas ou jogar. Se propõe, o outro aceita ou recusa.',
        'Se aceita, o mão descarta de 1 a 5 cartas e compra outras tantas, e depois quem dá troca as que quiser. Então o mão pode propor de novo, enquanto houver talão.',
      ],
    },
    {
      titulo: 'Jogar de mão',
      texto: [
        'Se o mão joga sem propor, ou quem dá recusa a primeira proposta, joga «de mão»: tem certeza da sua mão.',
        'Se depois não fizer 3 vazas, o outro marca 2 pontos em vez de 1.',
      ],
    },
    {
      titulo: 'As vazas',
      texto: [
        'Sai o mão. É obrigatório seguir o naipe e, se puder, ganhar a vaza. Se ficar sem o naipe, é preciso cortar se puder.',
        'Quem tem o Rei de trunfo o anuncia ao jogar a primeira carta e marca 1 ponto.',
      ],
      ejemplo: 'baza',
    },
    {
      titulo: 'Os pontos',
      texto: [
        'Quem faz 3 ou 4 vazas marca 1 ponto (2 se o outro jogou de mão). Com as 5 vazas, o vole, 2 pontos.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Com três trunfos, ou com trunfos altos e um Rei, jogue de mão: o adversário não poderá melhorar a dele.',
        'Ao trocar, fique com os trunfos e os Reis e solte o resto.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'Nasceu na França no começo do século XIX e se espalhou pela Europa com o exército de Napoleão. Era o jogo da moda nos salões parisienses. O nome vem de «écarter», descartar.',
      ],
    },
  ],

  casitaRobada: [
    {
      titulo: 'O objetivo',
      texto: [
        'Um jogo de capturar, de 2 a 4 jogadores, com o baralho espanhol de 40 cartas. Ganha quem terminar com mais cartas na sua casinha, o monte do que já levou.',
      ],
    },
    {
      titulo: 'A distribuição',
      texto: [
        'Põem-se 4 cartas viradas para cima na mesa e distribuem-se 3 a cada jogador. Quando todos ficam sem cartas, distribuem-se outras 3, até o baralho acabar.',
      ],
    },
    {
      titulo: 'Levar cartas',
      texto: [
        'No seu turno você joga uma carta. Leva todas as cartas da mesa do mesmo número e as põe na sua casinha com a sua por cima, virada para cima. Se não levar nada, a sua carta fica na mesa.',
      ],
      ejemplo: 'captura',
    },
    {
      titulo: 'Roubar a casinha',
      texto: [
        'Se a carta de cima da casinha de um adversário tem o mesmo número que a que você joga, pode roubar a casinha inteira dele: ela passa para a sua, com a sua carta por cima.',
      ],
      ejemplo: 'robo',
    },
    {
      titulo: 'O final',
      texto: [
        'Quando o baralho e as mãos acabam, as cartas que restam na mesa vão para o último que levou cartas. Ganha quem tiver mais cartas na sua casinha.',
      ],
    },
    {
      titulo: 'Dicas',
      texto: [
        'Cuidado com a carta de cima da sua casinha: se ainda faltam sair outras desse número, podem roubá-la.',
        'Quando não levar nada, deixe na mesa uma carta de um número que já saiu muito: é mais difícil alguém levá-la.',
      ],
    },
    {
      titulo: 'Um pouco de história',
      plegada: true,
      texto: [
        'A Casita robada («casinha roubada») é um jogo tradicional de baralho espanhol com o qual muitas crianças da Espanha e da América Latina aprendem a jogar cartas. A sua origem é desconhecida; joga-se em casa e passa dos adultos às crianças, com pequenas variações conforme a família e o país.',
      ],
    },
  ],
} as const;
