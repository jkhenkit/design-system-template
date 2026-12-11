import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, alertStatuses } from './alert';

const meta = {
  title: 'Composants/Alert',
  component: Alert,
  argTypes: {
    status: { control: 'inline-radio', options: alertStatuses },
  },
  args: {
    status: 'info',
    title: 'Inscriptions ouvertes',
    children: 'Les places sont limitées à trente personnes par atelier.',
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Une information, annoncée poliment. */
export const Info: Story = {};

// TODO TP 2 — étape 5 : une story par statut, une story avec bouton Fermer,
// et une story « TousLesStatuts ».
