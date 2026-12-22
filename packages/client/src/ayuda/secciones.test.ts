import { expect, test } from 'vitest';
import { T } from '../textos';
import { EJEMPLOS } from './ejemplos';
import { seccionesGuia } from './secciones';

test('las secciones de la guía con sus ejemplos resueltos, en orden', () => {
  const secciones = seccionesGuia('fevga');
  expect(secciones.map((s) => s.titulo)).toEqual(T.ayuda.fevga.map((s) => s.titulo));
  const conEjemplos = secciones.flatMap((s) => s.resueltos.map((r) => r.clave));
  expect(conEjemplos).toEqual(['primera', 'barrera', 'valor']);
  expect(secciones.find((s) => s.ejemplo === 'valor')!.resueltos[0]!.ejemplo).toBe(
    EJEMPLOS.fevga!.valor,
  );
  expect(seccionesGuia('red').every((s) => s.resueltos.length === 0)).toBe(true);
});
