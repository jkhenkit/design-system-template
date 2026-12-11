/**
 * Génère un nouveau composant avec la structure du design system.
 *
 *   npm run generate -- badge
 *   npm run generate -- text-field
 *
 * Crée src/components/<nom>/ (tsx, css, stories, test, index) puis l'ajoute à
 * src/index.ts (export) et à src/styles/index.css (import du CSS).
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { appendFile, mkdir, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';

let name = process.argv[2];
if (!name) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  name = await rl.question('Nom du composant (en kebab-case, ex. text-field) : ');
  rl.close();
}
name = name.trim();

if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error(`✖ « ${name} » n'est pas en kebab-case (minuscules et tirets, ex. text-field).`);
  process.exit(1);
}

const dir = `src/components/${name}`;
if (existsSync(dir)) {
  console.error(`✖ Le dossier ${dir} existe déjà.`);
  process.exit(1);
}

const Pascal = name
  .split('-')
  .map((part) => part[0].toUpperCase() + part.slice(1))
  .join('');
const camel = Pascal[0].toLowerCase() + Pascal.slice(1);
const cssClass = `ds-${name}`;

const files = {
  [`${name}.tsx`]: `import type { ComponentPropsWithRef } from 'react';
import { clsx } from 'clsx';

/** Variantes visuelles : ajoutez les vôtres (ex. 'default', 'brand'). */
export const ${camel}Variants = ['default'] as const;
export type ${Pascal}Variant = (typeof ${camel}Variants)[number];

export interface ${Pascal}Props extends ComponentPropsWithRef<'div'> {
  /** Variante visuelle du composant. */
  variant?: ${Pascal}Variant;
}

/** Décrivez le rôle du composant en une phrase. */
export function ${Pascal}({ variant = 'default', className, ...props }: ${Pascal}Props) {
  return <div className={clsx('${cssClass}', \`${cssClass}--\${variant}\`, className)} {...props} />;
}
`,
  [`${name}.css`]: `/* ${Pascal} : uniquement des tokens, aucune valeur en dur. */
.${cssClass} {
  display: block;
}

.${cssClass}--default {
  color: var(--ds-color-text-default);
}
`,
  [`${name}.stories.tsx`]: `import type { Meta, StoryObj } from '@storybook/react-vite';
import { ${Pascal}, ${camel}Variants } from './${name}';

const meta = {
  title: 'Composants/${Pascal}',
  component: ${Pascal},
  argTypes: {
    variant: { control: 'select', options: ${camel}Variants },
  },
  args: { children: '${Pascal}' },
} satisfies Meta<typeof ${Pascal}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
`,
  [`${name}.test.tsx`]: `import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ${Pascal} } from './${name}';

describe('${Pascal}', () => {
  it('affiche son contenu avec la classe du design system', () => {
    render(<${Pascal}>Contenu</${Pascal}>);
    expect(screen.getByText('Contenu')).toHaveClass('${cssClass}', '${cssClass}--default');
  });
});
`,
  'index.ts': `export { ${Pascal}, ${camel}Variants, type ${Pascal}Props, type ${Pascal}Variant } from './${name}';
`,
};

await mkdir(dir, { recursive: true });
for (const [file, content] of Object.entries(files)) {
  await writeFile(`${dir}/${file}`, content);
}
await appendFile('src/index.ts', `export * from './components/${name}';\n`);
await appendFile('src/styles/index.css', `@import url('../components/${name}/${name}.css');\n`);

// Met en forme les fichiers créés (Prettier)
try {
  execFileSync('npx', ['prettier', '--write', dir, 'src/index.ts'], { stdio: 'ignore' });
} catch {
  // Pas bloquant : « npm run format » fera la même chose.
}

console.log(`✔ Composant ${Pascal} créé dans ${dir}/
  → exporté dans src/index.ts
  → CSS importé dans src/styles/index.css

Prochaines étapes :
  1. Définissez les props dans ${name}.tsx
  2. Écrivez les styles dans ${name}.css (avec les tokens)
  3. Ajoutez des stories et des tests, puis : npm run check`);
