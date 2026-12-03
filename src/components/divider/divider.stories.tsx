import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider, dividerOrientations, dividerVariants } from './divider';

const meta = {
  title: 'Composants/Divider',
  component: Divider,
  argTypes: {
    variant: { control: 'inline-radio', options: dividerVariants },
    orientation: { control: 'inline-radio', options: dividerOrientations },
  },
  args: { variant: 'default', orientation: 'horizontal' },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le séparateur par défaut, à modifier avec les contrôles. */
export const Default: Story = {};

/** Un séparateur plus marqué. */
export const Strong: Story = {
  args: { variant: 'strong' },
};

/** En vertical, le séparateur prend la hauteur de son conteneur flex. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', height: '2rem' }}>
      <span>Agenda</span>
      <Divider {...args} />
      <span>Mes inscriptions</span>
    </div>
  ),
};
