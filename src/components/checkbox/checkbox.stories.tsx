import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './checkbox';

const meta = {
  title: 'Composants/Checkbox',
  component: Checkbox,
  args: { label: 'J’accepte le règlement de l’événement' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** La case par défaut, décochée. */
export const Default: Story = {};

// TODO TP 2 — étape 5 : cochée, avec aide, désactivée (cochée ou non).
