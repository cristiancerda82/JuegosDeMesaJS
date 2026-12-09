import {
  acuseCirulla,
  capturasCirulla,
  pequenaCirulla,
  casitaRobada,
  capturasCuarenta,
  capturasScopa,
  encajaBarbu,
  encajaRentz,
  escaleraCuarenta,
  FILAS_VACIAS,
  FILAS_VACIAS_RENTZ,
  ganadoraBarbu,
  ganadoraCorazones,
  ganadoraRentz,
  ganadoraPolignac,
  penalizaPolignac,
  parejaEnBaza,
  penalizadosGanaPierde,
  perdedoresCabron,
  puntosDe,
  cartaGanadora,
  PALOS_ESPANOLES,
  puntuarMano,
  puntosCorazones,
  rangoBarbu,
  rangoRentz,
  valorCasino,
  valorEscoba,
  valorPesca,
  type EstadoCasitaRobada,
  type IdCarta,
  type PaloFrances,
} from '@juegos/engine';
import { expect, test } from 'vitest';
import { T } from '../../textos';
import type { EjemploAntesDespues } from '../tipos';
import { BAZAS_EVITAR } from './bazas-evitar';
import { CAPTURA } from './captura';
import { mesaDe, verificador } from './comprobar';

const evitar = verificador(BAZAS_EVITAR);
const captura = verificador(CAPTURA);

/** Las cartas de una zona por su nombre. */
const zona = (estado: EjemploAntesDespues['antes'], nombre: string) =>
  estado.find((z) => z.nombre === nombre)!.cartas.filter((c): c is IdCarta => c !== null);

test('Corazones: lo que vale cada carta y la baza', () => {
  for (const { id, etiqueta } of evitar.ejemplo('corazones', 'puntosCorazones', 'cartas').cartas) {
    expect(etiqueta, id).toBe(T.ayuda.puntos(puntosCorazones(id)));
  }
  const b = evitar.ejemplo('corazones', 'baza', 'baza');
  expect(ganadoraCorazones(mesaDe(b)).asiento).toBe(b.gana);
  expect(b.jugadas.reduce((s, j) => s + puntosCorazones(j.id), 0)).toBe(13);
});

test('Barbu y Rentz: las bazas sin triunfo', () => {
  const barbu = evitar.ejemplo('barbu', 'baza', 'baza');
  expect(ganadoraBarbu(mesaDe(barbu), null).asiento).toBe(barbu.gana);
  expect(barbu.jugadas.filter((j) => j.id.endsWith('-12'))).toHaveLength(2);
  const rentz = evitar.ejemplo('rentz', 'baza', 'baza');
  expect(ganadoraRentz(mesaDe(rentz)).asiento).toBe(rentz.gana);
  expect(rentz.jugadas.map((j) => j.id)).toContain('corazones-13');
});

test('Casita robada: la captura y el robo, como los hace el motor', () => {
  const inicio = casitaRobada.crear({ jugadores: 2 }, 'ejemplo');
  if (!inicio.ok) throw new Error(inicio.error);
  // Llevarse las de la mesa.
  const llevar = captura.ejemplo('casitaRobada', 'captura', 'antesDespues');
  const [carta] = zona(llevar.antes, 'Tu carta');
  const tras = casitaRobada.transicion(
    {
      ...inicio.valor,
      mesa: zona(llevar.antes, 'Mesa'),
      manos: [[carta!, 'oros-1'], ['copas-2']],
      turno: 0,
    },
    0,
    { tipo: 'jugar', carta: carta!, robar: null },
  );
  expect(tras.mesa).toEqual(zona(llevar.despues, 'Mesa'));
  expect(tras.casitas[0]).toEqual(zona(llevar.despues, 'Tu casita'));
  // Robar la casita del rival.
  const robo = captura.ejemplo('casitaRobada', 'robo', 'antesDespues');
  const [rey] = zona(robo.antes, 'Tu carta');
  const estado: EstadoCasitaRobada = {
    ...inicio.valor,
    mesa: [],
    manos: [[rey!, 'oros-1'], ['copas-2']],
    casitas: [zona(robo.antes, 'Tu casita'), zona(robo.antes, 'Casita del rival')],
    turno: 0,
  };
  expect(casitaRobada.accionesLegales(estado, 0)).toContainEqual({
    tipo: 'jugar',
    carta: rey,
    robar: 1,
  });
  const robado = casitaRobada.transicion(estado, 0, { tipo: 'jugar', carta: rey!, robar: 1 });
  expect(robado.casitas[1]).toEqual(zona(robo.despues, 'Casita del rival'));
  expect(robado.casitas[0]).toEqual(zona(robo.despues, 'Tu casita'));
});

test('Polignac: la baza y lo que resta cada J', () => {
  const b = evitar.ejemplo('polignac', 'baza', 'baza');
  expect(ganadoraPolignac(mesaDe(b)).asiento).toBe(b.gana);
  expect(b.jugadas.reduce((s, j) => s + penalizaPolignac(j.id), 0)).toBe(3);
  const sotas = evitar.ejemplo('polignac', 'sotas', 'cartas');
  for (const { id, etiqueta } of sotas.cartas)
    expect(etiqueta, id).toBe(`−${penalizaPolignac(id)}`);
  const total = sotas.cartas.reduce((s, c) => s + penalizaPolignac(c.id), 0);
  expect(sotas.resultado).toBe(`= −${total}`);
});

test.each([
  ['barbu', encajaBarbu, rangoBarbu, FILAS_VACIAS],
  ['rentz', encajaRentz, rangoRentz, FILAS_VACIAS_RENTZ],
] as const)('%s: la carta del dominó encaja en su fila', (juego, encaja, rango, vacias) => {
  const e = evitar.ejemplo(juego, 'domino', 'antesDespues');
  const fila = e.antes[0]!.cartas.filter((c): c is IdCarta => c !== null);
  const palo = fila[0]!.split('-')[0] as PaloFrances;
  const rangos = fila.map(rango);
  const filas = { ...vacias, [palo]: { bajo: Math.min(...rangos), alto: Math.max(...rangos) } };
  expect(encaja(filas, e.resaltadas[0]!)).toBe(true);
  // Las demás cartas de la mano no encajan.
  for (const c of zona(e.despues, 'Tu mano')) expect(encaja(filas, c), c).toBe(false);
});

test('Escoba: los valores y las capturas que suman 15', () => {
  for (const { id, etiqueta } of captura.ejemplo('escoba', 'sumas', 'cartas').cartas) {
    expect(etiqueta, id).toBe(String(valorEscoba(id)));
  }
  for (const clave of ['captura', 'escoba']) {
    const e = captura.ejemplo('escoba', clave, 'antesDespues');
    expect(e.resaltadas.reduce((s, c) => s + valorEscoba(c), 0)).toBe(15);
    expect(zona(e.despues, 'Tus cartas')).toEqual(e.resaltadas);
  }
  expect(zona(captura.ejemplo('escoba', 'escoba', 'antesDespues').despues, 'Mesa')).toEqual([]);
});

test('Escoba: el premio de los 10 oros y los 4 sietes', () => {
  const filas = new Map(captura.ejemplo('escoba', 'premios', 'tabla').filas);
  const oros = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12].map((n) => `oros-${n}` as IdCarta);
  const sietes = PALOS_ESPANOLES.filter((p) => p !== 'oros').map((p) => `${p}-7` as IdCarta);
  const resto = PALOS_ESPANOLES.filter((p) => p !== 'oros').flatMap((p) =>
    [1, 2, 3].map((n) => `${p}-${n}` as IdCarta),
  );
  const recogidas = [[...oros, ...sietes], resto] as const;
  const sin = puntuarMano(recogidas, [0, 0]).puntos[0]!;
  const con = puntuarMano(recogidas, [0, 0], true).puntos[0]!;
  expect(filas.get('Oros, sin premios')).toBe(String(sin.oros));
  expect(filas.get('Oros, con premios')).toBe(String(con.oros));
  expect(filas.get('Sietes, sin premios')).toBe(String(sin.sietes));
  expect(filas.get('Sietes, con premios')).toBe(String(con.sietes));
});

test('Scopa: con una carta igual en la mesa, solo vale llevarse esa', () => {
  const e = captura.ejemplo('scopa', 'captura', 'antesDespues');
  const [carta] = zona(e.antes, 'Tu carta');
  expect(capturasScopa(zona(e.antes, 'Mesa'), carta!)).toEqual([e.resaltadas.slice(1)]);
});

test('Cirulla: el 15, el As que barre, los acuses y la pequeña', () => {
  const quince = captura.ejemplo('cirulla', 'quince', 'antesDespues');
  const [carta] = zona(quince.antes, 'Tu carta');
  expect(capturasCirulla(zona(quince.antes, 'Mesa'), carta!)).toEqual([quince.resaltadas.slice(1)]);
  const as = captura.ejemplo('cirulla', 'as', 'antesDespues');
  const [conAs] = zona(as.antes, 'Tu carta');
  expect(capturasCirulla(zona(as.antes, 'Mesa'), conAs!)).toEqual([as.resaltadas.slice(1)]);

  const palos: Record<string, string> = {
    oros: 'oros',
    copas: 'copas',
    espadas: 'espadas',
    bastos: 'bastos',
  };
  const valores: Record<string, number> = { As: 1, Sota: 10, Caballo: 11, Rey: 12 };
  const cartas = (texto: string) =>
    texto.split(', ').map((t) => {
      const [, valor, palo] = /^(\S+) de (\S+)$/.exec(t)!;
      return `${palos[palo!]}-${valores[valor!] ?? Number(valor)}` as IdCarta;
    });
  for (const [mano, escobas] of captura.ejemplo('cirulla', 'acuses', 'tabla').filas) {
    const acuse = acuseCirulla(cartas(mano));
    expect(acuse === null ? 'Ninguna' : `${acuse.escobas} escobas`, mano).toBe(escobas);
  }
  for (const [oros, puntos] of captura.ejemplo('cirulla', 'pequena', 'tabla').filas) {
    const numeros = oros.replace(' de oros', '').split(/, | y /);
    const ids = numeros.map((n) => `oros-${valores[n] ?? Number(n)}` as IdCarta);
    expect(`${pequenaCirulla(ids)} puntos`, oros).toBe(puntos);
  }
});

test('Casino: la captura suma el valor de la carta jugada', () => {
  const e = captura.ejemplo('casino', 'captura', 'antesDespues');
  const [carta, ...recogidas] = e.resaltadas;
  expect(recogidas.reduce((s, c) => s + valorCasino(c)!, 0)).toBe(valorCasino(carta!));
});

test('Cuarenta: la captura por número y la escalera', () => {
  const e = captura.ejemplo('cuarenta', 'captura', 'antesDespues');
  const mesa = zona(e.antes, 'Mesa');
  const [carta] = zona(e.antes, 'Tu carta');
  const [igual, ...escalera] = e.resaltadas;
  expect(capturasCuarenta(mesa, carta!)).toContainEqual([igual]);
  expect(
    escaleraCuarenta(
      mesa.filter((c) => c !== igual),
      carta!,
    ),
  ).toEqual(escalera);
});

test('Pishti: una carta sola llevada con otra del mismo número', () => {
  const e = captura.ejemplo('pishti', 'pishti', 'antesDespues');
  expect(zona(e.antes, 'Montón')).toHaveLength(1);
  const [a, b] = e.resaltadas;
  expect(a!.split('-')[1]).toBe(b!.split('-')[1]);
});

test('Pesca: el cuarteto es de cuatro cartas del mismo valor', () => {
  const cuarteto = zona(captura.ejemplo('pesca', 'pedir', 'antesDespues').despues, 'Tu cuarteto');
  expect(cuarteto).toHaveLength(4);
  expect(new Set(cuarteto.map(valorPesca)).size).toBe(1);
});

test('Tute gana-pierde: la baza de las cuarenta y quién se lleva la penalización', () => {
  const b = evitar.ejemplo('tuteGanaPierde', 'cuarenta', 'baza');
  const mesa = mesaDe(b);
  expect(b.triunfo).toBeUndefined();
  expect(cartaGanadora(mesa, null).asiento).toBe(b.gana);
  expect(parejaEnBaza(mesa)).toBe('espadas');
  expect(b.jugadas.reduce((s, j) => s + puntosDe(j.id), 0)).toBe(18);
  const t = evitar.ejemplo('tuteGanaPierde', 'penalizacion', 'tabla');
  for (const [tantos, quien] of t.filas) {
    const valores = tantos.split(/, | y /).map(Number);
    expect(
      valores.reduce((s, v) => s + v, 0),
      tantos,
    ).toBe(130);
    const pierden = penalizadosGanaPierde(valores).map((a) => valores[a]!);
    const esperado = pierden.length === 1 ? `El de ${pierden[0]}` : `Los dos de ${pierden[0]}`;
    expect(quien, tantos).toBe(esperado);
  }
});

test('Tute cabrón: quién se lleva la penalización con 4', () => {
  const t = evitar.ejemplo('tuteGanaPierde', 'cabron', 'tabla');
  const motivos = new Set<string>();
  for (const [fila, quien] of t.filas) {
    const pares = [...fila.matchAll(/(\d+) \((\d+)\)/g)];
    const tantos = pares.map((m) => Number(m[1]));
    const bazas = pares.map((m) => Number(m[2]));
    expect(tantos, fila).toHaveLength(4);
    expect(
      tantos.reduce((s, v) => s + v, 0),
      fila,
    ).toBe(130);
    expect(
      bazas.reduce((s, v) => s + v, 0),
      fila,
    ).toBe(10);
    const { perdedores, motivo } = perdedoresCabron(tantos, bazas);
    motivos.add(motivo);
    const pierden = perdedores.map((a) => tantos[a]!);
    const esperado = pierden.length === 1 ? `El de ${pierden[0]}` : `Los dos de ${pierden[0]}`;
    expect(quien, fila).toBe(esperado);
  }
  expect([...motivos].sort()).toEqual(['enMedio', 'masDeCien', 'sinBazas']);
});

test('todos los ejemplos de las bazas para evitar y de captura están comprobados', () => {
  expect(evitar.sinComprobar()).toEqual([]);
  expect(captura.sinComprobar()).toEqual([]);
});
