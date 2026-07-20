import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Input } from './Input';

const meta = {
  title: 'Primitives/Input',
  component: Input,
  decorators: [
    (Story) => (
      <View style={{ padding: 16 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'tu@email.com',
  },
};

export const WithError: Story = {
  args: {
    label: 'Nombre',
    placeholder: 'Tu nombre',
    error: 'Campo requerido',
  },
};

export const WithHint: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Cuéntanos sobre ti',
    hint: 'Máximo 160 caracteres',
  },
};
