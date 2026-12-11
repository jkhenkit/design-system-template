import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Switch } from './switch';

const meta = {
  title: 'Composants/Switch',
  component: Switch,
  args: { label: 'Recevoir un rappel la veille', onCheckedChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Éteint par défaut. */
export const Default: Story = {};

// TODO TP 2 — étape 5 : allumé, contrôlé par un parent (useState), désactivé.
