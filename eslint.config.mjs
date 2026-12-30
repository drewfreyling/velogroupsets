import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/.astro/**',
    '**/.wrangler/**',
    '**/.cache/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'apps/api/generated/**',
  ]),
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
    rules: {
      'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['**/*.{ts,mts,cts}'],
    extends: [tseslint.configs.recommended],
    languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } },
    rules: {
      // Cloudflare bindings and DOM adapters currently have explicit dynamic types.
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_' },
      ],
    },
  },
  ...astro.configs.recommended,
  {
    files: ['**/*.astro'],
    languageOptions: { parserOptions: { parser: tseslint.parser, tsconfigRootDir: import.meta.dirname } },
  },
  {
    files: [
      'apps/web/public/**/*.js',
      'apps/web/src/scripts/**/*.ts',
      '**/*.astro/*.js',
      '**/*.astro/*.ts',
      'tests/browser/**/*.mjs',
    ],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['apps/api/src/**/*.ts'],
    languageOptions: { globals: globals.serviceworker },
  },
]);
