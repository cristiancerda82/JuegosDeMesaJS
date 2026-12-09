import type { Textos } from '../../textos';
import { plural, TU } from './comun';

const saldo = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

/** Um valor do Sete e Meio em meios pontos, com vírgula decimal: 15 → «7,5». */
const formatoValor = (medios: number) =>
  medios % 2 === 0 ? `${medios / 2}` : `${(medios - 1) / 2},5`;

/** Português: extras das paciências, Copas, Pinacle, Burro, Manilla, variantes do Tute, Burro de Bazas, Cinquillo, Quatro Seis e Sete e Meio. */
export const JUEGOS8 = {
  belleLucie: {
    rebarajar: (n: number) => `Reembaralhar (${n})`,
    merci: 'Merci',
    eligeMerci: 'Toque numa carta de baixo de um leque para colocá-la em cima',
    fundacion: (palo: string) => `Fundação de ${palo}`,
  },

  scorpion: {
    reserva: (n: number) => (n === 0 ? 'Reserva distribuída' : `Reserva: ${n} cartas`),
    repartirReserva: 'Distribuir a reserva',
  },

  canfield: {
    base: 'Base',
    reserva: (n: number) => (n === 0 ? 'Reserva vazia' : `Reserva: ${n} cartas`),
    reservaRotulo: 'Reserva',
  },

  yukon: {
    porColores: 'Cores alternadas',
    porPalo: 'Mesmo naipe',
  },

  tripeaks: {
    puntos: 'Pontos',
    racha: (n: number) => (n === 0 ? 'Sem sequência' : `Sequência ×${n}`),
    bocaAbajo: 'Carta virada para baixo',
    puntosFin: (n: number) => plural(n, 'ponto', 'pontos'),
  },

  corazones: {
    rivalN: (n: number) => `Adversário ${n}`,
    detalle: (mano: number, total: number) => `${mano} pts · total ${total}`,
    mano: (n: number) => `Mão ${n}`,
    pasasA: (quien: string) => `Você passa para ${quien}`,
    sinPase: 'Sem passe',
    rotos: 'Copas quebradas',
    elige: (quien: string) => `Escolha 3 cartas para passar a ${quien}`,
    pasar: (n: number, quien: string) => (n === 3 ? `Passar a ${quien}` : `Escolha mais ${3 - n}`),
    esperando: 'Esperando os outros passarem…',
    recibes: (quien: string) => `Você recebe de ${quien}:`,
    finMano: (n: number) => `Fim da mão ${n}`,
    jugador: 'Jogador',
    puntosMano: 'Mão',
    total: 'Total',
    luna: (quien: string) =>
      quien === TU
        ? 'Você chutou a lua! Os outros somam 26.'
        : `${quien} chutou a lua: os outros somam 26.`,
    finPartida: (n: number) => `A partida termina ao chegar a ${n} pontos.`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (menos é melhor)',
  },

  pinacle: {
    mazo: 'Monte',
    monton: 'Lixo',
    robarMazo: 'Comprar do monte',
    llevarseMonton: (carta: string, n: number) =>
      `Levar o lixo (${plural(n, 'carta', 'cartas')}, em cima ${carta})`,
    montonVacio: 'Lixo vazio',
    verMonton: (n: number) => `Ver o lixo (${n})`,
    montonTitulo: 'Cartas do lixo',
    cerrarPanel: 'Fechar',
    noMonton: 'Você não pode levar o lixo: não conseguiria baixar a carta de cima.',
    faseRobar: 'Compre do monte ou leve o lixo',
    faseBajar: 'Escolha cartas para baixar, ou uma para descartar',
    debeBajar: (carta: string) => `O primeiro que você baixar tem que levar ${carta}`,
    bajar: 'Baixar',
    descartar: 'Descartar',
    limpiar: 'Limpar seleção',
    eligeForma: 'Como você quer baixá-las?',
    noEncaja: 'Essas cartas não encaixam nessa combinação.',
    eligeExtremo: 'Para que ponta vai o curinga?',
    abajo: 'Embaixo',
    arriba: 'Em cima',
    cancelar: 'Cancelar',
    grupoDe: (numero: string, n: number) => `Grupo de ${numero} (${n} cartas)`,
    escaleraDe: (desde: string, hasta: string, palo: string) =>
      `Sequência de ${palo} do ${desde} ao ${hasta}`,
    ordenar: 'Ordenar',
    porPalo: 'Por naipe',
    porNumero: 'Por número',
    propias: (parejas: boolean) => (parejas ? 'As combinações do seu lado' : 'Suas combinações'),
    ajenas: (parejas: boolean) =>
      parejas ? 'Combinações adversárias' : 'Combinações do adversário',
    sinCombinaciones: 'Nenhuma ainda',
    conocidas: 'Levou do lixo:',
    barbele: 'Barbelé',
    barbeleDesc: 'A primeira baixada da mão tem que somar 70 ou mais.',
    avisoBarbele: (puntos: number) =>
      `Você está em barbelé e sua baixada soma ${puntos}: se descartar agora, as cartas voltam para sua mão e seu lado perde 50 pontos.`,
    descartarIgual: 'Descartar mesmo assim',
    seguirBajando: 'Continuar baixando',
    objetivo: 'a 1500',
    puntos: (n: number) => `${n} pontos`,
    mano: (n: number) => `Mão ${n}`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    roba: (quien: string) => `${quien} compra do monte`,
    seLleva: (quien: string) => `${quien} leva o lixo`,
    baja: (quien: string) => `${quien} baixa uma combinação`,
    anade: (quien: string) => `${quien} acrescenta uma carta`,
    cambia: (quien: string) => `${quien} troca um curinga`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    cierra: (quien: string) => `${quien} bateu`,
    mazoAgotado: 'O monte acabou: ninguém bate',
    enMesa: 'Na mesa',
    premioCerrar: 'Por bater',
    premioSinComodin: 'Bater sem curinga',
    premioDeGolpe: 'Bater de uma vez',
    premioCambios: 'Trocas de curinga',
    enMano: 'Cartas na mão',
    penalizacion: 'Barbelé',
    totalMano: 'Total da mão',
    acumulado: 'Acumulado',
    siguienteMano: 'Próxima mão',
    premios: {
      'pinacle-golpe': 'Pinacle de uma vez',
      pinacle: 'Pinacle',
      'ocho-limpias': '8 limpas',
      'siete-limpias': '7 limpas',
      'seis-limpias': '6 limpas',
      'ocho-iguales': '8 iguais',
      'seis-con-comodin': '6 com um curinga',
      'escalera-limpia': 'Sequência limpa',
      'escalera-un-comodin': 'Sequência com um curinga',
      'escalera-dos-comodines': 'Sequência com dois curingas',
      'escalera-sucia': 'Sequência suja',
    } as Record<string, string>,
    clasificacion: 'Pontos',
  },

  burro: {
    palabra: 'BURRO',
    /** As letras que leva, com pontos nas que faltam: 2 → «BU···». */
    letras: (n: number) => [...'BURRO'].map((l, i) => (i < n ? l : '·')).join(''),
    letrasDe: (n: number) => (n === 0 ? 'sem letras' : plural(n, 'letra', 'letras')),
    mano: (n: number) => `Mão ${n}`,
    pasasA: (quien: string) => `Você passa para ${quien}`,
    eligeCarta: (quien: string) => `Toque numa carta para passá-la a ${quien}`,
    esperando: 'Esperando os outros…',
    mePlanto: 'Parei!',
    plantado: 'Parou',
    teHasPlantado: 'Você parou: espere os outros',
    recibida: 'Recebida',
    finMano: (n: number) => `Fim da mão ${n}`,
    nula: 'Mão nula: ninguém parou em 50 trocas. Não há letras.',
    primero: (quien: string) => `${quien} parou primeiro com:`,
    orden: 'Ordem em que pararam',
    llevaLetra: (quien: string) =>
      quien === TU ? 'Você é o último: leva uma letra' : `${quien} é o último e leva uma letra`,
    letrasCol: 'Letras',
    siguienteMano: 'Próxima mão',
    librado: 'Você escapou!',
    eresBurro: 'Você é o burro!',
    esBurro: (quien: string) => `${quien} é o burro.`,
  },

  manilla: {
    triunfo: 'Trunfo',
    pinte: (carta: string) => `pinte: ${carta}`,
    mano: (nuestros: number, suyos: number) => `Mão: ${nuestros} – ${suyos}`,
    pinteFila: 'Pinte',
    pinteAnotado: (carta: string, valor: number, pareja: string) =>
      `O pinte, ${carta}, vale ${valor} para ${pareja}.`,
    pinteSinValor: (carta: string) => `O pinte, ${carta}, não vale nada.`,
    pinteDecisivo: (carta: string, pareja: string) =>
      `O pinte, ${carta}, não é marcado: daria a partida a ${pareja}, que não chegou a 36.`,
  },

  tuteGanaPierde: {
    triunfo: 'Trunfo',
    sinTriunfo: 'Sem trunfo',
    tantosCortos: (n: number) => `${n} pts`,
    cantaCuarenta: (quien: string, palo: string) =>
      `${quien} canta quarenta em ${palo}: agora são trunfo`,
    cantaVeinte: (quien: string, palo: string) => `${quien} canta vinte em ${palo}`,
    penalizados: (quienes: readonly string[]) => {
      if (quienes.length === 0) return 'Empate a três: ninguém leva a penalização';
      if (quienes.length === 1) {
        return quienes[0] === TU
          ? 'Você fica no meio: leva a penalização'
          : `${quienes[0]} fica no meio: leva a penalização`;
      }
      return `${quienes.join(' e ')} não têm o mínimo: levam a penalização`;
    },
    penalizadosCabron: (
      quienes: readonly string[],
      motivo: 'sinBazas' | 'masDeCien' | 'enMedio',
    ) => {
      if (quienes.length === 0) return 'Ninguém leva a penalização';
      const tu = quienes.length === 1 && quienes[0] === TU;
      const uno = quienes.length === 1;
      const lista = quienes.join(' e ');
      if (motivo === 'sinBazas') {
        if (tu) return 'Você não fez nenhuma vaza: leva a penalização';
        return uno
          ? `${lista} não fez nenhuma vaza: leva a penalização`
          : `${lista} não fizeram nenhuma vaza: levam a penalização`;
      }
      if (motivo === 'masDeCien') {
        if (tu) return 'Você passa de 100 pontos: leva a penalização';
        return uno
          ? `${lista} passa de 100 pontos: leva a penalização`
          : `${lista} passam de 100 pontos: levam a penalização`;
      }
      if (tu) return 'Você fica no meio: leva a penalização';
      return uno
        ? `${lista} fica no meio: leva a penalização`
        : `${lista} ficam no meio: levam a penalização`;
    },
    bazasCortas: (n: number) => (n === 1 ? '1 vaza' : `${n} vazas`),
    bazasCol: 'Vazas',
    cartasCol: 'Cartas',
    cantesCol: 'Cantos',
    ultimasCol: 'Última',
    tantosCol: 'Pontos',
    penasCol: 'Pen.',
  },

  cuarentaYTres: {
    triunfo: 'Trunfo',
    muestra: 'Vira',
    tantosCortos: (n: number) => `${n} pts`,
    saldo,
    manoDe: (n: number, total: number) => `Mão ${n} de ${total}`,
    saldoCorto: (n: number) => `saldo ${n > 0 ? `+${n}` : `−${-n}`}`,
    manosJugadas: (n: number) => `Foram jogadas as ${n} mãos da partida.`,
    tuSaldo: (n: number) => `Seu saldo: ${saldo(n)}`,
    cambiar: (carta: string) => `Trocar a vira pelo seu ${carta}`,
    cambia: (quien: string, muestra: string, entregada: string) =>
      `${quien} troca a vira: leva ${muestra} e deixa ${entregada}`,
    muestraSinCambiar: (carta: string) => `A vira, ${carta}, ficou sem trocar.`,
    muestraCambiada: (carta: string, quien: string) => `${quien} trocou a vira, ${carta}.`,
    tantosCol: 'Pontos',
    ultimasCol: 'Última',
    cobraCol: '± 43',
    saldoCol: 'Saldo',
    clasificacion: 'Saldo',
  },

  burroBazas: {
    reparte: 'Dá as cartas',
    sinCartas: 'Sem cartas',
    robo: (n: number) => `Comprou ${n}`,
    pasa: 'Passa',
    penalizacionesCortas: (n: number) => `Pen. ${n}`,
    manoN: (n: number) => `Mão ${n}`,
    tusPenalizaciones: (n: number, limite: number) =>
      `Você: ${plural(n, 'penalização', 'penalizações')} (a ${limite})`,
    robar: 'Comprar',
    pasar: 'Passar',
    debesRobar: 'Você não tem o naipe: compre até tirar uma carta desse naipe',
    debesPasar: 'Você não tem o naipe e o monte acabou: você passa',
    teHasLibrado: 'Você ficou sem cartas: espere a mão terminar',
    finMano: (n: number) => `Fim da mão ${n}`,
    esBurro: (quien: string, cartas: number) => {
      const resto = plural(cartas, 'carta', 'cartas');
      return quien === TU
        ? `Você é o burro: fica com ${resto}`
        : `${quien} é o burro: fica com ${resto}`;
    },
    sinBurro: 'Os últimos ficam sem cartas ao mesmo tempo: não há burro',
    orden: 'Ficaram sem cartas, em ordem',
    jugadorCol: 'Jogador',
    penalizacionesCol: 'Penalizações',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Penalizações',
  },

  cinquillo: {
    mesa: 'Mesa',
    paso: 'Passo',
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    juega: (quien: string, carta: string) => `${quien} joga ${carta}`,
    pasa: (quien: string) => `${quien} passa`,
    tuTurno: 'Sua vez: jogue uma carta',
    sinJugada: 'Você não tem jogada: passe',
    salidaOros: 'Sai o 5 de ouros',
    finMano: (n: number) => `Fim da mão ${n}`,
    ganaMano: (quien: string) => (quien === TU ? 'Você ficou sem cartas!' : `${quien} ganha a mão`),
    quedan: 'Restam',
    totalPartida: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos (menos é melhor)',
  },

  cuatroSeises: {
    salidaOros: 'Sai o 6 de ouros',
    pasa: (quien: string) => `${quien} passa e põe uma ficha`,
    signo: saldo,
    fondo: (n: number) => `Fundo: ${n} fichas`,
    manoDe: (n: number, total: number) => `Mão ${n} de ${total}`,
    tusFichas: (n: number) => `Suas fichas: ${saldo(n)}`,
    fichasDe: (n: number) => `${saldo(n)} fichas`,
    seLleva: (quien: string, fondo: number) =>
      quien === TU
        ? `Você ficou sem cartas e leva o fundo: ${fondo} fichas!`
        : `${quien} fica sem cartas e leva o fundo: ${fondo} fichas`,
    pasesCol: 'Passes',
    manoCol: 'Mão',
    saldoCol: 'Fichas',
    clasificacion: 'Fichas',
    manosJugadas: (n: number) =>
      n === 1 ? 'Foi jogada a única mão da partida.' : `Foram jogadas as ${n} mãos da partida.`,
  },

  sieteYMedia: {
    banca: 'Banca',
    fichas: (n: number) => plural(n, 'ficha', 'fichas'),
    apuesta: (n: number) => `aposta ${n}`,
    valor: (medios: number) => formatoValor(medios),
    tuApuesta: 'Sua aposta',
    menos: 'Menos',
    mas: 'Mais',
    apostar: (n: number) => `Apostar ${n}`,
    pedir: 'Pedir carta',
    pedirDestapada: 'Pedir aberta',
    pedirTapada: 'Pedir fechada',
    tapada: 'Fechada',
    pideTapada: (quien: string) => `${quien} pede uma carta fechada`,
    plantarse: 'Parar',
    faseApostar: 'Faça sua aposta',
    faseJugar: 'Peça carta ou pare',
    eresBanca: 'Você é a banca: joga por último',
    esperaApuestas: 'Os jogadores estão apostando',
    apuesta1: (quien: string, n: number) => `${quien} aposta ${n}`,
    pide: (quien: string) => `${quien} pede carta`,
    planta: (quien: string) => `${quien} para`,
    sePasa: (quien: string) => (quien === TU ? 'Você estourou!' : `${quien} estoura`),
    pasado: 'Estourou',
    plantado: 'Parou',
    finMano: (n: number) => `Fim da mão ${n}`,
    bancaEs: (quien: string) => (quien === TU ? 'Você era a banca' : `Banca: ${quien}`),
    variacion: (n: number) => (n > 0 ? `+${n}` : `${n}`),
    siguienteMano: 'Próxima mão',
    clasificacion: 'Fichas finais',
    mazo: (n: number) => plural(n, 'carta', 'cartas'),
  },
} satisfies Pick<
  Textos,
  | 'belleLucie'
  | 'scorpion'
  | 'canfield'
  | 'yukon'
  | 'tripeaks'
  | 'corazones'
  | 'pinacle'
  | 'burro'
  | 'manilla'
  | 'tuteGanaPierde'
  | 'cuarentaYTres'
  | 'burroBazas'
  | 'cinquillo'
  | 'cuatroSeises'
  | 'sieteYMedia'
>;
