import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { LoadingSkeleton } from './LoadingSkeleton';

const meta = {
  title: 'Primitives/LoadingSkeleton',
  component: LoadingSkeleton,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, padding: 16 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['card', 'list', 'profile'] },
  },
} satisfies Meta<typeof LoadingSkeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Card: Story = { args: { variant: 'card' } };
export const List: Story = { args: { variant: 'list' } };
export const Profile: Story = { args: { variant: 'profile' } };
