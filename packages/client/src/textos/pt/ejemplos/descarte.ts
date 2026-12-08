/** Textos dos exemplos do guia (`ayuda/ejemplos/descarte.ts`), por jogo e exemplo. */
export const DESCARTE = {
  eleusis: {
    jugar: {
      descripcion:
        'Com a regra «Alternar vermelho e preto», depois do 4 de espadas vale o 7 de copas e não o 9 de paus.',
      etiquetas: ['Anterior', 'Certa', 'Rejeitada'],
    },
    deducir: {
      descripcion:
        'Depois do 4 de espadas jogou-se o 7 de copas, que foi certo, e o 9 de paus, que foi rejeitado. Das regras simples, só restam duas possíveis.',
      titulo: 'As regras simples',
      posible: 'Ainda é possível',
      descartada: 'Descartada',
    },
  },
  tamalou: {
    poderes: {
      descripcion: 'O que deixa fazer cada carta comprada do monte e descartada sem a trocar.',
      poder: {
        mirar: 'Espreitar uma sua',
        espiar: 'Espiar uma de um rival',
        intercambiar: 'Trocar com um rival',
        ninguno: 'Sem poder',
      },
    },
    puntos: {
      descripcion: 'Canta quem soma 8, mas um rival soma 5: quem canta leva 10 de castigo.',
      titulo: 'O que conta cada um',
      jugadores: ['Canta', 'Rival 1', 'Rival 2', 'Rival 3'],
      fila: (quien: string, suma: number) => `${quien} (soma ${suma})`,
    },
  },
  ochoLoco: {
    jugar: {
      descripcion:
        'O 9 de copas está em cima: valem o 2 de copas, o 9 de espadas e qualquer 8, mas não o 5 de espadas.',
      cartas: [
        { etiqueta: 'Em cima' },
        { etiqueta: 'Vale' },
        { etiqueta: 'Vale' },
        { etiqueta: 'Vale' },
        { etiqueta: 'Não vale' },
      ],
    },
    puntos: {
      descripcion:
        'O que vale cada carta que fica na mão: o 8 50, as figuras 10, o Ás 1 e as demais o seu número.',
    },
  },
  culo: {
    orden: {
      descripcion: 'Algumas cartas da menor à maior: o 3, o 7, o Valete, o Rei, o Ás e o 2.',
      nota: 'Da menor à maior: o 2 é a carta mais alta.',
    },
    ronda: {
      descripcion: 'Há um par de cincos na mesa e você o supera com um par de Cavalos.',
      antes: [{ nombre: 'Mesa' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Mesa' }, { nombre: 'Sua mão' }],
      explicacion:
        'Tem que jogar o mesmo número de cartas, de valor mais alto. Um 3 sozinho não supera um par.',
    },
  },
  bigTwo: {
    orden: {
      descripcion:
        'Algumas cartas da menor à maior: o 3 de ouros, o Rei de paus, o Ás de copas, o 2 de ouros e o 2 de espadas.',
      nota: 'O 2 é a carta mais alta e, entre dois dois, ganha o de espadas.',
    },
    jugadas: {
      descripcion:
        'As jogadas de cinco cartas, da maior à menor: straight flush, quadra, full house, flush e sequência.',
      filas: [
        { nombre: 'Straight flush' },
        { nombre: 'Quadra' },
        { nombre: 'Full house' },
        { nombre: 'Flush' },
        { nombre: 'Sequência' },
      ],
    },
  },
  durak: {
    defensa: {
      descripcion:
        'Com espadas de trunfo, atacam você com o 10 de ouros e você o bate com o Ás de ouros.',
      jugadas: [{ quien: 'Ataque' }, { quien: 'Defesa' }],
      porque: 'Uma carta mais alta do mesmo naipe bate o ataque.',
    },
    triunfo: {
      descripcion:
        'Com espadas de trunfo, atacam você com o Ás de copas e você o bate com o 6 de espadas.',
      jugadas: [{ quien: 'Ataque' }, { quien: 'Defesa' }],
      porque: 'Qualquer trunfo bate uma carta de outro naipe, mesmo o Ás.',
    },
  },
  cinquillo: {
    escalera: {
      descripcion: 'A sequência de copas vai do 4 ao 7: você joga o Valete de copas em cima.',
      antes: [{ nombre: 'Copas' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Copas' }, { nombre: 'Sua mão' }],
      explicacion:
        'Depois do 7 vem o Valete. O 2 de copas ainda não pode (falta o 3), e o Cavalo de ouros espera o 5 de ouros.',
    },
  },
  cuatroSeises: {
    escalera: {
      descripcion:
        'Com o baralho de 48, a sequência de ouros vai do 5 ao 7: você joga o 8 de ouros em cima.',
      antes: [{ nombre: 'Ouros' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Ouros' }, { nombre: 'Sua mão' }],
      explicacion:
        'Com o baralho de 48, depois do 7 vêm o 8 e o 9, e depois o Valete: o Valete de ouros espera o 9. O 3 de copas não pode até alguém abrir copas com o seu 6.',
    },
    fondo: {
      descripcion:
        'Uma mão de 4: cada um pôs 1 ficha no começo e outra a cada vez que passou. Você fica sem cartas sem ter passado e leva as 9 fichas do fundo.',
      titulo: 'Quantas vezes cada um passou e o que ganha ou paga',
      filas: [
        ['Você: sem cartas, sem passar', '+8'],
        ['Direita: 2 passes', '−3'],
        ['Frente: sem passar', '−1'],
        ['Esquerda: 3 passes', '−4'],
      ],
    },
  },
  sevens: {
    escalera: {
      descripcion: 'A sequência de copas vai do 6 ao 8: você joga o 9 de copas em cima.',
      antes: [{ nombre: 'Copas' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Copas' }, { nombre: 'Sua mão' }],
      explicacion:
        'Sempre a carta seguinte: o 4 de copas espera o 5, e o 5 de espadas o 7 de espadas.',
    },
  },
  mentiroso: {
    bajar: {
      descripcion: 'É a vez dos Reis e você diz que joga três: dois são Reis e o terceiro é um 4.',
      cartas: [{ etiqueta: 'Rei' }, { etiqueta: 'Rei' }, { etiqueta: 'Mentira' }],
      nota: 'Se alguém disser «Duvido!», elas são viradas: o 4 não é Rei e você leva o monte.',
    },
  },
  burro: {
    pasar: {
      descripcion: 'Você passa o 2 de paus e recebe o 7 de paus: já tem os quatro setes.',
      antes: [{ nombre: 'Sua mão' }, { nombre: 'Passam para você' }],
      despues: [{ nombre: 'Sua mão' }, { nombre: 'Você passa' }],
      explicacion: 'Com 4 cartas iguais, pare!',
    },
  },
  burroBazas: {
    baza: {
      descripcion:
        'Você sai com o 9 de copas; quem está à sua direita joga o Ás de copas, o da frente o Rei de copas e o da esquerda o 4 de copas: ganha o Rei.',
      porque:
        'Não há trunfos: ganha o Rei, o mais alto do naipe que saiu. O Ás é a carta mais baixa.',
    },
    robar: {
      descripcion:
        'Sai o 5 de ouros e você não tem ouros: compra o 2 de paus, o Valete de copas e o Cavalo de ouros, e joga o Cavalo.',
      antes: [{ nombre: 'Mesa' }, { nombre: 'Sua mão' }, { nombre: 'Monte' }],
      despues: [{ nombre: 'Mesa' }, { nombre: 'Sua mão' }, { nombre: 'Monte' }],
      explicacion:
        'Você compra até tirar uma carta do naipe que saiu e a joga; as outras que comprou ficam na sua mão.',
    },
  },
  kingsCorner: {
    pilas: {
      descripcion:
        'Você põe o 6 de paus sobre o 7 de copas e o Rei de espadas num canto vazio; o 6 de ouros não encaixa.',
      antes: [{ nombre: 'Pilha' }, { nombre: 'Canto' }, { nombre: 'Sua mão' }],
      despues: [{ nombre: 'Pilha' }, { nombre: 'Canto' }, { nombre: 'Sua mão' }],
      explicacion:
        'Um 6 preto vai sobre o 7 vermelho. O 6 de ouros é vermelho, como o 7. Os cantos só se começam com um Rei.',
    },
  },
  crapette: {
    casillas: {
      descripcion:
        'Sobre o 9 de espadas de uma casa você joga o 8 de copas da sua crapette: cor diferente e um número abaixo.',
      antes: [{ nombre: 'Casa' }, { nombre: 'Sua crapette' }],
      despues: [{ nombre: 'Casa' }, { nombre: 'Sua crapette' }],
      explicacion: 'Ao movê-lo, aparece a próxima carta da sua crapette.',
    },
    cargar: {
      descripcion:
        'A crapette do adversário tem o 8 de ouros em cima: você a carrega com o 9 de ouros que acabou de virar.',
      antes: [{ nombre: 'Crapette do adversário' }, { nombre: 'Sua carta virada' }],
      despues: [{ nombre: 'Crapette do adversário' }, { nombre: 'Sua carta virada' }],
      explicacion:
        'Mesmo naipe e um número acima ou abaixo: uma carta a mais que ele terá de colocar.',
    },
  },
  spiteMalice: {
    escaleras: {
      descripcion:
        'A pilha do centro vai do Ás ao 3: você joga o Rei de espadas como 4 e depois o 5 do seu monte.',
      antes: [{ nombre: 'Pilha do centro' }, { nombre: 'Sua mão' }, { nombre: 'Seu monte' }],
      despues: [{ nombre: 'Pilha do centro' }, { nombre: 'Sua mão' }, { nombre: 'Seu monte' }],
      explicacion:
        'O Rei vale a carta que for preciso. Ao jogar a do seu monte, aparece a seguinte.',
    },
  },
} as const;
