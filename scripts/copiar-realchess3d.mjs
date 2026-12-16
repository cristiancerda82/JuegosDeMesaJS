// Copia el motor del cubo de RealChess3d (`../RealChess3d/src/board/*.js`) al servidor de salas
// (change salas-de-realchess3d, decisión 7). El repositorio de RealChess3d es privado: en vez de
// una dependencia, el servidor lleva una copia sin cambios con el commit del que sale.
//
//   pnpm copiar:realchess3d            copia desde ../RealChess3d
//   pnpm copiar:realchess3d <carpeta>  copia desde otra carpeta de RealChess3d
//
// Los saltos de línea se guardan como LF, igual que en el repositorio de RealChess3d.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origen = resolve(process.argv[2] ?? join(raiz, '..', 'RealChess3d'));
const desde = join(origen, 'src', 'board');
const hasta = join(raiz, 'packages', 'server', 'src', 'realchess3d', 'board');

if (!existsSync(desde)) {
  console.error(`No encuentro el motor de RealChess3d en ${desde}`);
  process.exit(1);
}

const archivos = readdirSync(desde)
  .filter((nombre) => nombre.endsWith('.js'))
  .sort();
if (archivos.length === 0) {
  console.error(`No hay archivos .js en ${desde}`);
  process.exit(1);
}

const git = (...args) => execFileSync('git', ['-C', origen, ...args], { encoding: 'utf8' }).trim();
const commit = git('rev-parse', 'HEAD');
const cambios = git('status', '--porcelain', '--', 'src/board');

rmSync(hasta, { recursive: true, force: true });
mkdirSync(hasta, { recursive: true });
for (const nombre of archivos) {
  const texto = readFileSync(join(desde, nombre), 'utf8').replace(/\r\n/g, '\n');
  writeFileSync(join(hasta, nombre), texto);
}
writeFileSync(
  join(hasta, 'ORIGEN.json'),
  `${JSON.stringify(
    {
      repositorio: 'RealChess3d',
      carpeta: 'src/board',
      commit,
      // Con cambios sin commit en src/board, la copia no es exactamente la del commit.
      cambiosSinCommit: cambios !== '',
      fecha: new Date().toISOString(),
      archivos,
    },
    null,
    2,
  )}\n`,
);

console.log(
  `Copiados ${archivos.length} archivos de RealChess3d (${commit.slice(0, 7)}) a ${hasta}`,
);
if (cambios !== '') {
  console.warn('Aviso: RealChess3d tiene cambios sin commit en src/board; ORIGEN.json lo anota.');
}
