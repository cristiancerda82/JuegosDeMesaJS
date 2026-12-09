import type { IdCarta, PaloEspanol } from '../baraja/cartas';
import type { AccionTomate, VistaTomate } from '../juegos/tomate';
import { fuerza, paloDe, valorDe } from '../motor/bazas';
import type { Agente } from './agente';
import { bazasEsperadas, cartaParaJugar } from './julepe-basica';

/**
 * IA básica del Tomate (spec ia-jugadores): la del Julepe con 3 cartas. Juega si espera hacer
 * una baza, toma la muestra si es un As o un Tres y la baceta para la mesa siempre. Es
 * determinista: no usa el azar.
 */
export const iaTomateBasica: Agente<VistaTomate, AccionTomate> = {
  id: 'tomate-basica',
  decidir(vista, acciones, azar) {
    if (acciones.length === 0) throw new Error('El agente no tiene acciones legales');
    return { accion: elegir(vista, acciones), azar };
  },
};

/** Bazas esperadas desde las que se juega: con 3 cartas basta con esperar una. */
export const BAZAS_PARA_JUGAR_TOMATE = 0.6;
/** Para tomar la baceta para sí, fichas para pagar tantos tomates. */
const TOMATES_DE_MARGEN = 3;

const AS = 1;
const TRES = 3;

/** Lo que vale guardar una carta al descartarse: los triunfos más que nada. */
const valorGuardar = (carta: IdCarta, triunfo: PaloEspanol) =>
  fuerza(carta) + (paloDe(carta) === triunfo ? 100 : 0);

function elegir(vista: VistaTomate, acciones: readonly AccionTomate[]): AccionTomate {
  const mano = vista.miMano ?? [];
  const yo = vista.asiento ?? 0;
  switch (vista.fase) {
    case 'muestra': {
      const m = vista.muestra;
      const alta = m !== null && (valorDe(m) === AS || valorDe(m) === TRES);
      return { tipo: alta ? 'tomarMuestra' : 'mirar' };
    }
    case 'descartar': {
      const peor = [...mano].sort(
        (a, b) => valorGuardar(a, vista.triunfo) - valorGuardar(b, vista.triunfo),
      )[0]!;
      return { tipo: 'descartar', carta: peor };
    }
    case 'decidir': {
      const rivales = vista.eliminados.filter((x) => !x).length - 1;
      return bazasEsperadas(mano, vista.triunfo, rivales) >= BAZAS_PARA_JUGAR_TOMATE
        ? { tipo: 'jugar' }
        : { tipo: 'pasar' };
    }
    case 'baceta': {
      // Para la mesa no arriesga nada; para sí, solo con fichas de sobra.
      const toma =
        vista.config.baceta === 'mesa' || vista.fichas[yo]! >= TOMATES_DE_MARGEN * vista.platoMano;
      return { tipo: toma ? 'tomarBaceta' : 'dejarBaceta' };
    }
    case 'jugar': {
      const cartas = acciones.flatMap((a) => (a.tipo === 'carta' ? [a.carta] : []));
      return { tipo: 'carta', carta: cartaParaJugar(vista, cartas) };
    }
  }
}
