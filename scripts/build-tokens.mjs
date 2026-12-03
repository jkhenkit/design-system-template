/**
 * Transforme les design tokens (format W3C DTCG, dossier tokens/) en variables CSS.
 *
 *   tokens/primitives.json      → valeurs brutes (palette, échelles)
 *   tokens/semantic.light.json  → usages, thème clair (référencent les primitives)
 *   tokens/semantic.dark.json   → usages, thème sombre
 *
 * Résultats générés (ne pas modifier à la main) :
 *   src/styles/tokens.css       → variables CSS --ds-*
 *   src/docs/tokens.json        → liste des tokens pour la documentation Storybook
 *
 * Lancement : npm run tokens
 */
import { mkdir, writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';

const PREFIX = 'ds';
const PRIMITIVES = 'tokens/primitives.json';

/** Crée une instance Style Dictionary pour un thème donné. */
function createDictionary(semanticFile) {
  return new StyleDictionary({
    include: [PRIMITIVES],
    source: [semanticFile],
    log: { verbosity: 'silent' },
    platforms: {
      css: {
        transformGroup: 'css',
        prefix: PREFIX,
        files: [
          {
            destination: 'tokens.css',
            format: 'css/variables',
            options: { outputReferences: true },
          },
        ],
      },
    },
  });
}

/** Garde uniquement les lignes « --ds-…: …; » produites par Style Dictionary. */
function variableLines(css) {
  return css
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith(`--${PREFIX}-`));
}

const indent = (lines, spaces) => lines.map((line) => ' '.repeat(spaces) + line).join('\n');

const light = createDictionary('tokens/semantic.light.json');
const dark = createDictionary('tokens/semantic.dark.json');

const [lightOutput] = await light.formatPlatform('css');
const [darkOutput] = await dark.formatPlatform('css');

// Thème sombre : on ne garde que les tokens sémantiques (les primitives ne changent pas).
const darkTokens = (await dark.getPlatformTokens('css')).allTokens.filter(
  (token) => token.isSource,
);
const darkNames = new Set(darkTokens.map((token) => `--${token.name}:`));
const darkLines = variableLines(darkOutput.output).filter((line) =>
  [...darkNames].some((name) => line.startsWith(name)),
);

const css = `/**
 * Fichier généré par scripts/build-tokens.mjs — ne pas modifier à la main.
 * Modifiez les fichiers du dossier tokens/ puis lancez : npm run tokens
 */

/* Primitives + thème clair (par défaut) */
:root {
  color-scheme: light;
${indent(variableLines(lightOutput.output), 2)}
}

/* Thème sombre, activé explicitement : <html data-theme="dark"> */
[data-theme='dark'] {
  color-scheme: dark;
${indent(darkLines, 2)}
}

/* Thème sombre automatique si l'utilisateur le préfère et n'a pas forcé le clair */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
    color-scheme: dark;
${indent(darkLines, 4)}
  }
}
`;

await mkdir('src/styles', { recursive: true });
await writeFile('src/styles/tokens.css', css);

// Données pour la documentation Storybook (page « Fondations »)
const lightTokens = (await light.getPlatformTokens('css')).allTokens;
const toDoc = (token) => ({
  name: `--${token.name}`,
  path: token.path,
  type: token.$type ?? token.type,
  value: token.$value ?? token.value,
  reference:
    typeof token.original.$value === 'string' && token.original.$value.startsWith('{')
      ? token.original.$value
      : null,
  description: token.$description ?? token.comment ?? null,
});
const docs = {
  light: lightTokens.map(toDoc),
  dark: darkTokens.map(toDoc),
};
await mkdir('src/docs', { recursive: true });
await writeFile('src/docs/tokens.json', `${JSON.stringify(docs, null, 2)}\n`);

console.log(
  `✔ ${lightTokens.length} tokens générés dans src/styles/tokens.css (dont ${darkTokens.length} redéfinis pour le thème sombre)`,
);
