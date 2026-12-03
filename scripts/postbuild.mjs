/**
 * Dernières retouches du package après la construction (npm run build) :
 *  1. copie les variables CSS des tokens dans dist/tokens.css, pour les exposer seules :
 *       import '@votre-pseudo/agora-ds/tokens.css';
 *  2. retire l'import CSS des types (dist/index.d.ts) : le CSS est livré à part, dans dist/styles.css.
 */
import { copyFile, readFile, writeFile } from 'node:fs/promises';

await copyFile('src/styles/tokens.css', 'dist/tokens.css');

const types = await readFile('dist/index.d.ts', 'utf8');
await writeFile('dist/index.d.ts', types.replace(/^import '\.\/styles\/index\.css';\n/m, ''));

console.log('✔ dist/tokens.css copié, types nettoyés');
