import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { Button, type ButtonProps } from './Button';

const meta = {
  title: 'Primitives/Button',
  component: Button,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, gap: 12 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

const base: ButtonProps = {
  title: 'Continuar',
  onPress: () => undefined,
};

export const Primary: Story = { args: { ...base, variant: 'primary' } };
export const Secondary: Story = { args: { ...base, variant: 'secondary', title: 'Secundario' } };
export const Outline: Story = { args: { ...base, variant: 'outline', title: 'Outline' } };
export const Ghost: Story = { args: { ...base, variant: 'ghost', title: 'Ghost' } };
export const Loading: Story = { args: { ...base, loading: true } };
export const Disabled: Story = { args: { ...base, disabled: true } };
export const Small: Story = { args: { ...base, size: 'sm', title: 'Small' } };
