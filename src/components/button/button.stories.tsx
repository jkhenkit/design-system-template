import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button, buttonSizes, buttonVariants } from './button';

const meta = {
  title: 'Composants/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: buttonVariants },
    size: { control: 'inline-radio', options: buttonSizes },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    children: { control: 'text' },
  },
  args: {
    children: "S'inscrire",
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le bouton par défaut, à modifier avec les contrôles. */
export const Default: Story = {};

/*
 * TODO TP 1 — étape 5 : ajoutez une story par cas d'usage, par exemple :
 *   - Secondary, Tertiary, Danger
 *   - Sizes : les trois tailles côte à côte (utilisez render)
 *   - Disabled
 *   - FullWidth
 *   - AllVariants : toutes les variantes × toutes les tailles (une « matrice »)
 */
