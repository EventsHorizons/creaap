import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Text } from './Text';

const meta = {
  title: 'Primitives/Text',
  component: Text,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, gap: 8 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof Text>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Body: Story = { args: { variant: 'body', children: 'Texto de cuerpo editorial' } };
export const Title: Story = { args: { variant: 'title', children: 'Título de sección' } };
export const Caption: Story = {
  args: { variant: 'caption', color: 'secondary', children: 'Metadata secundaria' },
};
export const Label: Story = { args: { variant: 'label', children: 'ETIQUETA' } };
