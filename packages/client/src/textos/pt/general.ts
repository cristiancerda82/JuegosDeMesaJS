import type { Textos } from '../../textos';
import { TU } from './comun';

/** Português: jogo on-line, estatísticas, fim de partida, anúncios, cartas e outros textos gerais. */
export const GENERAL = {
  red: {
    /** Os erros do servidor de salas, pelo código (`CodigoError` do protocolo). */
    errores: {
      'mensaje-invalido': 'Mensagem inválida',
      'juego-desconocido': 'Esse jogo não pode ser jogado on-line',
      'config-invalida': 'As opções do jogo não são válidas',
      'sin-sala': 'Não há nenhuma sala com esse código',
      'sala-llena': 'A sala está cheia',
      empezada: 'A partida já começou',
      'no-empezada': 'A partida ainda não começou',
      'no-en-sala': 'Você não está em nenhuma sala',
      'ya-en-sala': 'Você já está numa sala',
      'no-anfitrion': 'Só o anfitrião pode fazer isso',
      'asiento-ocupado': 'Esse lugar não está livre',
      testigo: 'Não é possível voltar a essa sala',
      'accion-ilegal': 'Essa jogada não é permitida',
      desfase: 'A partida mudou: tente de novo',
      'servidor-lleno': 'O servidor está cheio: tente mais tarde',
      'demasiadas-salas': 'Você já tem salas demais abertas: feche alguma antes de criar outra',
      'demasiados-mensajes': 'Mensagens demais',
      'sin-fin-anticipado': 'Esta partida não pode ser encerrada antes',
      'votacion-abierta': 'Já há uma votação aberta para encerrar',
      'espera-para-proponer': 'Espere um pouco antes de propor encerrar de novo',
      'sin-votacion': 'Não há nenhuma votação aberta',
    },
    titulo: 'Jogar on-line',
    app: {
      aviso: 'Jogue melhor com o app para Android.',
      abrir: 'Abrir no app',
      cerrar: 'Fechar o aviso',
    },
    nombre: 'Seu nome',
    servidor: 'Servidor',
    servidorDesc: 'O endereço do servidor de salas (por exemplo ws://192.168.1.20:8787).',
    servidorInseguro:
      'No aplicativo só se podem usar servidores seguros, que começam com wss://. Para jogar com um servidor da sua rede local (ws://), abra o jogo no navegador.',
    crear: 'Criar sala',
    crearDesc: 'Escolha o jogo e suas opções; os outros entrarão com o código.',
    crearEnApp: 'Para criar uma sala, baixe o app.',
    descargarApp: 'Baixe o app no Google Play',
    unirse: 'Entrar',
    codigo: 'Código da sala',
    entrar: 'Entrar',
    elegirJuego: 'Escolha o jogo',
    empezarEnRed: 'Começar on-line',
    nombreEnRed: 'Seu nome on-line',
    permitirAsistido: 'Permitir o modo assistido',
    permitirAsistidoDesc:
      'Cada jogador poderá ativá-lo na mesa para receber sugestões de jogadas e a explicação do porquê.',
    conAsistido: 'Modo assistido permitido: cada jogador pode ativá-lo na mesa.',
    sinAsistido: 'Sem modo assistido.',
    invitar: 'Convidar',
    invitarTitulo: 'Convidar para a sala',
    invitacion: (juego: string, codigo: string, enlace: string) =>
      `Jogue ${juego} comigo! Entre na sala ${codigo}: ${enlace}`,
    whatsapp: 'WhatsApp',
    copiarEnlace: 'Copiar link',
    enlaceCopiado: 'Link copiado',
    cerrar: 'Fechar',
    volver: '← Voltar',
    conectando: 'Conectando…',
    reconectando: 'A conexão caiu. Reconectando…',
    sinConexion: 'Não é possível conectar ao servidor',
    faltaNombre: 'Escreva seu nome (de 1 a 20 caracteres)',
    faltaCodigo: 'Escreva o código de 5 letras',
    sala: (codigo: string) => `Sala ${codigo}`,
    copiar: 'Copiar código',
    copiado: 'Copiado',
    asiento: (n: number) => `Lugar ${n + 1}`,
    libre: 'IA',
    tu: 'você',
    anfitrion: 'anfitrião',
    pareja: (n: number) => `Dupla ${n + 1}`,
    sentarse: 'Sentar aqui',
    empezar: 'Começar',
    esperandoAnfitrion: 'Esperando o anfitrião começar a partida…',
    libresIA: 'A IA jogará nos lugares livres.',
    nivel: (nivel: string) => `IA: ${nivel}`,
    conectado: 'conectado',
    desconectado: 'desconectado',
    relevado: 'a IA joga',
    ia: 'IA',
    revancha: 'Revanche',
    esperandoRevancha: 'Esperando o anfitrião pedir a revanche…',
    salir: 'Sair da sala',
    confirmarSalir: 'Tem certeza de que quer sair da sala?',
  },

  errores: {
    noSePudoEmpezar: 'Não foi possível começar a partida com essas opções.',
  },

  /** As mãos do pôquer pela categoria no motor, da menor à maior. */
  manosPoker: {
    cartaAlta: 'Carta alta',
    pareja: 'Par',
    doblePareja: 'Dois pares',
    trio: 'Trinca',
    escalera: 'Sequência',
    color: 'Flush',
    full: 'Full house',
    poker: 'Quadra',
    escaleraColor: 'Straight flush',
  },

  estadisticas: {
    titulo: 'Estatísticas',
    vacio: 'Você ainda não terminou nenhuma partida. Jogue uma e aqui verá como está indo!',
    total: (jugadas: number, ganadas: number, porcentaje: number) =>
      `${jugadas} ${jugadas === 1 ? 'partida terminada' : 'partidas terminadas'}, ${ganadas} ${ganadas === 1 ? 'ganha' : 'ganhas'} (${porcentaje}%)`,
    jugadas: 'Jogadas',
    ganadas: 'Ganhas',
    empatadas: 'Empatadas',
    perdidas: 'Perdidas',
    victorias: 'Vitórias',
    racha: 'Sequência',
    mejorRacha: 'Melhor sequência',
    mejorTiempo: 'Melhor tempo',
    menosMovimientos: 'Menos movimentos',
    mejorPuntuacion: 'Melhor pontuação',
    borrar: 'Apagar estatísticas',
    confirmarBorrar: 'Tem certeza de que quer apagar todas as estatísticas? Não dá para desfazer.',
    rachaEnCurso: (n: number) => `${n} vitórias seguidas`,
    nuevaMejorRacha: 'Sua melhor sequência!',
    recordTiempo: 'Novo recorde de tempo!',
    recordMovimientos: 'Novo recorde de movimentos!',
    recordPuntos: 'Novo recorde de pontos!',
    terminadasAntes: 'Encerradas antes',
  },

  fin: {
    victoria: 'Você ganhou!',
    derrota: 'Você perdeu',
    empate: 'Empate',
    abandono: 'Partida abandonada',
    anticipada: 'Partida encerrada antes do tempo',
    anticipadaExplica: 'Foi decidida com as mãos já terminadas.',
    solitarioGanado: 'Paciência completada!',
    puntos: 'Pontos',
    manos: 'Mãos ganhas',
    revancha: 'Jogar de novo',
    menu: 'Voltar ao menu',
    resumenKlondike: (movs: number, tiempo: string) => `${movs} movimentos em ${tiempo}`,
    resumenSpider: (escaleras: number, movs: number, tiempo: string) =>
      `${escaleras} de 8 sequências, ${movs} movimentos em ${tiempo}`,
    resumenGolf: (movs: number, tiempo: string) => `${movs} movimentos em ${tiempo}`,
    resumenPiramide: (movs: number, tiempo: string) => `${movs} movimentos em ${tiempo}`,
    resumenFreeCell: (numero: number, movs: number, tiempo: string) =>
      `Partida nº ${numero}: ${movs} movimentos em ${tiempo}`,
    porTute: (quien: string) =>
      quien === TU ? 'A mão terminou com o seu tute.' : `A mão terminou com o tute de ${quien}.`,
    detallePuntos: 'Inclui os cantos e os 10 da última.',
    manosJugadas: (n: number) =>
      n === 1 ? 'Partida decidida em uma mão.' : `Partida decidida em ${n} mãos.`,
    /** No Guiñote, se ninguém chega à meta joga-se outra rodada. */
    manosJugadasDeVueltas: (n: number) =>
      n === 1 ? 'Partida decidida em uma mão.' : `Partida decidida em ${n} mãos (com volta).`,
  },

  anuncios: {
    pista: 'Dica ▶',
    pistaEtiqueta: 'Dica (com um anúncio)',
    pistaPregunta:
      'Você já usou as dicas grátis desta partida. Vê um anúncio curto para ganhar outra?',
    verAnuncio: 'Ver anúncio',
    cancelar: 'Agora não',
    quitar: (precio: string | null) =>
      precio ? `Remover anúncios (${precio})` : 'Remover anúncios',
    sinAnuncios: 'Sem anúncios ✓',
    restaurar: 'Restaurar compra',
    privacidad: 'Privacidade dos anúncios',
    avisos: {
      pendiente:
        'O pagamento está pendente: os anúncios serão removidos assim que ele for concluído.',
      error: 'Não foi possível falar com o Google Play. Tente mais tarde.',
      'sin-compra': 'Não há nenhuma compra de «Remover anúncios» nesta conta do Google.',
    },
  },

  cartas: {
    diseno: 'Design das cartas',
    temas: {
      minimal: 'Minimal',
      castizo: 'Castiço',
      napolitano: 'Napolitano',
      victoriano: 'Vitoriano',
      'esp-tradicional': 'Tradicional',
      'esp-clasica': 'Clássico',
      'esp-egipto': 'Egípcio',
      'esp-espacial': 'Espacial',
      'esp-fantasia': 'Fantasia',
      'esp-horror': 'Terror',
      'esp-mitologia': 'Mitologia',
      'esp-muertos': 'Dia dos Mortos',
      'esp-navidad': 'Natal',
      'esp-piratas': 'Piratas',
      'esp-samurai': 'Samurai',
      'fr-tradicional': 'Tradicional',
      'fr-antiguos': 'Antigo',
      'fr-clasicos': 'Clássico',
      'fr-egipto': 'Egípcio',
      'fr-espacial': 'Espacial',
      'fr-fantasia': 'Fantasia',
      'fr-gala': 'De gala',
      'fr-horror': 'Terror',
      'fr-mitologia': 'Mitologia',
      'fr-muertos': 'Dia dos Mortos',
      'fr-navidad': 'Natal',
      'fr-piratas': 'Piratas',
      'fr-samurai': 'Samurai',
    },
    temaDe: (baraja: string) => `Design do ${baraja}`,
    figurasEspanolas: { 10: 'Valete', 11: 'Cavalo', 12: 'Rei' } as Record<number, string>,
    figurasFrancesas: { 1: 'Ás', 11: 'Valete', 12: 'Dama', 13: 'Rei', 14: 'Cavalo' } as Record<
      number,
      string
    >,
    as: 'Ás',
    comodin: 'Curinga',
    triunfo: (n: number) => `Trunfo ${n}`,
    excusa: 'Desculpa',
    palos: {
      oros: 'ouros',
      copas: 'copas',
      espadas: 'espadas',
      bastos: 'paus',
      picas: 'espadas',
      corazones: 'copas',
      diamantes: 'ouros',
      treboles: 'paus',
    } as Record<string, string>,
    nombre: (valor: string, palo: string) => `${valor} de ${palo}`,
    dorso: 'Carta virada para baixo',
    muestrario: 'Todas as cartas',
    barajaEspanola: 'Baralho espanhol',
    barajaFrancesa: 'Baralho francês',
    barajaTarot: 'Baralho de Tarô',
    dorsos: 'Versos',
  },

  dorsos: { azul: 'Azul', rojo: 'Vermelho', verde: 'Verde' } as Record<string, string>,

  velocidades: { rapida: 'Rápida', normal: 'Normal', pausada: 'Lenta' },
} satisfies Pick<
  Textos,
  | 'red'
  | 'errores'
  | 'manosPoker'
  | 'estadisticas'
  | 'fin'
  | 'anuncios'
  | 'cartas'
  | 'dorsos'
  | 'velocidades'
>;
