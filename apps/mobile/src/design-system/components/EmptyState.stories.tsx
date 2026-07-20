import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { EmptyState } from './EmptyState';
import { TabIcons } from '@design-system/icons';

const meta = {
  title: 'Primitives/EmptyState',
  component: EmptyState,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, flex: 1, justifyContent: 'center' }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof EmptyState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Nada por aquí',
    description: 'Cuando haya contenido, lo verás en esta pantalla.',
    actionLabel: 'Explorar',
    onAction: () => undefined,
  },
};

export const WithIcon: Story = {
  args: {
    iconName: TabIcons.discover,
    title: 'Feed vacío',
    description: 'Sigue a creadores para llenar tu feed.',
    actionLabel: 'Descubrir',
    onAction: () => undefined,
  },
};

export const Error: Story = {
  args: {
    variant: 'error',
    iconName: TabIcons.discover,
    title: 'Algo salió mal',
    description: 'No pudimos cargar el contenido. Intenta de nuevo.',
    actionLabel: 'Reintentar',
    onAction: () => undefined,
  },
};
