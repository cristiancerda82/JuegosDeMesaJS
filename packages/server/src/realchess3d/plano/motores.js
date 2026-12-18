/**
 * El registro de las variantes jugables del tablero plano: qué módulo de motor y qué módulo de CPU carga
 * cada id del catálogo. Lo usan el tablero (main-plano.js) y el servidor de salas, que copia esta carpeta
 * entera (ver acciones.js). Sin DOM: se carga en Node.
 */

/** Qué motor y qué CPU cargar para cada id jugable del catálogo. */
export const MOTORES = Object.freeze({
  AJEDREZ_CLASICO: Object.freeze({
    motor: () => import('./variantes/ajedrez-clasico.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_NUCLEAR: Object.freeze({
    motor: () => import('./variantes/ajedrez-nuclear.js'),
    cpu: () => import('./variantes/ajedrez-nuclear-cpu.js'),
  }),
  REVUELTA_DE_CAMPESINOS: Object.freeze({
    motor: () => import('./variantes/revuelta-de-campesinos.js'),
    cpu: () => import('./cpu.js'),
  }),
  HORDA_AJEDRECISTA: Object.freeze({
    motor: () => import('./variantes/horda-ajedrecista.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_ESQUINAS: Object.freeze({
    motor: () => import('./variantes/ajedrez-esquinas.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_CIRCUNFERENCIAL: Object.freeze({
    motor: () => import('./variantes/ajedrez-circunferencial.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_REPUBLICANO: Object.freeze({
    motor: () => import('./variantes/ajedrez-republicano.js'),
    cpu: () => import('./cpu.js'),
  }),
  RINCON_AJEDREZ: Object.freeze({
    motor: () => import('./variantes/rincon-ajedrez.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_MASACRE: Object.freeze({
    motor: () => import('./variantes/ajedrez-masacre.js'),
    cpu: () => import('./variantes/ajedrez-masacre-cpu.js'),
  }),
  CARRERA_DE_REYES: Object.freeze({
    motor: () => import('./variantes/carrera-de-reyes.js'),
    cpu: () => import('./variantes/carrera-de-reyes-cpu.js'),
  }),
  AJEDREZ_PIERDE_GANA: Object.freeze({
    motor: () => import('./variantes/ajedrez-pierde-gana.js'),
    cpu: () => import('./variantes/ajedrez-pierde-gana-cpu.js'),
  }),
  AJEDREZ_JUBILADO: Object.freeze({
    motor: () => import('./variantes/ajedrez-jubilado.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_CON_HANDICAP: Object.freeze({
    motor: () => import('./variantes/ajedrez-con-handicap.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_KUNG_FU: Object.freeze({
    motor: () => import('./variantes/ajedrez-kung-fu.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_MARIPOSA: Object.freeze({
    motor: () => import('./variantes/ajedrez-mariposa.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_LAS_NUEVE_REINAS: Object.freeze({
    motor: () => import('./variantes/ajedrez-las-nueve-reinas.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_REVUELTO: Object.freeze({
    motor: () => import('./variantes/ajedrez-revuelto.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_DEBIL: Object.freeze({
    motor: () => import('./variantes/ajedrez-debil.js'),
    cpu: () => import('./cpu.js'),
  }),
  BLANCAS_SIN_PIEZAS: Object.freeze({
    motor: () => import('./variantes/blancas-sin-piezas.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_ARRIBA_ABAJO: Object.freeze({
    motor: () => import('./variantes/ajedrez-arriba-abajo.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_SEPARADOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-separados.js'),
    cpu: () => import('./cpu.js'),
  }),
  CARGA_DE_LA_BRIGADA_LIGERA: Object.freeze({
    motor: () => import('./variantes/carga-de-la-brigada-ligera.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_MONGREDIAN: Object.freeze({
    motor: () => import('./variantes/ajedrez-mongredian.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_WILD: Object.freeze({
    motor: () => import('./variantes/ajedrez-wild.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_CONTRAATAQUE: Object.freeze({
    motor: () => import('./variantes/ajedrez-contraataque.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_BATALLA_A_MEDIO_CAMPO: Object.freeze({
    motor: () => import('./variantes/ajedrez-batalla-a-medio-campo.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_APERTURA_MUJANNAH: Object.freeze({
    motor: () => import('./variantes/ajedrez-apertura-mujannah.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_DOBLE_DEFENSA: Object.freeze({
    motor: () => import('./variantes/ajedrez-doble-defensa.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_ENROQUES: Object.freeze({
    motor: () => import('./variantes/ajedrez-enroques.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_ESCUDOS_DE_CABALLOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-escudos-de-caballos.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_ESTILO_TAILANDES: Object.freeze({
    motor: () => import('./variantes/ajedrez-estilo-tailandes.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_LOS_DIEZ_CABALLOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-los-diez-caballos.js'),
    cpu: () => import('./cpu.js'),
  }),
  HORDA_DAMAS_VS_CABALLOS: Object.freeze({
    motor: () => import('./variantes/horda-de-damas-vs-caballos.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_ESQUINAS_DE_TORRES_Y_CABALLOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-esquinas-de-torres-y-caballos.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_EJERCITO_ADELANTE: Object.freeze({
    motor: () => import('./variantes/ajedrez-ejercito-adelante.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_CENTRAL: Object.freeze({
    motor: () => import('./variantes/ajedrez-central.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_CERCO: Object.freeze({
    motor: () => import('./variantes/ajedrez-cerco.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_A_TRIANGULOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-triangulos.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_DEMI: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-demi.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_5X6_REYES_OPUESTOS: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-5x6-reyes-opuestos.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_PETTY: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-petty.js'),
    cpu: () => import('./cpu.js'),
  }),
  SPEED_CHESS: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-speed-chess.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_4X5_UN_PEON: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-4x5-un-peon.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_GARDNER: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-gardner.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_BABY: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-baby.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_LOS_ALAMOS: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-los-alamos.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_SILVERMAN_4X4: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-silverman-4x4.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_AJEDREZ_SILVERMAN_4X5: Object.freeze({
    motor: () => import('./variantes/mini-ajedrez-silverman-4x5.js'),
    cpu: () => import('./cpu.js'),
  }),
  TORRES_EN_LAS_ESQUINAS: Object.freeze({
    motor: () => import('./variantes/ajedrez-torres-en-las-esquinas.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_MEZCLADO: Object.freeze({
    motor: () => import('./variantes/ajedrez-mezclado.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_SALVAJE: Object.freeze({
    motor: () => import('./variantes/ajedrez-salvaje.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_FIANCHETTO: Object.freeze({
    motor: () => import('./variantes/ajedrez-fianchetto.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_SOLO_PEONES: Object.freeze({
    motor: () => import('./variantes/ajedrez-solo-peones.js'),
    cpu: () => import('./cpu.js'),
  }),
  REY_INVERTIDO: Object.freeze({
    motor: () => import('./variantes/rey-invertido.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_LATERAL: Object.freeze({
    motor: () => import('./variantes/ajedrez-lateral.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_PECHO_A_PECHO: Object.freeze({
    motor: () => import('./variantes/ajedrez-pecho-a-pecho.js'),
    cpu: () => import('./cpu.js'),
  }),
  XIANGQI: Object.freeze({
    motor: () => import('./variantes/xiangqi.js'),
    cpu: () => import('./cpu.js'),
  }),
  CHATURAJI: Object.freeze({
    motor: () => import('./variantes/chaturaji.js'),
    cpu: () => import('./cpu.js'),
  }),
  SHOGI: Object.freeze({
    motor: () => import('./variantes/shogi.js'),
    cpu: () => import('./cpu.js'),
  }),
  MINI_XIANGQI: Object.freeze({
    motor: () => import('./variantes/mini-xiangqi.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_PERSA: Object.freeze({
    motor: () => import('./variantes/ajedrez-persa.js'),
    cpu: () => import('./cpu.js'),
  }),
  CHATURANGA: Object.freeze({
    motor: () => import('./variantes/chaturanga.js'),
    cpu: () => import('./cpu.js'),
  }),
  JANGGI: Object.freeze({
    motor: () => import('./variantes/janggi.js'),
    cpu: () => import('./cpu.js'),
  }),
  MAKRUK: Object.freeze({
    motor: () => import('./variantes/makruk.js'),
    cpu: () => import('./cpu.js'),
  }),
  SHATRANJ: Object.freeze({
    motor: () => import('./variantes/shatranj.js'),
    cpu: () => import('./cpu.js'),
  }),
  SITTUYIN: Object.freeze({
    motor: () => import('./variantes/sittuyin.js'),
    cpu: () => import('./cpu.js'),
  }),
  JESON_MOR: Object.freeze({
    motor: () => import('./variantes/jeson-mor.js'),
    cpu: () => import('./cpu.js'),
  }),
  BANQI: Object.freeze({
    motor: () => import('./variantes/banqi.js'),
    cpu: () => import('./cpu.js'),
  }),
  HIASHATAR: Object.freeze({
    motor: () => import('./variantes/hiashatar.js'),
    cpu: () => import('./cpu.js'),
  }),
  HNEFATAFL: Object.freeze({
    motor: () => import('./variantes/hnefatafl.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_DE_CAPABLANCA: Object.freeze({
    motor: () => import('./variantes/ajedrez-de-capablanca.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_4_PERSONAS_CRUZ: Object.freeze({
    motor: () => import('./variantes/ajedrez-4-personas-cruz.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_4_JUGADORES_EQUIPOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-4-jugadores-equipos.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_UNICORNIO: Object.freeze({
    motor: () => import('./variantes/ajedrez-unicornio.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_TRES_JUGADORES_PLANO: Object.freeze({
    motor: () => import('./variantes/ajedrez-tres-jugadores-plano.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_4_JUGADORES_COMPARTIDO: Object.freeze({
    motor: () => import('./variantes/ajedrez-4-jugadores-compartido.js'),
    cpu: () => import('./variantes/ajedrez-4-jugadores-compartido-cpu.js'),
  }),
  AJEDREZ_BLANCO_YOKO_ONO: Object.freeze({
    motor: () => import('./variantes/ajedrez-blanco-yoko-ono.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_GUERRERO: Object.freeze({
    motor: () => import('./variantes/ajedrez-guerrero.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_REINA_PEON: Object.freeze({
    motor: () => import('./variantes/ajedrez-reina-peon.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_4_JUGADORES_ESQUINAS: Object.freeze({
    motor: () => import('./variantes/ajedrez-4-jugadores-esquinas.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_PARABOLICO: Object.freeze({
    motor: () => import('./variantes/ajedrez-parabolico.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_5_JUGADORES: Object.freeze({
    motor: () => import('./variantes/ajedrez-5-jugadores.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_PERIFERICO_4_JUGADORES: Object.freeze({
    motor: () => import('./variantes/ajedrez-periferico-4-jugadores.js'),
    cpu: () => import('./cpu.js'),
  }),
  AJEDREZ_DE_LOS_DADOS: Object.freeze({
    motor: () => import('./variantes/ajedrez-de-los-dados.js'),
    cpu: () => import('./variantes/ajedrez-de-los-dados-cpu.js'),
  }),
  GRAN_ACEDREX_CON_DADOS: Object.freeze({
    motor: () => import('./variantes/gran-acedrex-con-dados.js'),
    cpu: () => import('./variantes/gran-acedrex-con-dados-cpu.js'),
  }),
  ACEDREX_DE_LOS_CUATRO_TIEMPOS: Object.freeze({
    motor: () => import('./variantes/acedrex-de-los-cuatro-tiempos.js'),
    cpu: () => import('./cpu.js'),
  }),
});

/** Las que no se pueden jugar en red: Kung Fu va en tiempo real, sin turnos que mandar. */
export const SIN_RED = Object.freeze(new Set(['AJEDREZ_KUNG_FU']));

/** Si la variante se puede jugar en una sala de «Jugar en red». */
export const tieneRed = (id) => Object.hasOwn(MOTORES, id) && !SIN_RED.has(id);
