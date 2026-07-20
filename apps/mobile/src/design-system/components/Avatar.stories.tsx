import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Avatar } from './Avatar';

const meta = {
  title: 'Primitives/Avatar',
  component: Avatar,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    active: { control: 'boolean' },
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Medium: Story = {
  args: { name: 'Ana Ruiz', size: 'md' },
};

export const Active: Story = {
  args: { name: 'Bruno Vega', size: 'lg', active: true },
};

export const ExtraLarge: Story = {
  args: { name: 'Creaap Studio', size: 'xl' },
};
