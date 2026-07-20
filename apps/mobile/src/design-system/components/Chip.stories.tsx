import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Chip } from './Chip';

const meta = {
  title: 'Primitives/Chip',
  component: Chip,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flexDirection: 'row', gap: 8 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    selected: { control: 'boolean' },
  },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Diseño', selected: false, onPress: () => undefined },
};

export const Selected: Story = {
  args: { label: 'Fotografía', selected: true, onPress: () => undefined },
};
