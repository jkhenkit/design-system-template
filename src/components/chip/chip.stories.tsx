import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, chipStatuses } from './chip';

const meta = {
  title: 'Composants/Chip',
  component: Chip,
  argTypes: {
    status: { control: 'select', options: chipStatuses },
    children: { control: 'text' },
  },
  args: {
    children: 'Places disponibles',
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le chip par défaut, à modifier avec les contrôles. */
export const Default: Story = {};

/*
 * TODO TP 1 — étape 5 : ajoutez une story AllStatuses qui affiche tous les statuts
 * avec un libellé réaliste (« Complet », « Nouveau », « Dernières places »…).
 */
