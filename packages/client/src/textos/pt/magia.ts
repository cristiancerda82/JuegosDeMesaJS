import type { Ejemplos } from '../../magia/ejemplos';

/** Português: os truques de mágica, os passos de «Faça mágica» e os guias de «Aprenda o truque». */
export const MAGIA = {
  hazmeMagia: 'Faça mágica',
  aprende: 'Aprenda o truque',
  ver: 'Abrir',
  baraja: 'Baralho',
  barajas: { espanola: 'Espanhol', francesa: 'Francês' },
  sigue: 'Continuar',
  otraVez: 'De novo',
  noEra: 'Não era a minha carta',
  tocaParaVer: 'Toque para olhar',
  tocaParaTapar: 'Toque para cobrir',
  delMago: 'Minha',
  tuya: 'Sua',
  izquierda: 'Esquerda',
  derecha: 'Direita',
  cartasN: (n: number) => (n === 1 ? '1 carta' : `${n} cartas`),
  letrasN: (n: number) => (n === 1 ? '1 letra' : `${n} letras`),
  dondeCortar: 'Onde cortar',
  cortarAqui: (n: number) => `Cortar aqui (${n})`,
  pasarUna: 'Passar uma carta para baixo',
  repartirUna: 'Dar uma carta',
  pasadas: (n: number) => `Cartas passadas: ${n}`,
  darUna: 'Dar uma carta',
  mezclar: 'Embaralhar',
  secciones: {
    efecto: 'O efeito',
    necesario: 'O que é preciso',
    pasos: 'Passo a passo',
    secreto: 'O segredo',
    consejos: 'Dicas',
  },

  trucos: {
    afinidad: {
      nombre: 'Afinidade de números',
      desc: 'Você faz uma conta simples com a sua carta e eu adivinho as duas cartas da mesa.',
      repartir:
        'Embaralho e dou duas cartas sem figuras, viradas para baixo. A da esquerda é minha; a da direita é sua: toque nela para olhá-la sem que eu veja.',
      cuenta: (clave: number) =>
        `Faça esta conta com o valor da sua carta (o ás vale 1): multiplique por 2, some 2, multiplique o resultado por 5 e subtraia ${clave}, um número que acabou de me ocorrer. Escreva o resultado.`,
      resultado: 'Seu resultado',
      descubre: (numero: number, espectador: number, mago: number) =>
        `Com ${numero} está claro: a sua carta é um ${espectador} e a minha, um ${mago}.`,
      noSale: (numero: number) =>
        `Com ${numero} não me sai nenhuma carta: algum passo da conta não saiu como devia. Tente de novo, com calma.`,
      fallo:
        'Revise a conta: o valor da sua carta vezes 2, mais 2, tudo vezes 5 e menos o número que eu disse. Se um passo for pulado, o resultado já não tem a sua carta nas dezenas.',
      explicacion: {
        efecto:
          'Você dá duas cartas sem figuras, uma para você e outra para um espectador, que olha a sua sem mostrar. Depois de uma conta simples ele diz um número, e você adivinha as duas cartas de uma vez.',
        necesario:
          'Um baralho (as figuras são separadas ao dar as cartas) e papel e lápis ou uma calculadora para o espectador.',
        pasos: [
          'Embaralhe e dê duas cartas viradas para baixo. Se sair uma figura, separe-a e dê outra. Uma é sua e a outra, do espectador.',
          'Olhe a sua carta com discrição, como quem confere que não é uma figura, e lembre o valor.',
          'Peça ao espectador que olhe a dele e faça, sem dizer nada, esta conta: o valor da carta vezes 2, mais 2, e o resultado vezes 5.',
          'Diga a ele que subtraia o número-chave: 10 menos o valor da sua carta. Apresente-o como um número que lhe ocorre na hora.',
          'Peça o resultado. O algarismo das dezenas é a carta dele e o das unidades, a sua. Anuncie as duas e vire-as.',
        ],
        secreto: (e: Ejemplos['afinidad']) => [
          'Multiplicar por 2 e depois por 5 é multiplicar por 10: o valor da carta dele passa para as dezenas. Os 2 que ele soma, multiplicados por 5, acrescentam 10; ao subtrair «10 menos a sua carta», esses 10 saem e nas unidades fica só a sua carta.',
          `Exemplo: o espectador tem um ${e.espectador} e você um ${e.mago}, então o número-chave é ${e.clave}. ${e.espectador} × 2 = ${e.doble}; + 2 = ${e.suma}; × 5 = ${e.por5}; − ${e.clave} = ${e.resultado}. Dezenas: ${e.espectador}; unidades: ${e.mago}.`,
        ],
        consejos: [
          'Não diga que o número-chave depende da sua carta: diga-o como se o escolhesse ao acaso.',
          'Ao repetir o truque, o número-chave muda a cada vez, e ninguém percebe a relação.',
          'Se as unidades do resultado não forem a sua carta, o espectador errou a conta: peça que a refaça com calma.',
        ],
      },
    },

    piano: {
      nombre: 'O piano',
      desc: 'Uma carta ímpar passa sozinha de um monte para o outro.',
      colocar:
        'Coloco quinze cartas como se fossem as teclas de um piano: sete pares, que são pares, e uma carta solta, que é ímpar.',
      suelta: 'Solta',
      elegir:
        'Separei cada par, uma carta para cada lado: dois montes de sete. Em qual monte ponho a carta solta? Toque em um.',
      pasar: (lado: string, otro: string) =>
        `A carta solta está no monte da ${lado}. Agora, sem tocá-la, faço-a passar para o monte da ${otro}… Pronto!`,
      contar: 'Contar os montes',
      final: (lado: string, otro: string) =>
        `Contando de dois em dois, no monte da ${lado}, onde você pôs a carta solta, os pares saem certos. No da ${otro} sobra uma: a carta solta passou para lá.`,
      sobra: 'Sobra',
      resultado: (parejas: number, sobra: boolean) =>
        sobra ? `${parejas} pares e sobra uma` : `${parejas} pares certos`,
      explicacion: {
        efecto:
          'Uma carta viaja sozinha de um monte para outro: o espectador decide onde você a põe e, ao contar os montes, ela está no outro.',
        necesario: 'Quinze cartas quaisquer.',
        pasos: [
          'Peça ao espectador que apoie as mãos na mesa, como se fosse tocar piano. Coloque entre os dedos dele sete pares de cartas, dizendo a cada vez «duas cartas, par», e no último espaço uma só: «uma carta, ímpar».',
          'Retire os pares um a um e separe cada um em dois montes, uma carta para cada lado, dizendo «par» a cada vez. Ficam dois montes de sete.',
          'Pergunte em qual monte vai a carta solta e ponha-a em cima desse.',
          'Faça o passe mágico: um gesto, um sopro… A carta passa para o outro monte.',
          'Conte de dois em dois o monte onde ele pôs a carta: os pares saem certos. Conte o outro: sobra uma. A carta ímpar está lá!',
        ],
        secreto: (e: Ejemplos['piano']) => [
          'O monte que recebe a carta solta não fica ímpar: tinha sete cartas e, com a solta, passa a ter oito, que é par. O outro continua com sete, que é ímpar.',
          `Exemplo: os dois montes têm ${e.monton} cartas. Com a solta, um passa a ${e.conSuelta}: ${e.justas} pares certos. O outro dá ${e.otro} pares e sobra uma. Como ao separá-las você diz «par» com cada par, o espectador acredita que os dois montes são pares.`,
        ],
        consejos: [
          'Insista em que cada par é «par» e a solta é «ímpar»: assim o espectador supõe que os montes são pares.',
          'Conte devagar e em voz alta, «um par, dois pares…», para que a carta que sobra chame a atenção no fim.',
        ],
      },
    },

    simpaticas: {
      nombre: 'Cartas simpáticas',
      desc: 'Você esconde duas cartas com números que só você sabe, e elas acabam juntas.',
      cortar: 'Corte o baralho em dois maços: escolha onde com a barra e toque em «Cortar aqui».',
      elegir: 'Escolha uma carta de cada maço e olhe: toque nela para virá-la.',
      paquete: (n: number) => `Maço ${n}`,
      repartir: (n: number) =>
        `Maço ${n}: separo a sua carta. Pense em um número de 1 a 12 e dê na mesa tantas cartas quanto o seu número, uma a uma.`,
      ponerEncima: 'Pôr em cima a sua carta e o resto',
      contar: (n: number) =>
        `A sua carta e o resto do maço ${n} já estão em cima. Agora conte o maço inteiro, carta a carta, em outro monte.`,
      contarPaquete: 'Contar o maço',
      pasar: (n: number) =>
        `Para compensar o seu número, passe de cima para baixo do maço ${n} tantas cartas quanto o número que você pensou.`,
      echar:
        'Dê cartas do maço 1 sobre o maço 2, uma a uma, até onde quiser (pelo menos uma). As que sobrarem ficam de lado.',
      echarUna: 'Dar uma carta',
      cortes: 'Corte o baralho quantas vezes quiser.',
      extender: 'Abrir o baralho',
      final:
        'Procure as suas duas cartas: estão juntas! Se uma for a primeira e a outra a última, também estão, porque o baralho é um círculo: corte de novo e você verá.',
      cortarOtra: 'Cortar de novo',
      fallo:
        'O que costuma falhar é passar para baixo um número diferente do que você deu nesse mesmo maço. Em cada maço tem de ser o mesmo número.',
      explicacion: {
        efecto:
          'O espectador escolhe duas cartas em dois maços e as esconde ele mesmo, contando com números que só ele sabe. No fim, as duas aparecem juntas.',
        necesario: 'Um baralho completo.',
        pasos: [
          'O espectador corta o baralho em dois maços mais ou menos iguais, escolhe uma carta de cada um e olha as duas.',
          'Com o primeiro maço: pensa em um número de 1 a 12, dá na mesa tantas cartas, uma a uma, põe em cima a sua carta e em cima o resto do maço.',
          'Depois conta esse maço inteiro carta a carta em outro monte e, para «compensar» o número, passa de cima para baixo tantas cartas quanto o número que pensou.',
          'Repete o mesmo com o segundo maço e a sua carta, com o mesmo número ou com outro.',
          'Agora dá cartas do primeiro maço sobre o segundo, uma a uma, até onde quiser (pelo menos uma). As que sobram ficam de lado.',
          'Corta o baralho quantas vezes quiser, abre-o com as faces para cima e procura as suas duas cartas: estão juntas.',
        ],
        secreto: (e: Ejemplos['simpaticas']) => [
          'Dar cartas em um monte inverte a ordem delas, e contar o maço inteiro a inverte de novo. Assim, depois de contar, a carta escolhida tem em cima tantas cartas quanto o número pensado, e ao passá-las para baixo ela fica em cima do maço.',
          `Exemplo: com o número ${e.numero}, a carta fica embaixo de ${e.numero} cartas dadas; ao contar o maço ela é a carta número ${e.lugar} e, ao passar ${e.numero} de cima para baixo, fica em cima. O mesmo acontece com a outra carta no seu maço.`,
          'Com as duas escolhidas em cima dos seus maços, a primeira carta dada do primeiro, que é a escolhida, cai justo sobre a escolhida do segundo. Cortar não separa duas cartas vizinhas, a não ser que uma fique a primeira e a outra a última, que também se tocam se o baralho for fechado em círculo.',
        ],
        consejos: [
          'Enquanto o espectador conta, vire de costas: assim fica claro que você não vê nada.',
          'Insista em que ele pode escolher qualquer número e parar onde quiser: quanto mais livre ele se sentir, maior a surpresa.',
          'Se ao abrir o baralho uma carta for a primeira e a outra a última, corte mais uma vez: elas aparecerão juntas.',
        ],
      },
    },

    frase: {
      nombre: 'A frase mágica',
      desc: 'Você soletra uma frase, carta a carta, e a última letra cai na sua carta.',
      repartir:
        'Dê dois montes com o mesmo número de cartas, de 1 a 10: toque no botão quantas vezes quiser, sem me dizer quantas.',
      unaACada: 'Uma carta para cada monte',
      mirar:
        'Guarde um dos montes. Olhe a carta de cima do baralho (toque nela) e depois toque em «Continuar» para pôr o outro monte em cima.',
      guardado: 'Guardado',
      deArriba: 'A de cima',
      frase:
        'Escreva uma frase de 11 a 30 letras: um ditado, o título de um filme, um nome completo…',
      tuFrase: 'Sua frase',
      ejemploFrase: 'Antes tarde do que nunca',
      corta: (letras: number) =>
        `Tem ${letras} letras: é preciso uma frase mais longa (de pelo menos 11 letras).`,
      larga: (letras: number) =>
        `Tem ${letras} letras: é preciso uma frase mais curta (de no máximo 30 letras).`,
      ensenar: (letras: number) =>
        `Mostro como se soletra: dou uma carta por letra (${letras} cartas) e as ponho de novo em cima. Agora toque em «Continuar» para pôr em cima as cartas que você guardou.`,
      deletrear: 'Agora soletre você a frase: uma carta por letra.',
      siguienteLetra: 'Próxima letra',
      final: 'A carta da última letra é a que você olhou.',
      fallo:
        'O que costuma falhar é dar montes diferentes ou não pôr em cima, no fim, todas as cartas guardadas.',
      explicacion: {
        efecto:
          'O espectador olha uma carta em segredo e diz uma frase. Ao soletrá-la carta a carta, a última letra cai justo na carta dele.',
        necesario:
          'Um baralho completo e uma frase de 11 a 30 letras: um ditado, um título, o nome de alguém.',
        pasos: [
          'De costas para você, o espectador dá dois montes com o mesmo número de cartas, de 1 a 10, uma carta para cada monte.',
          'Guarda um dos montes no bolso. Olha a carta de cima do resto do baralho, memoriza e põe o outro monte em cima.',
          'Peça uma frase de 11 a 30 letras. Para «mostrar como se soletra», dê você uma carta por letra em um monte e ponha esse monte de novo em cima do baralho.',
          'Peça que ele ponha em cima as cartas que guardou no bolso.',
          'Agora ele soletra a frase, uma carta por letra, e vira a da última letra: é a dele.',
        ],
        secreto: (e: Ejemplos['frase']) => [
          'Em cima da carta vista há tantas cartas quanto as que o espectador guardou. Quando você dá uma carta por letra, a ordem se inverte, e a carta vista fica a essa mesma distância do fim do monte. Quando o espectador põe em cima as cartas guardadas, elas compensam justo essa distância: a carta vista fica no lugar do número de letras.',
          `Exemplo: ele guarda ${e.apartadas} cartas, então a carta vista é a número ${e.lugarVista}. Com uma frase de ${e.letras} letras, depois que você dá as cartas ela fica na número ${e.tras} e, ao pôr em cima as ${e.apartadas} guardadas, na número ${e.letras}: a da última letra.`,
          'Por isso a frase precisa ter mais letras do que cartas guardadas: com pelo menos 11 letras e montes de no máximo 10 cartas, sempre dá certo.',
        ],
        consejos: [
          'Não pergunte quantas cartas ele guardou: o truque funciona sem saber.',
          'Soletre a frase em voz alta ao dar as cartas, como se fosse uma fórmula mágica.',
          'Os espaços e os sinais não contam: só as letras.',
        ],
      },
    },

    tresPaquetes: {
      nombre: 'Os três maços',
      desc: 'Você pensa em uma carta, perde-a no baralho e eu a encontro com um só número.',
      cortar:
        'Corte o baralho em três maços. Primeiro corte: escolha onde e toque em «Cortar aqui».',
      cortarOtra: 'Agora corte o resto para fazer o segundo e o terceiro maço.',
      paquete: (n: number) => `Maço ${n}`,
      elegir: 'Escolha um dos três maços.',
      pensar: 'Olhe as cartas do seu maço e pense em uma, sem tocá-la. Depois embaralhe o maço.',
      mezclado: 'Maço embaralhado. Toque em «Continuar» para dar as cartas.',
      tuPaquete: 'Seu maço',
      repartir:
        'Dê as cartas do seu maço uma a uma: olhe cada uma e repare em que lugar sai a sua carta. Eu só olho a primeira.',
      juntar:
        'Coloquei o seu monte entre os outros dois maços. Corte o baralho quantas vezes quiser.',
      lugar: 'Em que lugar saiu a sua carta?',
      final: (lugar: number) => `Saiu no lugar ${lugar}… A sua carta é esta.`,
      fallo: 'O que costuma falhar é contar errado o lugar: a primeira carta que sai é a número 1.',
      explicacion: {
        efecto:
          'O espectador pensa em uma carta de um maço, embaralha-o e o perde no baralho. Sabendo só em que lugar saiu a carta dele, você a encontra.',
        necesario: 'Um baralho completo.',
        pasos: [
          'O espectador corta o baralho em três maços e escolhe um.',
          'Olha as cartas desse maço, pensa em uma e o embaralha bem.',
          'Dá as cartas do maço uma a uma em um monte virado para baixo, olhando cada carta antes de pousá-la para ver em que lugar sai a dele. Você olha só a primeira carta que sai: é a sua carta-chave. Depois desvie o olhar.',
          'Ele põe o seu monte entre os outros dois maços e corta o baralho quantas vezes quiser.',
          'Pergunte em que lugar saiu a carta dele. Abra o baralho com as faces para cima e procure a sua chave: se saiu no lugar N, a carta dele está N − 1 cartas acima da chave, em direção ao topo do baralho.',
        ],
        secreto: (e: Ejemplos['tresPaquetes']) => [
          'Ao dar o maço em um monte, a ordem se inverte: a primeira carta que sai, a chave, fica embaixo de todas, e a que saiu no lugar N fica N − 1 cartas acima dela. Pôr o monte no baralho e cortar não muda a ordem das cartas em círculo, então elas continuam à mesma distância.',
          `Exemplo: a carta dele saiu no lugar ${e.lugar}; no baralho, ela está ${e.encima} cartas acima da sua carta-chave.`,
          'Se depois de cortar a chave ficar no topo, continue contando a partir de baixo do baralho: é como se fosse um círculo.',
        ],
        consejos: [
          'Olhe a primeira carta com naturalidade, enquanto explica o que ele tem de fazer, e depois desvie o olhar.',
          'Abra o baralho com as faces para cima «para sentir a carta»: assim você encontra a chave sem que se perceba.',
        ],
      },
    },

    siemprePosible: {
      nombre: 'Um truque sempre possível',
      desc: 'Você embaralha e corta como quiser, e mesmo assim a sua carta aparece em cima ou embaixo.',
      pensar: 'Já olhei a minha carta-guia. Pense em uma carta e tire-a do baralho: toque nela.',
      arriba: (n: number) => `Embaralhe as ${n} cartas de cima e deixe-as onde estavam.`,
      encima: 'Ponha a sua carta em cima do baralho.',
      ponerla: 'Pôr a minha carta em cima',
      abajo: (n: number) => `Agora embaralhe as ${n} cartas de baixo e ponha-as em cima de tudo.`,
      mezclarAbajo: 'Embaralhá-las e pô-las em cima',
      cortes: 'Corte o baralho quantas vezes quiser.',
      decir:
        'Procuro a minha carta-guia e corto… Pronto. Diga: em que carta você pensou? Toque nela.',
      final: (arriba: boolean) =>
        arriba ? 'A sua carta está em cima do baralho.' : 'A sua carta está embaixo do baralho.',
      noEsta:
        'A sua carta não está nem em cima nem embaixo: algum passo não saiu como devia. Estas são as duas cartas das pontas.',
      laDeArriba: 'Em cima',
      laDeAbajo: 'Embaixo',
      explicacion: {
        efecto:
          'O espectador pensa em uma carta, esconde-a ele mesmo, embaralha partes do baralho e corta. Mesmo assim, você encontra a carta dele em cima ou embaixo do baralho.',
        necesario: 'Um baralho completo, de 40 ou de 52 cartas.',
        pasos: [
          'Antes de começar, olhe com discrição a carta do meio do baralho, contando de baixo (a número 20 no de 40 e a número 26 no de 52): é a sua carta-guia.',
          'Abra o baralho com as faces para cima; o espectador pensa em uma carta e a tira.',
          'Ele embaralha a quarta parte de cima (10 cartas no de 40, 13 no de 52), deixa-a onde estava e põe em cima a sua carta.',
          'Ele embaralha a quarta parte de baixo, põe-na em cima de tudo e corta quantas vezes quiser.',
          'Procure a guia olhando as cartas e corte de modo que embaixo dela fiquem tantas cartas quanto no começo (19 no de 40, 25 no de 52).',
          'Pergunte em que carta ele pensou: é a de cima ou a de baixo. Olhe as duas com discrição e mostre a certa.',
        ],
        secreto: (e: Ejemplos['siemprePosible']) => [
          'O que o espectador embaralha está longe da guia, então as cartas em volta dela não se movem. Passar o grupo de baixo para cima de tudo é como cortar: não muda a ordem das cartas em círculo. Assim, a carta pensada fica justo onde, no começo, se encontravam a última carta e a primeira. Ao cortar para que a guia volte a ter embaixo tantas cartas quanto no começo, esse ponto volta a ser o topo e o fundo.',
          `Exemplo: com ${e.cartas} cartas, a guia é a número ${e.lugar} de baixo para cima, e embaralham-se ${e.tercio} cartas em cima e ${e.tercio} embaixo. Você corta para deixar ${e.debajo} cartas embaixo da guia: se a carta pensada estava acima da guia, fica em cima; se estava abaixo, embaixo.`,
          'Se o espectador pensou justo na sua carta-guia, você saberá ao ouvi-la: procure-a e tire-a de onde estiver.',
        ],
        consejos: [
          'Olhe a guia enquanto acerta o baralho, antes que alguém pense em um truque.',
          'Procure a guia como se procurasse a carta do espectador «por intuição».',
          'Pergunte a carta antes de mostrar qualquer coisa e olhe as duas das pontas com discrição.',
        ],
      },
    },

    hazLoMismo: {
      nombre: 'Faça o mesmo que eu',
      desc: 'Dois baralhos, uma carta escolhida em cada um separadamente… e são a mesma.',
      mezclar:
        'Este é o seu baralho, o de verso azul, e este o meu, o vermelho. Embaralhe o seu; eu já embaralhei o meu.',
      cambiar: 'Agora trocamos de baralho: você fica com o vermelho e eu com o azul.',
      cambiarBarajas: 'Trocar de baralho',
      tuBaraja: 'Seu baralho',
      miBaraja: 'Meu baralho',
      mirar:
        'Olhe uma carta do meio do baralho vermelho (toque nela) e ponha-a em cima. Eu faço o mesmo com o azul.',
      ponerla: 'Pô-la em cima',
      cortes: 'Corte o seu baralho quantas vezes quiser; eu corto o meu.',
      cambiarOtra: 'Trocar de novo',
      laQueTienes: 'O que você tem',
      laQueTengo: 'O que eu tenho',
      buscar:
        'Agora você tem de novo o azul. Procure nele a carta que olhou e toque nela; eu tiro uma do vermelho.',
      iguales: 'As duas cartas são iguais! Fizemos o mesmo.',
      distintas: 'As cartas não são iguais: algum passo não saiu como devia.',
      laTuya: 'A sua',
      laMia: 'A minha',
      fallo:
        'O que costuma falhar é procurar no baralho azul uma carta diferente da que você olhou no vermelho.',
      explicacion: {
        efecto:
          'Cada um escolhe uma carta de um baralho diferente, sem saber a do outro. Ao virá-las, são a mesma.',
        necesario: 'Dois baralhos iguais com versos de cores diferentes.',
        pasos: [
          'Dê um baralho ao espectador e fique com o outro. Cada um embaralha o seu.',
          'Troque de baralho com o espectador. Ao entregar o seu, olhe com discrição a carta de baixo: é a sua carta-chave.',
          'Cada um olha uma carta do meio do baralho que tem, põe-na em cima e corta várias vezes. Faça o mesmo, embora não precise lembrar a sua carta.',
          'Troquem de baralho de novo. Peça ao espectador que procure, no baralho que tem agora, a carta que olhou e a tire virada para baixo.',
          'No outro, procure a sua carta-chave: a que vem logo depois, embaixo dela, é a carta dele. Tire-a virada para baixo.',
          'Virem as duas ao mesmo tempo: são iguais.',
        ],
        secreto: (e: Ejemplos['hazLoMismo']) => [
          'Ao pôr a carta em cima, o espectador a deixa logo depois da última carta, a sua chave, se pensarmos no baralho como um círculo. Cortar não rompe esse círculo: a carta dele continua colada à chave por mais que ele corte.',
          `Exemplo: mesmo que ele corte ${e.cortes} vezes, ao procurar a sua chave a carta dele é a que vem logo depois.`,
          'Como os dois baralhos têm as mesmas cartas, a que ele procura em um é igual à que você tira do outro.',
        ],
        consejos: [
          'Peça uma carta do meio: nem a de cima nem a de baixo.',
          'Faça o mesmo que ele, com a mesma seriedade, passo a passo: o título do truque é metade do efeito.',
        ],
      },
    },

    transmision: {
      nombre: 'Transmissão mental',
      desc: 'Você pensa em uma carta enquanto eu as mostro e eu paro justo nela.',
      paquete: 'Com quantas cartas fazemos?',
      ensenar: 'Mostro as cartas uma a uma. Pense em uma e lembre em que lugar ela sai.',
      lugarN: (i: number, n: number) => `${i} de ${n}`,
      siguiente: 'Próxima carta',
      pasar: 'Passe de cima para baixo tantas cartas quanto o lugar da sua carta.',
      paqueteN: 'Maço',
      repartir: 'Agora dê as cartas uma a uma, viradas para baixo. Eu digo quando parar.',
      final: 'Pare! Esta é a sua carta.',
      fallo:
        'O que costuma falhar é passar um número de cartas diferente do lugar em que saiu a sua carta (a primeira que mostrei é a número 1).',
      explicacion: {
        efecto:
          'Você mostra algumas cartas uma a uma e o espectador pensa em uma e no lugar dela. Ele mesmo passa algumas cartas sem que você veja e, mesmo assim, ao dar as cartas, você para justo na dele.',
        necesario: 'Um maço de 15, 20 ou 25 cartas.',
        pasos: [
          'Mostre as cartas uma a uma, passando-as de uma mão para a outra sem mudar a ordem, e peça ao espectador que pense em uma e lembre em que lugar ela sai.',
          'Ao chegar à sétima, à oitava ou à nona (você escolhe), deixe na mesa as cartas já mostradas, sem mudar a ordem. Continue mostrando as outras e conte-as em segredo: esse número é a sua conta. Ponha-as em cima das da mesa.',
          'Dê o maço ao espectador e peça que ele passe, de cima para baixo, tantas cartas quanto o lugar da carta dele, sem que você veja.',
          'Pegue o maço e dê as cartas uma a uma, viradas para baixo, contando em silêncio. Ao chegar à sua conta, pare: essa é a carta dele.',
        ],
        secreto: (e: Ejemplos['transmision']) => [
          'Deixar embaixo as primeiras cartas mostradas é como passá-las de cima para baixo. Quando o espectador passa tantas cartas quanto o lugar da carta dele, ela sempre acaba no mesmo lugar: o da sua conta, que é o número de cartas que você mostrou depois de deixar as primeiras.',
          `Exemplo: em um maço de ${e.cartas}, você mostra ${e.antes}, deixa-as na mesa e conta as outras: a sua conta é ${e.cuenta}. Se ele pensar na carta do lugar ${e.lugar}, depois de passar ${e.lugar} cartas a carta dele é a número ${e.cuenta}; com qualquer outra, o mesmo.`,
        ],
        consejos: [
          'Mude quantas cartas mostra antes de contar (sete, oito ou nove) a cada vez que repetir o truque: assim a sua conta não é sempre a mesma.',
          'Dê as cartas devagar, como se sentisse a carta, e pare com decisão.',
        ],
      },
    },
  },
};
