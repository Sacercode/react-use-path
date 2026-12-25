import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      name: 'UsePath',
      formats: ['es', 'cjs'],
      // The package is "type": "module": Node only loads CommonJS from a .cjs file
      fileName: (format) => format === 'es' ? 'index.es.js' : 'index.cjs'
    },
    rollupOptions: {
      // Assurez-vous d'externaliser les deps que vous ne voulez pas bundler
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    },
    sourcemap: true
  }
})
