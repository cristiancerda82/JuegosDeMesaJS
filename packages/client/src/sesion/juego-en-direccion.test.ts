import { expect, test } from 'vitest';
import { juegoDeDireccion, sinJuego } from './juego-en-direccion';

test('el juego de la dirección', () => {
  expect(juegoDeDireccion('https://x.test/juegos/?juego=tute')).toBe('tute');
  expect(juegoDeDireccion('https://x.test/juegos/?juego=plakoto&idioma=en')).toBe('plakoto');
  expect(juegoDeDireccion('https://x.test/juegos/?juego=no-existe')).toBe(null);
  expect(juegoDeDireccion('https://x.test/juegos/?juego=toString')).toBe(null);
  expect(juegoDeDireccion('https://x.test/juegos/')).toBe(null);
  expect(juegoDeDireccion('no es una dirección')).toBe(null);
});

test('la dirección sin el juego, con el resto', () => {
  expect(sinJuego('https://x.test/juegos/?juego=tute&idioma=en')).toBe(
    'https://x.test/juegos/?idioma=en',
  );
  expect(sinJuego('https://x.test/juegos/?juego=tute')).toBe('https://x.test/juegos/');
});
