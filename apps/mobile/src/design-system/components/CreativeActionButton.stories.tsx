import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { CreativeActionButton } from './CreativeActionButton';

const meta = {
  title: 'Primitives/CreativeActionButton',
  component: CreativeActionButton,
  decorators: [
    (Story) => (
      <View style={{ padding: 24, flexDirection: 'row', gap: 16, justifyContent: 'center' }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    action: {
      control: 'select',
      options: ['save', 'like', 'collaborate', 'follow', 'share', 'message', 'quick'],
    },
    active: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof CreativeActionButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Save: Story = {
  args: { action: 'save', onPress: () => undefined },
};

export const LikeActive: Story = {
  args: { action: 'like', active: true, onPress: () => undefined },
};

export const CollaborateLoading: Story = {
  args: { action: 'collaborate', loading: true, onPress: () => undefined },
};

export const ShareDisabled: Story = {
  args: { action: 'share', disabled: true, onPress: () => undefined },
};
