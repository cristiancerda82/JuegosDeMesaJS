import type { IdCarta, PaloFrances } from '../baraja/cartas';
import {
  bandoBoston,
  bostonDe,
  ganadoraBoston,
  paloBoston,
  rangoBoston,
  type AccionBoston,
  type DichoBoston,
  type VistaBoston,
} from '../juegos/boston';
import type { Asiento } from '../motor/contrato';
import type { Agente } from './agente';

/**
 * IA básica del Boston (spec ia-jugadores): habla según las bazas que espera hacer y juega como
 * la del Whist, con los de su bando de compañeros (los defensores lo son entre sí). Es
 * determinista: no usa el azar que recibe.
 */
export const iaBostonBasica: Agente<VistaBoston, AccionBoston> = {
  id: 'boston-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    if (vista.fase === 'hablar') {
      const dicho = dichoBoston(
        vista,
        acciones.map((a) => a.tipo as DichoBoston),
      );
      return { accion: { tipo: dicho }, azar };
    }
    const cartas = acciones.flatMap((a) => (a.tipo === 'jugar' ? [a.carta] : []));
    return { accion: { tipo: 'jugar', carta: cartaBoston(vista, cartas) }, azar };
  },
};

/** Bazas que con independencia, pido o sostén se esperan como mínimo. */
const PARA_INDEPENDENCIA = 8;
const PARA_PIDO = 5;
const PARA_SOSTEN = 3.5;

/**
 * Bazas que espera hacer con su mano: el boston, el As de triunfo, el Rey con otro triunfo, la
 * Reina con dos más, los triunfos de sobra (más allá del cuarto), los Ases y los Reyes
 * acompañados de otros palos.
 */
export function bazasEsperadasBoston(mano: readonly IdCarta[], triunfo: PaloFrances): number {
  const triunfos = mano.filter((c) => paloBoston(c, triunfo) === triunfo);
  const tiene = (valor: number) => triunfos.some((c) => rangoBoston(c, triunfo) === valor);
  let bazas = 0;
  if (mano.includes(bostonDe(triunfo))) bazas += 1;
  if (tiene(14)) bazas += 1;
  if (tiene(13) && triunfos.length >= 2) bazas += 0.8;
  if (tiene(12) && triunfos.length >= 3) bazas += 0.5;
  bazas += Math.max(0, triunfos.length - 4) * 0.8;
  for (const c of mano) {
    const palo = paloBoston(c, triunfo);
    if (palo === triunfo) continue;
    const largo = mano.filter((x) => paloBoston(x, triunfo) === palo).length;
    const r = rangoBoston(c, triunfo);
    if (r === 14) bazas += 0.9;
    else if (r === 13 && largo >= 2) bazas += 0.4;
  }
  return bazas;
}

function dichoBoston(vista: VistaBoston, posibles: readonly DichoBoston[]): DichoBoston {
  const bazas = bazasEsperadasBoston(vista.miMano ?? [], vista.triunfo);
  const puede = (d: DichoBoston) => posibles.includes(d);
  if (bazas >= PARA_INDEPENDENCIA && puede('independencia')) return 'independencia';
  if (bazas >= PARA_PIDO && puede('pido')) return 'pido';
  if (bazas >= PARA_SOSTEN && puede('sostengo')) return 'sostengo';
  return 'paso';
}

/** Los de su bando en la mano: el del contrato, o todos los defensores. */
function companeros(vista: VistaBoston): Asiento[] {
  const yo = vista.asiento!;
  const bando = vista.contrato ? bandoBoston(vista.contrato) : [yo];
  const mio = bando.includes(yo) ? bando : [0, 1, 2, 3].filter((a) => !bando.includes(a));
  return mio.filter((a) => a !== yo);
}

/** Coste de soltar una carta: los triunfos valen más que el resto, y dentro, el rango. */
const pesoEn = (triunfo: PaloFrances) => (c: IdCarta) =>
  (paloBoston(c, triunfo) === triunfo ? 100 : 0) + rangoBoston(c, triunfo);

export function cartaBoston(vista: VistaBoston, cartas: readonly IdCarta[]): IdCarta {
  if (cartas.length === 1) return cartas[0]!;
  const t = vista.triunfo;
  const peso = pesoEn(t);
  const masBaja = (cs: readonly IdCarta[]) => [...cs].sort((a, b) => peso(a) - peso(b))[0]!;
  const yo = vista.asiento!;
  const mesa = vista.mesa;
  if (mesa.length === 0) return salidaBoston(vista, cartas);

  const gana = (c: IdCarta) =>
    ganadoraBoston([...mesa, { asiento: yo, carta: c }], t).asiento === yo;
  const ganadoras = cartas.filter(gana);
  const ganaAhora = ganadoraBoston(mesa, t).asiento;
  const sinTriunfo = cartas.filter((c) => paloBoston(c, t) !== t);
  if (companeros(vista).includes(ganaAhora)) {
    const salida = paloBoston(mesa[0]!.carta, t);
    const sigue = cartas.some((c) => paloBoston(c, t) === salida);
    return masBaja(!sigue && sinTriunfo.length > 0 ? sinTriunfo : cartas);
  }
  if (ganadoras.length > 0) return masBaja(ganadoras);
  return masBaja(sinTriunfo.length > 0 ? sinTriunfo : cartas);
}

/** Al salir: el boston o el As de triunfo si los tiene, un As de otro palo, o del palo más largo. */
function salidaBoston(vista: VistaBoston, cartas: readonly IdCarta[]): IdCarta {
  const t = vista.triunfo;
  const peso = pesoEn(t);
  const maestros = cartas.filter((c) => paloBoston(c, t) === t && rangoBoston(c, t) >= 14);
  if (maestros.length > 0) return [...maestros].sort((a, b) => peso(b) - peso(a))[0]!;
  const noTriunfo = cartas.filter((c) => paloBoston(c, t) !== t);
  const ases = noTriunfo.filter((c) => rangoBoston(c, t) === 14);
  if (ases.length > 0) return ases[0]!;
  const candidatas = noTriunfo.length > 0 ? noTriunfo : cartas;
  const delPalo = (p: PaloFrances) => candidatas.filter((x) => paloBoston(x, t) === p);
  const largo = (c: IdCarta) => delPalo(paloBoston(c, t)).length;
  const palo = paloBoston(
    [...candidatas].sort((a, b) => largo(b) - largo(a) || peso(b) - peso(a))[0]!,
    t,
  );
  const ordenadas = delPalo(palo).sort((a, b) => rangoBoston(b, t) - rangoBoston(a, t));
  const alta = ordenadas[0]!;
  const conSiguiente =
    ordenadas[1] !== undefined && rangoBoston(ordenadas[1], t) === rangoBoston(alta, t) - 1;
  return conSiguiente ? alta : ordenadas.at(-1)!;
}
