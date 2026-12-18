import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const mensajePureza = 'El motor debe ser puro y determinista: sin hora, azar externo, DOM ni Node.';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/',
      '**/dist/',
      '**/coverage/',
      // Generadores de naipes del usuario: se copian tal cual (temas-naipes, decisión 9).
      'packages/client/src/cartas/temas/propios/vendor/',
      // Proyecto Android generado por Capacitor (red-publica-movil).
      'packages/movil/android/',
      // Motor del cubo de RealChess3d: copia sin cambios de otro repositorio (salas-de-realchess3d).
      'packages/server/src/realchess3d/board/',
      // Tablero plano de RealChess3d, con sus variantes: otra copia sin cambios (variantes-planas-en-red).
      'packages/server/src/realchess3d/plano/',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['*.js', '**/scripts/*.mjs'],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
    },
  },
  {
    files: ['packages/engine/src/**/*.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        ...[
          'Date',
          'performance',
          'setTimeout',
          'setInterval',
          'queueMicrotask',
          'crypto',
          'fetch',
        ].map((name) => ({ name, message: mensajePureza })),
      ],
      'no-restricted-properties': [
        'error',
        { object: 'Math', property: 'random', message: mensajePureza },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['node:*'], message: mensajePureza },
            {
              group: ['@juegos/client', '**/client/**'],
              message: 'El motor no puede depender del cliente.',
            },
          ],
        },
      ],
    },
  },
  prettier,
);
