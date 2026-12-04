import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './text-field';

const meta = {
  title: 'Composants/TextField',
  component: TextField,
  args: { label: 'Adresse e-mail', type: 'email', placeholder: 'nom@exemple.fr' },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le champ par défaut, à modifier avec les contrôles. */
export const Default: Story = {};

// TODO TP 2 — étape 5 : une story par état (aide, erreur, obligatoire, désactivé)
// et une story « TousLesEtats » qui les réunit.
