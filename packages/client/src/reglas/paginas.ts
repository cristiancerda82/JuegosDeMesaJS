import type { Component } from 'svelte';
import { render } from 'svelte/server';
import { seccionesGuia } from '../ayuda/secciones';
import { CATALOGO, FAMILIAS, juegosDeFamilia } from '../menu/catalogo';
import { ENLACE_PLAY } from '../plataforma';
import { JUEGOS, type IdJuego } from '../sesion/juegos';
import { URL_PUBLICA } from '../sitio';
import { IDIOMAS_DISPONIBLES, T, type Idioma } from '../textos';
import type { Generador, PaginaGenerada } from './generar';
import IndiceReglas from './IndiceReglas.svelte';
import PaginaReglas from './PaginaReglas.svelte';
import { haciaLaRaiz, paginaHtml, type Anuncios, type DatosPagina } from './plantilla';
import { rutaIndice, rutaJuego } from './rutas';

/** Sin las marcas de hidratación de Svelte: estas páginas no llevan JavaScript. */
const sinMarcas = (html: string) => html.replace(/<!--(?:\[!?|\]|)-->/g, '');

/** Pinta un componente en el servidor, sin marcas. */
function pintarComponente<P extends Record<string, unknown>>(
  componente: Component<P>,
  props: P,
): { head: string; body: string } {
  const { head, body } = render(componente, { props });
  return { head: sinMarcas(head), body: sinMarcas(body) };
}

/**
 * Las páginas de un idioma (spec paginas-reglas). Se carga después de `cargarIdioma`: todo lo que
 * importa (el catálogo, los nombres, los ejemplos) ya está en ese idioma.
 */
export function crearGenerador(idioma: Idioma, soloJuegos?: readonly string[]): Generador {
  const ids = (Object.keys(JUEGOS) as IdJuego[]).filter(
    (id) => !soloJuegos || soloJuegos.includes(id),
  );
  const rutas = Object.fromEntries(ids.map((id) => [id, rutaJuego(idioma, JUEGOS[id].nombre)]));
  const indice = rutaIndice(idioma);
  const nombreIdioma = IDIOMAS_DISPONIBLES.find((i) => i.id === idioma)!.nombre;

  function pintar(
    todos: Parameters<Generador['pintar']>[0],
    anuncios?: Anuncios,
  ): PaginaGenerada[] {
    const textos = { app: T.app.titulo, ...T.reglas };
    const comunes = {
      idioma,
      textos,
      urlPublica: URL_PUBLICA,
      enlacePlay: ENLACE_PLAY,
      anuncios,
      indice: { nombre: T.reglas.todasLasReglas, ruta: indice },
    };
    const alternas = (de: (g: (typeof todos)[number]) => string | undefined) =>
      todos.flatMap((g) => {
        const ruta = de(g);
        return ruta === undefined ? [] : [{ idioma: g.idioma, nombre: g.nombreIdioma, ruta }];
      });
    const pagina = (datos: DatosPagina): PaginaGenerada => ({
      archivo: `${datos.ruta}index.html`,
      ruta: datos.ruta,
      html: paginaHtml(datos),
    });
    const presentes = (id: IdJuego) => ids.includes(id);

    const juegos = ids.map((id) => {
      const ruta = rutas[id]!;
      const familia = CATALOGO[id].familia;
      const { head, body } = pintarComponente(PaginaReglas, { secciones: seccionesGuia(id) });
      return pagina({
        ...comunes,
        ruta,
        titulo: T.ayuda.titulo[id],
        descripcion: CATALOGO[id].desc,
        alternas: alternas((g) => g.rutas[id]),
        migas: [
          { nombre: T.reglas.todasLasReglas, ruta: indice },
          { nombre: JUEGOS[id].nombre, ruta },
        ],
        cuerpo: body,
        head,
        juego: id,
        familia: {
          nombre: FAMILIAS.find((f) => f.id === familia)?.nombre ?? '',
          juegos: juegosDeFamilia(familia)
            .filter((otro) => otro !== id && presentes(otro))
            .map((otro) => ({ nombre: JUEGOS[otro].nombre, ruta: rutas[otro]! })),
        },
      });
    });

    const raizIndice = haciaLaRaiz(indice);
    const { head, body } = pintarComponente(IndiceReglas, {
      descripcion: T.reglas.indiceDescripcion,
      familias: FAMILIAS.map((f) => ({
        nombre: f.nombre,
        juegos: juegosDeFamilia(f.id)
          .filter(presentes)
          .map((id) => ({
            nombre: JUEGOS[id].nombre,
            descripcion: CATALOGO[id].desc,
            href: `${raizIndice}${rutas[id]!}`,
          })),
      })).filter((f) => f.juegos.length > 0),
    });
    const paginaIndice = pagina({
      ...comunes,
      ruta: indice,
      titulo: T.reglas.indiceTitulo,
      descripcion: T.reglas.indiceDescripcion,
      alternas: alternas((g) => g.indice),
      migas: [{ nombre: T.reglas.indiceTitulo, ruta: indice }],
      cuerpo: body,
      head,
    });
    return [...juegos, paginaIndice];
  }

  return { idioma, nombreIdioma, rutas, indice, urlPublica: URL_PUBLICA, pintar };
}
