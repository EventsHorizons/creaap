import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { MatchReasonHint } from '@design-system/patterns/match-reason-hint';

const meta = {
  title: 'Patterns/MatchReasonHint',
  component: MatchReasonHint,
  decorators: [
    (Story) => (
      <View style={{ padding: 16, gap: 12 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof MatchReasonHint>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    reasons: [{ key: 'discipline', label: 'Misma disciplina', strength: 'primary' }],
  },
};

export const DnaSeed: Story = {
  args: {
    reasons: [
      { key: 'dna-seed', label: 'ADN creativo alineado', strength: 'primary' },
      { key: 'location', label: 'Cerca de ti', strength: 'secondary' },
    ],
  },
};

export const Inverted: Story = {
  args: {
    inverted: true,
    reasons: [{ key: 'format', label: 'Formato favorito', strength: 'primary' }],
  },
};
