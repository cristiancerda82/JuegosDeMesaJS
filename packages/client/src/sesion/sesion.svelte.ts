import {
  aplicar,
  crearAzar,
  error,
  Generador,
  igualesJSON,
  ok,
  repetir,
  type Asiento,
  type Asistencia,
  type CodigoComentario,
  type EstadoAzar,
  type Motivo,
  type Fin,
  type Jugada,
  type NivelIA,
  type Resultado,
} from '@juegos/engine';
import { FACTOR_PAUSAS } from '../ajustes';
import { contextoAsistente } from '../asistente/contexto';
import { pedir } from '../asistente/motor';
import { AsistenteSesion } from './asistencia.svelte';
import { ritmo } from '../ritmo/ritmo.svelte';
import { registrarPartida, resultadoDe, type Novedades } from '../estadisticas/estadisticas';
import { borrarGuardado, guardar, type Guardado } from './guardado';
import type { DefJuego } from './juegos';
import {
  bazaCerrada,
  type InfoRed,
  type Lectura,
  type RelojMesa,
  type SesionMesa,
} from './sesion-mesa';

/** En modo local el humano ocupa siempre el asiento 0. */
export const HUMANO: Asiento = 0;

/**
 * Pausa antes de cada jugada de la IA, para que el jugador pueda seguirla, con la velocidad
 * Rápida; las demás la multiplican (`ritmo.factor`).
 */
const PAUSA_IA_MS = 750;

/** Lecturas de jugadas de los rivales que se enseñan a la vez (las más recientes). */
const MAX_LECTURAS = 3;

/**
 * Sesión de juego local. Es la única que conoce el estado completo: los componentes de la
 * mesa solo leen `vista` y `legales` del humano (design, decisión 9). En el modo en red se
 * cambiará por una sesión que hable con el servidor, con la misma interfaz.
 */
export class Sesion<C, E, A, V> implements SesionMesa<C, E, A, V> {
  readonly def: DefJuego<C, E, A, V>;
  readonly config: C;
  readonly semilla: string;
  /** Nivel de los asientos de la IA. */
  readonly nivel: NivelIA;
  /** En local, el jugador está siempre en el asiento 0. */
  readonly asiento: Asiento = HUMANO;
  readonly red: InfoRed | null = null;

  #estado: E = $state.raw() as E;
  /** La IA está pensando o hay una pausa para seguir la jugada: el humano no puede jugar. */
  bloqueada = $state(false);
  /** Asiento de la IA que está por jugar, si hay alguno. */
  pensando = $state<Asiento | null>(null);
  /** Lo que la partida cambió en las estadísticas, cuando termina. */
  novedades = $state<Novedades | null>(null);
  /** Pistas pedidas en la partida (solitarios). */
  pistas = $state(0);
  /** Velocidad Pausada: la baza terminada espera a `seguir()`. */
  retenida = $state(false);

  // ── Modo asistido (spec modo-asistido) ──
  /** El juego tiene modo asistido: es contra la IA (los solitarios no lo tienen). */
  readonly #asistente: AsistenteSesion<C, A, V>;
  get puedeAsistir(): boolean {
    return this.#asistente.puede;
  }
  get asistido(): boolean {
    return this.#asistente.activo;
  }
  /** Sugerencia para la decisión actual del jugador; `null` mientras se calcula o si no le toca. */
  get asistencia(): Asistencia<A> | null {
    return this.#asistente.asistencia;
  }
  get pensandoSugerencia(): boolean {
    return this.#asistente.pensando;
  }
  /** Comentario de la última jugada del jugador, si le costó algo frente a la sugerida. */
  get comentario(): Motivo<CodigoComentario> | null {
    return this.#asistente.comentario;
  }
  /** Consejo (clave de fase) de la fase a la que acaba de llegar el jugador por primera vez. */
  get consejo(): string | null {
    return this.#asistente.consejo;
  }
  /** Por qué jugó cada rival lo que jugó desde la última jugada del jugador (las últimas). */
  lecturas = $state.raw<readonly Lectura[]>([]);

  readonly vista: V = $derived.by(() => this.def.juego.vistaDe(this.#estado, HUMANO));
  /** El resultado acordado al terminar antes (spec terminar-partida-antes), o `null`. */
  #finAnticipado = $state.raw<Fin | null>(null);
  readonly fin: Fin | null = $derived.by(
    () => this.#finAnticipado ?? this.def.juego.resultado(this.#estado),
  );
  /** El resultado si se terminara ahora con las manos jugadas; `null` si no se puede. */
  readonly marcadorAnticipado: Fin | null = $derived.by(() =>
    this.fin !== null ? null : (this.def.juego.finAnticipado?.(this.#estado) ?? null),
  );
  get puedeTerminar(): boolean {
    return this.marcadorAnticipado !== null;
  }
  /** En local no se vota: el jugador termina al confirmar. */
  readonly votacion = null;
  readonly rechazada = null;
  readonly legales: readonly A[] = $derived.by(() =>
    this.bloqueada || this.fin !== null ? [] : this.def.juego.accionesLegales(this.#estado, HUMANO),
  );

  #jugadas: Jugada<A>[];
  #azares = new Map<Asiento, EstadoAzar>();
  #tiempoPrevio: number;
  #desde = Date.now();
  #temporizador: ReturnType<typeof setTimeout> | null = null;
  /** En los juegos simultáneos, la acción que tiene prevista cada IA y su temporizador. */
  #esperas = new Map<
    Asiento,
    { readonly accion: A; readonly temporizador: ReturnType<typeof setTimeout> }
  >();
  /** Azar de los retrasos de la IA en los juegos simultáneos. */
  #azarEsperas: Generador;
  #cerrada = false;
  #pausada = false;
  // ── Reloj (spec juego-ajedrez): lo que le queda a cada asiento y quién corre desde cuándo ──
  #restante = $state<number[] | null>(null);
  #corriendo = $state<Asiento | null>(null);
  #corriendoDesde = 0;
  #temporizadorReloj: ReturnType<typeof setTimeout> | null = null;
  /** Cambia con cada jugada y cada deshacer, para que `puedeDeshacer` se recalcule en la mesa. */
  #cambios = $state(0);
  /** Al pausar quedó una pausa o un turno de la IA por ejecutar. */
  #pendiente = false;

  private constructor(
    def: DefJuego<C, E, A, V>,
    config: C,
    semilla: string,
    estado: E,
    jugadas: Jugada<A>[],
    tiempoMs: number,
    nivel: NivelIA,
    pistas = 0,
    asistido = false,
    fasesAconsejadas: readonly string[] = [],
    relojes: readonly number[] | null = null,
  ) {
    this.pistas = pistas;
    const ms = def.reloj?.ms(config) ?? null;
    if (ms !== null) {
      this.#restante = relojes
        ? [...relojes]
        : Array.from({ length: def.juego.asientos(estado) }, () => ms);
    }
    this.#asistente = new AsistenteSesion(
      def.id,
      config,
      contextoAsistente(def, config),
      {
        decision: () => {
          if (this.fin !== null) return null;
          const legales = this.def.juego.accionesLegales(this.#estado, HUMANO);
          // En los juegos simultáneos el jugador decide aunque la IA esté pensando.
          if (legales.length === 0 || (this.bloqueada && !this.def.simultaneo)) return null;
          return {
            vista: this.vista,
            legales,
            azar: `${this.semilla}/asistente/${this.#jugadas.length}`,
          };
        },
        cerrada: () => this.#cerrada,
        alAconsejar: () => this.#guardar(),
      },
      asistido,
      fasesAconsejadas,
    );
    this.def = def;
    this.config = config;
    this.semilla = semilla;
    this.nivel = nivel;
    this.#estado = estado;
    this.#jugadas = jugadas;
    this.#tiempoPrevio = tiempoMs;
    this.#azarEsperas = new Generador(crearAzar(`${semilla}/esperas/${jugadas.length}`));
    this.#guardar();
    this.#continuar();
  }

  static nueva<C, E, A, V>(
    def: DefJuego<C, E, A, V>,
    config: C,
    semilla: string,
    nivel: NivelIA = 'normal',
    asistido = false,
  ): Resultado<Sesion<C, E, A, V>> {
    const r = def.juego.crear(config, semilla);
    if (!r.ok) return r;
    return ok(new Sesion(def, config, semilla, r.valor, [], 0, nivel, 0, asistido));
  }

  static desdeGuardado<C, E, A, V>(
    def: DefJuego<C, E, A, V>,
    g: Guardado,
  ): Resultado<Sesion<C, E, A, V>> {
    const registro = {
      config: g.config as C,
      semilla: g.semilla,
      jugadas: g.jugadas as Jugada<A>[],
    };
    const r = repetir(def.juego, registro);
    if (!r.ok) return r;
    if (def.juego.resultado(r.valor) !== null) return error('La partida guardada ya terminó');
    return ok(
      new Sesion(
        def,
        registro.config,
        g.semilla,
        r.valor,
        [...registro.jugadas],
        g.tiempoMs,
        // Las partidas guardadas antes de los niveles se retoman en Normal.
        g.nivel ?? 'normal',
        g.pistas ?? 0,
        // Las partidas guardadas antes del modo asistido se retoman sin él.
        g.asistido ?? false,
        g.fasesAconsejadas ?? [],
        g.relojes ?? null,
      ),
    );
  }

  // ── Reloj ──

  /** El reloj de la partida, o `null` si se juega sin reloj. */
  get reloj(): RelojMesa | null {
    if (this.#restante === null) return null;
    const corriendo = this.#corriendo;
    return { restante: (asiento) => this.#restanteDe(asiento), corriendo };
  }

  #restanteDe(asiento: Asiento): number {
    const base = this.#restante?.[asiento] ?? 0;
    const corre = this.#corriendo === asiento ? Date.now() - this.#corriendoDesde : 0;
    return Math.max(0, base - corre);
  }

  /** Apunta el tiempo gastado por el que corría y para el reloj. */
  #pararReloj(): void {
    if (this.#temporizadorReloj !== null) clearTimeout(this.#temporizadorReloj);
    this.#temporizadorReloj = null;
    const a = this.#corriendo;
    if (this.#restante === null || a === null) return;
    const restante = [...this.#restante];
    restante[a] = this.#restanteDe(a);
    this.#restante = restante;
    this.#corriendo = null;
  }

  /** Pone a correr el reloj del asiento que tiene que actuar, y programa su fin de tiempo. */
  #arrancarReloj(): void {
    if (this.#restante === null || this.#cerrada || this.#pausada || this.fin !== null) return;
    this.#pararReloj();
    const juego = this.def.juego;
    const asientos = Array.from({ length: juego.asientos(this.#estado) }, (_, a) => a);
    const actua = asientos.find((a) => juego.accionesLegales(this.#estado, a).length > 0);
    if (actua === undefined) return;
    this.#corriendo = actua;
    this.#corriendoDesde = Date.now();
    this.#temporizadorReloj = setTimeout(() => this.#sinTiempo(actua), this.#restante[actua]!);
  }

  /** Se acabó el tiempo de `asiento`: juega por él la acción de tiempo agotado, si puede. */
  #sinTiempo(asiento: Asiento): void {
    this.#temporizadorReloj = null;
    if (this.#cerrada || this.fin !== null || this.#corriendo !== asiento) return;
    if (this.#restanteDe(asiento) > 0) {
      this.#arrancarReloj();
      return;
    }
    const agotado = this.def.reloj!.agotado;
    if (
      !this.def.juego.accionesLegales(this.#estado, asiento).some((a) => igualesJSON(a, agotado))
    ) {
      return;
    }
    this.#pararReloj();
    if (this.#temporizador !== null) clearTimeout(this.#temporizador);
    this.#temporizador = null;
    this.pensando = null;
    this.#aplicar(asiento, agotado);
  }

  // ── Deshacer ──

  /** Se puede deshacer: el juego lo permite y el jugador ya ha jugado en esta partida. */
  get puedeDeshacer(): boolean {
    void this.#cambios;
    return (
      this.def.deshacer === true &&
      this.fin === null &&
      !this.#cerrada &&
      this.#jugadas.some((j) => j.asiento === HUMANO)
    );
  }

  /**
   * Quita la última jugada del jugador y las de la IA que vinieron después, y reconstruye el
   * estado repitiendo el registro. El reloj no se devuelve.
   */
  deshacer(): void {
    if (!this.puedeDeshacer) return;
    let i = this.#jugadas.length - 1;
    while (i >= 0 && this.#jugadas[i]!.asiento !== HUMANO) i--;
    const jugadas = this.#jugadas.slice(0, i);
    const r = repetir(this.def.juego, { config: this.config, semilla: this.semilla, jugadas });
    if (!r.ok) return;
    if (this.#temporizador !== null) clearTimeout(this.#temporizador);
    this.#temporizador = null;
    this.#cancelarEsperas();
    this.#pararReloj();
    this.#estado = r.valor;
    this.#jugadas = jugadas;
    this.#cambios++;
    this.#azares.clear();
    this.lecturas = [];
    this.pensando = null;
    this.bloqueada = false;
    this.retenida = false;
    this.#guardar();
    this.#continuar();
  }

  /** Tiempo jugado; se detiene al terminar la partida. */
  tiempoMs(): number {
    return this.#tiempoPrevio + (this.fin === null ? Date.now() - this.#desde : 0);
  }

  /** Intenta una acción del humano. Devuelve `false` si no es legal o no es su momento. */
  jugar(accion: A): boolean {
    if (this.bloqueada || this.#cerrada) return false;
    const previa = this.#asistente.previa(this.vista);
    const n = this.#jugadas.length;
    if (!this.#aplicar(HUMANO, accion)) return false;
    this.lecturas = [];
    this.#asistente.alJugar(previa, accion, `${this.semilla}/asistente/${n}/comentario`);
    return true;
  }

  /** Activa o desactiva el modo asistido sin cambiar la partida. */
  alternarAsistido(): void {
    if (!this.puedeAsistir) return;
    this.lecturas = [];
    this.#asistente.alternar();
    this.#guardar();
  }

  cerrarConsejo(): void {
    this.#asistente.cerrarConsejo();
  }

  cerrarComentario(): void {
    this.#asistente.cerrarComentario();
  }

  /**
   * Por qué el rival de `asiento` hizo `accion`, con su propia vista de antes de jugar (que no
   * sale del cálculo). Se guardan las de los rivales desde la última jugada del jugador.
   */
  #leer(asiento: Asiento, vista: V, legales: readonly A[], accion: A, n: number): void {
    if (!this.asistido) return;
    const jugada = this.#asistente.jugadas;
    const jugadores = this.def.juego.asientos(this.#estado);
    pedir({
      tipo: 'leer',
      juego: this.def.id,
      config: this.config,
      vista,
      legales,
      accion,
      azar: `${this.semilla}/asistente/${n}/lectura`,
    })
      .then((motivo) => {
        if (this.#cerrada || !this.asistido || jugada !== this.#asistente.jugadas) return;
        this.lecturas = [...this.lecturas, { asiento, jugadores, motivo }].slice(-MAX_LECTURAS);
      })
      .catch(() => {});
  }

  /**
   * Pista para el jugador (solitarios): un movimiento útil, o `null` si no ve ninguno. Cada
   * pista dada cuenta como usada. No mueve nada.
   */
  pedirPista(): A | null {
    const pista = this.#pista();
    if (pista !== null) {
      this.pistas++;
      this.#guardar();
    }
    return pista;
  }

  hayPista(): boolean {
    return this.#pista() !== null;
  }

  #pista(): A | null {
    if (!this.def.pista || this.#cerrada || this.fin !== null) return null;
    return this.def.pista(this.vista, this.legales);
  }

  seguir(): void {
    if (!this.retenida || this.#cerrada) return;
    this.retenida = false;
    this.#continuar();
  }

  /** Guarda el tiempo y detiene la IA. La sesión deja de responder. */
  /** Termina la partida ahora con el marcador de las manos jugadas, si se puede. */
  terminar(): void {
    const fin = this.marcadorAnticipado;
    if (fin === null || this.#cerrada) return;
    if (this.#temporizador !== null) clearTimeout(this.#temporizador);
    this.#temporizador = null;
    this.#cancelarEsperas();
    this.#finAnticipado = fin;
    this.#tiempoPrevio += Date.now() - this.#desde;
    this.pensando = null;
    this.bloqueada = false;
    this.retenida = false;
    borrarGuardado();
    this.#registrarFin(fin);
  }

  /** En local no hay votaciones. */
  votarFin(): void {}

  cerrar(): void {
    if (this.#cerrada) return;
    this.#pararReloj();
    this.#guardar();
    this.#cerrada = true;
    if (this.#temporizador !== null) clearTimeout(this.#temporizador);
    this.#cancelarEsperas();
  }

  /** Guarda el progreso (p. ej. al ocultar la página). */
  guardarAhora(): void {
    if (!this.#cerrada) this.#guardar();
  }

  /** Detiene los turnos de la IA (p. ej. mientras se consulta la guía). No cambia el juego. */
  pausar(): void {
    if (this.#pausada || this.#cerrada) return;
    this.#pararReloj();
    this.#pausada = true;
    if (this.#temporizador !== null) {
      clearTimeout(this.#temporizador);
      this.#temporizador = null;
      this.#pendiente = true;
    }
    if (this.#esperas.size > 0) {
      this.#cancelarEsperas();
      this.#pendiente = true;
    }
  }

  /** Reanuda lo que hubiera quedado pendiente al pausar. */
  reanudar(): void {
    if (!this.#pausada) return;
    this.#pausada = false;
    if (this.#pendiente) {
      this.#pendiente = false;
      this.#continuar();
    } else {
      this.#arrancarReloj();
    }
  }

  #aplicar(asiento: Asiento, accion: A): boolean {
    const antes = this.vista;
    const r = aplicar(this.def.juego, this.#estado, asiento, accion);
    if (!r.ok) return false;
    this.#pararReloj();
    this.#estado = r.valor;
    this.#jugadas.push({ asiento, accion });
    this.#cambios++;
    if (this.fin !== null) {
      this.#tiempoPrevio += Date.now() - this.#desde;
      borrarGuardado();
      this.#registrarFin(this.fin);
    } else {
      this.#guardar();
    }
    const pausa = this.def.pausaTras(antes, this.vista) * ritmo.factor;
    const retener =
      ritmo.retieneBazas &&
      this.fin === null &&
      (this.def.bazaTerminada?.(antes, this.vista) ?? bazaCerrada(antes, this.vista));
    if (retener || pausa > 0) {
      this.bloqueada = true;
      this.#asistente.actualizar();
    }
    if (retener) {
      this.retenida = true;
      this.#cancelarEsperas();
    } else if (pausa > 0) {
      this.bloqueada = true;
      // La pausa detiene a todos, también a las IAs que esperaban para actuar.
      this.#cancelarEsperas();
      this.#programar(pausa, () => this.#continuar());
    } else {
      this.#continuar();
    }
    return true;
  }

  /** Si le toca a un asiento de la IA, programa su jugada; si no, desbloquea al humano. */
  #continuar(): void {
    if (this.#cerrada) return;
    if (this.def.simultaneo && this.def.ia !== null) {
      this.#continuarSimultaneo();
      return;
    }
    const juego = this.def.juego;
    const asientos = Array.from({ length: juego.asientos(this.#estado) }, (_, a) => a);
    const turnoIA =
      this.fin === null && this.def.ia !== null
        ? asientos.find((a) => a !== HUMANO && juego.accionesLegales(this.#estado, a).length > 0)
        : undefined;
    this.#arrancarReloj();
    if (turnoIA === undefined) {
      this.pensando = null;
      this.bloqueada = false;
      this.#asistente.actualizar();
      return;
    }
    this.pensando = turnoIA;
    this.bloqueada = true;
    this.#asistente.actualizar();
    this.#programar(PAUSA_IA_MS * ritmo.factor, () => this.#jugarIA(turnoIA));
  }

  /**
   * Juegos simultáneos: el humano nunca espera a la IA. Cada IA con acciones tiene un
   * temporizador con la acción que tiene prevista; si la acción no cambia se mantiene (para que
   * las jugadas ajenas no reinicien su reloj) y si cambia se programa de nuevo.
   */
  #continuarSimultaneo(): void {
    this.pensando = null;
    this.bloqueada = false;
    this.#asistente.actualizar();
    if (this.fin !== null) {
      this.#cancelarEsperas();
      return;
    }
    if (this.#pausada) {
      this.#pendiente = true;
      return;
    }
    const juego = this.def.juego;
    for (let asiento = 0; asiento < juego.asientos(this.#estado); asiento++) {
      if (asiento === HUMANO) continue;
      const legales = juego.accionesLegales(this.#estado, asiento);
      const prevista = this.#esperas.get(asiento);
      if (legales.length === 0) {
        if (prevista) this.#cancelarEspera(asiento);
        continue;
      }
      const vista = juego.vistaDe(this.#estado, asiento);
      const decision = this.def.ia![this.nivel].decidir(vista, legales, this.#azarDe(asiento));
      if (prevista && igualesJSON(prevista.accion, decision.accion)) continue;
      if (prevista) this.#cancelarEspera(asiento);
      const ms = this.def.simultaneo!.esperaIA(
        vista,
        decision.accion,
        this.#azarEsperas,
        this.nivel,
      );
      const temporizador = setTimeout(() => {
        this.#esperas.delete(asiento);
        if (this.#cerrada) return;
        this.#azares.set(asiento, decision.azar);
        const n = this.#jugadas.length;
        const vistaRival = juego.vistaDe(this.#estado, asiento);
        const legalesRival = juego.accionesLegales(this.#estado, asiento);
        // Si ya no es legal (la partida cambió justo antes), se vuelve a decidir.
        if (this.#aplicar(asiento, decision.accion)) {
          this.#leer(asiento, vistaRival, legalesRival, decision.accion, n);
        } else {
          this.#continuar();
        }
      }, ms * FACTOR_PAUSAS);
      this.#esperas.set(asiento, { accion: decision.accion, temporizador });
    }
  }

  #cancelarEspera(asiento: Asiento): void {
    const prevista = this.#esperas.get(asiento);
    if (prevista) clearTimeout(prevista.temporizador);
    this.#esperas.delete(asiento);
  }

  #cancelarEsperas(): void {
    for (const asiento of [...this.#esperas.keys()]) this.#cancelarEspera(asiento);
  }

  #azarDe(asiento: Asiento): EstadoAzar {
    return (
      this.#azares.get(asiento) ?? crearAzar(`${this.semilla}/ia${asiento}/${this.#jugadas.length}`)
    );
  }

  #jugarIA(asiento: Asiento): void {
    if (this.fin !== null) return;
    const juego = this.def.juego;
    const azar = this.#azarDe(asiento);
    const vista = juego.vistaDe(this.#estado, asiento);
    const legales = juego.accionesLegales(this.#estado, asiento);
    const n = this.#jugadas.length;
    const decision = this.def.ia![this.nivel].decidir(vista, legales, azar);
    this.#azares.set(asiento, decision.azar);
    this.pensando = null;
    if (this.#aplicar(asiento, decision.accion)) {
      this.#leer(asiento, vista, legales, decision.accion, n);
    } else {
      // No debería pasar (la IA solo elige acciones legales); se evita bloquear la mesa.
      this.bloqueada = false;
    }
  }

  #programar(ms: number, accion: () => void): void {
    if (this.#temporizador !== null) clearTimeout(this.#temporizador);
    if (this.#pausada) {
      this.#pendiente = true;
      return;
    }
    this.#temporizador = setTimeout(() => {
      this.#temporizador = null;
      if (!this.#cerrada) accion();
    }, ms);
  }

  /** Suma la partida a las estadísticas: solo ocurre una vez, al pasar a terminada. */
  #registrarFin(fin: Fin): void {
    // Los solitarios (sin IA) también guardan el tiempo y los movimientos como récords.
    const vista = this.vista as { movimientos?: unknown; puntos?: unknown };
    const solitario = this.def.ia === null;
    const movimientos =
      solitario && typeof vista.movimientos === 'number' ? vista.movimientos : null;
    // TriPeaks lleva además una puntuación, que es récord aunque no se gane.
    const puntos = solitario && typeof vista.puntos === 'number' ? vista.puntos : null;
    this.novedades = registrarPartida(this.def.id, {
      resultado: resultadoDe(fin, HUMANO),
      tiempoMs: this.tiempoMs(),
      movimientos,
      puntos,
      anticipada: fin.anticipado === true,
    });
  }

  #guardar(): void {
    if (this.fin !== null) return;
    guardar({
      juego: this.def.id,
      config: this.config,
      semilla: this.semilla,
      jugadas: this.#jugadas,
      tiempoMs: this.tiempoMs(),
      nivel: this.nivel,
      pistas: this.pistas,
      asistido: this.asistido,
      fasesAconsejadas: this.#asistente.fases,
      ...(this.#restante !== null
        ? { relojes: this.#restante.map((_, a) => this.#restanteDe(a)) }
        : {}),
    });
  }
}
