import { describe, expect, it } from 'vitest';
import { nombrePermitido } from '../src/nombres';
import type { MensajeServidor } from '../src/protocolo';
import type { IdConexion } from '../src/sala';
import { AVISO_MS, AVISOS_POR_MINUTO, MAX_PRESENTES, Vestibulo } from '../src/vestibulo';

function nuevo() {
  const recibidos = new Map<IdConexion, MensajeServidor[]>();
  let ids = 0;
  const v = new Vestibulo({
    enviar(c, m) {
      recibidos.set(c, [...(recibidos.get(c) ?? []), m]);
    },
    id: () => (++ids).toString(16).padStart(8, '0'),
  });
  const ultimo = <T extends MensajeServidor['tipo']>(c: IdConexion, tipo: T) =>
    (recibidos.get(c) ?? []).filter((m) => m.tipo === tipo).at(-1) as
      Extract<MensajeServidor, { tipo: T }> | undefined;
  const entrar = (c: IdConexion, nombre: string, plataforma: 'app' | 'web', extra = {}) =>
    v.entrar(c, { nombre, plataforma, visible: true, silenciados: [], ...extra }, 0);
  const idDe = (c: IdConexion) => ultimo(c, 'presentes')!.yo;
  return { v, ultimo, entrar, idDe };
}

describe('lista de jugadores', () => {
  it('cada uno ve a los demás, con su plataforma, y se ve a sí mismo', () => {
    const { ultimo, entrar } = nuevo();
    entrar(1, 'Ana', 'app');
    entrar(2, 'Luis', 'web');
    const lista = ultimo(1, 'presentes')!.lista;
    expect(lista.map((p) => [p.nombre, p.plataforma, p.estado])).toEqual([
      ['Ana', 'app', 'libre'],
      ['Luis', 'web', 'libre'],
    ]);
    expect(ultimo(2, 'presentes')!.lista).toHaveLength(2);
  });

  it('quien sale deja de aparecer; quien no es visible no aparece para los demás', () => {
    const { v, ultimo, entrar } = nuevo();
    entrar(1, 'Ana', 'app');
    entrar(2, 'Luis', 'web', { visible: false });
    expect(ultimo(1, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Ana']);
    expect(ultimo(2, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Ana', 'Luis']);
    entrar(3, 'Eva', 'web');
    v.salir(1, 0);
    expect(ultimo(3, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Eva']);
  });

  it('los silenciados no se ven en ninguna dirección', () => {
    const { ultimo, entrar } = nuevo();
    entrar(1, 'Ana', 'app', { silenciados: ['luis'] });
    entrar(2, 'Luis', 'web');
    expect(ultimo(1, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Ana']);
    expect(ultimo(2, 'presentes')!.lista.map((p) => p.nombre)).toEqual(['Luis']);
  });

  it(`no admite más de ${MAX_PRESENTES} jugadores`, () => {
    const { entrar } = nuevo();
    for (let c = 1; c <= MAX_PRESENTES; c++) expect(entrar(c, `J${c}`, 'web').ok).toBe(true);
    expect(entrar(MAX_PRESENTES + 1, 'Otro', 'web')).toEqual({
      ok: false,
      codigo: 'vestibulo-lleno',
    });
  });
});

describe('invitaciones y peticiones', () => {
  it('una invitación aceptada llega al invitado con el código y la respuesta a quien invita', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    entrar(2, 'Luis', 'web');
    expect(v.invitar({ conexion: 9, nombre: 'Ana' }, idDe(2), 'escoba', 'ABCDE', 0).ok).toBe(true);
    const aviso = ultimo(2, 'aviso')!;
    expect(aviso).toMatchObject({
      de: 'Ana',
      aviso: 'invitacion',
      juego: 'escoba',
      codigo: 'ABCDE',
    });
    expect(ultimo(2, 'presentes')!.lista[0]!.estado).toBe('avisando');
    expect(v.responder(2, aviso.id, true, 10).ok).toBe(true);
    expect(ultimo(9, 'respuesta')).toMatchObject({ acepta: true, nombre: 'Luis' });
  });

  it('al responder, la lista vuelve a dar libre al invitado', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    entrar(1, 'Ana', 'web');
    entrar(2, 'Luis', 'web');
    v.invitar({ conexion: 9, nombre: 'Ana' }, idDe(2), 'escoba', 'ABCDE', 0);
    const luis = () => ultimo(1, 'presentes')!.lista.find((p) => p.nombre === 'Luis')!;
    expect(luis().estado).toBe('avisando');
    v.responder(2, ultimo(2, 'aviso')!.id, false, 10);
    expect(luis().estado).toBe('libre');
  });

  it('una petición aceptada espera a la sala y entonces manda entrar a quien la pidió', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    entrar(1, 'Ana', 'app');
    entrar(2, 'Luis', 'web');
    expect(v.pedir(2, idDe(1), 'brisca', 0).ok).toBe(true);
    const aviso = ultimo(1, 'aviso')!;
    expect(aviso).toMatchObject({ de: 'Luis', aviso: 'peticion', juego: 'brisca', codigo: null });
    expect(v.responder(1, aviso.id, true, 10).ok).toBe(true);
    expect(ultimo(2, 'entra')).toBeUndefined();
    expect(v.salaParaPeticion(aviso.id, 'QRSTV', 20).ok).toBe(true);
    expect(ultimo(2, 'entra')).toEqual({ tipo: 'entra', codigo: 'QRSTV' });
  });

  it('desde la web solo se pide partida a jugadores de la app', () => {
    const { v, entrar, idDe } = nuevo();
    entrar(1, 'Ana', 'web');
    entrar(2, 'Luis', 'web');
    expect(v.pedir(2, idDe(1), 'brisca', 0)).toEqual({
      ok: false,
      codigo: 'jugador-no-disponible',
    });
  });

  it('un aviso rechazado o caducado se responde como no aceptado', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    entrar(1, 'Ana', 'app');
    entrar(2, 'Luis', 'web');
    v.pedir(2, idDe(1), 'brisca', 0);
    v.responder(1, ultimo(1, 'aviso')!.id, false, 5);
    expect(ultimo(2, 'respuesta')).toMatchObject({ acepta: false });
    v.pedir(2, idDe(1), 'tute', 10);
    expect(v.proximoDespertar(10)).toBe(AVISO_MS);
    v.despertar(10 + AVISO_MS);
    expect(ultimo(2, 'respuesta')!.aviso).toBe(ultimo(1, 'aviso')!.id);
    expect(ultimo(1, 'aviso-cerrado')!.id).toBe(ultimo(1, 'aviso')!.id);
  });

  it('una sola pendiente por pareja y como mucho 5 avisos por minuto', () => {
    const { v, entrar, idDe } = nuevo();
    for (let c = 1; c <= 7; c++) entrar(c, `App${c}`, 'app');
    entrar(10, 'Luis', 'web');
    expect(v.pedir(10, idDe(1), 'brisca', 0).ok).toBe(true);
    expect(v.pedir(10, idDe(1), 'brisca', 0)).toEqual({ ok: false, codigo: 'aviso-pendiente' });
    for (let c = 2; c <= AVISOS_POR_MINUTO; c++)
      expect(v.pedir(10, idDe(c), 'brisca', 0).ok).toBe(true);
    expect(v.pedir(10, idDe(6), 'brisca', 0)).toEqual({ ok: false, codigo: 'demasiados-avisos' });
    expect(v.pedir(10, idDe(6), 'brisca', 61_000).ok).toBe(true);
  });

  it('no se puede invitar ni pedir a quien te ha silenciado', () => {
    const { v, entrar, idDe } = nuevo();
    entrar(1, 'Ana', 'app', { silenciados: ['LUIS'] });
    entrar(2, 'Luis', 'web');
    expect(v.pedir(2, ultimoId(v, idDe, 1), 'brisca', 0)).toEqual({
      ok: false,
      codigo: 'jugador-no-disponible',
    });
    expect(v.invitar({ conexion: 9, nombre: 'Luis' }, idDe(1), 'escoba', 'ABCDE', 0)).toEqual({
      ok: false,
      codigo: 'jugador-no-disponible',
    });
  });

  it('si el destinatario se va, el aviso se da por rechazado', () => {
    const { v, ultimo, entrar, idDe } = nuevo();
    entrar(1, 'Ana', 'app');
    entrar(2, 'Luis', 'web');
    v.pedir(2, idDe(1), 'brisca', 0);
    v.salir(1, 5);
    expect(ultimo(2, 'respuesta')).toMatchObject({ acepta: false });
  });
});

/** El id de un jugador aunque no se vea en la lista de otro (lo lee de su propia lista). */
const ultimoId = (_v: Vestibulo, idDe: (c: IdConexion) => string, c: IdConexion) => idDe(c);

describe('filtro de nombres', () => {
  it('rechaza palabras ofensivas aunque lleven tildes, mayúsculas o números', () => {
    expect(nombrePermitido('Ana')).toBe(true);
    expect(nombrePermitido('Concepción')).toBe(true);
    expect(nombrePermitido('Ana Porras')).toBe(true);
    expect(nombrePermitido('el PUTO amo')).toBe(false);
    expect(nombrePermitido('Luis')).toBe(true);
    expect(nombrePermitido('SH1T')).toBe(false);
    expect(nombrePermitido('Caralho')).toBe(false);
    expect(nombrePermitido('Mierdá')).toBe(false);
  });
});

describe('partidas abiertas (change salas-abiertas)', () => {
  it('la lista lleva las salas que esperan jugadores y se vuelve a mandar al refrescar', () => {
    let salas = [
      {
        codigo: 'ABCDE',
        juego: 'escoba' as const,
        anfitrion: 'Ana',
        ocupados: 1,
        asientos: 4,
        quedanMs: 50_000,
      },
    ];
    const recibidos: MensajeServidor[] = [];
    const v = new Vestibulo({
      enviar: (_c, m) => recibidos.push(m),
      id: () => 'abcdef01',
      salasAbiertas: () => salas,
    });
    v.entrar(1, { nombre: 'Luis', plataforma: 'web', visible: true, silenciados: [] }, 0);
    const primero = recibidos.filter((m) => m.tipo === 'presentes').at(-1);
    expect(primero && 'salas' in primero ? primero.salas : null).toEqual(salas);
    salas = [];
    v.refrescar();
    const despues = recibidos.filter((m) => m.tipo === 'presentes').at(-1);
    expect(despues && 'salas' in despues ? despues.salas : null).toEqual([]);
  });
});
