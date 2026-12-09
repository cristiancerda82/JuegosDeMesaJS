import {
  estadoArrastrado,
  guinote,
  vistaArrastrada,
  type AccionGuinote,
  type AccionJuegoGuinote,
  type ConfigGuinote,
  type EstadoGuinote,
  type EstadoJuegoGuinote,
  type VistaJuegoGuinote,
} from '../juegos/guinote';
import type { EstadoGuinoteArrastrado } from '../juegos/guinote-arrastrado';
import type { Agente } from './agente';
import { iaGuinoteArrastradoBasica } from './guinote-arrastrado-basica';
import { iaGuinoteBasica } from './guinote-basica';
import type { Simulable } from './niveles';
import { SIMULABLE_GUINOTE } from './reconstruir/guinote';
import { SIMULABLE_GUINOTE_ARRASTRADO } from './reconstruir/guinote-arrastrado';

/**
 * Las IAs del Guiñote con sus dos modalidades: cada decisión la toma la del clásico o la del
 * arrastrado, según la modalidad de la vista.
 */
export const iaGuinoteJuegoBasica: Agente<VistaJuegoGuinote, AccionJuegoGuinote> = {
  id: 'guinote-basica',
  decidir(vista, acciones, azar) {
    if (vistaArrastrada(vista)) return iaGuinoteArrastradoBasica.decidir(vista, acciones, azar);
    return iaGuinoteBasica.decidir(vista, acciones as readonly AccionGuinote[], azar);
  },
};

export const SIMULABLE_JUEGO_GUINOTE: Simulable<
  ConfigGuinote,
  EstadoJuegoGuinote,
  AccionJuegoGuinote,
  VistaJuegoGuinote
> = {
  juego: guinote,
  reconstruir: (vista, azar) =>
    vistaArrastrada(vista)
      ? SIMULABLE_GUINOTE_ARRASTRADO.reconstruir(vista, azar)
      : SIMULABLE_GUINOTE.reconstruir(vista, azar),
  manoTerminada: (inicio, e) => e.resultadosManos.length > inicio.resultadosManos.length,
  valorar: (inicio, final, asiento) =>
    estadoArrastrado(inicio)
      ? SIMULABLE_GUINOTE_ARRASTRADO.valorar(inicio, final as EstadoGuinoteArrastrado, asiento)
      : SIMULABLE_GUINOTE.valorar(inicio, final as EstadoGuinote, asiento),
  // Los del clásico: así su IA difícil decide igual que antes.
  reconstrucciones: SIMULABLE_GUINOTE.reconstrucciones,
  presupuesto: SIMULABLE_GUINOTE.presupuesto,
};
