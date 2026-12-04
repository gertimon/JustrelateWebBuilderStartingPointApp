import { defineConfig } from 'eslint/config'
import js from '@eslint/js'
import tsEslint from 'typescript-eslint'
import arabastaReact from '@arabasta/eslint-plugin-react'
import jsxA11Y from 'eslint-plugin-jsx-a11y-x'
import importX from 'eslint-plugin-import-x'
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import eslintReact from '@eslint-react/eslint-plugin'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  js.configs.recommended,
  ...tsEslint.configs.recommended,
  arabastaReact.configs.recommended,
  eslintReact.configs['recommended-typescript'],
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  jsxA11Y.configs.recommended,
  {
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },

    settings: {
      'import-x/resolver-next': [
        createTypeScriptImportResolver(),
        importX.createNodeResolver({ extensions: ['.ts', '.tsx', '.js'] }),
      ],

      react: {
        version: 'detect',
      },

      'jsx-a11y-x': {
        components: {
          ImageTag: 'img',
        },
      },
    },

    rules: {
      curly: ['error', 'multi-line'],

      eqeqeq: ['warn'],

      quotes: [
        'warn',
        'single',
        {
          avoidEscape: true,
          allowTemplateLiterals: false,
        },
      ],

      '@stylistic/jsx-curly-brace-presence': ['warn'],

      // Disable opinionated React 19 rules
      '@eslint-react/no-use-context': 'off',

      // TODO: Enable these stricter @eslint-react rules and fix the issues for better code quality
      '@eslint-react/use-state': 'off',
      '@eslint-react/set-state-in-effect': 'off',
      '@eslint-react/purity': 'off',
      '@eslint-react/no-array-index-key': 'off',
      '@eslint-react/jsx-no-key-after-spread': 'off',

      '@typescript-eslint/no-unused-vars': [
        1,
        {
          args: 'all',
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_',
        },
      ],

      '@typescript-eslint/restrict-template-expressions': [
        'error',
        {
          allowAny: false,
          allowBoolean: false,
          allowNever: false,
          allowNullish: false,
          allowRegExp: false,
        },
      ],
    },
  },
  {
    files: ['src/config/windowScrivito.ts'],

    rules: {
      '@typescript-eslint/ban-ts-comment': 0,
    },
  },
  {
    files: ['src/Widgets/OpenStreetMapWidget/leafletGlobalSetup.ts'],

    rules: {
      // leaflet's UMD build has no real ES "default" export; `@types/leaflet`
      // only declares named exports, so import-x/default flags the default
      // import as missing even though it works at runtime via
      // esModuleInterop (see the file's own top-of-file comment for why a
      // default import specifically, not `import * as L`, is required here).
      'import-x/default': 0,
    },
  },
  {
    files: ['src/**/*.test.js', 'src/test/*.js'],

    languageOptions: {
      globals: {
        describe: 'readonly',
        it: 'readonly',
        expect: 'readonly',
        vi: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        console: 'readonly',
        document: 'readonly',
      },
    },
  },
])
