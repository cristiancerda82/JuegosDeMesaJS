import { describe, expect, it } from 'vitest';
import { leerMensajeCliente, normalizarCodigo, TAMANO_MAXIMO } from '../src/protocolo';

const leer = (m: unknown) => leerMensajeCliente(JSON.stringify(m));

describe('mensajes del cliente', () => {
  it('acepta los mensajes válidos', () => {
    expect(
      leer({ tipo: 'crear', juego: 'mus', config: { reyes: 8 }, nivel: 'normal', nombre: ' Ana ' }),
    ).toEqual({
      tipo: 'crear',
      juego: 'mus',
      config: { reyes: 8 },
      nivel: 'normal',
      nombre: 'Ana',
      asistido: false,
      app: 'juegos-de-mesa',
    });
    expect(leer({ tipo: 'unirse', codigo: 'ABCDE', nombre: 'Luis' })).toMatchObject({
      tipo: 'unirse',
    });
    expect(leer({ tipo: 'volver', codigo: 'ABCDE', testigo: 'x'.repeat(32) })).toMatchObject({
      tipo: 'volver',
    });
    expect(leer({ tipo: 'asiento', asiento: 2 })).toEqual({ tipo: 'asiento', asiento: 2 });
    expect(leer({ tipo: 'jugar', accion: { tipo: 'jugar', carta: 'oros-1' }, n: 3 })).toMatchObject(
      {
        tipo: 'jugar',
        n: 3,
      },
    );
    expect(leer({ tipo: 'pausa', activa: true })).toEqual({ tipo: 'pausa', activa: true });
    for (const tipo of ['empezar', 'revancha', 'salir', 'ping'])
      expect(leer({ tipo })).toEqual({ tipo });
  });

  it('rechaza los mensajes inválidos', () => {
    expect(leerMensajeCliente('no es json')).toBeNull();
    expect(leer(['crear'])).toBeNull();
    expect(leer({ tipo: 'otro' })).toBeNull();
    expect(
      leer({ tipo: 'crear', juego: 'klondike', config: {}, nivel: 'normal', nombre: 'A' }),
    ).toBeNull();
    expect(
      leer({ tipo: 'crear', juego: 'mus', config: {}, nivel: 'experto', nombre: 'A' }),
    ).toBeNull();
    expect(
      leer({ tipo: 'crear', juego: 'mus', config: {}, nivel: 'normal', nombre: '   ' }),
    ).toBeNull();
    expect(leer({ tipo: 'unirse', codigo: 'ABCDE', nombre: 'x'.repeat(21) })).toBeNull();
    // La O y la I no forman parte de los códigos.
    expect(leer({ tipo: 'unirse', codigo: 'OIABC', nombre: 'Ana' })).toBeNull();
    expect(leer({ tipo: 'asiento', asiento: -1 })).toBeNull();
    expect(leer({ tipo: 'jugar', accion: {}, n: 1.5 })).toBeNull();
    expect(leer({ tipo: 'pausa', activa: 'si' })).toBeNull();
    expect(leerMensajeCliente(' '.repeat(TAMANO_MAXIMO + 1))).toBeNull();
  });

  it('un mensaje sin app es de juegos-de-mesa y una app desconocida no vale', () => {
    const crear = { tipo: 'crear', juego: 'brisca', config: {}, nivel: 'normal', nombre: 'A' };
    const presencia = {
      tipo: 'presencia',
      nombre: 'A',
      plataforma: 'web',
      visible: true,
      silenciados: [],
    };
    const unirse = { tipo: 'unirse', codigo: 'ABCDE', nombre: 'A' };
    const volver = { tipo: 'volver', codigo: 'ABCDE', testigo: 'x' };
    for (const m of [crear, presencia, unirse, volver]) {
      expect(leer(m)).toMatchObject({ app: 'juegos-de-mesa' });
      expect(leer({ ...m, app: 'realchess3d' })).toMatchObject({ app: 'realchess3d' });
      expect(leer({ ...m, app: 'otra' })).toBeNull();
      expect(leer({ ...m, app: 3 })).toBeNull();
    }
  });

  it('el juego tiene que ser de alguna app; si es de la del mensaje lo decide el servidor', () => {
    const crear = { tipo: 'crear', config: {}, nivel: 'normal', nombre: 'A' };
    expect(leer({ ...crear, juego: 'cubo', app: 'realchess3d' })).toMatchObject({ juego: 'cubo' });
    // Sin app también se lee: el servidor responde `juego-desconocido`.
    expect(leer({ ...crear, juego: 'cubo' })).toMatchObject({
      juego: 'cubo',
      app: 'juegos-de-mesa',
    });
    expect(leer({ ...crear, juego: 'damas3d', app: 'realchess3d' })).toBeNull();
    expect(leer({ tipo: 'pedir', a: 'abcdef01', juego: 'cubo' })).toMatchObject({ juego: 'cubo' });
    expect(leer({ tipo: 'pedir', a: 'abcdef01', juego: 'klondike' })).toBeNull();
  });

  it('el permiso del modo asistido es opcional y booleano', () => {
    const crear = { tipo: 'crear', juego: 'tute', config: {}, nivel: 'normal', nombre: 'A' };
    expect(leer(crear)).toMatchObject({ asistido: false });
    expect(leer({ ...crear, asistido: true })).toMatchObject({ asistido: true });
    expect(leer({ ...crear, asistido: false })).toMatchObject({ asistido: false });
    expect(leer({ ...crear, asistido: 'si' })).toBeNull();
  });

  it('proponer y votar terminar antes', () => {
    expect(leerMensajeCliente('{"tipo":"proponer-fin"}')).toEqual({ tipo: 'proponer-fin' });
    expect(leerMensajeCliente('{"tipo":"votar-fin","acepta":false}')).toEqual({
      tipo: 'votar-fin',
      acepta: false,
    });
    expect(leerMensajeCliente('{"tipo":"votar-fin","acepta":"si"}')).toBeNull();
    expect(leerMensajeCliente('{"tipo":"votar-fin"}')).toBeNull();
  });

  it('normaliza el código escrito', () => {
    expect(normalizarCodigo(' ab cde ')).toBe('ABCDE');
  });
});
