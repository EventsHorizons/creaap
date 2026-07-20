import { Redirect } from 'expo-router';
import { StorybookProviders, DesignSystemCatalogScreen } from '@design-system/storybook';

/** Design System catalog — dev only at /storybook */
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
