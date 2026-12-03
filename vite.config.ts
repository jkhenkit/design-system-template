import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Construction du package (npm run build) en « library mode » :
 *   dist/index.js    → les composants React (ESM)
 *   dist/styles.css  → tout le CSS du design system (tokens + composants)
 * Les types (dist/*.d.ts) sont générés ensuite par TypeScript.
 */
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'styles',
    },
    rolldownOptions: {
      // Les dépendances ne sont pas copiées dans le package : npm les installe à côté.
      // React est fourni par l'application elle-même (peerDependencies).
      external: ['react', 'react-dom', 'react/jsx-runtime', 'clsx'],
    },
    sourcemap: true,
  },
});
