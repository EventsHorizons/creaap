import { ProfileView } from '@features/profile/presentation/components/ProfileView';
import { RequireAuth } from '@features/authentication/presentation/components/RequireAuth';
import { useLocalSearchParams } from 'expo-router';

export default function ProfileScreen() {
  const { username } = useLocalSearchParams<{ username: string }>();

  return (
    <RequireAuth>
      <ProfileView username={username ?? ''} showBack backFallback="/(tabs)/discover" />
    </RequireAuth>
  );
}
