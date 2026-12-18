import {
  crearAzar,
  Generador,
  igualesJSON,
  type Asiento,
  type EstadoAzar,
  type Fin,
  type IdJuegoRed,
  type JuegoEnRed,
  type NivelIA,
} from '@juegos/engine';
import { juegoDeApp } from './catalogos';
import {
  APP_POR_DEFECTO,
  MENSAJES_ERROR,
  type CodigoError,
  type IdApp,
  type InfoAsiento,
  type MensajeServidor,
  type RelojPartida,
  type SalaAbierta,
  type VotacionFin,
} from './protocolo';

/**
 * Una sala de juego en red (spec partidas-en-red; design, decisión 4). Es pura: no conoce los
 * sockets ni el reloj. Recibe la hora en cada llamada, envía los mensajes con `enviar` y dice
 * cuándo hay que despertarla (`proximoDespertar`) para que juegue la IA.
 */

/** La IA juega por un jugador desconectado pasado este tiempo. */
export const RELEVO_MS = 10_000;
/**
 * Antes de empezar, el asiento de quien pierde la conexión (por ejemplo, al compartir la
 * invitación en otra app, que deja la sala en segundo plano) se le guarda este tiempo.
 */
export const RESERVA_MS = 5 * 60_000;
/** Una sala empieza sola este tiempo después de crearse (change salas-abiertas). */
export const ESPERA_INICIO_MS = 60_000;
/** Pausa de la IA en los juegos por turnos, para que se pueda seguir la partida. */
export const PAUSA_IA_MS = 900;
/** Una pausa pedida por un jugador (resumen de mano, guía) dura como mucho esto. */
export const PAUSA_MAXIMA_MS = 60_000;
/** Una votación para terminar antes caduca pasado este tiempo sin respuesta de todos. */
export const VOTACION_MS = 60_000;
/** Quien propuso terminar y no salió adelante espera esto para volver a proponerlo. */
export const ESPERA_PROPUESTA_MS = 60_000;

/** La votación abierta para terminar antes. */
interface Votacion {
  readonly propone: Asiento;
  readonly votantes: Set<Asiento>;
  readonly aceptan: Set<Asiento>;
  readonly desde: number;
}

export type IdConexion = number;

export interface Dependencias {
  /** Envía un mensaje a una conexión. */
  enviar(conexion: IdConexion, mensaje: MensajeServidor): void;
  /** Un testigo secreto nuevo para un jugador. */
  testigo(): string;
  /** Una semilla nueva para una partida. */
  semilla(): string;
}

interface Jugador {
  readonly nombre: string;
  readonly testigo: string;
  conexion: IdConexion | null;
  /** Hora a la que se desconectó, o `null` si está conectado. */
  desconectadoDesde: number | null;
  /** Hora a la que pidió una pausa, o `null`. */
  pausaDesde: number | null;
}

/** Una jugada de la IA programada. */
interface Programada {
  readonly cuando: number;
  readonly accion: unknown;
}

export type Respuesta<T = undefined> =
  { readonly ok: true; readonly valor: T } | { readonly ok: false; readonly codigo: CodigoError };

const bien = <T>(valor: T): Respuesta<T> => ({ ok: true, valor });
const mal = (codigo: CodigoError): Respuesta<never> => ({ ok: false, codigo });

export class Sala {
  readonly codigo: string;
  /** La app de la sala: solo la ven y solo entran en ella los jugadores de esa app. */
  readonly app: IdApp;
  /** Un juego del catálogo de su app. */
  readonly juego: string;
  readonly config: unknown;
  readonly nivel: NivelIA;
  /** Modo asistido permitido: vale para toda la sala, revanchas incluidas. */
  readonly asistido: boolean;
  readonly #def: JuegoEnRed;
  readonly #deps: Dependencias;
  readonly #jugadores: (Jugador | null)[];
  #anfitrion: Asiento = 0;
  #partida = 0;
  #estado: unknown = null;
  #jugadas = 0;
  #azares: EstadoAzar[] = [];
  #programadas = new Map<Asiento, Programada>();
  /** Hora desde la que no hay nadie conectado, o `null`. */
  #vaciaDesde: number | null = null;
  /** El resultado de una partida terminada antes por acuerdo, o `null`. */
  #finForzado: Fin | null = null;
  #votacion: Votacion | null = null;
  /** Hasta cuándo no puede proponer terminar cada asiento al que se le rechazó. */
  #bloqueos = new Map<Asiento, number>();
  /** Quién propuso la votación que acaba de fallar: se avisa una vez. */
  #rechazada: Asiento | null = null;
  /** Hora a la que la sala empieza sola, o `null` si solo la empieza el anfitrión. */
  #empiezaEn: number | null = null;
  // ── Reloj (change reloj-ajedrez-red) ──
  /** Lo que le queda a cada asiento sin contar lo que lleva el que corre, o `null` sin reloj. */
  #relojes: number[] | null = null;
  /** El asiento cuyo reloj corre, o `null`. */
  #corre: Asiento | null = null;
  /** Desde cuándo corre. */
  #correDesde = 0;

  private constructor(
    codigo: string,
    app: IdApp,
    juego: string,
    def: JuegoEnRed,
    config: unknown,
    nivel: NivelIA,
    asistido: boolean,
    asientos: number,
    deps: Dependencias,
  ) {
    this.codigo = codigo;
    this.app = app;
    this.juego = juego;
    this.config = config;
    this.nivel = nivel;
    this.asistido = asistido;
    this.#def = def;
    this.#deps = deps;
    this.#jugadores = new Array<Jugador | null>(asientos).fill(null);
  }

  /** Crea la sala con el anfitrión en el asiento 0; falla si las opciones no son válidas. */
  static crear(
    datos: {
      codigo: string;
      /** Si falta, `juegos-de-mesa`. */
      app?: IdApp;
      juego: string;
      config: unknown;
      nivel: NivelIA;
      nombre: string;
      conexion: IdConexion;
      asistido?: boolean;
      /** Hora de creación, para la cuenta atrás. */
      ahora?: number;
      /** Cuánto espera antes de empezar sola; `null`, sin cuenta atrás (solo el anfitrión). */
      espera?: number | null;
    },
    deps: Dependencias,
  ): Respuesta<Sala> {
    const app = datos.app ?? APP_POR_DEFECTO;
    const def = juegoDeApp(app, datos.juego);
    if (def === null) return mal('juego-desconocido');
    const prueba = def.juego.crear(datos.config, 'prueba');
    if (!prueba.ok) return mal('config-invalida');
    const sala = new Sala(
      datos.codigo,
      app,
      datos.juego,
      def,
      datos.config,
      datos.nivel,
      datos.asistido === true,
      def.juego.asientos(prueba.valor),
      deps,
    );
    const ahora = datos.ahora ?? 0;
    sala.#empiezaEn = datos.espera === null ? null : ahora + (datos.espera ?? ESPERA_INICIO_MS);
    sala.#sentar(0, datos.nombre, datos.conexion);
    sala.#enviarSala(ahora);
    return bien(sala);
  }

  // ── Consultas ──────────────────────────────────────────────────────────────

  get empezada(): boolean {
    return this.#estado !== null;
  }

  get asientos(): number {
    return this.#jugadores.length;
  }

  get anfitrion(): Asiento {
    return this.#anfitrion;
  }

  /** Asiento de una conexión, o `null`. */
  asientoDe(conexion: IdConexion): Asiento | null {
    const a = this.#jugadores.findIndex((j) => j?.conexion === conexion);
    return a < 0 ? null : a;
  }

  /** Nombre del jugador de un asiento, o `null` si es de la IA. */
  nombreDe(asiento: Asiento): string | null {
    return this.#jugadores[asiento]?.nombre ?? null;
  }

  /** Milisegundos que faltan para que empiece sola, o `null` (empezada o sin cuenta atrás). */
  #quedanMs(ahora: number): number | null {
    return this.empezada || this.#empiezaEn === null ? null : Math.max(0, this.#empiezaEn - ahora);
  }

  /** La sala tal como sale en «Partidas abiertas», o `null` si no espera jugadores. */
  abierta(ahora: number): SalaAbierta | null {
    const quedanMs = this.#quedanMs(ahora);
    const ocupados = this.#jugadores.filter((j) => j !== null).length;
    if (quedanMs === null || ocupados >= this.#jugadores.length) return null;
    return {
      codigo: this.codigo,
      // Solo la ven los jugadores de su app (ver la nota de `protocolo.ts`).
      juego: this.juego as IdJuegoRed,
      anfitrion: this.#jugadores[this.#anfitrion]?.nombre ?? '',
      ocupados,
      asientos: this.#jugadores.length,
      quedanMs,
      ...(this.app === 'realchess3d' ? { config: this.config } : {}),
    };
  }

  /** Lleva vacía (sin nadie conectado) desde esta hora, o `null`. */
  get vaciaDesde(): number | null {
    return this.#vaciaDesde;
  }

  /** Estado completo de la partida (solo para tests y diagnóstico; nunca se envía). */
  get estado(): unknown {
    return this.#estado;
  }

  // ── Entrar y salir ─────────────────────────────────────────────────────────

  /** Un jugador nuevo entra en el primer asiento libre (solo antes de empezar). */
  unirse(nombre: string, conexion: IdConexion, ahora: number): Respuesta<Asiento> {
    if (this.empezada) return mal('empezada');
    const libre = this.#jugadores.findIndex((j) => j === null);
    if (libre < 0) return mal('sala-llena');
    this.#sentar(libre, nombre, conexion);
    this.#actualizar(ahora);
    return bien(libre);
  }

  /** Un jugador vuelve con su testigo: recupera su asiento. */
  volver(testigo: string, conexion: IdConexion, ahora: number): Respuesta<Asiento> {
    const a = this.#jugadores.findIndex((j) => j?.testigo === testigo);
    if (a < 0) return mal('testigo');
    const j = this.#jugadores[a]!;
    j.conexion = conexion;
    j.desconectadoDesde = null;
    j.pausaDesde = null;
    this.#deps.enviar(conexion, { tipo: 'entrada', codigo: this.codigo, asiento: a, testigo });
    this.#actualizar(ahora);
    return bien(a);
  }

  /**
   * Se cierra la conexión de un jugador, o sale (`sale`). Antes de empezar, quien sale deja
   * libre su asiento y quien pierde la conexión lo conserva `RESERVA_MS`; con la partida
   * empezada queda desconectado y la IA lo releva pasado `RELEVO_MS`.
   */
  desconectar(asiento: Asiento, ahora: number, sale = false): void {
    const j = this.#jugadores[asiento];
    if (!j) return;
    if (!this.empezada && sale) {
      this.#liberar(asiento);
    } else if (!this.empezada) {
      j.conexion = null;
      j.desconectadoDesde = ahora;
      j.pausaDesde = null;
    } else {
      j.conexion = null;
      j.desconectadoDesde = ahora;
      j.pausaDesde = null;
      // Su voto deja de hacer falta.
      if (this.#votacion !== null) {
        this.#votacion.votantes.delete(asiento);
        this.#votacion.aceptan.delete(asiento);
        this.#cerrarSiUnanime();
      }
    }
    this.#actualizar(ahora);
  }

  /** Cambia de asiento antes de empezar. */
  cambiarAsiento(asiento: Asiento, nuevo: Asiento, ahora: number): Respuesta {
    if (this.empezada) return mal('empezada');
    if (nuevo >= this.asientos || this.#jugadores[nuevo] !== null) return mal('asiento-ocupado');
    this.#jugadores[nuevo] = this.#jugadores[asiento]!;
    this.#jugadores[asiento] = null;
    if (this.#anfitrion === asiento) this.#anfitrion = nuevo;
    this.#deps.enviar(this.#jugadores[nuevo]!.conexion!, {
      tipo: 'entrada',
      codigo: this.codigo,
      asiento: nuevo,
      testigo: this.#jugadores[nuevo]!.testigo,
    });
    this.#actualizar(ahora);
    return bien(undefined);
  }

  // ── Partida ────────────────────────────────────────────────────────────────

  /** Empieza la partida (solo el anfitrión): los asientos libres los juega la IA. */
  empezar(asiento: Asiento, ahora: number): Respuesta {
    if (asiento !== this.#anfitrion) return mal('no-anfitrion');
    if (this.empezada) return mal('empezada');
    this.#nuevaPartida(ahora);
    this.#actualizar(ahora);
    return bien(undefined);
  }

  /** Otra partida con las mismas opciones y asientos (solo el anfitrión, al terminar). */
  revancha(asiento: Asiento, ahora: number): Respuesta {
    if (asiento !== this.#anfitrion) return mal('no-anfitrion');
    if (!this.empezada) return mal('no-empezada');
    if (this.#resultado() === null) return mal('empezada');
    this.#nuevaPartida(ahora);
    this.#actualizar(ahora);
    return bien(undefined);
  }

  /**
   * Aplica la jugada de un jugador. `n` son las jugadas que había visto: si la partida ha
   * avanzado desde entonces (salvo en los juegos en tiempo real), se rechaza. Si llega cuando su
   * reloj ya ha vencido, gana el reloj: se juega el tiempo agotado y la jugada no se aplica.
   */
  jugar(asiento: Asiento, accion: unknown, n: number, ahora: number): Respuesta {
    if (!this.empezada) return mal('no-empezada');
    if (this.#finForzado !== null) return mal('accion-ilegal');
    if (this.#esAgotado(accion)) return mal('accion-ilegal');
    if (this.#agotarSiVence(ahora)) {
      this.#actualizar(ahora);
      return bien(undefined);
    }
    if (n !== this.#jugadas && this.#def.retrasoIA === null) return mal('desfase');
    const legales = this.#legalesDe(asiento);
    if (!legales.some((a) => igualesJSON(a, accion))) return mal('accion-ilegal');
    this.#aplicar(asiento, accion, ahora);
    this.#actualizar(ahora);
    return bien(undefined);
  }

  /** Un jugador abre o cierra un panel que pide pausar a la IA. */
  pausa(asiento: Asiento, activa: boolean, ahora: number): void {
    const j = this.#jugadores[asiento];
    if (!j) return;
    j.pausaDesde = activa ? ahora : null;
    this.#actualizar(ahora);
  }

  /**
   * Un jugador propone terminar la partida antes (spec partidas-en-red, «Votación para terminar
   * antes en red»). Votan los humanos conectados; si es el único, termina en el acto.
   */
  proponerFin(asiento: Asiento, ahora: number): Respuesta {
    if (!this.empezada) return mal('no-empezada');
    if (this.#marcador() === null) return mal('sin-fin-anticipado');
    if (this.#votacion !== null) return mal('votacion-abierta');
    if ((this.#bloqueos.get(asiento) ?? 0) > ahora) return mal('espera-para-proponer');
    const votantes = new Set(this.#jugadores.flatMap((j, a) => (j?.conexion != null ? [a] : [])));
    this.#votacion = { propone: asiento, votantes, aceptan: new Set([asiento]), desde: ahora };
    this.#cerrarSiUnanime();
    this.#actualizar(ahora);
    return bien(undefined);
  }

  /** Un jugador acepta o rechaza la propuesta de terminar; un rechazo la cierra sin más. */
  votarFin(asiento: Asiento, acepta: boolean, ahora: number): Respuesta {
    const v = this.#votacion;
    if (v === null || !v.votantes.has(asiento)) return mal('sin-votacion');
    if (acepta) {
      v.aceptan.add(asiento);
      this.#cerrarSiUnanime();
    } else {
      this.#fallarVotacion(ahora);
    }
    this.#actualizar(ahora);
    return bien(undefined);
  }

  /** Mensaje de error para una conexión. */
  error(conexion: IdConexion, codigo: CodigoError): void {
    this.#deps.enviar(conexion, { tipo: 'error', codigo, mensaje: MENSAJES_ERROR[codigo] });
  }

  // ── Tiempo ─────────────────────────────────────────────────────────────────

  /** Milisegundos hasta que haya que llamar a `despertar`, o `null` si no hace falta. */
  proximoDespertar(ahora: number): number | null {
    const momentos: number[] = [];
    if (!this.empezada) {
      for (const j of this.#jugadores) {
        if (j?.desconectadoDesde != null) momentos.push(j.desconectadoDesde + RESERVA_MS);
      }
      if (this.#empiezaEn !== null) momentos.push(this.#empiezaEn);
    } else {
      for (const j of this.#jugadores) {
        if (j?.desconectadoDesde != null && ahora - j.desconectadoDesde < RELEVO_MS) {
          momentos.push(j.desconectadoDesde + RELEVO_MS);
        }
        if (j?.pausaDesde != null) momentos.push(j.pausaDesde + PAUSA_MAXIMA_MS);
      }
      if (this.#votacion !== null) momentos.push(this.#votacion.desde + VOTACION_MS);
      // El reloj no se para con las pausas.
      const vence = this.#venceAgotable();
      if (vence !== null) momentos.push(vence);
      const pausada = this.#pausada(ahora);
      if (!pausada) for (const p of this.#programadas.values()) momentos.push(p.cuando);
    }
    if (momentos.length === 0) return null;
    return Math.max(0, Math.min(...momentos) - ahora);
  }

  /** Juega lo que le toque a la IA y avisa de los relevos que hayan vencido. */
  despertar(ahora: number): void {
    if (!this.empezada) {
      // Se liberan los asientos guardados que han caducado.
      this.#jugadores.forEach((j, a) => {
        if (j?.desconectadoDesde != null && ahora - j.desconectadoDesde >= RESERVA_MS) {
          this.#liberar(a);
        }
      });
      // Vencida la cuenta atrás, empieza sola, con la IA en los asientos libres.
      if (this.#empiezaEn !== null && ahora >= this.#empiezaEn) this.#nuevaPartida(ahora);
      this.#actualizar(ahora);
      return;
    }
    for (const j of this.#jugadores) {
      if (j?.pausaDesde != null && ahora - j.pausaDesde >= PAUSA_MAXIMA_MS) j.pausaDesde = null;
    }
    if (this.#votacion !== null && ahora - this.#votacion.desde >= VOTACION_MS) {
      this.#fallarVotacion(ahora);
    }
    if (!this.#pausada(ahora)) {
      const vencidas = [...this.#programadas.entries()]
        .filter(([, p]) => p.cuando <= ahora)
        .sort(([a, x], [b, y]) => x.cuando - y.cuando || a - b);
      for (const [asiento, p] of vencidas) {
        if (!this.#programadas.has(asiento)) continue;
        // Si un reloj vence antes de que le toque a esta jugada, va primero el reloj.
        this.#agotarSiVence(p.cuando);
        if (!this.#programadas.has(asiento)) continue;
        this.#programadas.delete(asiento);
        this.#jugarIA(asiento, p.cuando);
      }
    }
    this.#agotarSiVence(ahora);
    this.#actualizar(ahora);
  }

  // ── Interno ────────────────────────────────────────────────────────────────

  /** Deja libre un asiento antes de empezar; si era del anfitrión, lo es el siguiente conectado. */
  #liberar(asiento: Asiento) {
    this.#jugadores[asiento] = null;
    if (asiento === this.#anfitrion) {
      const otro = this.#jugadores.findIndex((x) => x?.conexion != null);
      this.#anfitrion = otro < 0 ? 0 : otro;
    }
  }

  #sentar(asiento: Asiento, nombre: string, conexion: IdConexion) {
    const testigo = this.#deps.testigo();
    this.#jugadores[asiento] = {
      nombre,
      testigo,
      conexion,
      desconectadoDesde: null,
      pausaDesde: null,
    };
    this.#deps.enviar(conexion, { tipo: 'entrada', codigo: this.codigo, asiento, testigo });
  }

  #nuevaPartida(ahora: number) {
    const semilla = this.#deps.semilla();
    const creado = this.#def.juego.crear(this.config, semilla);
    if (!creado.ok) throw new Error(creado.error);
    this.#estado = creado.valor;
    const ms = this.#def.reloj?.ms(this.config) ?? null;
    this.#relojes = ms === null ? null : this.#jugadores.map(() => ms);
    this.#corre = null;
    this.#correDesde = ahora;
    this.#jugadas = 0;
    this.#partida++;
    this.#azares = this.#jugadores.map((_, a) => crearAzar(`${semilla}/ia${a}`));
    this.#programadas.clear();
    this.#finForzado = null;
    this.#votacion = null;
    this.#bloqueos.clear();
    this.#rechazada = null;
  }

  /** El resultado de la partida: el acordado al terminar antes, o el del juego. */
  #resultado(): Fin | null {
    return this.#finForzado ?? this.#def.juego.resultado(this.#estado);
  }

  /** El resultado si se terminara ahora, o `null` si no se puede terminar antes. */
  #marcador(): Fin | null {
    if (!this.empezada || this.#finForzado !== null) return null;
    return this.#def.juego.finAnticipado?.(this.#estado) ?? null;
  }

  /** Si ya han aceptado todos los que votan, la partida termina con el marcador. */
  #cerrarSiUnanime() {
    const v = this.#votacion;
    if (v === null || [...v.votantes].some((a) => !v.aceptan.has(a))) return;
    this.#finForzado = this.#marcador();
    this.#votacion = null;
    this.#programadas.clear();
  }

  /** La votación se rechaza o caduca: se avisa y quien la propuso espera para repetirla. */
  #fallarVotacion(ahora: number) {
    const v = this.#votacion!;
    this.#votacion = null;
    this.#rechazada = v.propone;
    this.#bloqueos.set(v.propone, ahora + ESPERA_PROPUESTA_MS);
  }

  /** Aplica una acción a esta hora: el reloj pasa al asiento que actúa después. */
  #aplicar(asiento: Asiento, accion: unknown, ahora: number) {
    this.#estado = this.#def.juego.transicion(this.#estado, asiento, accion);
    this.#jugadas++;
    this.#ajustarReloj(ahora);
  }

  /** Las acciones legales de un asiento, sin la de tiempo agotado, que solo juega el servidor. */
  #legalesDe(asiento: Asiento): unknown[] {
    const legales = this.#def.juego.accionesLegales(this.#estado, asiento);
    return this.#def.reloj ? legales.filter((a) => !this.#esAgotado(a)) : [...legales];
  }

  #esAgotado(accion: unknown): boolean {
    const reloj = this.#def.reloj;
    return reloj !== undefined && igualesJSON(accion, reloj.agotado);
  }

  // ── Reloj ──

  /**
   * Descuenta al que corría el tiempo hasta `ahora` y pone a correr el del primer asiento con
   * acciones legales; con la partida terminada no corre ninguno. Repetirlo no cambia nada.
   */
  #ajustarReloj(ahora: number) {
    const relojes = this.#relojes;
    if (relojes === null) return;
    if (this.#corre !== null) {
      const a = this.#corre;
      relojes[a] = Math.max(0, relojes[a]! - Math.max(0, ahora - this.#correDesde));
    }
    this.#corre = null;
    this.#correDesde = ahora;
    if (this.#resultado() !== null) return;
    for (let a = 0; a < this.asientos; a++) {
      if (this.#def.juego.accionesLegales(this.#estado, a).length > 0) {
        this.#corre = a;
        return;
      }
    }
  }

  /** Hora a la que vence el reloj que corre, si al vencer se puede jugar el tiempo agotado. */
  #venceAgotable(): number | null {
    const a = this.#corre;
    const reloj = this.#def.reloj;
    if (a === null || this.#relojes === null || reloj === undefined) return null;
    const legales = this.#def.juego.accionesLegales(this.#estado, a);
    if (!legales.some((x) => igualesJSON(x, reloj.agotado))) return null;
    return this.#correDesde + this.#relojes[a]!;
  }

  /** Si el reloj que corre ha vencido a la hora `hasta`, juega por él el tiempo agotado. */
  #agotarSiVence(hasta: number): boolean {
    const a = this.#corre;
    const vence = this.#venceAgotable();
    if (a === null || vence === null || vence > hasta) return false;
    this.#programadas.delete(a);
    this.#aplicar(a, this.#def.reloj!.agotado, vence);
    return true;
  }

  /** El reloj tal como se envía a esta hora, o `null` sin reloj. */
  #infoReloj(ahora: number): RelojPartida | null {
    const relojes = this.#relojes;
    if (relojes === null) return null;
    const corre = this.#corre;
    return {
      restante: relojes.map((ms, a) =>
        a === corre ? Math.max(0, ms - Math.max(0, ahora - this.#correDesde)) : ms,
      ),
      corre,
    };
  }

  /** La IA juega por este asiento: libre, o de un jugador desconectado hace tiempo. */
  #juegaIA(asiento: Asiento, ahora: number): boolean {
    const j = this.#jugadores[asiento];
    return j === null || (j?.desconectadoDesde != null && ahora - j.desconectadoDesde >= RELEVO_MS);
  }

  #pausada(ahora: number): boolean {
    // Mientras se vota terminar, la IA espera.
    if (this.#votacion !== null) return true;
    return this.#jugadores.some(
      (j) => j?.conexion != null && j.pausaDesde != null && ahora - j.pausaDesde < PAUSA_MAXIMA_MS,
    );
  }

  /** Lo que haría ahora la IA del asiento, sin gastar su azar. */
  #decisionIA(asiento: Asiento, legales: readonly unknown[]) {
    const vista = this.#def.juego.vistaDe(this.#estado, asiento);
    return this.#def.ias[this.nivel].decidir(vista, legales, this.#azares[asiento]!);
  }

  #jugarIA(asiento: Asiento, ahora: number) {
    const legales = this.#legalesDe(asiento);
    if (legales.length === 0) return;
    const d = this.#decisionIA(asiento, legales);
    this.#azares[asiento] = d.azar;
    this.#aplicar(asiento, d.accion, ahora);
  }

  /** Reprograma la IA y envía la sala y la partida a todos los conectados. */
  #actualizar(ahora: number) {
    const conectados = this.#jugadores.some((j) => j?.conexion != null);
    this.#vaciaDesde = conectados ? null : (this.#vaciaDesde ?? ahora);
    if (this.empezada) {
      this.#ajustarReloj(ahora);
      this.#programar(ahora);
    }
    this.#enviarSala(ahora);
    if (this.empezada) this.#enviarPartida(ahora);
  }

  #programar(ahora: number) {
    const juego = this.#def.juego;
    if (this.#resultado() !== null) {
      this.#programadas.clear();
      return;
    }
    const nuevas = new Map<Asiento, Programada>();
    for (let a = 0; a < this.asientos; a++) {
      const legales = this.#legalesDe(a);
      if (legales.length === 0 || !this.#juegaIA(a, ahora)) continue;
      const previa = this.#programadas.get(a);
      if (this.#def.retrasoIA === null) {
        // Por turnos: una sola jugada pendiente, con la pausa fija desde que le toca.
        nuevas.set(a, previa ?? { cuando: ahora + PAUSA_IA_MS, accion: null });
        continue;
      }
      // En tiempo real: se conserva el plazo mientras la acción prevista no cambie.
      const d = this.#decisionIA(a, legales);
      if (previa && igualesJSON(previa.accion, d.accion)) {
        nuevas.set(a, previa);
      } else {
        const vista = juego.vistaDe(this.#estado, a);
        const g = new Generador(crearAzar(`${this.codigo}/${this.#partida}/${this.#jugadas}/${a}`));
        const espera = this.#def.retrasoIA(vista, d.accion, g, this.nivel);
        nuevas.set(a, { cuando: ahora + espera, accion: d.accion });
      }
    }
    this.#programadas = nuevas;
  }

  #infoAsientos(ahora: number): (InfoAsiento | null)[] {
    return this.#jugadores.map((j) =>
      j === null
        ? null
        : {
            nombre: j.nombre,
            conectado: j.conexion !== null,
            relevado: this.empezada && this.#juegaIA(this.#jugadores.indexOf(j), ahora),
          },
    );
  }

  #infoVotacion(ahora: number): VotacionFin | null {
    const v = this.#votacion;
    const marcador = this.#marcador();
    if (v === null || marcador === null) return null;
    return {
      propone: v.propone,
      votantes: [...v.votantes],
      aceptan: [...v.aceptan],
      quedanMs: Math.max(0, v.desde + VOTACION_MS - ahora),
      marcador,
    };
  }

  #enviarSala(ahora = 0) {
    const mensaje: MensajeServidor = {
      tipo: 'sala',
      codigo: this.codigo,
      juego: this.juego as IdJuegoRed,
      config: this.config,
      nivel: this.nivel,
      asistido: this.asistido,
      anfitrion: this.#anfitrion,
      asientos: this.#infoAsientos(ahora),
      empezada: this.empezada,
      partida: this.#partida,
      puedeTerminar: this.#marcador() !== null,
      votacion: this.#infoVotacion(ahora),
      rechazada: this.#rechazada,
      empiezaEnMs: this.#quedanMs(ahora),
    };
    this.#rechazada = null;
    for (const j of this.#jugadores)
      if (j?.conexion != null) this.#deps.enviar(j.conexion, mensaje);
  }

  #enviarPartida(ahora: number) {
    const juego = this.#def.juego;
    const fin = this.#resultado();
    const reloj = this.#infoReloj(ahora);
    // El asiento de la IA que juega antes (en los juegos por turnos, el único).
    let piensa: Asiento | null = null;
    let antes = Infinity;
    for (const [a, p] of this.#programadas) {
      if (p.cuando < antes) {
        antes = p.cuando;
        piensa = a;
      }
    }
    this.#jugadores.forEach((j, a) => {
      if (j?.conexion == null) return;
      this.#deps.enviar(j.conexion, {
        tipo: 'partida',
        partida: this.#partida,
        n: this.#jugadas,
        vista: juego.vistaDe(this.#estado, a),
        legales: fin === null ? this.#legalesDe(a) : [],
        fin,
        piensa: this.#def.retrasoIA === null ? piensa : null,
        // Solo en los juegos con reloj, para no cambiar los mensajes de los demás.
        ...(this.#def.reloj ? { reloj } : {}),
      });
    });
  }
}
