import { elegirIdioma, idiomaGuardado } from './idioma';
import { cargarIdioma, idiomaActivo, T } from './textos';
import './estilos.css';

const destino = document.getElementById('app');
if (destino === null) throw new Error('Falta el elemento #app');

// El idioma se fija antes de cargar el resto: hay módulos que leen `T` al importarse (las familias
// del menú, los nombres de los juegos), y deben leerlo ya en el idioma elegido (design, decisión 2).
await cargarIdioma(
  elegirIdioma(
    new URLSearchParams(location.search).get('idioma'),
    idiomaGuardado(),
    navigator.languages ?? [navigator.language],
  ),
);
// El portugués es el de Brasil: los lectores de pantalla eligen la voz por la región.
document.documentElement.lang = idiomaActivo === 'pt' ? 'pt-BR' : idiomaActivo;
document.title = T.app.titulo;

const [{ mount }, { default: App }, { temas }, { pwa }] = await Promise.all([
  import('svelte'),
  import('./App.svelte'),
  import('./cartas/tema.svelte'),
  import('./pwa/registro.svelte'),
]);

pwa.iniciar();

// Los temas de naipes guardados se cargan antes de montar, para que las cartas no aparezcan
// primero en Minimal y cambien después; como mucho se esperan 300 ms (design, decisión 5).
await temas.precargar(300);

export default mount(App, { target: destino });
