import { Redirect } from 'expo-router';
import { StorybookProviders, DesignSystemCatalogScreen } from '@design-system/storybook';

/** Web dev catalog — no native Storybook UI (avoids Metro pulling @storybook/react-native). */
export default function StorybookRoute() {
  if (!__DEV__) {
    return <Redirect href="/" />;
  }

  return (
    <StorybookProviders>
      <DesignSystemCatalogScreen />
    </StorybookProviders>
  );
}
