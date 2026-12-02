import type { Textos } from '../../textos';
import { plural, TU } from './comun';

const SIMBOLO: Readonly<Record<string, string>> = {
  picas: '♠',
  corazones: '♥',
  diamantes: '♦',
  treboles: '♣',
};
const NOMBRE_PALO: Readonly<Record<string, string>> = {
  picas: 'espadas',
  corazones: 'copas',
  diamantes: 'ouros',
  treboles: 'paus',
};

/** Combinações do Bezique. */
const CANTES_BEZIQUE: Readonly<Record<string, string>> = {
  bezique: 'Bezique',
  dobleBezique: 'Bezique duplo',
  cuatroJ: 'Quatro Valetes',
  cuatroQ: 'Quatro Damas',
  cuatroK: 'Quatro Reis',
  cuatroA: 'Quatro Ases',
  escalera: 'Sequência',
  siete: 'O 7 de trunfo',
  cambio: 'Troca do 7',
};

/** Valores do Vai Pescar: na carta, no plural e com artigo. */
const VALOR_PESCA = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const VALORES_PESCA_PLURAL = [
  '',
  'ases',
  'dois',
  'três',
  'quatros',
  'cincos',
  'seis',
  'setes',
  'oitos',
  'noves',
  'dez',
  'valetes',
  'damas',
  'reis',
];
const VALORES_PESCA_SINGULAR = [
  '',
  'um ás',
  'um dois',
  'um três',
  'um quatro',
  'um cinco',
  'um seis',
  'um sete',
  'um oito',
  'um nove',
  'um dez',
  'um valete',
  'uma dama',
  'um rei',
];

const DENOMINACION_BRIDGE: Readonly<Record<string, string>> = {
  treboles: '♣',
  diamantes: '♦',
  corazones: '♥',
  picas: '♠',
  sinTriunfo: 'ST',
};
const DENOMINACION_LARGA_BRIDGE: Readonly<Record<string, string>> = {
  treboles: 'paus',
  diamantes: 'ouros',
  corazones: 'copas',
  picas: 'espadas',
  sinTriunfo: 'sem trunfo',
};

const PUJAS_BRISCOLA = ['Ás', '3', 'Rei', 'Cavalo', 'Valete', '7', '6', '5', '4', '2'];
const nombrePujaBriscola = (n: number) => (n < 10 ? PUJAS_BRISCOLA[n]! : `2 com ${n + 52}`);

/** Português: Tarô Francês, Doppelkopf, Bezique, Kings in the Corner, Vai Pescar, Bridge, Twenty-Nine, Hand and Foot e Briscola Chiamata. */
export const JUEGOS3 = {
  tarot: {
    reparte: 'Dá as cartas',
    preneur: 'Preneur',
    pareja: 'Com o preneur',
    bazas: (n: number) => plural(n, 'vaza', 'vazas'),
    contrato: {
      petite: 'Petite',
      garde: 'Garde',
      gardeSans: 'Garde sans',
      gardeContre: 'Garde contre',
    },
    dicho: {
      pasa: 'Passa',
      petite: 'Petite',
      garde: 'Garde',
      gardeSans: 'Garde sans',
      gardeContre: 'Garde contre',
    },
    pasar: 'Passar',
    subasta: 'Leilão',
    contratoDe: (contrato: 'petite' | 'garde' | 'gardeSans' | 'gardeContre', quien: string) =>
      `${{ petite: 'Petite', garde: 'Garde', gardeSans: 'Garde sans', gardeContre: 'Garde contre' }[contrato]} · ${quien}`,
    conPareja: (quien: string) => `com ${quien}`,
    llama: (carta: string) => `Chama: ${carta}`,
    llamando: (quien: string) => `${quien} chama um Rei…`,
    descarta: (n: number) => (n === 1 ? 'Descarte 1 carta' : `Descarte ${n} cartas`),
    descartando: (quien: string) => `${quien} descarta…`,
    perro: 'Cão:',
    poigneeDe: (quien: string, nivel: number, n: number) =>
      `${quien}: poignée ${['simples', 'dupla', 'tripla'][nivel - 1]} (${n} trunfos)`,
    ensenarPoignee: (nivel: number) =>
      `Mostrar poignée ${['simples', 'dupla', 'tripla'][nivel - 1]}`,
    manoRonda: (n: number, total: number) => `Mão ${n} de ${total}`,
    tusPuntos: (n: number) => `Seus pontos: ${n > 0 ? '+' : ''}${n}`,
    medios: (m: number) => (m % 2 === 0 ? `${m / 2}` : `${(m - 1) / 2},5`),
    puntosAtaque: (puntos: string, oudlers: number, necesarios: number) =>
      `${puntos} pontos com ${plural(oudlers, 'oudler', 'oudlers')} (precisa de ${necesarios})`,
    ganaPor: (n: number) => `O preneur ganha por ${n}`,
    pierdePor: (n: number) => `O preneur perde por ${n}`,
    petitAuBout: (bando: string) =>
      `Petit au bout para ${bando === 'ataque' ? 'o preneur' : 'a defesa'}`,
    poignees: (n: number) => `Poignées: ${n}`,
    nula: 'Todos passam: mão nula',
    finMano: (n: number) => `Fim da mão ${n}`,
    jugadorCol: 'Jogador',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  doppelkopf: {
    reparte: 'Dá as cartas',
    bando: { re: 'Re', contra: 'Contra' },
    bazas: (n: number) => plural(n, 'vaza', 'vazas'),
    reserva: {
      sano: 'Normal',
      boda: 'Casamento',
      damas: 'Solo de Damas',
      jotas: 'Solo de Valetes',
      triunfo: 'Solo de trunfo',
    },
    reservas: 'Reservas',
    juegoNormal: 'Jogo normal',
    boda: (quien: string) => `Casamento de ${quien}`,
    bodaCon: (quien: string, pareja: string) => `Casamento: ${quien} com ${pareja}`,
    bodaSola: (quien: string) => `Casamento sem parceiro: ${quien} joga sozinho`,
    solo: (tipo: string, quien: string) =>
      `${{ damas: 'Solo de Damas', jotas: 'Solo de Valetes', triunfo: 'Solo de trunfo' }[tipo] ?? tipo} de ${quien}`,
    manoRonda: (n: number, total: number) => `Mão ${n} de ${total}`,
    tuBando: (bando: string) => `Seu lado: ${bando === 're' ? 'Re' : 'Contra'}`,
    tusPuntos: (n: number) => `Seus pontos: ${n > 0 ? '+' : ''}${n}`,
    anuncio: (bando: string, nivel: number) =>
      nivel === 1
        ? bando === 're'
          ? 'Re'
          : 'Contra'
        : ['Sem 90', 'Sem 60', 'Sem 30', 'Preto'][nivel - 2]!,
    anunciar: (anuncio: string) => `Anunciar «${anuncio}»`,
    cartasDe: (bando: string, quienes: string, puntos: number) =>
      `${bando === 're' ? 'Re' : 'Contra'} (${quienes}): ${puntos} pontos`,
    ganaBando: (bando: string | null) =>
      bando === null ? 'Ninguém ganha a mão' : `Ganha ${bando === 're' ? 'Re' : 'Contra'}`,
    concepto: {
      ganado: 'Ganhar',
      menos90: 'Adversário com menos de 90',
      menos60: 'Adversário com menos de 60',
      menos30: 'Adversário com menos de 30',
      sinBazas: 'Adversário sem vazas',
      re: 'Anúncio «Re»',
      contra: 'Anúncio «Contra»',
      anunciadoNo90: '«Sem 90» anunciado',
      anunciadoNo60: '«Sem 60» anunciado',
      anunciadoNo30: '«Sem 30» anunciado',
      anunciadoNegro: '«Preto» anunciado',
      contraNo90: '120 contra «sem 90»',
      contraNo60: '90 contra «sem 60»',
      contraNo30: '60 contra «sem 30»',
      contraNegro: '30 contra «preto»',
      contraLosViejos: 'Contra as Damas',
      zorro: 'Raposa',
      doppelkopf: 'Doppelkopf',
      carlitos: 'Carlitos',
    } as Record<string, string>,
    finMano: (n: number) => `Fim da mão ${n}`,
    jugadorCol: 'Jogador',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  bezique: {
    reparte: 'Dá as cartas',
    puntosMano: (n: number) => plural(n, 'ponto', 'pontos'),
    triunfo: (palo: string) => `Trunfo: ${SIMBOLO[palo]!} ${NOMBRE_PALO[palo] ?? palo}`,
    marcador: (yo: number, rival: number) => `Partida ${yo} – ${rival}`,
    ultimas: 'Últimas vazas',
    cantadasDe: (quien: string) => `Cantadas de ${quien}:`,
    nombreCante: (cante: string, palo: string | null) =>
      cante === 'matrimonio' ? `Casamento de ${SIMBOLO[palo!]!}` : CANTES_BEZIQUE[cante]!,
    cante: (cante: string, palo: string | null, puntos: number) =>
      `${cante === 'matrimonio' ? `Casamento de ${SIMBOLO[palo!]!}` : CANTES_BEZIQUE[cante]!} · ${puntos}`,
    canta: (quien: string, cante: string, palo: string | null, puntos: number) =>
      `${quien}: ${cante === 'matrimonio' ? `casamento de ${SIMBOLO[palo!]!}` : CANTES_BEZIQUE[cante]!.toLowerCase()} · ${puntos}`,
    cambiar: 'Trocar o 7 · 10',
    noCantar: 'Não cantar',
    finMano: (n: number) => `Fim da mão ${n}`,
    jugadorCol: 'Jogador',
    cantesCol: 'Cantos',
    brisquesCol: 'Brisques',
    ultimaCol: 'Última',
    manoCol: 'Mão',
    totalCol: 'Total',
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  kings: {
    mazo: (n: number) => `Monte: ${n}`,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    pasar: 'Passar',
    tuTurno: 'Sua vez',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    eligeDestino: 'Escolha onde colocá-la',
    juega: (quien: string) => `${quien} joga uma carta`,
    mueve: (quien: string) => `${quien} move uma pilha`,
    pasa: (quien: string) => `${quien} passa`,
    pila: (i: number) =>
      [
        'Em cima',
        'Direita',
        'Embaixo',
        'Esquerda',
        'Canto superior esquerdo',
        'Canto superior direito',
        'Canto inferior direito',
        'Canto inferior esquerdo',
      ][i]!,
    clasificacion: 'Cartas na mão',
  },

  pesca: {
    valor: (v: number) => VALOR_PESCA[v]!,
    valores: (v: number) => VALORES_PESCA_PLURAL[v]!,
    cartas: (n: number) => plural(n, 'carta', 'cartas'),
    cuartetos: (n: number) => plural(n, 'quadra', 'quadras'),
    mar: (n: number) => `Lago: ${n}`,
    eligeValor: 'Escolha um valor da sua mão',
    eligeRival: (v: number) => `A quem você pede ${VALORES_PESCA_PLURAL[v]!}?`,
    pide: (quien: string, a: string, v: number) =>
      quien === TU
        ? `Você pede ${VALORES_PESCA_PLURAL[v]!} a ${a}`
        : a === TU
          ? `${quien} pede ${VALORES_PESCA_PLURAL[v]!} a você`
          : `${quien} pede ${VALORES_PESCA_PLURAL[v]!} a ${a}`,
    da: (a: string, n: number, v: number) => {
      const cartas = n === 1 ? VALORES_PESCA_SINGULAR[v]! : `${n} ${VALORES_PESCA_PLURAL[v]!}`;
      return a === TU ? `você dá ${cartas}` : `${a} dá ${cartas}`;
    },
    aPescar: 'Vai pescar!',
    pesca: (quien: string, v: number) =>
      quien === TU
        ? `você pesca ${VALORES_PESCA_SINGULAR[v]!}`
        : `pesca ${VALORES_PESCA_SINGULAR[v]!}`,
    marVacio: 'o lago está vazio',
    cuarteto: (quien: string, v: number) =>
      quien === TU
        ? `Quadra de ${VALORES_PESCA_PLURAL[v]!}!`
        : `${quien}: quadra de ${VALORES_PESCA_PLURAL[v]!}`,
    roba: (quien: string) =>
      quien === TU
        ? 'Sem cartas: você compra do lago'
        : `${quien} fica sem cartas e compra do lago`,
    tuTurno: 'Sua vez',
    turnoDe: (quien: string) => `Vez de ${quien}`,
    clasificacion: 'Quadras',
  },

  bridge: {
    reparte: 'Dá as cartas',
    declara: 'Declarante',
    muerto: 'Morto',
    denominacion: (d: string) => DENOMINACION_BRIDGE[d]!,
    denominacionLarga: (d: string) => DENOMINACION_LARGA_BRIDGE[d]!,
    puja: (nivel: number, d: string) => `${nivel} ${DENOMINACION_BRIDGE[d]!}`,
    pasar: 'Passo',
    doblar: 'Dobro',
    redoblar: 'Redobro',
    doblado: (n: number) => (n === 2 ? ' XX' : n === 1 ? ' X' : ''),
    contrato: (texto: string, quien: string) => `Contrato: ${texto} · declara ${quien}`,
    subasta: 'Leilão',
    tuPuja: 'Sua declaração',
    vulnerables: (nosotros: boolean, ellos: boolean) =>
      nosotros && ellos
        ? 'Vulneráveis: todos'
        : nosotros
          ? 'Vulneráveis: nós'
          : ellos
            ? 'Vulneráveis: eles'
            : 'Vulneráveis: ninguém',
    bazasPareja: (lado: string, n: number) => `${lado}: ${plural(n, 'vaza', 'vazas')}`,
    marcador: (nosotros: number, ellos: number) => `Pontos ${nosotros} – ${ellos}`,
    mano: (n: number, total: number) => `Mão ${n} de ${total}`,
    jugandoMuerto: 'Você joga pelo morto',
    repartoRepetido: 'Os quatro passam: distribui-se de novo',
    finMano: (n: number) => `Fim da mão ${n}`,
    manoCol: 'Mão',
    contratoCol: 'Contrato',
    resultadoCol: 'Resultado',
    resultado: (diferencia: number) =>
      diferencia === 0 ? 'Cumprido' : diferencia > 0 ? `+${diferencia}` : `${diferencia}`,
    porQuien: (texto: string, quien: string) => `${texto} · ${quien}`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos',
  },

  twentyNine: {
    reparte: 'Dá as cartas',
    pujo: 'Deu lance',
    pareja: 'Dupla',
    dicho: (p: number | 'paso') => (p === 'paso' ? 'Passo' : `Lance ${p}`),
    palo: (p: string) =>
      (
        ({
          picas: '♠ Espadas',
          corazones: '♥ Copas',
          diamantes: '♦ Ouros',
          treboles: '♣ Paus',
        }) as Record<string, string>
      )[p] ?? p,
    sinTriunfo: 'Sem trunfo',
    oculto: 'oculto',
    secreto: 'secreto',
    porElegir: 'a escolher',
    triunfo: 'Trunfo',
    sinPuja: 'Leilão',
    puja: (n: number, quien: string, x: number) =>
      `${quien === TU ? `Seu lance: ${n}` : `Lance ${n} de ${quien}`}${x === 4 ? ' · redobrado' : x === 2 ? ' · dobrado' : ''}`,
    puntosMano: (nos: number, ellos: number) => `Mão: ${nos} – ${ellos}`,
    marcador: (nos: number, ellos: number) => `Jogo: ${nos} – ${ellos}`,
    subasta: 'Leilão',
    pujando: (quien: string) => `${quien} dá lance`,
    eligeTriunfo: 'Escolha o trunfo em segredo',
    eligiendo: (quien: string) => `${quien} escolhe o trunfo`,
    doblarTu: 'Você dobra o lance?',
    redoblarTu: 'Dobraram você: redobra?',
    doblando: (quien: string) => `${quien} decide se dobra`,
    acciones: {
      pasar: 'Passo',
      doblar: 'Dobrar',
      noDoblar: 'Não',
      redoblar: 'Redobrar',
      noRedoblar: 'Não',
      pedirTriunfo: 'Pedir o trunfo',
      cantarPareja: 'Cantar o par',
    } as Record<string, string>,
    pasada: 'Todos passam: distribui-se de novo',
    cumplida: 'Cumprida',
    fallada: 'Falhada',
    nosotros: 'Sua dupla',
    ellos: 'Adversários',
    parejaCol: 'Dupla',
    puntosCol: 'Pontos',
    cambioCol: 'Jogo',
    marcadorCol: 'Total',
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos de jogo',
  },

  handAndFoot: {
    ronda: (n: number, de: number) => `Rodada ${n} de ${de}`,
    robar: 'Comprar 2',
    cogerDescarte: 'Pegar o descarte',
    acabar: 'Terminar a rodada',
    faseRobar: 'Sua vez: compre 2 do monte',
    faseRobarDescarte: 'Sua vez: compre 2 ou pegue o descarte',
    bloqueado: 'Descarte bloqueado',
    sinBajar: 'Para pegar o descarte, sua dupla tem que ter baixado',
    roba: (quien: string) => `${quien} compra 2 do monte`,
    coge: (quien: string) => `${quien} pega o descarte`,
    comodines: 'curingas',
    libro: {
      limpio: 'livro limpo',
      sucio: 'livro sujo',
      comodines: 'livro de curingas',
    } as Record<string, string>,
    pie: (n: number) => `pé de ${n}`,
    enPie: 'joga o pé',
    juegasMano: (n: number) => `Você joga a mão · pé de ${n}`,
    juegasPie: 'Você joga o pé',
    puedesCerrar: 'Sua dupla já pode bater',
    faltan: (limpios: number, sucios: number) =>
      `Para bater faltam ${[
        limpios > 0 ? plural(limpios, 'livro limpo', 'livros limpos') : '',
        sucios > 0 ? plural(sucios, 'livro sujo', 'livros sujos') : '',
      ]
        .filter(Boolean)
        .join(' e ')}`,
    libros: 'Livros',
    enManoYPie: 'Na mão e no pé',
    totalRonda: 'Total da rodada',
    detalleLibros: (limpios: number, sucios: number, deComodines: number) =>
      [
        limpios > 0 ? `${limpios} limpo${limpios > 1 ? 's' : ''}` : '',
        sucios > 0 ? `${sucios} sujo${sucios > 1 ? 's' : ''}` : '',
        deComodines > 0 ? `${deComodines} de curingas` : '',
      ]
        .filter(Boolean)
        .join(', '),
    finRonda: (n: number) => `Fim da rodada ${n}`,
    siguienteRonda: 'Próxima rodada',
    clasificacion: 'Placar final',
  },

  briscolaChiamata: {
    reparte: 'Dá as cartas',
    llama: 'Chama',
    companero: 'Parceiro',
    /** O nome de um lance: a carta (de 0 a 9) ou «2 com N». */
    nombrePuja: (n: number) => nombrePujaBriscola(n),
    dicho: (p: number | 'paso') => (p === 'paso' ? 'Passo' : `Lance ${nombrePujaBriscola(p)}`),
    subasta: 'Leilão',
    sinPuja: 'Leilão',
    /** `puntos` só nos lances de carta, que não os dizem no nome. */
    puja: (puja: string, quien: string, puntos: number | null) =>
      `${quien === TU ? 'Seu lance' : `Lance de ${quien}`}: ${puja}${puntos === null ? '' : ` (${puntos} pontos)`}`,
    llamada: 'Chamada',
    porLlamar: 'a chamar',
    triunfo: (palo: string) => `trunfo ${palo}`,
    companeroTu: 'Parceiro: você',
    companeroDe: (quien: string) => `Parceiro: ${quien}`,
    companeroOculto: 'Parceiro: não revelado',
    solo: 'Joga sozinho',
    puntosAsiento: (mano: number, partida: number) =>
      `${mano} pts · ${partida > 0 ? '+' : ''}${partida}`,
    pujando: (quien: string) => `${quien} dá lance`,
    llamaTu: 'Escolha a carta que chama',
    llamando: (quien: string) => `${quien} chama uma carta`,
    puntosMas: 'Mais pontos',
    puntosMenos: 'Menos pontos',
    pujarPuntos: (n: number) => `Dar 2 com ${n}`,
    pasar: 'Passo',
    ganada: 'Ganha',
    perdida: 'Perdida',
    jugadorCol: 'Jogador',
    puntosCol: 'Pontos',
    cambioCol: 'Mão',
    marcadorCol: 'Total',
    resumen: (puja: string, llamada: string, puntos: number, objetivo: number) =>
      `${puja} · ${llamada} · ${puntos} de ${objetivo} pontos`,
    finMano: (n: number) => `Fim da mão ${n}`,
    siguienteMano: 'Próxima mão',
    clasificacion: 'Pontos de partida',
  },
} satisfies Pick<
  Textos,
  | 'tarot'
  | 'doppelkopf'
  | 'bezique'
  | 'kings'
  | 'pesca'
  | 'bridge'
  | 'twentyNine'
  | 'handAndFoot'
  | 'briscolaChiamata'
>;
