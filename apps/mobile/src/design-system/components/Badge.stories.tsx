import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Badge } from './Badge';

const meta = {
  title: 'Primitives/Badge',
  component: Badge,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['default', 'accent', 'success', 'warning', 'error'] },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'Default' } };
export const Accent: Story = { args: { label: 'Nuevo', variant: 'accent' } };
export const Success: Story = { args: { label: 'Verificado', variant: 'success' } };
export const Warning: Story = { args: { label: 'Pendiente', variant: 'warning' } };
export const Error: Story = { args: { label: 'Error', variant: 'error' } };
