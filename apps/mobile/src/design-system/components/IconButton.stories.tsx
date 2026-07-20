import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { IconButton } from './IconButton';
import { AppIcon, TabIcons } from '@design-system/icons';

const meta = {
  title: 'Primitives/IconButton',
  component: IconButton,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flexDirection: 'row', gap: 12 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['ghost', 'outline', 'secondary'] },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'premium'] },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ghost: Story = {
  args: {
    accessibilityLabel: 'Buscar',
    children: <AppIcon name={TabIcons.search} size={18} />,
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    accessibilityLabel: 'Notificaciones',
    children: <AppIcon name="bell" size={18} />,
  },
};

export const Premium: Story = {
  args: {
    size: 'premium',
    variant: 'secondary',
    accessibilityLabel: 'Premium',
    children: <AppIcon name={TabIcons.sparkles} size={20} />,
  },
};
