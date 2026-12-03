import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text, textElements, textTones, textVariants } from './text';

const meta = {
  title: 'Composants/Text',
  component: Text,
  argTypes: {
    as: { control: 'select', options: textElements },
    variant: { control: 'select', options: textVariants },
    tone: { control: 'select', options: textTones },
    children: { control: 'text' },
  },
  args: {
    children: 'Conférence : les métiers du design system',
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le texte par défaut, à modifier avec les contrôles. */
export const Default: Story = {};

/*
 * TODO TP 1 — étape 5 : ajoutez par exemple :
 *   - Typescale : tous les styles typographiques, du plus grand au plus petit
 *   - Tones : toutes les couleurs de texte
 *   - SemanticVsVisual : un <h2> avec le style heading-xl et un <p> avec le style heading-sm,
 *     pour montrer que balise et apparence sont indépendantes
 */
