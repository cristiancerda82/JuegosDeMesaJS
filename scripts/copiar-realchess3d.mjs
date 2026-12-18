// Copia los motores de RealChess3d al servidor de salas (change salas-de-realchess3d, decisión 7, y
// change variantes-planas-en-red): el del cubo (`../RealChess3d/src/board/*.js`) y el del tablero plano
// con todas sus variantes (`../RealChess3d/src/plano/**/*.js`). El repositorio de RealChess3d es privado:
// en vez de una dependencia, el servidor lleva una copia sin cambios con el commit del que sale.
//
//   pnpm copiar:realchess3d            copia desde ../RealChess3d
//   pnpm copiar:realchess3d <carpeta>  copia desde otra carpeta de RealChess3d
//
// Los saltos de línea se guardan como LF, igual que en el repositorio de RealChess3d.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origen = resolve(process.argv[2] ?? join(raiz, '..', 'RealChess3d'));
const git = (...args) => execFileSync('git', ['-C', origen, ...args], { encoding: 'utf8' }).trim();

/** Los .js de `carpeta` y de sus subcarpetas, con la ruta relativa en `/`, ordenados. */
function archivosJs(carpeta) {
  return readdirSync(carpeta, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && e.name.endsWith('.js'))
    .map((e) => relative(carpeta, join(e.parentPath, e.name)).split(sep).join('/'))
    .sort();
}

function copiar(carpeta, destino) {
  const desde = join(origen, 'src', carpeta);
  const hasta = join(raiz, 'packages', 'server', 'src', 'realchess3d', destino);
  if (!existsSync(desde)) {
    console.error(`No encuentro el motor de RealChess3d en ${desde}`);
    process.exit(1);
  }
  const archivos = archivosJs(desde);
  if (archivos.length === 0) {
    console.error(`No hay archivos .js en ${desde}`);
    process.exit(1);
  }
  const commit = git('rev-parse', 'HEAD');
  const cambios = git('status', '--porcelain', '--', `src/${carpeta}`);

  rmSync(hasta, { recursive: true, force: true });
  for (const nombre of archivos) {
    const texto = readFileSync(join(desde, nombre), 'utf8').replace(/\r\n/g, '\n');
    mkdirSync(dirname(join(hasta, nombre)), { recursive: true });
    writeFileSync(join(hasta, nombre), texto);
  }
  writeFileSync(
    join(hasta, 'ORIGEN.json'),
    `${JSON.stringify(
      {
        repositorio: 'RealChess3d',
        carpeta: `src/${carpeta}`,
        commit,
        // Con cambios sin commit en la carpeta, la copia no es exactamente la del commit.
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
    console.warn(
      `Aviso: RealChess3d tiene cambios sin commit en src/${carpeta}; ORIGEN.json lo anota.`,
    );
  }
}

copiar('board', 'board');
copiar('plano', 'plano');
