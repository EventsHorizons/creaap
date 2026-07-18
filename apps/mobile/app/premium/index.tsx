import { ScrollView, StyleSheet } from 'react-native';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { PremiumHubPanel } from '@/components/premium/PremiumHubPanel';
import { layout } from '@/theme';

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
