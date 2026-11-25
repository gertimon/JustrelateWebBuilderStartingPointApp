import { defineConfig } from 'vitest/config'
import * as esbuild from 'esbuild'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Widget/Obj components keep JSX in plain .js files (not .jsx). Vite's
// default esbuild transform only enables JSX parsing by file extension, so
// without this, importing one of these components fails to parse. Scoped to
// a dedicated plugin (rather than vitest's top-level `esbuild` option) so it
// doesn't interfere with the default loader Vite already picks for .ts/.tsx.
function jsxInJsFiles() {
  return {
    name: 'jsx-in-js-files',
    async transform(code, id) {
      if (!id.endsWith('.js') || id.includes('/node_modules/')) return null

      const { code: transformedCode, map } = await esbuild.transform(code, {
        loader: 'jsx',
        jsx: 'automatic',
        sourcefile: id,
      })

      return { code: transformedCode, map }
    },
  }
}

export default defineConfig({
  plugins: [jsxInJsFiles()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.js'],
  },
  resolve: {
    alias: {
      src: path.resolve(__dirname, 'src'),
    },
  },
})
