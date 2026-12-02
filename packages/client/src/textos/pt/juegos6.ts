import type { Textos } from '../../textos';
import { ordinal, PALOS_FRANCESES, PALOS_FRANCESES_SIMBOLO, plural, TU } from './comun';

const SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};

const CONTRATOS_BARBU: Readonly<Record<string, string>> = {
  bazas: 'Sem vazas',
  corazones: 'Sem copas',
  damas: 'Sem Damas',
  rey: 'Sem o Rei de copas',
  ultimas: 'Sem as duas últimas',
  triunfo: 'Trunfo',
  domino: 'Dominó',
};

const MODOS_JASS: Readonly<Record<string, string>> = {
  ...PALOS_FRANCESES,
  obenabe: 'Obenabe',
  undenufe: 'Undenufe',
};

/** Português: Barbu, Klaverjas, Jass, Piquet, Sueca, Whist, Canastra, Presidente, Hold’em, Pôquer de Cinco Cartas e Casita Robada. */
export const JUEGOS6 = {
  barbu: {
    reparte: 'Dá as cartas',
    enMano: (n: number) => `${n}`,
    nombreContrato: (c: string) =>
      (({ ...CONTRATOS_BARBU, rey: 'Sem o Rei ♥' }) as Record<string, string>)[c]!,
    contrato: (c: string, triunfo: string | null) =>
      `${CONTRATOS_BARBU[c]}${triunfo ? ` de ${PALOS_FRANCESES[triunfo]}` : ''}`,
    palo: (palo: string) => PALOS_FRANCESES_SIMBOLO[palo]!,
    eligeContrato: 'Escolha o contrato',
    eligeTriunfo: 'Escolha o naipe de trunfo',
    eligeInicio: 'Escolha o número de saída',
    /** O nome de um número do dominó: do 2 ao 10, J, Q, K e A (o Ás vale 14). */
    rango: (r: number) =>
      (({ 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }) as Record<number, string>)[r] ?? `${r}`,
    dominoDesde: (r: string) => `Dominó · número de saída: ${r}`,
    eligiendo: (quien: string) => `${quien} escolhe…`,
    eligio: (quien: string, contrato: string) => `${quien}: ${contrato}`,
    manoRonda: (n: number, total: number) => `Mão ${n} de ${total}`,
    tusPuntos: (mano: number, total: number) => `Você: ${mano} na mão · ${total}`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    acabo: (puesto: number) => `Terminou em ${ordinal(puesto)}`,
    total: (n: number) => `${n} pontos`,
    mesaDomino: 'Filas do dominó',
    sinJugada: 'Você não tem nenhuma carta que encaixe',
    tuTurnoDomino: 'Sua vez: jogue uma carta que encaixe',
    paso: 'Passo',
    finMano: (n: number) => `Fim da mão ${n}`,
    jugadorCol: 'Jogador',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  klaverjas: {
    reparte: 'Dá as cartas',
    pasa: 'Passa',
    pasar: 'Passar',
    jugar: (palo: string) => `Jogar ${SIMBOLO[palo]}`,
    palo: (palo: string) => PALOS_FRANCESES_SIMBOLO[palo]!,
    propuesto: (palo: string) => `Proposto: ${PALOS_FRANCESES[palo]}`,
    triunfo: (palo: string, quien: string) =>
      `Trunfo ${PALOS_FRANCESES[palo]} · joga ${quien === TU ? 'você' : quien}`,
    manoRonda: (n: number, total: number) => `Mão ${n} de ${total}`,
    puntos: (lado: string, cartas: number, roem: number, partida: number) =>
      `${lado}: ${cartas}${roem > 0 ? ` + ${roem}` : ''} · ${partida}`,
    roem: (quien: string, n: number) => `Roem de ${quien}: ${n}`,
    dices: 'Você joga com este trunfo?',
    eligeTu: 'Todos passaram: escolha o trunfo',
    diciendo: (quien: string) => `${quien} decide…`,
    eligiendo: (quien: string) => `${quien} escolhe o trunfo…`,
    finMano: (n: number) => `Fim da mão ${n}`,
    parejaCol: 'Dupla',
    cartasCol: 'Cartas',
    roemCol: 'Roem',
    anotaCol: 'Marca',
    partidaCol: 'Partida',
    nat: (lado: string) => `Nat! ${lado} não ganhou: a outra dupla leva tudo`,
    pit: (lado: string) => `Pit de ${lado.toLowerCase()}! As 8 vazas: +100`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  jass: {
    reparte: 'Dá as cartas',
    eligio: 'Escolheu',
    pasar: 'Schieben',
    modoBoton: (modo: string) =>
      `${({ ...SIMBOLO, obenabe: 'Obenabe', undenufe: 'Undenufe' } as Record<string, string>)[modo]} ×${({ picas: 2, corazones: 2, diamantes: 1, treboles: 1, obenabe: 3, undenufe: 3 } as Record<string, number>)[modo]}`,
    modo: (modo: string, mult: number) =>
      `${modo === 'obenabe' || modo === 'undenufe' ? MODOS_JASS[modo] : `Trunfo ${MODOS_JASS[modo]}`} ×${mult}`,
    modoDe: (quien: string, modo: string, mult: number) => `${quien}: ${MODOS_JASS[modo]} ×${mult}`,
    puntos: (lado: string, mano: number, partida: number, meta: number) =>
      `${lado}: ${mano} · ${partida}/${meta}`,
    eligeTu: 'Escolha o modo ou passe-o',
    tePasan: 'Seu parceiro passa para você: escolha',
    eligiendo: (quien: string) => `${quien} escolhe…`,
    pasa: (quien: string, compa: string) =>
      `${quien} passa: escolhe ${compa === TU ? 'você' : compa}`,
    misWeis: (puntos: number) => `Seus Weis: ${puntos}`,
    unWeis: (w: { tipo: string; cartas: readonly unknown[]; puntos: number }) =>
      w.tipo === 'escalera'
        ? `sequência de ${w.cartas.length} (${w.puntos})`
        : `quatro iguais (${w.puntos})`,
    weis: (lado: string, lista: string) => `Weis de ${lado}: ${lista}`,
    stock: (quien: string) => `Stöck de ${quien}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    parejaCol: 'Dupla',
    weisCol: 'Weis',
    stockCol: 'Stöck',
    bazasCol: 'Vazas',
    manoCol: 'Mão',
    partidaCol: 'Partida',
    match: (lado: string) => `Match de ${lado}! As 9 vazas`,
    incompleta: 'A partida terminou no meio da mão',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  piquet: {
    mayor: 'Maior',
    puntosMano: (n: number) => plural(n, 'ponto', 'pontos'),
    manoRonda: (n: number, total: number) => `Mão ${n} de ${total}`,
    marcador: (yo: number, rival: number) => `Partida ${yo} – ${rival}`,
    cambiando: (quien: string) => `${quien} troca…`,
    cambiaMayor: (n: number) => (n === 0 ? 'Descarte de 1 a 5 cartas' : `Descartadas: ${n} de 5`),
    cambiaMenor: (n: number, monton: number) => `Troque até ${monton}: você leva ${n}`,
    robar: (n: number) => `Comprar ${n}`,
    noCambiar: 'Não trocar',
    declaracion: (tipo: string, quien: string, largo: number, puntos: number) =>
      tipo === 'punto'
        ? `Ponto: ${quien}, ${largo} · ${puntos}`
        : tipo === 'secuencia'
          ? `Sequência: ${quien}, ${({ 3: 'terça', 4: 'quarta', 5: 'quinta', 6: 'sexta', 7: 'sétima', 8: 'oitava' } as Record<number, string>)[largo]} · ${puntos}`
          : `Conjunto: ${quien}, ${largo === 4 ? 'catorze' : 'trinca'} · ${puntos}`,
    declaracionNadie: (tipo: string) =>
      `${({ punto: 'Ponto', secuencia: 'Sequência', conjunto: 'Conjunto' } as Record<string, string>)[tipo]}: ninguém`,
    repique: (quien: string) => `Repique de ${quien}! +60`,
    pique: (quien: string) => `Pique de ${quien}! +30`,
    capote: 'Capote! +40',
    finMano: (n: number) => `Fim da mão ${n}`,
    jugadorCol: 'Jogador',
    declaracionesCol: 'Decl.',
    primasCol: 'Prêmios',
    bazasCol: 'Vazas',
    cartasCol: 'Cartas',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
    valorPartida: (n: number) => `A partida vale ${n}`,
  },

  sueca: {
    reparte: 'Dá as cartas',
    cartaTriunfo: 'Carta do trunfo',
    bazasDe: (n: number) => plural(n, 'vaza', 'vazas'),
    triunfo: (palo: string) => `Trunfo: ${PALOS_FRANCESES[palo]}`,
    puntos: (lado: string, puntos: number, juegos: number) =>
      `${lado}: ${puntos} pontos · ${plural(juegos, 'jogo', 'jogos')}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    parejaCol: 'Dupla',
    puntosCol: 'Pontos',
    juegosCol: 'Jogos',
    ganan: (lado: string, n: number) => `${lado}: ${plural(n, 'jogo', 'jogos')} a mais`,
    empate: '60 a 60: ninguém ganha jogos',
    juegos: (n: number) => plural(n, 'jogo', 'jogos'),
    siguienteMano: 'Próxima mão',
    clasificacion: 'Jogos ganhos',
  },

  whist: {
    reparte: 'Dá as cartas',
    cartaTriunfo: 'Carta do trunfo',
    bazasDe: (n: number) => plural(n, 'vaza', 'vazas'),
    triunfo: (palo: string) => `Trunfo: ${PALOS_FRANCESES[palo]}`,
    bazasPareja: (lado: string, n: number) => `${lado}: ${plural(n, 'vaza', 'vazas')}`,
    puntos: (lado: string, puntos: number, juegos: number) =>
      `${lado}: ${puntos} de 5 · ${plural(juegos, 'jogo', 'jogos')}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    parejaCol: 'Dupla',
    bazasCol: 'Vazas',
    manoCol: 'Mão',
    juegoCol: 'Jogo',
    juegosCol: 'Jogos',
    ganaJuego: (lado: string) => `${lado}: jogo ganho!`,
    juegos: (n: number) => plural(n, 'jogo', 'jogos'),
    siguienteMano: 'Próxima mão',
    clasificacion: 'Jogos ganhos',
  },

  canasta: {
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    mano: (n: number) => `Mão ${n} · a 5.000`,
    minimo: (n: number) => `Primeira baixada: ${n}`,
    faltaMinimo: (n: number) => `Faltam ${n} para a primeira baixada`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    robar: 'Comprar',
    cogerPozo: 'Pegar o morto',
    acabar: 'Terminar a mão',
    bajar: 'Baixar',
    descartar: 'Descartar',
    deshacer: 'Desfazer',
    limpiar: 'Limpar seleção',
    faseRobar: 'Sua vez: compre do monte',
    faseRobarPozo: 'Sua vez: compre, ou marque as cartas para pegar o morto',
    faseBajar: 'Baixe ou acrescente cartas, e descarte',
    tapado: 'Morto tampado',
    congelado: 'Morto congelado',
    congeladoParaTi: 'Congelado até sua primeira baixada',
    treses: (n: number) => plural(n, 'três vermelho', 'três vermelhos'),
    sinCombinaciones: 'Sem combinações',
    combinacion: (valor: string, n: number) => `${n} cartas de ${valor}`,
    limpia: 'limpa',
    sucia: 'suja',
    roba: (quien: string) => `${quien} compra do monte`,
    seLleva: (quien: string) => `${quien} leva o morto`,
    baja: (quien: string) => `${quien} baixa`,
    anade: (quien: string) => `${quien} acrescenta`,
    deshace: (quien: string) => `${quien} desfaz a baixada`,
    acaba: (quien: string) => `${quien} termina a mão`,
    descarta: (quien: string, carta: string) => `${quien} descarta ${carta}`,
    finMano: (n: number) => `Fim da mão ${n}`,
    mazoAgotado: 'O monte acabou',
    cierra: (quien: string) => `${quien} bateu`,
    enMesa: 'Cartas baixadas',
    canastas: 'Canastras',
    tresesRojos: 'Três vermelhos',
    premioCierre: 'Bater',
    enMano: 'Na mão',
    totalMano: 'Total da mão',
    acumulado: 'Placar',
    detalleCanastas: (limpias: number, sucias: number) =>
      [
        limpias > 0 ? `${limpias} limpa${limpias > 1 ? 's' : ''}` : '',
        sucias > 0 ? `${sucias} suja${sucias > 1 ? 's' : ''}` : '',
      ]
        .filter(Boolean)
        .join(' e '),
    siguienteMano: 'Próxima mão',
    clasificacion: 'Placar final',
  },

  culo: {
    mano: (n: number, de: number) => `Mão ${n} de ${de}`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    cargos: {
      presidente: 'Presidente',
      vicepresidente: 'Vice-presidente',
      neutral: 'Neutro',
      viceculo: 'Vice-último',
      culo: 'Último',
    } as Record<string, string>,
    pasa: 'Passa',
    puesto: (p: number) => ordinal(p),
    rondaLimpia: 'Rodada limpa: abre quem jogou por último',
    abre: (quien: string) => `${quien} abre`,
    deQuien: (quien: string) => (quien === TU ? 'Sua jogada' : `De ${quien}`),
    tuTurno: 'Sua vez',
    tuTurnoAbrir: 'Sua vez: abra com cartas iguais',
    tuTurnoSuperar: (n: number) =>
      n === 1
        ? 'Sua vez: supere com uma carta mais alta'
        : `Sua vez: supere com ${n} cartas iguais mais altas`,
    jugar: 'Jogar',
    pasar: 'Passar',
    devolver: (n: number) => (n === 1 ? 'Devolver 1 carta' : `Devolver ${n} cartas`),
    eligeDevolver: (n: number) =>
      n === 1 ? 'Escolha a carta que devolve' : `Escolha as ${n} cartas que devolve`,
    esperaDevolver: (quien: string) => `${quien} escolhe quais cartas devolver`,
    hasRecibido: 'Você recebeu',
    hasDado: 'Você deu',
    teDevuelven: 'Devolveram a você',
    hasDevuelto: 'Você devolveu',
    accion: (quien: string, tipo: string, cuantas: number, corta: boolean) => {
      if (tipo === 'pasar') return `${quien} passa`;
      if (tipo === 'devolver') return `${quien} devolveu`;
      const que = cuantas === 1 ? 'uma carta' : `${cuantas} cartas`;
      return corta ? `${quien} corta com ${que}` : `${quien} joga ${que}`;
    },
    finMano: (n: number) => `Fim da mão ${n}`,
    puntos: (n: number) => plural(n, 'ponto', 'pontos'),
    masPuntos: (n: number) => `+${n}`,
    colPuesto: 'Posição',
    colCargo: 'Cargo',
    colMano: 'Mão',
    colTotal: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Classificação',
  },

  holdem: {
    mano: (n: number) => `Mão ${n}`,
    ciegas: (p: number, g: number) => `Blinds ${p}/${g}`,
    fichas: (n: number) => plural(n, 'ficha', 'fichas'),
    apuesta: (n: number) => `aposta ${n}`,
    botonTitulo: 'Botão',
    eliminado: 'Eliminado',
    retirado: 'Desistiu',
    allIn: 'All-in',
    bote: (n: number) => `Pote: ${n}`,
    boteN: (i: number, n: number) => `Pote ${i}: ${n}`,
    tuTurno: 'Sua vez',
    retirarse: 'Desistir',
    pasar: 'Passar',
    igualar: (n: number) => `Pagar ${n}`,
    apostar: (n: number) => `Apostar ${n}`,
    subir: (n: number) => `Aumentar para ${n}`,
    cantidad: 'Quantia',
    minimo: 'Mín.',
    medioBote: '½ pote',
    boteAtajo: 'Pote',
    allInAtajo: 'All-in',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'retirarse') return `${quien} desiste`;
      if (tipo === 'pasar') return `${quien} passa`;
      if (tipo === 'igualar') return `${quien} paga`;
      return `${quien} aumenta para ${cantidad}`;
    },
    finMano: (n: number) => `Fim da mão ${n}`,
    sinShowdown: (quien: string, n: number) => `${quien} leva o pote (${n}) sem mostrar`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Classificação',
  },

  pokerCinco: {
    cambia: (n: number) => (n === 0 ? 'Servido' : `Troca ${n}`),
    cambiar: (n: number) =>
      n === 0 ? 'Servido' : n === 1 ? 'Trocar 1 carta' : `Trocar ${n} cartas`,
    marca: 'Toque nas cartas que quer trocar: até 3, ou 4 se ficar com um Ás',
    ensena: 'Mostra seu Ás',
    accion: (quien: string, tipo: string, cantidad: number) => {
      if (tipo === 'cambiar') {
        return cantidad === 0 ? `${quien} está servido` : `${quien} troca ${cantidad}`;
      }
      if (tipo === 'retirarse') return `${quien} desiste`;
      if (tipo === 'pasar') return `${quien} passa`;
      if (tipo === 'igualar') return `${quien} paga`;
      return `${quien} aumenta para ${cantidad}`;
    },
    fase: (fase: string) =>
      fase === 'antes' ? 'Antes da troca' : fase === 'descarte' ? 'Troca' : 'Depois da troca',
  },

  casitaRobada: {
    mesa: 'Mesa',
    mazo: (n: number) => (n === 1 ? 'Resta 1 no monte' : `Restam ${n} no monte`),
    casita: 'Casinha',
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    vacia: 'Vazia',
    tuTurno: 'Sua vez: jogue uma carta',
    robarA: (quien: string, n: number) => `Roubar de ${quien} (${n})`,
    noRobar: 'Não roubar',
    cancelar: 'Cancelar',
    preguntaRobo: 'Você rouba uma casinha com esta carta?',
    jugada: (quien: string, llevadas: number, robadoA: string | null, robadas: number) => {
      if (robadoA !== null) {
        if (quien === TU) return `Você rouba a casinha de ${robadoA} (${robadas})`;
        return robadoA === TU
          ? `${quien} rouba a sua casinha (${robadas})`
          : `${quien} rouba a casinha de ${robadoA} (${robadas})`;
      }
      if (llevadas > 0) return `${quien} leva ${llevadas}`;
      return `${quien} deixa sua carta na mesa`;
    },
    finalMesa: (quien: string, n: number) => `${quien} leva as ${n} da mesa`,
    clasificacion: 'Cartas em cada casinha',
  },
} satisfies Pick<
  Textos,
  | 'barbu'
  | 'klaverjas'
  | 'jass'
  | 'piquet'
  | 'sueca'
  | 'whist'
  | 'canasta'
  | 'culo'
  | 'holdem'
  | 'pokerCinco'
  | 'casitaRobada'
>;
