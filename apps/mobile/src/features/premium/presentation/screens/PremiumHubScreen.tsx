import { ScrollView, StyleSheet } from 'react-native';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { PremiumHubPanel } from '@features/premium/presentation/components/PremiumHubPanel';
import { layout } from '@design-system/theme';

export default function PremiumHubScreen() {
  return (
    <RequireAuth>
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="Creaap Pro" showBack backFallback="/(tabs)/profile" />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <PremiumHubPanel />
        </ScrollView>
      </Screen>
    </RequireAuth>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: layout.space.lg,
    paddingBottom: layout.space['2xl'],
  },
});
