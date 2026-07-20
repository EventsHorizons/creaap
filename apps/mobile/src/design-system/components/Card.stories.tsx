import type { Meta, StoryObj } from '@storybook/react-native';
import { View, Text } from 'react-native';
import { Card } from './Card';
import { typography } from '@design-system/theme';

const meta = {
  title: 'Primitives/Card',
  component: Card,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, gap: 12 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['elevated', 'flat', 'outline', 'media'] },
    padded: { control: 'boolean' },
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

const sample = (
  <Text style={typography.body}>Contenido de ejemplo dentro de la tarjeta.</Text>
);

export const Outline: Story = {
  args: { variant: 'outline', children: sample },
};

export const Elevated: Story = {
  args: { variant: 'elevated', children: sample },
};

export const Flat: Story = {
  args: { variant: 'flat', children: sample },
};

export const Pressable: Story = {
  args: {
    variant: 'outline',
    onPress: () => undefined,
    children: <Text style={typography.body}>Toca para interactuar</Text>,
  },
};
