import React from 'react';
import type { Preview } from '@storybook/react-native';
import { StorybookProviders } from '../src/design-system/storybook/StorybookProviders';
import { ThemeModeToolbar } from '../src/design-system/storybook/ThemeModeToolbar';
import { View, StyleSheet } from 'react-native';

const preview: Preview = {
  decorators: [
    (Story) => (
      <StorybookProviders>
        <View style={styles.wrap}>
          <ThemeModeToolbar />
          <Story />
        </View>
      </StorybookProviders>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;

const styles = StyleSheet.create({
  wrap: { flex: 1 },
});
