/**
 * Filtro de nombres de la lista de jugadores (change jugadores-conectados): una lista corta de
 * palabras ofensivas en español, inglés y portugués. Se compara sin tildes ni mayúsculas, y sin
 * los cambios habituales de letras por números, palabra a palabra: así un nombre como «Porras»
 * o «Concepción» no se confunde con una palabra prohibida. No pretende ser perfecto: lo completan
 * el silenciar de cada jugador y los límites de avisos.
 */
const PROHIBIDAS = [
  // Español
  'puta',
  'puto',
  'mierda',
  'cabron',
  'gilipollas',
  'coño',
  'pendejo',
  'maricon',
  'polla',
  'verga',
  'culero',
  'hijueputa',
  'malparido',
  'concha',
  'zorra',
  'nazi',
  // Inglés
  'fuck',
  'shit',
  'bitch',
  'cunt',
  'dick',
  'nigger',
  'nigga',
  'faggot',
  'whore',
  'slut',
  'rape',
  // Portugués
  'caralho',
  'porra',
  'buceta',
  'foda',
  'viado',
  'piranha',
  'arrombado',
];

/** El texto sin tildes, en minúsculas, con los números que imitan letras cambiados. */
function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-zñ]+/g, ' ')
    .trim();
}

const PROHIBIDAS_NORMALIZADAS = PROHIBIDAS.map(normalizar);

/** ¿Se puede mostrar este nombre a los demás jugadores? */
export function nombrePermitido(nombre: string): boolean {
  const palabras = normalizar(nombre).split(' ');
  return !palabras.some((p) => PROHIBIDAS_NORMALIZADAS.includes(p));
}
